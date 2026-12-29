'use client'

import { useEffect, useRef, useState, type Dispatch, type SetStateAction } from 'react'
import { compressPhoto, LEAD_PHOTO_MAX, MAX_PHOTO_BYTES } from '@/lib/photo'

// 현장 사진 칸 — 문의(/contact)와 견적 신청(/quote)이 같이 쓴다(2026-12-29).
// 파일 칸에는 name을 달지 않는다: 신청 글에는 원본이 실리지 않고, 줄인 사진만 접수 뒤에 따로 올라간다(LeadPhotoStatus).

const PICK =
  'inline-flex min-h-11 cursor-pointer items-center justify-center rounded-full border border-line bg-white px-5 text-sm font-semibold text-ink transition hover:border-teal hover:text-teal-700 has-[:disabled]:pointer-events-none has-[:disabled]:opacity-50 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal/40'

function Thumb({ file, alt }: { file: File; alt: string }) {
  const ref = useRef<HTMLImageElement>(null)
  useEffect(() => {
    const url = URL.createObjectURL(file)
    ref.current!.src = url
    return () => URL.revokeObjectURL(url)
  }, [file])
  // eslint-disable-next-line @next/next/no-img-element
  return <img ref={ref} alt={alt} className="aspect-square w-full rounded-xl border border-line object-cover" />
}

type Props = {
  photos: File[]
  setPhotos: Dispatch<SetStateAction<File[]>>
  packing: boolean
  setPacking: (packing: boolean) => void
  /** 신청을 보내는 중 — 보낼 목록은 이미 정해져 고르기·빼기를 막는다 */
  sending: boolean
}

export default function PhotoField({ photos, setPhotos, packing, setPacking, sending }: Props) {
  const box = useRef<HTMLFieldSetElement>(null)
  const [note, setNote] = useState('')

  async function add(inputs: HTMLInputElement[]) {
    const picked = inputs.flatMap((input) => Array.from(input.files ?? []))
    for (const input of inputs) input.value = '' // 뺀 사진을 다시 골라도 onChange가 울리게
    if (picked.length === 0) return
    const files = picked.slice(0, LEAD_PHOTO_MAX - photos.length)
    setPacking(true)
    const ready: File[] = []
    for (const file of files) {
      const small = await compressPhoto(file).catch(() => file)
      // 원본이 그대로 돌아오면 줄이지 못한 것이다 — 위치 정보가 남아 있어 싣지 않는다
      if (small !== file && small.size <= MAX_PHOTO_BYTES) ready.push(small)
    }
    setPhotos((prev) => [...prev, ...ready])
    setNote(
      [
        picked.length > files.length ? `사진은 ${LEAD_PHOTO_MAX}장까지라 ${picked.length - files.length}장은 담지 않았습니다.` : '',
        files.length > ready.length ? `${files.length - ready.length}장은 읽지 못해 빠졌습니다. JPG 사진으로 다시 골라 주세요.` : '',
      ]
        .filter(Boolean)
        .join(' '),
    )
    setPacking(false)
  }

  // 화면이 깨어나기 전에 고른 사진은 onChange가 울리지 않는다 — 깨어날 때 한 번 읽는다.
  useEffect(() => {
    void add(Array.from(box.current!.querySelectorAll('input')))
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const locked = sending || packing || photos.length >= LEAD_PHOTO_MAX

  return (
    <fieldset ref={box} className="mt-4">
      <legend className="mb-1.5 block text-sm font-medium text-ink">
        현장 사진 <span className="font-normal text-ink-soft">(선택, {LEAD_PHOTO_MAX}장까지)</span>
      </legend>
      <p className="break-keep text-sm text-ink-soft">붙이실 자리가 보이면 됩니다. 크기를 아시면 위 글에 함께 적어 주세요.</p>
      {photos.length > 0 && (
        <ul className="mt-3 grid grid-cols-3 gap-2 sm:grid-cols-5">
          {photos.map((photo, i) => (
            <li key={`${photo.lastModified}-${photo.size}-${i}`} className="relative">
              <Thumb file={photo} alt={`고른 사진 ${i + 1}`} />
              <button
                type="button"
                disabled={sending}
                onClick={() => {
                  setPhotos((prev) => prev.filter((p) => p !== photo))
                  setNote('')
                }}
                aria-label={`사진 ${i + 1} 빼기`}
                className="absolute right-0 top-0 flex h-11 w-11 items-start justify-end p-1.5 disabled:opacity-50"
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-navy text-white">
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
                    <path d="M6 6l12 12M18 6 6 18" />
                  </svg>
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="mt-3 flex flex-wrap gap-2">
        <label className={PICK}>
          <input type="file" accept="image/*" multiple disabled={locked} onChange={(e) => add([e.currentTarget])} className="sr-only" />
          {photos.length > 0 ? '사진 더 고르기' : '사진 고르기'}
        </label>
        <label className={`${PICK} not-pointer-coarse:hidden`}>
          <input type="file" accept="image/*" capture="environment" disabled={locked} onChange={(e) => add([e.currentTarget])} className="sr-only" />
          지금 찍기
        </label>
      </div>
      <p role="status" className="mt-2 break-keep text-sm text-teal-700 empty:hidden">
        {packing ? '사진을 준비하고 있습니다.' : photos.length > 0 ? `사진 ${photos.length}장 준비됨 (위치 정보는 자동 제거됩니다)` : ''}
      </p>
      {note && (
        <p role="alert" className="mt-1 break-keep text-sm text-warning-deep">
          {note}
        </p>
      )}
    </fieldset>
  )
}
