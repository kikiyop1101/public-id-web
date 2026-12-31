'use client'

import { useEffect, useState } from 'react'
import { site } from '@/lib/site'

/** 접수된 신청에 붙일 사진 — lead는 원장에 저장된 신청 번호. 저장이 안 됐으면 undefined가 온다. */
export type LeadPhotos = { files: File[]; lead: Promise<string | undefined> }

/** true 갔음 · false 서버가 받지 않음 · null 끊기거나 1분 동안 답 없음 */
const send = (lead: string, slot: number, photo: File): Promise<boolean | null> => {
  const data = new FormData()
  data.set('lead', lead)
  data.set('slot', String(slot))
  data.set('photo', photo)
  // 느린 휴대폰 회선까지 1분을 기다린다(제보 폼과 같은 기준)
  return fetch('/api/lead-photos', { method: 'POST', body: data, signal: AbortSignal.timeout(60_000) })
    .then(async (res) => res.ok && (await res.json()).ok === true)
    .catch(() => null)
}

// 접수 완료 화면의 사진 칸 — 글이 접수된 뒤 사진을 한 장씩 올리고, 간 것과 못 간 것을 그대로 말한다(2026-12-29).
export default function LeadPhotoStatus({ files, lead }: LeadPhotos) {
  const all = files.map((_, i) => i)
  const [left, setLeft] = useState(all)
  const [state, setState] = useState<'sending' | 'done' | 'no-lead'>('sending')

  async function upload(targets: number[]) {
    setState('sending')
    const id = await Promise.race([lead, new Promise<undefined>((resolve) => setTimeout(resolve, 20_000))])
    if (!id) return setState('no-lead')
    // 한 장씩 — 한꺼번에 보내면 느린 회선을 나눠 써 모두 1분을 넘길 수 있다.
    let rest = targets
    setLeft(rest)
    for (const i of targets) {
      const sent = await send(id, i + 1, files[i])
      if (sent === null) {
        // 회선이 멈췄으면 남은 사진도 1분씩 기다리지 않고 바로 알린다. 걸린 사진은 맨 뒤로 — 다시 보낼 때 뒤 사진이 막히지 않게
        setLeft([...rest.filter((k) => k !== i), i])
        break
      }
      if (!sent) continue
      rest = rest.filter((k) => k !== i)
      setLeft(rest)
    }
    setState('done')
  }

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect
    void upload(all)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  if (state === 'sending')
    return <p className="mt-5 break-keep text-[15px] text-ink">사진 {left.length}장을 보내고 있습니다. 끝날 때까지 이 화면을 열어 두세요.</p>
  if (left.length === 0) return <p className="mt-5 break-keep text-[15px] text-ink">현장 사진 {files.length}장도 받았습니다.</p>

  return (
    <div className="mt-5 rounded-2xl border border-warning-line bg-warning-bg px-5 py-4">
      <p className="break-keep font-bold text-warning-deep">
        {left.length === files.length ? `사진 ${files.length}장은 보내지 못했습니다` : `사진 ${files.length}장 가운데 ${left.length}장은 보내지 못했습니다`}
      </p>
      <p className="mt-1 break-keep text-[15px] leading-relaxed text-ink">
        적어 주신 글은 접수됐습니다. 사진은 {state === 'done' && '다시 보내 보시거나 '}
        <a href={`mailto:${site.email}`} className="font-semibold text-teal-700 underline underline-offset-4">
          {site.email}
        </a>
        {' '}으로 보내 주세요.
      </p>
      {state === 'done' && (
        <button
          type="button"
          onClick={() => upload(left)}
          className="mt-3 inline-flex min-h-11 items-center justify-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink transition hover:border-teal hover:text-teal-700"
        >
          사진 다시 보내기
        </button>
      )}
    </div>
  )
}
