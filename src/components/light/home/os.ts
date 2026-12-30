import { type Ink, KIND, type Mask, RIG, TAU, TONE, type V } from "../kit";
import { circle, round, type Sheet, solid } from "../letters";
import { board, card, rows, wide, word } from "../shapes";

// 우리회사OS: 가운데 업무 화면에서 할 일이 견적 → 진행 → 완료로 흐르고, 만들어진 서류가 둘레를 돈다.
export function os(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r, at = board([0, 3.0, -0.6], 0, 0.03), w = 5.0, h = 2.95, L = -w / 2, T = h / 2;
  card(ink, at, w, h, { r: 0.12, glow: 0.045, line: 2.3, deep: 0.1 });
  // 왼쪽 메뉴
  solid(ink, [[[L + 0.03, -T + 0.03], [L + 0.92, -T + 0.03], [L + 0.92, T - 0.03], [L + 0.03, T - 0.03]]], at, { glow: 0.1, tone: TONE.teal, z: 0.004 }); ink.line([at(L + 0.92, -T), at(L + 0.92, T)], { b: 0.9, w: 1.1, tone: TONE.teal });
  word(ink, m["우리회사OS"], at, L + 0.47, T - 0.24, 0.135, { glow: 2 });
  for (let i = 0; i < 7; i++) { const y = T - 0.6 - i * 0.29; if (i === 0) solid(ink, [round(0.78, 0.22, 0.05).map(([x, q]) => [x + L + 0.475, q + y])], at, { glow: 0.5, tone: TONE.teal, z: 0.008 }); solid(ink, [circle(0.04, 12, L + 0.18, y)], at, { glow: i ? 0.5 : 1.4, tone: i ? TONE.teal : TONE.pale, z: 0.014 }); ink.line([at(L + 0.3, y), at(L + 0.3 + 0.3 + ((i * 7) % 4) * 0.07, y)], { b: i ? 0.8 : 1.8, w: 1.6, order: 0.4 + i * 0.05 }); }
  // 오늘 할 일 한 줄과 숫자 칸
  word(ink, m["오늘 할 일"], at, L + 1.12 + wide(m["오늘 할 일"], 0.2) / 2, T - 0.27, 0.2, { glow: 1.9 });
  for (let i = 0; i < 4; i++) { const x = L + 1.12 + i * 0.96, p = round(0.88, 0.5, 0.05).map(([a, b]) => at(x + 0.44 + a, T - 0.76 + b, 0.01)); ink.line(p, { closed: true, b: 1, w: 1.1, tone: [TONE.lime, TONE.teal, TONE.yellow, TONE.pale][i], order: 0.5 }); for (let q = 0; q < 7; q++) { const v = 0.06 + 0.26 * Math.abs(Math.sin(q * 1.7 + i * 2.3)); solid(ink, [[[x + 0.12 + q * 0.095, T - 0.95], [x + 0.18 + q * 0.095, T - 0.95], [x + 0.18 + q * 0.095, T - 0.95 + v], [x + 0.12 + q * 0.095, T - 0.95 + v]]], at, { glow: 0.75, tone: [TONE.lime, TONE.teal, TONE.yellow, TONE.pale][i], z: 0.012 }); } }
  // 일의 흐름 세 칸
  const cols: [string, number][] = [["견적", TONE.yellow], ["진행", TONE.teal], ["완료", TONE.lime]];
  cols.forEach(([t, tone], i) => {
    const x = L + 1.12 + i * 1.28, W = 1.18, y = T - 1.28; solid(ink, [circle(0.04, 12, x + 0.06, y)], at, { glow: 1.4, tone, z: 0.012 }); word(ink, m[t], at, x + 0.16 + wide(m[t], 0.15) / 2, y, 0.15, { glow: 1.7 });
    for (let j = 0; j < 3 - (i === 1 ? 1 : 0); j++) { const c = y - 0.35 - j * 0.43; ink.line(round(W, 0.36, 0.04).map(([a, b]) => at(x + W / 2 + a, c + b, 0.012)), { closed: true, b: 1.1, w: 1.15, tone, order: 0.5 + j * 0.1, kind: KIND.step, phase: (i + j * 0.4) / 3.4 }); solid(ink, [round(W, 0.36, 0.04).map(([a, b]) => [x + W / 2 + a, c + b])], at, { glow: 0.1, tone, z: 0.006 }); rows(ink, (a, b) => at(a, b, 0.02), x + 0.1, c + 0.07, W * 0.6, 2, 0.13, { b: 1.4 }); }
    // 칸 사이로 건너가는 빛
    if (i < 2) for (let j = 0; j < 3; j++) { const y0 = y - 0.35 - j * 0.43, p: V[] = Array.from({ length: 16 }, (_, k) => { const q = k / 15; return at(x + W * 0.7 + q * 0.95, y0 + Math.sin(q * Math.PI) * 0.12, 0.05 + Math.sin(q * Math.PI) * 0.22); }); ink.line(p, { b: 1.8, w: 1.5, tone, kind: KIND.flow, phase: (i * 3 + j) / 6, taper: 1, order: 0.7 }); }
  });
  // 화면을 받치는 다리
  ink.line([[-0.75, 0.03, -0.6], [-0.28, 0.03, -0.35], [0.28, 0.03, -0.35], [0.75, 0.03, -0.6], [0.28, 0.03, -0.9], [-0.28, 0.03, -0.9]], { closed: true, b: 1.4, w: 1.5 }); for (const x of [-0.12, 0.12]) ink.line([[x, 0.03, -0.62], [x, 1.52, -0.62]], { b: 1.3, w: 1.5 });
  // 둘레를 도는 서류
  const docs: [string, number][] = [["견적서", TONE.yellow], ["명세서", TONE.pale], ["계약서", TONE.teal], ["가격표", TONE.lime], ["회의록", TONE.pale], ["소개서", TONE.coral]], O: V = [0, 0, 0.4], R = 3.05;
  docs.forEach(([t, tone], i) => ink.move(RIG.orbit, i / 6, () => { const a = (i / 6) * TAU + 0.36, d = board([O[0] + Math.sin(a) * R, 1.12, O[2] + Math.cos(a) * R], a, 0.05); paper(ink, d, m[t], tone); }));
  for (let k = 0; k < 3; k++) ink.line(Array.from({ length: 120 }, (_, i) => { const a = (i / 120) * TAU, q = R + (k - 1) * 0.2; return [O[0] + Math.sin(a) * q, 0.03, O[2] + Math.cos(a) * q] as V; }), { closed: true, b: k === 1 ? 1.5 : 0.6, w: 1.2, tone: k === 1 ? TONE.lime : TONE.teal, kind: KIND.flow, phase: k * 0.21, order: 0.3 });
  for (let i = 0; i < 1500; i++) { const a = r() * TAU, q = R + (r() - 0.5) * 1.6; ink.dot([O[0] + Math.sin(a) * q, r() ** 2 * 3.6, O[2] + Math.cos(a) * q], { s: 0.7 + r() ** 4 * 1.7, b: 0.6, tone: [TONE.lime, TONE.teal, TONE.pale][Math.floor(r() * 3)], kind: KIND.twinkle, phase: r() }); }
}
/** 서류 한 장: 제목, 표, 합계 줄 */
function paper(ink: Ink, at: Sheet, title: Mask | undefined, tone: number) {
  const w = 1.16, h = 1.6; card(ink, at, w, h, { r: 0.03, glow: 0.12, edge: tone, line: 2 }); word(ink, title, at, 0, h / 2 - 0.25, 0.235, { glow: 1.9 });
  ink.line([at(-0.44, h / 2 - 0.44), at(0.44, h / 2 - 0.44)], { b: 1.4, w: 1.4, tone }); for (let i = 0; i < 6; i++) { const y = h / 2 - 0.58 - i * 0.14; ink.line([at(-0.44, y), at(-0.44 + 0.34 + ((i * 5) % 3) * 0.07, y)], { b: 1, w: 1.4 }); ink.line([at(0.22, y), at(0.44, y)], { b: 1, w: 1.4, tone }); ink.line([at(-0.44, y - 0.07), at(0.44, y - 0.07)], { b: 0.3, w: 0.9 }); }
  solid(ink, [round(0.88, 0.15, 0.03).map(([x, y]) => [x, y - h / 2 + 0.15])], at, { glow: 0.6, tone, z: 0.012 });
}
