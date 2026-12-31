"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

// 같은 자리 전·후 사진을 손으로 밀어 보는 비교 틀(2026-12-23). '전' 사진은 '후'에 맞춰 미리 펴 두었다(건물·횡단보도가 겹친다).
// 손가락·마우스는 틀 어디서나 끌고, 글자판은 숨은 range 가 받는다. 위아래로 미는 손짓은 쪽 넘기기로 남긴다(touch-pan-y).
// 처음 보일 때 '전'에서 '후'로 한 번 열린다 — 동작 줄이기·JS 꺼짐이면 가운데에서 멈춰 있다.
export default function BeforeAfter({
  before,
  after,
  alt,
  sizes = "(min-width: 1024px) 800px, (min-resolution: 2.5dppx) 70vw, 100vw",
  rest = 46,
  className = "",
}: {
  before: string;
  after: string;
  alt: string;
  sizes?: string;
  /** 열린 뒤 멈추는 자리(%) — 왼쪽이 '전' */
  rest?: number;
  className?: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [x, setX] = useState(rest);
  const [glide, setGlide] = useState(false);

  useEffect(() => {
    const el = box.current;
    if (!el || matchMedia("(prefers-reduced-motion: reduce)").matches || el.getBoundingClientRect().top < innerHeight) return;
    setX(100);
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e.isIntersecting) return;
        io.disconnect();
        setGlide(true);
        setX(rest);
      },
      { threshold: 0.55 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [rest]);

  const drag = (e: React.PointerEvent) => {
    if (e.type === "pointermove" && !(e.buttons & 1)) return;
    const r = e.currentTarget.getBoundingClientRect();
    setGlide(false);
    setX(Math.min(100, Math.max(0, ((e.clientX - r.left) / r.width) * 100)));
  };

  return (
    <div
      ref={box}
      onPointerDown={drag}
      onPointerMove={drag}
      style={{ "--x": `${x}%` } as React.CSSProperties}
      className={`ba relative touch-pan-y cursor-ew-resize select-none overflow-hidden rounded-2xl bg-cloud ${glide ? "ba-glide" : ""} ${className}`}
    >
      <Image src={after} alt={`${alt} — 붙인 뒤`} fill sizes={sizes} draggable={false} className="object-cover" />
      <div className="ba-before absolute inset-0">
        <Image src={before} alt={`${alt} — 붙이기 전`} fill sizes={sizes} draggable={false} className="object-cover" />
      </div>
      <span aria-hidden className="absolute bottom-3 left-3 rounded-md bg-navy/85 px-2.5 py-1 text-sm font-semibold text-white sm:bottom-4 sm:left-4">붙이기 전</span>
      <span aria-hidden className="absolute bottom-3 right-3 rounded-md bg-yellow px-2.5 py-1 text-sm font-semibold text-ink sm:bottom-4 sm:right-4">붙인 뒤</span>
      <input
        type="range"
        min={0}
        max={100}
        value={Math.round(x)}
        onChange={(e) => {
          setGlide(false);
          setX(Number(e.target.value));
        }}
        aria-label={`${alt} 전후 비교`}
        aria-valuetext={`붙이기 전 사진 ${Math.round(x)}%`}
        className="peer sr-only"
      />
      <span aria-hidden className="ba-line pointer-events-none absolute inset-y-0 w-0.5 -translate-x-1/2 bg-white peer-focus-visible:[&>span]:outline-3">
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-white text-navy shadow-md outline-offset-2 outline-teal-700">
          <svg viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="m9 7-5 5 5 5M15 7l5 5-5 5" />
          </svg>
        </span>
      </span>
    </div>
  );
}
