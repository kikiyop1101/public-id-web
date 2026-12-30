import { createHash, randomUUID } from 'node:crypto'
import { revalidatePath } from 'next/cache'
import { isJpeg, MAX_PHOTO_BYTES } from '@/lib/photo'
import { createAdminClient } from '@/lib/supabase/admin'
import { clientIp, rateLimited } from '@/lib/rate-limit'
import { reportPhotoPaths } from '@/lib/report-photos'
import { REPORT_CATEGORIES, validateReport } from '@/lib/reports'

export type ReportFormState = { error?: string; ok?: boolean }

const MAX_PHOTOS = 3

// 제보 접수(ReportForm). 서버 액션이면 답 없이 멈춘 뒤 다시 눌러도 앞 요청이 끝날 때까지 나가지 않아 주소로 받는다(2026-12-26).
export async function POST(request: Request) {
  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return Response.json({ error: '제보 내용을 읽지 못했습니다. 다시 보내 주세요.' }, { status: 400 })
  }
  return Response.json(await createReport(formData, clientIp(request.headers)))
}

async function createReport(formData: FormData, ip: string): Promise<ReportFormState> {
  // 허니팟 — 게시판·리드와 동일
  if (formData.get('company')) return { ok: true }

  const { error, report } = validateReport({
    category: String(formData.get('category') ?? ''),
    description: String(formData.get('description') ?? ''),
    lat: String(formData.get('lat') ?? ''),
    lng: String(formData.get('lng') ?? ''),
    addr: String(formData.get('addr') ?? ''),
    reporter_name: String(formData.get('reporter_name') ?? ''),
    reporter_contact: String(formData.get('reporter_contact') ?? ''),
  })
  if (error || !report) return { error }

  const files = formData
    .getAll('photos')
    .filter((entry): entry is File => entry instanceof File && entry.size > 0)
    .slice(0, MAX_PHOTOS)
  if (files.length === 0) {
    return { error: '현장 사진을 1장 이상 올려주세요.' }
  }
  if (files.some((file) => file.size > MAX_PHOTO_BYTES)) {
    return { error: '사진 용량이 너무 큽니다. 다시 시도해 주세요.' }
  }
  for (const file of files) {
    if (!(await isJpeg(file))) {
      return { error: '사진 형식을 확인하지 못했습니다. JPG 사진으로 다시 올려 주세요.' }
    }
  }

  // 속도 제한 — IP당 10분 3회(저장·업로드·알림까지 가는 제보만 센다). 허니팟만으로는 스크립트 반복을 못 막는다.
  if (rateLimited(`report:${ip}`, 3, 600_000)) {
    return { error: '제보가 연달아 접수되어 잠시 막았습니다. 10분 뒤 다시 시도해 주세요.' }
  }

  const supabase = createAdminClient()

  // 화면은 1분 뒤 끊고 다시 보내게 하는데 앞 요청은 서버에서 계속 돈다 — 같은 내용이면 같은 id가 나오게 해 두 번 접수되지 않는다.
  const hash = createHash('sha256').update(JSON.stringify(report))
  for (const file of files) hash.update(new Uint8Array(await file.arrayBuffer()))
  const id = hash.digest('hex').slice(0, 32).replace(/^(.{8})(.{4})(.{4})(.{4})/, '$1-$2-$3-$4-')

  // 사진을 먼저 올리고, 행은 마지막에 한 번만 넣는다.
  // 경로는 시도마다 다르게 — 실패한 다시 보내기가 정리하면서 앞 요청의 사진을 지우지 않는다.
  const attempt = randomUUID().slice(0, 8)
  const paths: string[] = []
  for (const [index, file] of files.entries()) {
    const path = `${id}/${attempt}-${index + 1}.jpg`
    const { error: uploadError } = await supabase.storage
      .from('reports')
      .upload(path, file, { contentType: 'image/jpeg', upsert: true })
    if (!uploadError) paths.push(path)
  }
  if (paths.length === 0) {
    return { error: '사진 업로드에 실패했습니다. 잠시 후 다시 시도해 주세요.' }
  }
  const { error: insertError, status } = await supabase.from('reports').insert({ ...report, id, photos: paths })
  // 이번 시도가 올린 사진만 치운다(행 없는 사진은 관리자 화면에서 못 지운다).
  const discard = () => supabase.storage.from('reports').remove(paths)
  if (insertError?.code === '23505') {
    await discard()
    return { ok: true } // 앞 요청이 이미 접수했다
  }
  if (insertError) {
    // 행은 들어갔는데 응답만 잃었을 수 있어 다시 본다. 들어갔으면 알림까지 간다.
    const { data: saved } = await supabase.from('reports').select('photos').eq('id', id).maybeSingle()
    if (!saved) {
      // 지금 행이 없어도 늦게 저장될 수 있다 — 저장 거절(4xx)이 분명할 때만 치운다. 남긴 사진은 다시 보낸 제보가 접수될 때 아래에서 정리한다.
      if (status >= 400 && status < 500) await discard()
      return { error: '접수 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.' }
    }
    if (!saved.photos?.includes(paths[0])) {
      await discard()
      return { ok: true } // 행은 다른 시도의 것 — 알림도 그쪽이 보낸다
    }
  }

  await notifyReportTelegram(report.category, report.addr, report.description)

  // 실패한 앞 시도가 남긴 사진을 치운다 — 행은 이번 시도의 것이라 다른 사진은 어디에도 쓰이지 않는다.
  const stale = (await reportPhotoPaths(supabase, id))?.filter((path) => !paths.includes(path)) ?? []
  if (stale.length > 0) await supabase.storage.from('reports').remove(stale)

  revalidatePath('/admin')
  return { ok: true }
}

/** 제보 접수 텔레그램 알림 — 리드 알림과 같은 헤르메스 웹훅. 실패해도 접수 무영향. */
async function notifyReportTelegram(
  category: keyof typeof REPORT_CATEGORIES,
  addr: string | null,
  description: string,
): Promise<void> {
  const secret = process.env.HERMES_WEBHOOK_SECRET
  if (!secret) return
  const { createHmac } = await import('node:crypto')
  const url =
    process.env.HERMES_WEBHOOK_URL ?? 'https://kanban.public-id.co.kr/webhooks/inquiry'
  const payload = JSON.stringify({
    event: 'inquiry',
    name: `[안전 리포트 제보] ${REPORT_CATEGORIES[category]}`,
    contact: addr ?? '위치는 지도 핀 참조',
    message: `${description}\n\n승인·관리: https://www.public-id.co.kr/admin`,
    source: 'public-id.co.kr 우리 학교 앞 안전 리포트',
  })
  const sig = 'sha256=' + createHmac('sha256', secret).update(payload, 'utf8').digest('hex')
  try {
    await fetch(url, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'X-Hub-Signature-256': sig },
      body: payload,
      signal: AbortSignal.timeout(4000),
    })
  } catch (err) {
    console.error('report notify failed:', err)
  }
}
