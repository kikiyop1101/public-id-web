import { type Ink, KIND, noise, TAU, TONE, type Mask, type V } from "../kit";
import { circle, letters, lying, plate, round } from "../letters";

// 친환경 그래픽 노면표시재: 상주자전거박물관 광장에 시공한 계산기 바닥 놀이. 눌리는 차례대로 켜진다(7 × 8 = 5 6).
const KEYS: [string, number, number, number, number][] = [
  ["7", -1.5, -1.75, 0.6, TONE.yellow], ["8", 0, -1.95, 0.6, TONE.yellow], ["9", 1.5, -1.75, 0.6, TONE.yellow],
  ["×", -3.05, -0.55, 0.62, TONE.sky], ["4", -1.75, -0.4, 0.62, TONE.sky], ["5", -0.02, -0.62, 0.6, TONE.sky], ["6", 1.75, -0.4, 0.62, TONE.sky], ["÷", 3.05, -0.55, 0.62, TONE.sky],
  ["=", 0, 0.92, 0.88, TONE.pale], ["1", -1.9, 1.25, 0.66, TONE.lime], ["2", 0, 2.6, 0.68, TONE.lime], ["3", 1.9, 1.25, 0.66, TONE.lime],
  ["+", -2.15, 2.95, 0.7, TONE.violet], ["0", 0, 4.2, 0.74, TONE.violet], ["-", 2.15, 2.95, 0.7, TONE.violet],
];
const PRESS = ["7", "×", "8", "=", "5", "6"];

export function road(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r;
  for (const [k, x, z, R, tone] of KEYS) {
    const at = PRESS.indexOf(k), kind = at < 0 ? 0 : KIND.step, phase = at < 0 ? 0 : at / 6.2, lit = { kind, phase }, b = at < 0 ? 1.05 : 1.35;
    const floor = lying(x, z, 1, 0, 0.02);
    ink.line(circle(R, 56).map(([u, v]) => floor(u, v)), { closed: true, b: 2.4 * b, w: 2.2, tone, order: 0.15, ...lit });
    ink.line(circle(R * 0.93, 52).map(([u, v]) => floor(u, v)), { closed: true, b: 0.9 * b, w: 1.1, tone, order: 0.2, ...lit });
    for (let i = 1; i < (k === "=" ? 3 : 9); i++) ink.line(circle(R * (0.9 - i * 0.1), 40).map(([u, v]) => floor(u, v)), { closed: true, b: 0.42 * b, w: 0.95, tone, order: 0.25 + i * 0.03, ...lit });
    for (let i = 0, p = circle(R * 0.97, 40); i < 40; i++) ink.tri([x, 0.01, z], [x + p[i][0], 0.01, z - p[i][1]], [x + p[(i + 1) % 40][0], 0.01, z - p[(i + 1) % 40][1]], { glow: tone === TONE.pale ? 0.6 : tone === TONE.violet ? 0.5 : 0.34, tone });
    for (let i = 0; i < (k === "=" ? 160 : 900) * R; i++) { const a = r() * TAU, q = Math.sqrt(r()) * R * 0.96; ink.dot([x + Math.cos(a) * q, 0.024, z + Math.sin(a) * q], { tone, s: 0.8 + r() ** 4 * 1.7, b: (0.3 + r() * 0.45) * b, kind: at < 0 ? (r() < 0.1 ? KIND.twinkle : 0) : kind, phase: at < 0 ? r() : phase }); }
    letters(ink, m[k], lying(x, z, R * 1.42, 0, 0.034), k === "=" ? { glow: 0.004, tone: TONE.deep } : { glow: 2.1, tone: TONE.pale });
    // 눌린 글쇠에서 오르는 빛기둥
    if (at >= 0) for (let i = 0; i < 64; i++) { const a = r() * TAU, h = 0.08 + r() ** 2.4 * 0.7, p: V = [x + Math.cos(a) * R, 0.02, z + Math.sin(a) * R]; ink.line([p, [p[0], h * 0.5, p[2]], [p[0], h, p[2]]], { tone: r() < 0.3 ? TONE.pale : tone, b: 1, w: 1, fade: 1, order: 0.5 + r() * 0.4, ...lit }); if (r() < 0.6) ink.dot([p[0], h, p[2]], { s: 1.3, b: 1.6, tone, ...lit }); }
  }
  // 계산기 화면: 답이 적힌 띠
  const top = lying(0, -3.05, 1, 0, 0.02); plate(ink, round(5.4, 0.92, 0.12), top, { tone: TONE.pale, b: 1.1, hatch: 9, dots: 900, glow: 0.035, order: 0.4 });
  letters(ink, m["7 × 8 = 56"], lying(0.75, -3.05, 0.74, 0, 0.034), { glow: 1.6, tone: TONE.pale });
  // 바닥 그래픽 둘레의 벽돌 줄눈
  for (let i = -16; i <= 14; i++) for (let j = -15; j < 15; j++) { const z = 1 + i * 0.5, x = j * 0.92 + (i % 2 ? 0.46 : 0), d = Math.hypot(x, z - 1), f = Math.exp(-Math.max(0, d - 2.6) * 0.34) * (0.55 + 0.6 * noise(x, z)); if (f < 0.1 || z < -3.6) continue; ink.line([[x, 0.012, z], [x + 0.92, 0.012, z]], { b: 0.32 * f, w: 0.95, tone: TONE.soft, order: d / 14 }); ink.line([[x, 0.012, z], [x, 0.012, z + 0.5]], { b: 0.32 * f, w: 0.95, tone: TONE.soft, order: d / 14 }); }
  for (let i = 0; i < 1400; i++) ink.dot([(r() - 0.5) * 8, r() ** 2.4 * 3, -3 + r() * 8], { tone: [TONE.lime, TONE.sky, TONE.yellow, TONE.pale][Math.floor(r() * 4)], s: 0.7 + r() ** 4 * 1.6, b: 0.6, kind: KIND.twinkle, phase: r() });
}
