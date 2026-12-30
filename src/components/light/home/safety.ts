import { type Ink, inside, KIND, lerp, noise, outline, type Mask, TAU, TONE, type V } from "../kit";
import { circle, lying, solid } from "../letters";
import { around } from "../shapes";

// 안전시설: 인도 끝에 멈춤선과 노란발자국(정본 그림 그대로), 양옆에 노란볼라드, 그 앞이 횡단보도.
// 배치 규칙: 발자국은 인도 위에서 발가락이 차도 쪽을 보고, 멈춤선은 점자블록 바로 뒤에 놓이며, 둘 다 횡단보도 폭을 넘지 않는다.
export function safety(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r, curb = 0.3, W = 2.7; // 횡단보도 반폭
  // 차도와 횡단보도의 흰 줄
  for (let i = 0; i < 5; i++) { const z = curb - 0.5 - i * 0.82, d = 0.5; ink.quad([-W, 0.012, z], [W, 0.012, z], [W, 0.012, z - d], [-W, 0.012, z - d], { glow: 0.3, tone: TONE.pale }); ink.line([[-W, 0.02, z], [W, 0.02, z], [W, 0.02, z - d], [-W, 0.02, z - d]], { closed: true, b: 1.7, w: 1.6, order: 0.2 + i * 0.12 }); for (let k = 0; k < 420; k++) ink.dot([lerp(-W, W, r()), 0.022, z - r() * d], { s: 0.8 + r() ** 4 * 1.5, b: 0.4 + r() * 0.5, kind: r() < 0.12 ? KIND.twinkle : 0, phase: r() }); }
  // 경계석
  const y = 0.13; for (const [q, h, b] of [[curb, 0.02, 1.2], [curb, y, 1.9], [curb + 0.24, y, 1.2]] as const) ink.line(Array.from({ length: 41 }, (_, i) => [lerp(-6, 6, i / 40), h, q] as V), { b, w: 1.4, tone: TONE.pale, order: 0.15 });
  ink.quad([-6, 0.02, curb], [6, 0.02, curb], [6, y, curb], [-6, y, curb], { glow: 0.05 }); for (let x = -6; x <= 6; x += 1) ink.line([[x, 0.02, curb], [x, y, curb], [x, y, curb + 0.24]], { b: 0.8, tone: TONE.pale });
  // 점자블록 두 줄: 올록볼록한 점
  for (let i = 0; i < 18; i++) for (let j = 0; j < 2; j++) { const s = (W * 2) / 18, x = -W + i * s, z = curb + 0.3 + j * s; ink.line([[x, y, z], [x + s, y, z], [x + s, y, z + s], [x, y, z + s]], { closed: true, b: 0.5, w: 0.95, tone: TONE.cream, order: 0.3 }); for (let a = 0; a < 4; a++) for (let b = 0; b < 4; b++) ink.dot([x + ((a + 0.5) / 4) * s, y + 0.02, z + ((b + 0.5) / 4) * s], { s: 2.1, b: 0.85, tone: TONE.cream }); }
  // 멈춤선: 정본 그림
  const z1 = curb + 0.3 + (W * 4) / 18 + 0.2, line = m.line, wide = W * 2 - 0.1;
  if (line) { const size = wide / (line.w / line.h), at = lying(0, z1, size, 0, y + 0.006); solid(ink, outline(line, 0.02), at, { glow: 0.95, tone: TONE.yellow }); ink.line([[-wide / 2, y + 0.012, z1 - size / 2], [wide / 2, y + 0.012, z1 - size / 2], [wide / 2, y + 0.012, z1 + size / 2], [-wide / 2, y + 0.012, z1 + size / 2]], { closed: true, b: 2.2, w: 1.8, tone: TONE.yellow, order: 0.4 }); }
  // 노란발자국: 정본 그림의 배치와 모양 그대로
  const feet = m.feet;
  if (feet) {
    const size = (W * 2 - 0.2) / (feet.w / feet.h), at = lying(0, z1 + 0.42 + size / 2, size, 0, y + 0.006), loops = outline(feet, 0.0022);
    solid(ink, loops, at, { glow: 0.95, tone: TONE.yellow }); for (const l of loops) ink.line(l.map(([u, v]) => at(u, v, 0.008)), { closed: true, b: 1.9, w: 1.4, tone: TONE.yellow, order: 0.45 + r() * 0.3 });
    for (const [u, v] of inside(feet, 5.5, r)) { ink.dot(at(u, v, 0.014), { s: 0.9 + r() ** 4 * 1.7, b: 0.7 + r() * 0.5, tone: TONE.yellow, kind: r() < 0.2 ? KIND.twinkle : 0, phase: r() }); if (r() < 0.05) ink.dot(at(u, v, r() ** 2.2 * 1.6), { s: 0.8 + r() ** 3 * 1.5, b: 0.8, tone: TONE.yellow, kind: KIND.twinkle, phase: r() }); }
  }
  // 인도 바닥의 블록 줄눈
  for (let i = 0; i < 17; i++) for (let j = -13; j < 13; j++) { const z = curb + 1.0 + i * 0.42, x = j * 0.84 + (i % 2 ? 0.42 : 0), f = Math.exp(-Math.max(0, Math.hypot(x * 0.8, z - 2.4) - 2) * 0.3) * (0.6 + 0.5 * noise(x, z)); if (f < 0.1) continue; ink.line([[x, y, z], [x + 0.84, y, z]], { b: 0.4 * f, w: 0.95, tone: TONE.soft, order: i / 17 }); ink.line([[x, y, z], [x, y, z + 0.42]], { b: 0.4 * f, w: 0.95, tone: TONE.soft, order: i / 17 }); }
  // 노란볼라드
  for (const s of [-1, 1]) bollard(ink, m, s * (W + 0.62), curb + 0.62, y);
}

