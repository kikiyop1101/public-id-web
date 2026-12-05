'use client'

import Image from 'next/image'
import { useEffect, useRef, useState, useSyncExternalStore } from 'react'
import type { OsJobFilm } from '@/lib/os-jobs'

// 일 상세페이지 첫 화면의 짧은 루프 영상 틀(연출 장면 · AI 생성). 바닥 = 포스터 그림(LCP), 윗층 = 영상.
// 영상은 화면에 들어오고 페이지 로드가 끝난 뒤에야 받아 재생하고, 첫 프레임이 그려진 뒤에 서서히 드러낸다.
// 움직임 줄이기·데이터 절약이면 받지 않고 포스터만 둔다(단추를 누르면 그때 받는다). 멈춤/재생 단추 = WCAG 2.2.2.
const MOTION = '(prefers-reduced-motion: reduce)'
const subLoad = (cb: () => void) => {
  window.addEventListener('load', cb)
  return () => window.removeEventListener('load', cb)
}
const subCalm = (cb: () => void) => {
  const mq = window.matchMedia(MOTION)
  mq.addEventListener('change', cb)
  return () => mq.removeEventListener('change', cb)
}
const isCalm = () =>
  window.matchMedia(MOTION).matches || !!(navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData

export default function JobFilm({ film }: { film: OsJobFilm | null }) {
  const box = useRef<HTMLDivElement>(null)
  const video = useRef<HTMLVideoElement>(null)
  const [inView, setInView] = useState(false)
  const [choice, setChoice] = useState<boolean | null>(null)
  const [shown, setShown] = useState(false)
  const ready = useSyncExternalStore(subLoad, () => document.readyState === 'complete', () => false)
  const calm = useSyncExternalStore(subCalm, isCalm, () => false)
  const want = choice ?? !calm

  const has = !!film
  useEffect(() => {
    const el = box.current
    if (!el) return
    const io = new IntersectionObserver(([e]) => setInView(e.isIntersecting), { threshold: 0.25 })
    io.observe(el)
    return () => io.disconnect()
  }, [has])

  const src = film?.src
  useEffect(() => {
    const v = video.current
    if (!v || !src) return
    if (inView && ready && want) {
      if (!v.getAttribute('src')) v.src = src
      v.play().catch(() => setChoice(false))
    } else {
      v.pause()
    }
  }, [inView, ready, want, src])

  if (!film) return null

  return (
    <figure className="m-0">
      <div ref={box} className="border-line relative aspect-[4/3] overflow-hidden rounded-3xl border bg-white">
        <Image
          src={film.poster}
          alt={film.alt}
          width={960}
          height={720}
          priority
          sizes="(min-width: 1024px) 460px, 100vw"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <video
          ref={video}
          muted
          loop
          playsInline
          preload="none"
          aria-hidden
          tabIndex={-1}
          onPlaying={() => setShown(true)}
          className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${shown ? 'opacity-100' : 'opacity-0'}`}
        />
        <button
          type="button"
          onClick={() => setChoice(!want)}
          aria-label={want ? '영상 멈춤' : '영상 재생'}
          className="border-line text-ink absolute bottom-3 left-3 inline-flex h-11 w-11 items-center justify-center rounded-full border bg-white/85"
        >
          {want ? (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <rect x="3" y="2" width="3.5" height="12" rx="0.75" />
              <rect x="9.5" y="2" width="3.5" height="12" rx="0.75" />
            </svg>
          ) : (
            <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
              <path d="M4.5 2.4v11.2a.6.6 0 0 0 .92.5l8.6-5.6a.6.6 0 0 0 0-1L5.42 1.9a.6.6 0 0 0-.92.5Z" />
            </svg>
          )}
        </button>
      </div>
      <figcaption className="text-ink-soft mt-3 text-[13px]">연출 장면 · AI로 만든 가상 인물</figcaption>
    </figure>
  )
}
