"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

// 부착 4단계 그림 — 코드로 지은 3D 장면(render/steps.js)을 구워 둔 것. 화면에 들어오면 한 번(4.6초 안쪽) 움직이고
// 끝 장면에 멈춘다. 움직임 줄이기 설정이면 정지 그림만 두고, 누를 때만 움직인다.
export default function StepFigure({ step, alt }: { step: 1 | 2 | 3 | 4; alt: string }) {
  const box = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [near, setNear] = useState(false);
  const [on, setOn] = useState(false);
  const [done, setDone] = useState(true);

  useEffect(() => {
    const el = box.current;
    if (!el) return;
    const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let played = still;
    // 미리 받기는 200px 앞에서, 재생은 실제 화면 기준으로 — rootMargin은 intersectionRatio도 키워 화면 아래에서 먼저 돌아 버린다
    const load = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !still) setNear(true);
      },
      { rootMargin: "200px 0px" },
    );
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.intersectionRatio >= 0.55 && !played) {
          played = true;
          video.current?.play().catch(() => {});
        }
      },
      { threshold: [0, 0.55, 0.9] },
    );
    load.observe(el);
    io.observe(el);
    return () => {
      load.disconnect();
      io.disconnect();
    };
  }, []);

  const replay = () => {
    const v = video.current;
    if (!v) return;
    v.currentTime = 0;
    v.play().catch(() => {});
  };

  return (
    <div ref={box} className="relative aspect-[7/5] overflow-hidden rounded-2xl bg-[#e8eef0]">
      <Image src={`/guide/steps/step-${step}.webp`} alt={alt} fill sizes="(min-width: 1200px) 552px, (min-width: 768px) 46vw, 92vw" className="object-cover" />
      <video
        ref={video}
        src={`/guide/steps/step-${step}.mp4`}
        muted
        playsInline
        preload={near ? "auto" : "none"}
        aria-hidden
        tabIndex={-1}
        onPlaying={() => {
          setOn(true);
          setDone(false);
        }}
        onEnded={() => setDone(true)}
        className={cn("absolute inset-0 h-full w-full object-cover transition-opacity duration-300", on ? "opacity-100" : "opacity-0")}
      />
      <button
        type="button"
        onClick={replay}
        aria-label={`${step}단계 움직임 다시 보기`}
        title="다시 보기"
        className={cn(
          "absolute bottom-3 right-3 grid h-11 w-11 place-items-center rounded-full bg-white/90 text-ink shadow-[0_6px_18px_-8px_rgba(22,48,61,.5)] transition-opacity duration-300 hover:text-teal-700",
          done ? "opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <svg viewBox="0 0 20 20" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="M4 10a6 6 0 1 0 1.9-4.4M4 3.6v3.2h3.2" />
        </svg>
      </button>
    </div>
  );
}
