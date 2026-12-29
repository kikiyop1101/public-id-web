import { LEAD_PHOTO_BUCKET } from '@/lib/lead-photos'
import { isJpeg, LEAD_PHOTO_MAX, MAX_PHOTO_BYTES } from '@/lib/photo'
import { clientIp, rateLimited } from '@/lib/rate-limit'
import { createAdminClient } from '@/lib/supabase/admin'

// 문의(/contact)·견적 신청(/quote)에 붙인 현장 사진 한 장(2026-12-29). 글이 원장에 저장된 뒤 화면이 한 장씩 따로 보낸다 —
// 사진이 실패해도 신청은 이미 접수돼 있고, 몇 장이 갔는지 손님에게 그대로 말할 수 있다.
// 공개 주소라 여기서 막는 것: IP당 10분 20장 · JPEG 2MB 이하 · 한 시간 안에 접수된 신청에만 · 신청 한 건에 번호 1~5(같은 번호는 덮어쓴다).
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/
const HOUR = 3_600_000

const no = (status: number) => Response.json({ ok: false }, { status })

export async function POST(request: Request) {
  if (rateLimited(`lead-photo:${clientIp(request.headers)}`, 20, 600_000)) return no(429)

  let formData: FormData
  try {
    formData = await request.formData()
  } catch {
    return no(400)
  }
  const lead = String(formData.get('lead') ?? '')
  const slot = Number(formData.get('slot'))
  const photo = formData.get('photo')
  if (!UUID.test(lead) || !Number.isInteger(slot) || slot < 1 || slot > LEAD_PHOTO_MAX) return no(400)
  if (!(photo instanceof File) || photo.size > MAX_PHOTO_BYTES || !(await isJpeg(photo))) return no(400)

  const db = createAdminClient()
  const { data: row, error } = await db.from('leads').select('created_at, utm').eq('id', lead).abortSignal(AbortSignal.timeout(6000)).maybeSingle()
  if (error) {
    console.error('lead photo lookup failed:', error.message)
    return no(502)
  }
  // 온라인 주문서(utm order:*)도 leads 한 줄이지만 사진을 받지 않는다 — 미결제 주문서는 사진을 모르는 채 저절로 지워진다.
  if (!row || Date.now() - Date.parse(row.created_at) > HOUR || row.utm?.startsWith('order:')) return no(404)

  const { error: uploadError } = await db.storage
    .from(LEAD_PHOTO_BUCKET)
    .upload(`${lead}/${slot}.jpg`, photo, { contentType: 'image/jpeg', upsert: true })
  if (uploadError) {
    console.error('lead photo upload failed:', uploadError.message)
    return no(502)
  }
  // 올리는 사이에 관리자가 신청을 지웠으면 사진도 거둔다(신청 없는 사진은 관리자 화면에서 못 지운다).
  const still = await db.from('leads').select('id').eq('id', lead).abortSignal(AbortSignal.timeout(6000)).maybeSingle()
  if (!still.error && !still.data) {
    await db.storage.from(LEAD_PHOTO_BUCKET).remove([`${lead}/${slot}.jpg`])
    return no(404)
  }
  return Response.json({ ok: true })
}
