'use client'

import { useCallback, useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import type { Shot } from '@/lib/products'
import type { GalleryItem } from '@/lib/product-media'

// 사례 갤러리 — 앞줄은 장소 이름이 붙은 큰 사진 석 장, 나머지 작은 사진은 '더 보기'를 눌렀을 때만 그린다
// (2026-12-23: 접힌 사진까지 전부 HTML에 실려 /products가 775KB였다). 누르면 크게 보기(←/→/Esc).
export default function ProductGallery({
  cases,
  items,
  productName,
}: {
  cases: Shot[]
  items: GalleryItem[]
  productName: string
}) {
  const [open, setOpen] = useState<number | null>(null)
  const [expanded, setExpanded] = useState(false)
  const dialogRef = useRef<HTMLDivElement | null>(null)
  const lastFocusedRef = useRef<HTMLElement | null>(null)
  const isOpen = open !== null
  // 크게 보기는 앞줄 사진과 펼친 사진을 한 줄로 넘긴다
  const total = cases.length + (expanded ? items.length : 0)

  const close = useCallback(() => setOpen(null), [])
  const move = useCallback(
    (dir: 1 | -1) => {
      setOpen((cur) => (cur === null ? null : (cur + dir + total) % total))
    },
    [total],
  )

  // 열릴 때 포커스를 다이얼로그로 옮기고, 닫힐 때 열었던 버튼으로 복원 (내비게이션 중엔 재실행 안 되게 isOpen만 의존)
  useEffect(() => {
    if (!isOpen) return
    lastFocusedRef.current = document.activeElement as HTMLElement | null
    dialogRef.current?.focus()
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = ''
      lastFocusedRef.current?.focus()
    }
  }, [isOpen])

  useEffect(() => {
    if (!isOpen) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') move(1)
      if (e.key === 'ArrowLeft') move(-1)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [isOpen, close, move])

  const lead = open !== null && open < cases.length ? cases[open] : null
  const item = open !== null && open >= cases.length ? items[open - cases.length] : null
  const label = lead ? lead.place : `시공·제작 사례 ${(open ?? 0) - cases.length + 1}`
  const navButton = 'min-h-11 rounded-full border border-white/40 px-5 transition hover:border-white'

  return (
    <div className="mt-8">
      <ul className="-mx-5 flex snap-x gap-3 overflow-x-auto px-5 pb-1 sm:mx-0 sm:grid sm:grid-cols-3 sm:gap-5 sm:overflow-visible sm:px-0">
        {cases.map((c, i) => (
          <li key={c.src} className="w-[72vw] shrink-0 snap-center sm:w-auto">
            <button type="button" onClick={() => setOpen(i)} className="group block w-full text-left" aria-label={`${c.place} 사진 크게 보기`}>
              <span className="relative block aspect-[4/3] overflow-hidden rounded-xl bg-cloud">
                <Image
                  src={c.src}
                  alt={`${productName} — ${c.alt}`}
                  fill
                  sizes="(min-width: 640px) 380px, 72vw"
                  className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                />
              </span>
              <span className="text-ink mt-3 block text-[15px] font-semibold">{c.place}</span>
            </button>
          </li>
        ))}
      </ul>

      {expanded && (
        <div className="mt-5 grid grid-cols-3 gap-2 sm:grid-cols-4 md:grid-cols-6">
          {items.map((g, i) => (
            <button
              key={g.src}
              type="button"
              onClick={() => setOpen(cases.length + i)}
              className="border-line hover:border-teal group relative aspect-square overflow-hidden rounded-xl border bg-cloud transition"
              aria-label={`${productName} 사례 ${i + 1} 크게 보기`}
            >
              {g.kind === 'image' ? (
                <Image
                  src={g.src}
                  alt={`${productName} 시공·제작 사례 ${i + 1}`}
                  fill
                  sizes="(max-width: 640px) 33vw, (max-width: 768px) 25vw, 16vw"
                  className="object-cover transition-transform duration-300 group-hover:scale-105"
                />
              ) : (
                <>
                  <video src={g.src} muted playsInline preload="metadata" className="h-full w-full object-cover" />
                  <span className="absolute inset-0 flex items-center justify-center">
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-navy/70 text-white">
                      <svg aria-hidden viewBox="0 0 24 24" className="h-4 w-4 translate-x-px" fill="currentColor">
                        <path d="M7 4.5v15l12-7.5z" />
                      </svg>
                    </span>
                  </span>
                </>
              )}
            </button>
          ))}
        </div>
      )}

      {items.length > 0 && (
        <button
          type="button"
          onClick={() => setExpanded((v) => !v)}
          aria-expanded={expanded}
          className="border-line text-ink hover:border-teal hover:text-teal-700 mt-5 inline-flex h-11 items-center rounded-full border bg-white px-5 text-[15px] font-medium transition"
        >
          {expanded ? '사례 접기' : `사례 ${items.length}개 더 보기`}
        </button>
      )}

      {isOpen && (
        <div
          ref={dialogRef}
          tabIndex={-1}
          aria-label={`${productName} 확대 보기`}
          className="fixed inset-0 z-[100] flex items-center justify-center overscroll-contain bg-navy/90 p-4 outline-none"
          onClick={close}
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full max-w-5xl" onClick={(e) => e.stopPropagation()}>
            {item?.kind === 'video' ? (
              <video src={item.src} controls autoPlay playsInline className="mx-auto max-h-[75vh] w-full rounded-xl" />
            ) : (
              <div className="relative h-[75vh] w-full">
                <Image
                  src={(lead ?? item)!.src}
                  alt={lead ? lead.alt : `${productName} ${label}`}
                  fill
                  sizes="100vw"
                  className="object-contain"
                />
              </div>
            )}
            <div className="mt-4 flex items-center justify-between gap-3 text-[15px] text-white">
              <button type="button" onClick={() => move(-1)} className={navButton}>
                이전
              </button>
              <span aria-live="polite" className="text-center">
                {label}
                <span className="ml-2 text-white/70 tabular-nums">
                  {(open ?? 0) + 1} / {total}
                </span>
              </span>
              <span className="flex gap-2">
                <button type="button" onClick={() => move(1)} className={navButton}>
                  다음
                </button>
                <button type="button" onClick={close} className={navButton}>
                  닫기
                </button>
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
