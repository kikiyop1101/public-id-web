"use client";

import Link from "@/components/Link";
import { useCallback, useEffect, useRef, useState } from "react";
import { calmly } from "@/lib/when-shown";
import { mount, type Light } from "../mount";
import css from "./hero.module.css";
import { masksOf } from "./masks";
import { PLANS, type SceneId } from "./plans";

type Scene = { id: SceneId; tab: string; name: string; line: string; href: string };
/** 순서 = 대표 확정 12-27(주력 넷 → 거기서 나온 안전시설 → 우리회사OS). 글은 장면에 실제로 보이는 것을 말한다 */
const SCENES: Scene[] = [
  { id: "road", tab: "노면표시재", name: "친환경 그래픽 노면표시재", line: "광장과 통학로 바닥에 붙이는 그래픽입니다. 앞에 보이는 것은 상주자전거박물관의 계산기 바닥 놀이입니다.", href: "/products#roadmark" },
  { id: "fabric", tab: "직물시트", name: "친환경 그래픽 직물시트", line: "기둥과 벽을 감싸는 원단 시트입니다. 왼쪽 기둥은 오송역에 시공한 역 이름입니다.", href: "/products#fabric" },
  { id: "studio", tab: "디자인 구독", name: "디자인 구독", line: "홈페이지와 마스코트, 매월 웹툰과 디자인 시스템을 해마다 이어 갑니다. 가운데 펭귄이 우리 마스코트 퍼이입니다.", href: "/subscribe" },
  { id: "goods", tab: "홍보판촉물", name: "친환경 홍보판촉물", line: "듀폰 타이벡으로 만든 손가방과 탁상용 배너, 컵받침입니다. 캠페인과 브랜드에 맞춰 기획하고 제작합니다.", href: "/products#promo" },
  { id: "safety", tab: "안전시설", name: "안전시설과 노란발자국", line: "아이들이 차도에서 한 걸음 물러서 기다리게 합니다. 디자인하고 시공하며, 구독하시면 1년 동안 관리합니다.", href: "/safety-map" },
  { id: "os", tab: "우리회사OS", name: "우리회사OS", line: "견적부터 명세서, 계약서 확인, 수금까지 회사 일을 우리 회사 방식대로 AI에 맡깁니다.", href: "/os" },
];
const ORDER = SCENES.map((s) => s.id);

/**
 * 홈 첫 화면. 찍어 둔 그림(LCP)이 먼저 뜨고, 3D가 준비되면 그 위로 스며든다.
 * 장면은 9초마다 넘어가고 누르거나 끌면 그 장면에 머문다. 내리면(--p 0→1) 아치 속으로 들어간다.
 * WebGL이 없으면 같은 자리에서 그림이 시공 영상으로 바뀌고, 움직임 줄이기면 붙잡지 않고 두 칸으로 편다.
 */
