"use client";

import { useState } from "react";
import Image from "next/image";
import { cn } from "@/lib/cn";

// /design 첫 화면의 정물 — 같은 자리·같은 빛에서 색과 무늬만 다른 네 벌을 겹쳐 두고 바꿔 끼운다(2026-12-23).
// 그림 = Blender 렌더(명함·제안서·탁상 배너·안내판·직물시트·바닥 표시·휴대폰). 퍼블릭아이디 말고 셋은 지어낸 이름(가나다○○)이다.
const SETS = [
  { key: "pi", label: "퍼블릭아이디", color: "#069CBB" },
  { key: "gov", label: "가나다시청", color: "#1D56A6" },
  { key: "eco", label: "가나다숲학교", color: "#2E7D4F" },
  { key: "warm", label: "가나다빵집", color: "#C2571B" },
] as const;

export default function BrandStill() {
  const [on, setOn] = useState(0);
  // 나머지 셋은 단추에 손이 닿을 때 받는다
  const [load, setLoad] = useState(false);
  return (
    <>
      <div className="relative aspect-[6/5] w-full overflow-hidden sm:aspect-[16/9] lg:absolute lg:inset-0 lg:aspect-auto">
        {SETS.map((s, i) =>
          i === 0 || load ? (
            <Image
              key={s.key}
              src={`/design/still-${s.key}.webp`}
              alt={i === on ? `${s.label}의 색과 무늬로 맞춘 명함·제안서·배너·안내판·직물시트·바닥 표시·홈페이지` : ""}
              fill
              priority={i === 0} fetchPriority={i === 0 ? "high" : "auto"}
              sizes="(min-width: 1024px) 100vw, 180vw"
              className={cn(
                "object-cover object-[100%_30%] transition-opacity duration-700 ease-out motion-reduce:transition-none",
                i === on ? "opacity-100" : "opacity-0",
              )}
            />
          ) : null,
        )}
        {/* 글이 놓이는 왼쪽 벽을 종이색으로 밝힌다 */}
        <div aria-hidden className="absolute inset-0 hidden bg-gradient-to-r from-paper via-paper/75 via-40% to-transparent to-60% lg:block" />
      </div>
      <div className="px-5 pb-10 pt-5 sm:px-8 lg:absolute lg:bottom-6 lg:right-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:flex lg:items-center lg:gap-5 lg:p-0">
        <div
          role="group"
          aria-label="색 바꿔 보기"
          className="flex flex-wrap gap-2 lg:rounded-full lg:bg-white lg:p-1.5 lg:shadow-[0_10px_30px_-12px_rgba(22,48,61,.35)]"
          onPointerEnter={() => setLoad(true)}
          onFocus={() => setLoad(true)}
        >
          {SETS.map((s, i) => (
            <button
              key={s.key}
              type="button"
              aria-pressed={i === on}
              onClick={() => {
                setLoad(true);
                setOn(i);
              }}
              className={cn(
                "inline-flex h-11 items-center gap-2 rounded-full px-4 text-sm font-semibold transition",
                i === on ? "bg-navy text-white" : "bg-white text-ink hover:bg-cloud",
              )}
            >
              <span aria-hidden className="h-3.5 w-3.5 rounded-full ring-2 ring-white" style={{ background: s.color }} />
              {s.label}
            </button>
          ))}
        </div>
        <p className="mt-3 text-sm text-ink-soft lg:order-first lg:mt-0 lg:text-ink">가나다○○은 보여 드리려고 지은 이름입니다</p>
      </div>
    </>
  );
}
