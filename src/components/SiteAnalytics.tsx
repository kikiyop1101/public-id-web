"use client";

import Script from "next/script";
import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { Analytics } from "@vercel/analytics/next";
import { leadEvent } from "@/lib/lead-event";
import { site } from "@/lib/site";
import { STORE_HOSTS } from "@/lib/store-link";
import { captureUtm, readUtm } from "@/lib/utm";
import { whenShown } from "@/lib/when-shown";

// 체류시간 "시계" (2026-09-08 체류시간 기획안 0주차).
// 1) GA4 — NEXT_PUBLIC_GA_ID(G-XXXX)가 있을 때만 로드. 참여시간·참여율 정본.
// 2) EngagementBeacon — 계정 없이도 도는 자체 시계. 화면이 보이는 동안만 초를 세어
//    30초·60초·180초 문턱을 넘을 때 Vercel Analytics 커스텀 이벤트를 한 번씩 보낸다.
//    → 대시보드에서 engaged_60s / 전체 방문 = "1분 넘게 머문 비율"을 바로 읽는다.
// 3) LeadClicks — 전화·카카오톡·우리회사OS 상담 링크와 판매처(래피드·스마트스토어·쿠팡·가치장터·벤처나라) 구매 단추를 누른 횟수(2026-12-23). 폼 접수만 남고 이것들은 하나도 안 남았다.
const GA_ID = process.env.NEXT_PUBLIC_GA_ID;
// Microsoft Clarity(화면 녹화)는 걷었다(2026-12-23) — 석 달 동안 우리 보고·봇·점검 어디서도 안 읽었고, 휴대폰에서 멈칫만 늘렸다.

const THRESHOLDS = [30, 60, 180] as const;

function EngagementBeacon() {
  useEffect(() => {
    captureUtm(); // 유입 꼬리표 첫 방문 기억(2026-09-27) — 문의 접수 때 leads.utm으로
    let visibleSec = 0;
    let lastTick = performance.now();
    const sent = new Set<number>();
    const path = () => window.location.pathname;

    const tick = () => {
      const now = performance.now();
      if (document.visibilityState === "visible") {
        visibleSec += (now - lastTick) / 1000;
        for (const t of THRESHOLDS) {
          if (visibleSec >= t && !sent.has(t)) {
            sent.add(t);
            track(`engaged_${t}s`, { path: path() });
          }
        }
      }
      lastTick = now;
    };
    const onVis = () => {
      lastTick = performance.now();
    };
    const id = window.setInterval(tick, 5000);
    document.addEventListener("visibilitychange", onVis);
    return () => {
      window.clearInterval(id);
      document.removeEventListener("visibilitychange", onVis);
    };
  }, []);
  return null;
}

function LeadClicks() {
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = e.target instanceof Element ? e.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!a) return;
      const name = a.protocol === "tel:"
        ? "lead_tel"
        : a.href.startsWith(site.kakao)
          ? "lead_kakao"
          : a.pathname === "/contact" && (new URLSearchParams(a.search).get("msg") ?? "").startsWith("[우리회사OS")
            ? "lead_os"
            : STORE_HOSTS.includes(a.hostname)
              ? "lead_store"
              : null;
      if (!name) return;
      const item: Record<string, string> = name === "lead_store" ? { item: new URLSearchParams(a.search).get("utm_content") ?? a.hostname + a.pathname + (new URLSearchParams(a.search).get("itemIdnfNo") ?? "") } : {};
      leadEvent(name, { path: window.location.pathname, utm: readUtm() || "(none)", ...item });
    };
    // 캡처 단계 — 링크 자신의 핸들러가 전파를 끊어도 센다
    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);
  return null;
}

/** GA4 태그(160KB)는 손님이 처음 움직일 때, 가만히 읽으면 열린 지 5초 뒤에 받는다(2027-01-02) — 화면이 뜨는 동안 길을 막지 않게.
 *  5초 안에 손 한 번 대지 않고 나간 방문은 GA4에 안 남고 버셀 집계에는 그대로 남는다. */
const HANDS = ["pointerdown", "keydown", "scroll", "mousemove"] as const;
function useTagTime(): boolean {
  const [go, setGo] = useState(false);
  useEffect(() => {
    const on = () => setGo(true);
    const id = window.setTimeout(on, 5000);
    for (const h of HANDS) addEventListener(h, on, { once: true, passive: true });
    return () => {
      window.clearTimeout(id);
      for (const h of HANDS) removeEventListener(h, on);
    };
  }, []);
  return go;
}

/** 미리 그려 둔 쪽(layout.tsx SPECULATION)은 손님이 정말 열었을 때부터 센다 — 안 연 쪽이 방문으로 잡히지 않게 */
export default function SiteAnalytics() {
  const [shown, setShown] = useState(false);
  useEffect(() => whenShown(() => setShown(true)), []);
  return shown ? <Tags /> : null;
}

function Tags() {
  const tag = useTagTime();
  return (
    <>
      {/* 방문자 측정 — 어느 경로로 들어와 어디서 이탈하는지 실측(2026-08-20 신설). 쿠키 없음. */}
      <Analytics />
      {GA_ID && (
        <>
          {tag && <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />}
          {/* 이 줄은 받아 오는 것이 없어 먼저 둔다 — 태그가 오기 전에 누른 것도 dataLayer에 쌓였다가 함께 간다(2026-12-23, 0~3초 안의 누름이 사라졌다) */}
          <Script id="ga4-init" strategy="afterInteractive">
            {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments);}gtag('js',new Date());gtag('config','${GA_ID}',{anonymize_ip:true});`}
          </Script>
        </>
      )}
      <EngagementBeacon />
      <LeadClicks />
    </>
  );
}