export default function LightHero({ news, count }: { news: { slug: string; title: string } | null; count: { clients: number; projects: number; public: number } }) {
  const [id, setId] = useState<SceneId>(ORDER[0]), [auto, setAuto] = useState(true), [state, setState] = useState<"wait" | "on" | "off">("wait");
  const root = useRef<HTMLElement>(null), canvas = useRef<HTMLCanvasElement>(null), light = useRef<Light>(null), grip = useRef<{ x: number; y: number } | null>(null), picked = useRef<SceneId | null>(null), now = SCENES.find((s) => s.id === id)!;

  // 3D는 첫 화면이 다 뜨고 한가해진 뒤, 손님이 정말 열었을 때 켠다(2027-01-02) — 글·사진과 길을 다투지 않게. 그동안은 찍어 둔 그림이 선다
  useEffect(() => calmly(() => mount(canvas.current!, {
    plans: PLANS, order: ORDER, back: "plaza", masks: masksOf,
    worker: () => new Worker(new URL("./worker.ts", import.meta.url), { type: "module" }),
    stand: async (...a) => (await import("./stand")).standGate(...a),
    // 3D가 준비되기 전에 고른 장면은 준비되면 그리로 간다
    onScene: (x) => setId(light.current ? (x as SceneId) : (picked.current ?? (x as SceneId))), onReady: (l) => { light.current = l; setState("on"); if (picked.current) l.go(picked.current); }, onFail: () => { light.current = null; setId(ORDER[0]); setState("off"); },
  })), []);

  // 내린 만큼(0~1)을 화면과 카메라에 함께 준다
  useEffect(() => {
    const el = root.current!; let ask = 0;
    const read = () => { ask = 0; const r = el.getBoundingClientRect(), room = r.height - innerHeight, p = room > 40 ? Math.min(1, Math.max(0, -r.top / room)) : 0; el.style.setProperty("--p", p.toFixed(4)); el.toggleAttribute("data-in", p > 0.5); document.body.toggleAttribute("data-first", p < 0.45 && r.bottom > 0); if (!matchMedia("(prefers-reduced-motion: reduce)").matches) light.current?.pass(Math.min(1, p / 0.72)); };
    const on = () => { ask ||= requestAnimationFrame(read); };
    read(); addEventListener("scroll", on, { passive: true }); addEventListener("resize", on); return () => { document.body.removeAttribute("data-first"); cancelAnimationFrame(ask); removeEventListener("scroll", on); removeEventListener("resize", on); };
  }, [state]);

  const go = useCallback((to: SceneId) => { setId(to); light.current?.go(to); }, []);
  const pick = (to: SceneId) => { picked.current = to; setAuto(false); light.current?.hold(false); go(to); };

  return (
    <section ref={root} className={css.hero} data-over="dark" data-state={state}>
      <div className={css.stick}>
        <div className={css.scene}>
          <picture>
            <source media="(max-aspect-ratio: 17/20)" srcSet="/light/first-tall.webp" />
            {/* 화면 비율마다 다른 그림을 고르고, 3D와 겹치게 자른다 */}
            <img src="/light/first-wide-2.webp" alt="밤의 광장에 빛으로 선 다리 모양 아치. 아치 안으로 노면표시재를 두드려 붙이는 실제 시공 영상이 보이고, 앞 바닥에는 계산기 바닥 놀이가 켜져 있다" fetchPriority="high" />
          </picture>
          {state !== "off" && <div className={css.live}><canvas ref={canvas} aria-hidden /></div>}
          {/* 3D를 켤 수 없을 때, 내리면 드러나는 시공 현장 */}
          <div className={css.spare} aria-hidden />
        </div>
        <div
          className={css.grab}
          onPointerDown={(e) => { grip.current = { x: e.clientX, y: e.clientY }; e.currentTarget.setPointerCapture(e.pointerId); }}
          onPointerMove={(e) => {
            const g = grip.current;
            if (!g) { if (e.pointerType === "mouse") light.current?.look((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); return; }
            const dx = e.clientX - g.x, dy = e.clientY - g.y; if (Math.abs(dx) + Math.abs(dy) < 2) return;
            setAuto(false); light.current?.turn(dx, dy); grip.current = { x: e.clientX, y: e.clientY };
          }}
          onPointerUp={() => { grip.current = null; }} onPointerCancel={() => { grip.current = null; }}
        />
        <div className={css.say}>
          {news && (
            <Link href={`/news/${news.slug}`} className={css.news}><b>새 소식</b><span>{news.title}</span></Link>
          )}
          <h1><span>일상과 안전을 잇는</span> <span>디자인 다리를 놓습니다.</span></h1>
          <div className={css.now}>
            <p key={id} aria-live={auto ? "off" : "polite"}><Link href={now.href}>{now.name}</Link><span>{now.line}</span></p>
          </div>
          <div className={css.acts}>
            <Link href="/contact" className={css.main}>상담·견적 문의</Link>
            <Link href="/products" className={css.side}>제품 보기</Link>
            {state === "on" && (
              <button type="button" className={css.hold} aria-label={auto ? "장면 멈추기" : "장면 이어 보기"} onClick={() => { light.current?.hold(auto); setAuto(!auto); }}>
                <svg viewBox="0 0 20 20" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>{auto ? <path d="M7 4.5v11M13 4.5v11" /> : <path d="M6.5 4.5v11l9-5.5z" />}</svg>
              </button>
            )}
          </div>
        </div>
        <div className={css.tabs}>
          <div role="group" aria-label="장면 고르기">
            {SCENES.map((s) => (
              <button key={s.id} type="button" aria-pressed={s.id === id} onClick={() => pick(s.id)}>
                <span>{s.tab}</span>
                <i key={s.id === id ? "on" : "off"} data-run={(s.id === id && auto && state === "on") || undefined} onAnimationEnd={() => go(ORDER[(ORDER.indexOf(id) + 1) % ORDER.length])} />
              </button>
            ))}
          </div>
        </div>
        <div className={css.arrive}>
          <p className={css.big}>화면에서 지은 디자인이<br />실제 거리에 붙습니다.</p>
          <dl>
            <div><dt>2019년부터 함께한 곳</dt><dd>{count.clients}<small>곳</small></dd></div>
            <div><dt>맡아서 마친 일</dt><dd>{count.projects}<small>건</small></dd></div>
            <div><dt>공공기관·지자체의 일</dt><dd>{count.public}<small>%</small></dd></div>
          </dl>
          <p className={css.cap}>영상은 노면표시재 부착과 상주자전거박물관 바닥 놀이 시공 현장입니다.</p>
        </div>
      </div>
    </section>
  );
}
