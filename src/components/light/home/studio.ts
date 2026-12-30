import { type Ink, KIND, type Mask, outline, RIG, TAU, TONE, type V } from "../kit";
import { circle, round, type Sheet, solid } from "../letters";
import { arches, board, card, rows, wide, word } from "../shapes";
import { penguin } from "./pui";

// 디자인 구독: 퍼이 둘레로 구독에 담긴 것(홈페이지, 웹툰, 디자인 시스템)이 떠 있다. 무늬와 글은 우리 브랜드 한 벌에서 가져왔다.
export async function studio(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r; await penguin(ink, [0, 0, 0.5], 3.3, -0.06);
  // 배너: 거리에 붙이는 디자인
  ink.move(RIG.bob, 0.1, () => {
    const at = board([-3.15, 2.15, 0.1], 0.3), w = 1.62, h = 3.5; card(ink, at, w, h, { r: 0.04, glow: 0.2, tone: TONE.teal, edge: TONE.teal, line: 2.2 });
    word(ink, m.logo, at, 0, 1.48, 0.2, { glow: 1.5 }); ["거리에", "붙이는", "디자인"].forEach((t, i) => word(ink, m[t], at, -w / 2 + 0.16 + wide(m[t], 0.36) / 2, 1.06 - i * 0.38, 0.36, { glow: 1.9 }));
    arches(ink, at, 4, 4, w / 4, { x: -w / 2, y: -h / 2, glow: 0.62, line: 1 });
  });
  // 홈페이지 화면
  ink.move(RIG.bob, 0.42, () => {
    const at = board([3.1, 3.05, 0.0], -0.3, 0.02), w = 2.75, h = 1.86; card(ink, at, w, h, { r: 0.09, glow: 0.05, line: 2 });
    for (let i = 0; i < 3; i++) solid(ink, [circle(0.035, 12, -w / 2 + 0.13 + i * 0.11, h / 2 - 0.12)], at, { glow: 1, tone: [TONE.coral, TONE.yellow, TONE.lime][i], z: 0.01 });
    ink.line([at(-w / 2, h / 2 - 0.24), at(w / 2, h / 2 - 0.24)], { b: 1, w: 1.1 }); word(ink, m["홈페이지"], at, -0.72, 0.34, 0.26, { glow: 1.8 }); rows(ink, at, -w / 2 + 0.22, 0.02, 0.95, 3, 0.13, { b: 1 });
    solid(ink, [round(0.62, 0.2, 0.1).map(([x, y]) => [x - 0.84, y - 0.56])], at, { glow: 0.75, tone: TONE.lime, z: 0.01 }); half(ink, at, 0.62, -0.58, 0.62);
  });
  // 웹툰 두 칸
  ink.move(RIG.bob, 0.74, () => {
    const at = board([3.05, 0.98, 0.9], -0.36, -0.04), w = 1.36, h = 0.92; card(ink, at, w * 2 + 0.26, h + 0.52, { r: 0.05, glow: 0.05, edge: TONE.cream, line: 1.8 });
    word(ink, m["웹툰"], at, -w - 0.03 + wide(m["웹툰"], 0.2) / 2, h / 2 + 0.07, 0.2, { glow: 1.6, tone: TONE.cream });
    ["cut1", "cut2"].forEach((k, i) => { const x = (i - 0.5) * (w + 0.08), p = m[k], q: Sheet = (u, v, z = 0) => at(x + u * h, v * h - 0.14, z); ink.line(round(w, h, 0.02, 2).map(([a, b]) => at(a + x, b - 0.14)), { closed: true, b: 1.3, w: 1.2, tone: TONE.cream }); if (p) solid(ink, outline(p, 0.0035), q, { glow: 0.85, tone: TONE.cream, z: 0.012 }); });
  });
  // 색 견본과 표지판
  ink.move(RIG.bob, 0.9, () => { const at = board([-1.55, 4.35, -0.5], 0.14), w = 1.9, h = 0.72; card(ink, at, w, h, { r: 0.05, glow: 0.05, edge: TONE.lime, line: 1.9 }); word(ink, m["2층"], at, -0.68, 0.2, 0.13, { glow: 1.2 }); word(ink, m["디자인실"], at, -w / 2 + 0.16 + wide(m["디자인실"], 0.3) / 2, -0.12, 0.3, { glow: 1.8 }); });
  [TONE.lime, TONE.leaf, TONE.teal, TONE.yellow, TONE.pale].forEach((t, i) => ink.move(RIG.bob, 0.2 + i * 0.13, () => { const at = board([-2.35 + i * 0.62, 0.5 + (i % 2) * 0.16, 2.15], 0.1 - i * 0.05, 0.3); card(ink, at, 0.5, 0.66, { r: 0.05, glow: 0.05, tone: t, edge: t, line: 1.4 }); solid(ink, [round(0.4, 0.36, 0.03).map(([x, y]) => [x, y + 0.1])], at, { glow: t === TONE.pale ? 0.55 : 0.85, tone: t, z: 0.012 }); }));
  // 퍼이에게서 종이로 이어지는 빛의 획
  for (let i = 0; i < 9; i++) { const a = -2.7 + (i / 8) * 2.3, R = 2.5 + (i % 3) * 0.35, p: V[] = Array.from({ length: 34 }, (_, k) => { const t = k / 33, q = a + t * 1.5; return [Math.sin(q) * R * (0.6 + t * 0.6), 1.2 + t * 2.6 + Math.sin(t * 6 + i) * 0.18, -0.5 + Math.cos(q) * R * 0.45] as V; }); ink.line(p, { b: 0.9, w: 1.1, tone: [TONE.lime, TONE.teal, TONE.pale][i % 3], kind: KIND.flow, phase: i / 9, taper: 1, order: 0.5 }); }
  for (let i = 0; i < 1300; i++) { const a = r() * TAU, R = 1.4 + r() * 2.6; ink.dot([Math.cos(a) * R, r() ** 1.6 * 5, 0.2 + Math.sin(a) * R * 0.5], { s: 0.7 + r() ** 4 * 1.7, b: 0.6, tone: [TONE.lime, TONE.teal, TONE.pale, TONE.yellow][Math.floor(r() * 4)], kind: KIND.twinkle, phase: r() }); }
}
/** 화면 속 작은 아치 그림(우리 홈 첫 화면) */
function half(ink: Ink, at: Sheet, x: number, y: number, R: number) {
  for (let i = 0; i < 9; i++) { const q = R * (0.72 + i * 0.035); ink.line(Array.from({ length: 33 }, (_, k) => at(x + Math.cos((k / 32) * Math.PI) * q, y + Math.sin((k / 32) * Math.PI) * q, 0.012)), { b: 1.3, w: 1.3, tone: i < 3 ? TONE.teal : i < 6 ? TONE.leaf : TONE.lime, order: 0.7 }); }
}