/** 노란볼라드: 기존 볼라드에 입힌 노란 옷, 제한속도 표시와 세로글자 */
function bollard(ink: Ink, m: Record<string, Mask>, x: number, z: number, y0: number) {
  const R = 0.36, h = 3.1, n = 36, r = ink.r, P = (a: number, y: number, k = 1): V => [x + Math.sin(a) * R * k, y0 + y, z + Math.cos(a) * R * k], N = (a: number): V => [Math.sin(a), 0, Math.cos(a)];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, b = ((i + 1) / n) * TAU, f = (q: number) => 0.4 + 0.5 * Math.max(0, Math.cos(q - 0.25)); for (const [u, v, k, on] of [[0.36, h - 0.4, 1, 1], [0, 0.36, 1.08, 0], [h - 0.4, h, 1.02, 0]] as const) ink.quad(P(a, u, k), P(b, u, k), P(b, v, k), P(a, v, k), { n: [N(a), N(b), N(b)], glow: on ? f(a) : 0.02, tone: on ? TONE.yellow : TONE.soft }); }
  const ring = (y: number, k: number, b: number, tone: number) => ink.line(Array.from({ length: 48 }, (_, i) => P((i / 48) * TAU, y, k)), { closed: true, b, w: 1.5, tone, n: (i) => N((i / 48) * TAU), shade: 0.6, order: y / h });
  for (const [y, k, b, t] of [[0.02, 1.35, 1.4, TONE.pale], [0.1, 1.35, 1, TONE.pale], [0.36, 1.08, 1.4, TONE.yellow], [h - 0.4, 1.02, 1.8, TONE.yellow], [h - 0.2, 1.02, 1, TONE.pale], [h, 0.9, 1.4, TONE.pale]] as const) ring(y, k, b, t);
  for (const a of [-1.35, 1.65]) ink.line([P(a, 0.36), P(a, h - 0.4)], { b: 1.8, w: 1.6, tone: TONE.yellow, order: 0.4 });
  const at = around(x, z, R, 0.1, y0 + h / 2 + 0.05), c = 0.86, big = circle(0.245, 40), small = circle(0.19, 36);
  solid(ink, [big.map(([u, v]) => [u, v + c])], at, { glow: 1.1, tone: TONE.coral, z: 0.012 }); solid(ink, [small.map(([u, v]) => [u, v + c])], at, { glow: 1.6, tone: TONE.pale, z: 0.02 });
  if (m["30"]) solid(ink, outline(m["30"], 0.006), (u, v, d = 0) => at(u * 0.235, c + v * 0.235, d), { glow: 0.004, tone: TONE.deep, z: 0.028 });
  [..."어린이보호구역"].forEach((t, i) => { if (m[t]) solid(ink, outline(m[t], 0.006), (u, v, d = 0) => at(u * 0.265, 0.44 - i * 0.262 + v * 0.265, d), { glow: 0.004, tone: TONE.deep, z: 0.016 }); });
  for (let i = 0; i < 700; i++) { const a = r() * TAU, y = 0.36 + r() * (h - 0.76); ink.dot(P(a, y, 1.01), { s: 0.7 + r() ** 4 * 1.2, b: 0.7, tone: TONE.yellow, n: N(a) }); }
}
