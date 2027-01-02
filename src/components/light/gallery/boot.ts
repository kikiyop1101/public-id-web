import { calmly } from "../../../lib/when-shown";
import { type Light, mount } from "../mount";
import { type HallId, PLANS } from "./plans";
import type { Art, Show } from "./stand";

// 시안 사이트(public-greensign.com) 첫 화면. 리액트 없이 landing_light.py가 지은 HTML에 붙는다.
// 묶기 = 볼트 Agent\관리본부\tools\design-share\hall_build.mjs

const root = document.getElementById("hall")!, one = <T extends HTMLElement>(q: string) => root.querySelector<T>(q)!, all = (q: string) => [...root.querySelectorAll<HTMLElement>(q)];
const { worker, show } = JSON.parse(document.getElementById("hall-data")!.textContent!) as { worker: string; show: Show };
const tabs = all("[data-tab]"), texts = all("[data-say]"), grab = one(".grab"), tag = one(".tag"), stop = one<HTMLButtonElement>(".hold"), order = tabs.map((b) => b.dataset.tab as HallId);
const calm = matchMedia("(prefers-reduced-motion: reduce)").matches;
let now = order[0], auto = !calm, halt = false, light: Light | null = null, pick: ((x: number, y: number) => Art | null) | null = null, art: Art | null = null, grip: { x: number; y: number; far: number } | null = null;

/** 누른 단추의 줄이 9초 동안 차오르고, 다 차면 다음 장면으로 간다 */
const beat = () => tabs.forEach((b) => { const i = b.querySelector("i")!; i.toggleAttribute("data-run", false); void i.offsetWidth; i.toggleAttribute("data-run", auto && !!light && b.dataset.tab === now); });
const say = (id: HallId) => { now = id; tabs.forEach((b) => b.setAttribute("aria-pressed", String(b.dataset.tab === id))); texts.forEach((p) => { p.hidden = p.dataset.say !== id; }); beat(); if (root.dataset.state === "off") spare(); };
const rest = (on: boolean) => { auto = !on; stop.setAttribute("aria-label", on ? "장면 이어 보기" : "장면 멈추기"); stop.toggleAttribute("data-off", on); beat(); };
const hold = () => { light?.hold(halt || !!art); root.toggleAttribute("data-over", !!art); };
const open = (a: Art) => { if (/^https?:/.test(a.url)) window.open(a.url, "_blank", "noopener"); else location.href = a.url; };

/** 3D를 켤 수 없는 기기: 같은 전시를 그림으로 건다 */
function spare() {
  const list = now === "film" ? show.film!.list.slice(0, 6) : show[now].slice(0, 6), { cols, rows, sheet } = show.film ?? { cols: 1, rows: 1, sheet: "" };
  one(".spare").replaceChildren(...list.map((a, i) => {
    const l = document.createElement("a"); l.href = a.url; l.title = a.title; l.setAttribute("aria-label", a.title); if (now === "film") l.target = "_blank"; l.rel = "noopener";
    l.style.cssText = now === "film" ? `background:url(${sheet}) ${((i % cols) / Math.max(1, cols - 1)) * 100}% ${(Math.floor(i / cols) / Math.max(1, rows - 1)) * 100}% / ${cols * 100}% ${rows * 100}%` : `background:url(${a.img}) 50% 0 / cover`; return l;
  })); one(".spare").dataset.kind = now;
}

tabs.forEach((b) => {
  b.addEventListener("click", () => { halt = false; rest(true); art = null; hold(); const id = b.dataset.tab as HallId; light?.go(id); say(id); });
  b.querySelector("i")!.addEventListener("animationend", (e) => { if (e.animationName !== "beat") return; const id = order[(order.indexOf(now) + 1) % order.length]; light?.go(id); say(id); });
});
stop.addEventListener("click", () => { halt = auto; rest(auto); hold(); });

const spot = (e: PointerEvent) => { const b = grab.getBoundingClientRect(); return pick?.(((e.clientX - b.left) / b.width) * 2 - 1, 1 - ((e.clientY - b.top) / b.height) * 2) ?? null; };
function point(e: PointerEvent) {
  const a = spot(e); if (a !== art) { art = a; hold(); if (a) { tag.children[0].textContent = a.kind; tag.children[1].textContent = a.title; } }
  if (a) { const w = tag.offsetWidth, x = e.clientX + 18 + w > innerWidth - 12 ? e.clientX - w - 14 : e.clientX + 18; tag.style.transform = `translate(${Math.max(12, x)}px, ${Math.max(84, e.clientY - 76)}px)`; }
}
grab.addEventListener("pointerdown", (e) => { grip = { x: e.clientX, y: e.clientY, far: 0 }; grab.setPointerCapture(e.pointerId); });
grab.addEventListener("pointermove", (e) => {
  if (!grip) { if (e.pointerType === "mouse") { light?.look((e.clientX / innerWidth) * 2 - 1, (e.clientY / innerHeight) * 2 - 1); point(e); } return; }
  const dx = e.clientX - grip.x, dy = e.clientY - grip.y; grip.far += Math.abs(dx) + Math.abs(dy); if (grip.far < 6) return;
  if (art) { art = null; hold(); } if (auto) rest(true); light?.turn(dx, dy); grip.x = e.clientX; grip.y = e.clientY;
});
grab.addEventListener("pointerup", (e) => { const a = grip && grip.far < 6 ? spot(e) : null; grip = null; if (a) open(a); });
grab.addEventListener("pointercancel", () => { grip = null; });
grab.addEventListener("pointerleave", () => { if (art) { spot(new PointerEvent("pointermove", { clientX: -9999, clientY: -9999 })); art = null; hold(); } });

const ratios = Object.fromEntries(show.draft.map((a, i) => [`p${i}`, { w: a.w, h: a.h, a: new Uint8Array(0) }]));
calmly(() => mount(one<HTMLCanvasElement>("canvas"), {
  plans: PLANS, order, back: "hall", worker: () => new Worker(worker), masks: async () => async (id) => (id === "draft" ? ratios : {}),
  stand: async (s, _small, still) => { const x = await (await import("./stand")).standHall(s, show, still); pick = x.pick; if (new URLSearchParams(location.search).has("bare")) x.group.visible = false; return x; },
  onScene: (id) => { if (id !== now) say(id as HallId); },
  onReady: (l) => { light = l; root.dataset.state = "on"; if (now !== order[0]) l.go(now); beat(); },
  onFail: () => { light = null; pick = null; auto = false; root.dataset.state = "off"; one<HTMLSourceElement>("picture source").srcset = "/assets/light/end-tall.webp"; one<HTMLImageElement>("picture img").src = "/assets/light/end-wide.webp"; beat(); spare(); },
}));
