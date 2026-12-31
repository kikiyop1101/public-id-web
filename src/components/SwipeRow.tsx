"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { cn } from "@/lib/cn";

/** 옆으로 넘기는 사진 줄. 휴대폰은 화면 끝까지 밀어 보고, 넓은 화면은 본문 폭 안에서 한 묶음씩 단추로 넘긴다.
 *  브라우저의 넘김 막대는 숨긴다(화면을 가로지르는 회색 막대가 왼쪽에 걸려 쏠려 보였다, 대표 2026-12-31). */
export default function SwipeRow({ label, dark, className, children }: { label: string; dark?: boolean; className?: string; children: ReactNode }) {
  const row = useRef<HTMLDivElement>(null);
  const [at, setAt] = useState({ x: 0, w: 500, all: 1000 });

  useEffect(() => {
    const el = row.current;
    if (!el) return;
    const read = () => setAt({ x: el.scrollLeft, w: el.clientWidth, all: el.scrollWidth });
    const ro = new ResizeObserver(read);
    ro.observe(el);
    el.addEventListener("scroll", read, { passive: true });
    return () => {
      ro.disconnect();
      el.removeEventListener("scroll", read);
    };
  }, []);

  const go = (k: number) => {
    const el = row.current;
    el?.scrollBy({ left: k * (el.clientWidth + 20), behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
  };
  const button = (k: number, name: string, d: string, off: boolean) => (
    <button
      type="button"
      aria-label={name}
      disabled={off}
      onClick={() => go(k)}
      className={cn(
        "grid size-11 place-items-center rounded-full border transition disabled:cursor-default disabled:opacity-35",
        dark ? "border-white/50 text-white enabled:hover:bg-white/15" : "border-line-input bg-white text-ink enabled:hover:border-teal enabled:hover:text-teal-700",
      )}
    >
      <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={d} />
      </svg>
    </button>
  );

  return (
    <div className={cn("mx-auto w-full max-w-[1200px] sm:px-8", className)}>
      <div ref={row} tabIndex={0} role="region" aria-label={label} className="flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 [scrollbar-width:none] sm:gap-5 sm:scroll-pl-0 sm:px-0">
        {children}
      </div>
      <div className={cn("mt-7 hidden items-center justify-center gap-4 sm:flex", at.all - at.w < 8 && "invisible")}>
        {button(-1, "이전 사진", "M15 5l-7 7 7 7", at.x < 8)}
        <span aria-hidden className={cn("relative h-[3px] w-60 overflow-hidden rounded-full", dark ? "bg-white/20" : "bg-line-strong")}>
          <span className="bg-arch absolute inset-y-0 rounded-full" style={{ width: `${(at.w / at.all) * 100}%`, left: `${(at.x / at.all) * 100}%` }} />
        </span>
        {button(1, "다음 사진", "M9 5l7 7-7 7", at.x > at.all - at.w - 8)}
      </div>
    </div>
  );
}
