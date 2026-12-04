"use client";

import { useEffect, useState } from "react";
import LiteYouTube from "@/components/LiteYouTube";
import { cn } from "@/lib/cn";
import { VIDEO_CATEGORIES, isLive, type Video, type VideoCategory } from "@/lib/videos";

type Tab = "롱폼 설명영상" | "쇼츠 전체" | VideoCategory;
const TABS: Tab[] = ["롱폼 설명영상", "쇼츠 전체", ...VIDEO_CATEGORIES];

function matches(v: Video, t: Tab): boolean {
  if (t === "롱폼 설명영상") return v.kind === "long";
  if (t === "쇼츠 전체") return v.kind === "short";
  return v.category === t;
}

// 한 번에 보이는 편수 — 90편·228편을 한꺼번에 깔면 휴대폰 3만 px이 넘었다(2026-12-04 홈페이지 전체 정리).
const STEP = 12;

// 탭 상태는 URL 해시(#쇼츠 전체)에 남겨 공유·뒤로가기가 통하게 한다. 기본 탭 = 롱폼(체류 효과 최대).
export default function VideoGrid({ videos, builtAt }: { videos: Video[]; builtAt: number }) {
  const [tab, setTab] = useState<Tab>("롱폼 설명영상");
  // 탭마다 처음 12편. 탭을 바꾸면 다시 12편부터(탭 이름을 열쇠로 둔다).
  const [shown, setShown] = useState<{ tab: Tab; n: number }>({ tab: "롱폼 설명영상", n: STEP });
  const limit = shown.tab === tab ? shown.n : STEP;
  // 예약 공개 롱폼은 브라우저 시각 기준으로 자동 노출(서버 빌드 시각에 묶이지 않게 클라이언트에서 판정).
  // 첫 렌더 = 빌드 시각(2026-11-04 성능 H3). 종전엔 0이라 HTML에서 예약분(이미 공개된 것까지)을 모두 숨겼다가
  // 하이드레이션 뒤 한꺼번에 끼워 넣어 목록이 밀렸다(휴대폰 CLS 0.138). 빌드 때 공개된 영상은 지금도 공개 상태다.
  const [now, setNow] = useState(builtAt);

  useEffect(() => {
    const sync = () => {
      const fromHash = decodeURIComponent(window.location.hash.slice(1)) as Tab;
      if (TABS.includes(fromHash)) setTab(fromHash);
    };
    window.addEventListener("hashchange", sync);
    if (window.location.hash) window.dispatchEvent(new Event("hashchange"));
    const id = requestAnimationFrame(() => setNow(Date.now()));
    return () => {
      window.removeEventListener("hashchange", sync);
      cancelAnimationFrame(id);
    };
  }, []);

  const select = (t: Tab) => {
    setTab(t);
    history.replaceState(null, "", t === "롱폼 설명영상" ? location.pathname : `#${t}`);
  };

  // 공개 전 영상은 숨긴다 — 유튜브가 재생을 막아 회색 화면만 뜬다.
  const live = videos.filter((v) => isLive(v, now));
  const list = live.filter((v) => matches(v, tab));

  return (
    <div>
      <div role="tablist" aria-label="영상 분류" className="flex flex-wrap gap-2">
        {TABS.map((t) => {
          const n = live.filter((v) => matches(v, t)).length;
          const active = t === tab;
          return (
            <button
              key={t}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => select(t)}
              className={cn(
                "inline-flex h-10 items-center gap-1.5 rounded-full border px-4 text-sm font-semibold transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2",
                active
                  ? "border-navy bg-navy text-white"
                  : "border-line bg-white/70 text-ink-soft hover:border-teal hover:text-teal-700",
              )}
            >
              {t}
              <span className={cn("font-display text-xs", active ? "text-white/80" : "text-ink-soft")}>{n}</span>
            </button>
          );
        })}
      </div>

      <ul className="mt-8 grid gap-x-6 gap-y-9 sm:grid-cols-2 lg:grid-cols-3">
        {list.slice(0, limit).map((v) => (
          <li key={v.id} className="cv-defer [--cv:300px]">
            <LiteYouTube id={v.id} title={v.title} place="videos" />
            <p className="mt-3 break-keep text-[15px] font-bold leading-snug text-ink">{v.title}</p>
            <p className="mt-1 text-xs font-semibold tracking-normal text-teal-700">
              {v.kind === "long" ? `설명영상 · ${v.series ?? v.category}` : `쇼츠 · ${v.category}`}
            </p>
          </li>
        ))}
      </ul>
      {list.length > limit ? (
        <div className="mt-10 flex justify-center">
          <button
            type="button"
            onClick={() => setShown({ tab, n: limit + STEP })}
            className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-6 text-[15px] font-semibold text-ink transition hover:border-teal hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
          >
            영상 {Math.min(STEP, list.length - limit)}편 더 보기
          </button>
        </div>
      ) : null}
      {tab === "롱폼 설명영상" && (
        <p className="mt-8 text-xs leading-relaxed text-ink-soft">
          시리즈마다 1편(개요)·2편(가격·사례)·3편(화이트보드 3분 정리)·도트 게임판(2분)으로 이어집니다. 예약 공개 영상은 공개 시각에 자동으로 나타납니다.
        </p>
      )}
    </div>
  );
}
