import type { Mask } from "./kit";
import type { Extra, Made, Order, Plan, Stage as Lights } from "./stage";

export type Light = {
  go: (id: string) => void; hold: (on: boolean) => void; pass: (p: number) => void;
  turn: (dx: number, dy: number) => void; look: (x: number, y: number) => void; reset: () => void; stage: Lights;
};
type Kit = {
  plans: Record<string, Plan>; order: string[]; back: string; worker: () => Worker;
  masks: () => Promise<(id: string) => Promise<Record<string, Mask>>>;
  /** 배경에 따로 세우는 물건(빛의 아치, 걸린 시안) */
  stand?: (s: Lights, small: boolean, still: boolean) => Promise<Extra>;
  onScene: (id: string) => void; onReady: (l: Light) => void; onFail: () => void;
};

/** 캔버스에 빛의 장면을 켠다. 돌려주는 함수를 부르면 끈다. 주소에 ?scene=road&at=8을 붙이면 그 장면, 그 때에 멈춘다(살펴보기용) */
export function mount(el: HTMLCanvasElement, kit: Kit): () => void {
  const box = el.parentElement!, off: (() => void)[] = []; let stage: Lights | null = null, gone = false, worker: Worker | null = null, seen = true, left = 3; // 남은 준비: 배경, 첫 장면, 셰이더
  const q = new URLSearchParams(location.search), want = q.get("scene"), at = q.get("at"), pass = q.get("pass");
  const still = matchMedia("(prefers-reduced-motion: reduce)").matches, small = matchMedia("(max-width: 760px), (pointer: coarse)").matches, count = small ? 26000 : 64000;
  const quit = () => { if (gone) return; gone = true; off.forEach((f) => f()); worker?.terminate(); stage?.dispose(); };
  // 실패하면 먼저 끄고 알린다 — 남은 준비가 뒤늦게 '켜짐'으로 되돌리지 않게
  const fail = () => { if (gone) return; quit(); kit.onFail(); };
  const lost = () => fail(); el.addEventListener("webglcontextlost", lost); off.push(() => el.removeEventListener("webglcontextlost", lost));
  const run = () => { if (!stage || left) return; if (seen && !document.hidden) stage.play(); else stage.stop(); };
  (async () => {
    if (typeof WebGL2RenderingContext === "undefined") return fail();
    const { Stage } = await import("./stage"); if (gone) return;
    const s = stage = new Stage(el, kit.plans, small, still, count); if (at) s.frozen = Number(at); if (pass) s.pass = Number(pass);
    s.onShow = kit.onScene; s.onSlow = fail;
    const io = new IntersectionObserver(([e]) => { seen = e.isIntersecting; run(); }); io.observe(box); off.push(() => io.disconnect());
    const fit = new ResizeObserver(() => s.size(box.clientWidth, box.clientHeight)); fit.observe(box); off.push(() => fit.disconnect());
    document.addEventListener("visibilitychange", run); off.push(() => document.removeEventListener("visibilitychange", run));
    const light: Light = {
      stage: s, go: (id) => { s.drag = { x: 0, y: 0 }; s.go(id); }, hold: (on) => { s.held = on; }, pass: (p) => { s.pass = p; },
      turn: (dx, dy) => { s.drag = { x: Math.max(-0.6, Math.min(0.6, s.drag.x - dx * 0.0032)), y: Math.max(-0.12, Math.min(0.32, s.drag.y + dy * 0.0022)) }; s.nudge(); },
      look: (x, y) => { s.mouse = { x: -x, y }; }, reset: () => { s.drag = { x: 0, y: 0 }; },
    };
    const extra = await kit.stand?.(s, small, still); if (gone) { extra?.dispose(); return; } if (extra) s.stand(extra);
    worker = kit.worker();
    const first = want && want in kit.plans ? want : kit.order[0], rest = kit.order.filter((x) => x !== first);
    worker.onerror = (e) => { console.warn(e.message); if (left) fail(); };
    worker.onmessage = ({ data }: MessageEvent<Made | { id: string; failed: true }>) => { if (gone) return; if ("failed" in data) { if (data.id === kit.back || data.id === first) fail(); return; } s.add(data); if (left > 1 && --left === 1) s.warm().then(() => { if (gone) return; left = 0; kit.onReady(light); run(); }); };
    const masks = await kit.masks(); if (gone) return;
    const ask = async (id: string) => { const m = await masks(id); if (!gone) worker!.postMessage({ id, dots: id === kit.back ? 0 : count, masks: m } satisfies Order); };
    for (const id of [kit.back, first, ...rest]) await ask(id);
    if (q.has("scene")) Object.assign(window, { light });
  })().catch((e) => { console.warn(e); fail(); });
  return quit;
}
