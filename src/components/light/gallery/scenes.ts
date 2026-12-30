import { type Ink, KIND, lerp, type Mask, RIG, TAU, TONE, type V } from "../kit";
import { circle, round, solid } from "../letters";
import { board } from "../shapes";
import { hang, LONG, REEL, reel, ROLL, roll } from "./size";

const W = 7.9, UP = 2.7;
/** 전시장의 아치 한 켤레 위의 자리. t = 왼쪽 발에서 오른쪽 발까지 0~1 */
const rib = (t: number, z: number, k = 1): V => { const len = UP * 2 + Math.PI * W, s = t * len; if (s < UP) return [-W * k, s, z]; if (s > len - UP) return [W * k, len - s, z]; const a = Math.PI - (s - UP) / W; return [Math.cos(a) * W * k, UP + Math.sin(a) * W * k, z]; };
const bow = (t: number) => (t < 0.33 ? TONE.lime : t < 0.6 ? TONE.leaf : TONE.teal);

/** 배경: 아치가 이어지는 긴 전시장. 끝에 우리 다리 모양의 빛이 서 있다 */
export function hall(ink: Ink) {
  const r = ink.r, n = 21;
  for (let i = 0; i < n; i++) {
    const z = 7 - i * 3.6, b = 0.95 * Math.exp(-i * 0.05), lit = i % 3 === 1;
    for (const [k, d, q] of [[1, 0, 1], [1.045, 0, 0.55], [1, -0.5, 0.45]] as const) for (let j = 0; j < 3; j++) ink.line(Array.from({ length: 23 }, (_, m) => rib((j + m / 22) / 3, z + d, k)), { b: b * q * (lit ? 1.25 : 0.7), w: lit ? 1.7 : 1.1, tone: lit ? [TONE.lime, TONE.leaf, TONE.teal][j] : TONE.soft, kind: lit && !d && k === 1 ? KIND.flow : 0, phase: i / n + j * 0.1 });
    for (const s of [-1, 1]) { ink.dot([s * (W - 0.25), 0.2, z], { s: 9, b: 1.6 * b, tone: TONE.cream }); ink.dot([s * (W - 0.25), 0.2, z], { s: 46, b: 0.08, tone: TONE.cream }); }
    if (i < 14) for (let q = 0; q < 70; q++) { const t = r(), p = rib(t, z + (r() - 0.5) * 0.7, 0.985); ink.dot(p, { s: 0.7 + r() ** 4 * 1.5, b: 0.55 * b, tone: lit ? bow(t) : TONE.soft, kind: KIND.twinkle, phase: r() }); }
  }
  for (const t of [0.13, 0.24, 0.38, 0.5, 0.62, 0.76, 0.87]) ink.line(Array.from({ length: 40 }, (_, k) => rib(t, 8 - k * 2)), { b: 0.34, w: 1, tone: TONE.soft });
  // 바닥: 긴 널과 엇갈린 이음매
  for (let i = -9; i <= 9; i++) ink.line(Array.from({ length: 36 }, (_, k) => [i * 0.86, 0.012, 9 - k * 2.2] as V), { b: 0.24, w: 0.95, tone: TONE.soft });
  for (let i = -9; i < 9; i++) for (let z = 8 - ((i * 7) % 5) * 0.9; z > -40; z -= 4.6) ink.line([[i * 0.86, 0.012, z], [(i + 1) * 0.86, 0.012, z]], { b: 0.2, w: 0.95, tone: TONE.soft });
  // 전시장 끝의 다리
  for (let q = 0; q < 9; q++) { const R = 4.1 + q * 0.17; for (let j = 0; j < 3; j++) ink.line(Array.from({ length: 21 }, (_, k) => { const a = Math.PI * (1 - (j + k / 20) / 3); return [Math.cos(a) * R, Math.sin(a) * R, -67] as V; }), { b: 1.5, w: 2, tone: [TONE.lime, TONE.leaf, TONE.teal][j] }); }
  ink.dot([0, 2.4, -66], { s: 300, b: 0.14, tone: TONE.pale });
  // 조명 레일
  for (const z of [0.6, -3.2]) { for (const d of [0, 0.12]) ink.line([[-6.4, 9.35, z + d], [6.4, 9.35, z + d]], { b: 0.7, w: 1.3, tone: TONE.pale }); for (let x = -6; x <= 6; x += 1.5) { ink.line([[x, 9.35, z], [x, 9.05, z + 0.12]], { b: 0.8, w: 2.2, tone: TONE.pale }); ink.dot([x, 9.0, z + 0.14], { s: 6, b: 2, tone: TONE.cream }); } }
  for (let i = 0; i < 1100; i++) ink.dot([(r() - 0.5) * 15, r() * 9, lerp(6, -26, r())], { s: 0.6 + r() ** 5 * 1.7, b: 0.22 + r() * 0.35, tone: r() < 0.2 ? TONE.lime : TONE.pale, kind: KIND.twinkle, phase: r() });
}

/** 걸린 시안: 그림마다 빛의 테두리, 천장에서 내려온 줄, 비추는 빛 */
export function draft(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r, f = hang(Object.keys(m).map((k) => m[k].w / m[k].h));
  f.forEach(({ at, yaw, pitch, w, h, phase }, i) => ink.move(RIG.bob, phase, () => {
    const p = board(at, yaw, pitch), e = round(w, h, 0.05, 4), tone = [TONE.pale, TONE.lime, TONE.teal, TONE.leaf][i % 4];
    ink.line(e.map((q) => p(...q, 0.015)), { closed: true, b: 2.1, w: 1.9, tone, order: 0.15 + i * 0.05 }); ink.line(e.map((q) => p(...q, -0.12)), { closed: true, b: 0.9, w: 1.1, tone, order: 0.15 + i * 0.05 });
    for (let k = 0; k < e.length; k += 5) ink.line([p(...e[k], 0.015), p(...e[k], -0.12)], { b: 0.8, w: 1, tone });
    for (const s of [-1, 1]) { const a = p(s * w * 0.36, h / 2, -0.05); ink.line([a, [a[0], 9.3, a[2]]], { b: 0.55, w: 1, tone: TONE.pale, kind: KIND.flow, phase: r(), order: 0.05 }); ink.dot(a, { s: 4, b: 1.6, tone: TONE.pale }); }
    const n = Math.round((w + h) * 700); for (let k = 0; k < n; k++) { const t = (r() * 2 - 1) * 0.5, o = r() ** 3 * 0.34, side = r() < 0.5 ? -1 : 1, flat = r() < w / (w + h), x = flat ? t * w : (side * w) / 2, y = flat ? (side * h) / 2 : t * h; ink.dot(p(x * (1 + o / w), y * (1 + o / h), (r() - 0.6) * 0.3), { s: 0.5 + r() ** 4 * 1.7, b: 0.35 + r() * 0.8, tone: r() < 0.6 ? tone : TONE.pale, kind: r() < 0.3 ? KIND.twinkle : 0, phase: r() }); }
    // 위에서 비추는 빛의 결
    const lamp: V = [at[0] * 0.8, 9.0, at[2] + 2.4]; for (let k = 0; k < 420; k++) { const t = r() ** 0.7, a = p((r() - 0.5) * w * 0.96, h * (0.5 - r() * 0.5), 0.06); ink.dot([lerp(lamp[0], a[0], t), lerp(lamp[1], a[1], t), lerp(lamp[2], a[2], t)], { s: 0.6 + r() ** 4, b: 0.2 * (1 - t * 0.6), tone: TONE.cream, kind: KIND.twinkle, phase: r() }); }
  }));
}

/** 영상 필름: 구멍 뚫린 띠가 기둥을 감아 오르며 돈다 */
export function film(ink: Ink) {
  const r = ink.r, { n, h, pic } = REEL, edge = (v: number, o: object) => { for (let i = 0; i < n; i++) ink.line(Array.from({ length: 9 }, (_, k) => reel(i + k / 8, v)), { order: (i / n) * 0.9, ...o }); };
  ink.move(RIG.orbit, 0, () => {
    for (const s of [-1, 1]) { edge(s * h * 0.5, { b: 2, w: 1.9, tone: TONE.sky }); edge(s * (pic * 0.5 + 0.03), { b: 0.9, w: 1.1, tone: TONE.pale }); for (let i = 0; i < n * 9; i++) { const u = (i + 0.5) / 9, a = 0.034, v = s * (h * 0.5 + pic * 0.5) * 0.5, b = 0.052; ink.line([reel(u - a, v - b), reel(u + a, v - b), reel(u + a, v + b), reel(u - a, v + b)], { closed: true, b: 1.15, w: 1.1, tone: TONE.pale, order: (i / n / 9) * 0.9 }); } }
    for (let i = 0; i <= n; i++) ink.line([reel(i, -pic / 2), reel(i, pic / 2)], { b: 1, w: 1.2, tone: TONE.pale, order: (i / n) * 0.9 });
    for (let i = 0; i < 15000; i++) { const u = r() * n, s = r() < 0.5 ? -1 : 1; ink.dot(reel(u, s * (h * 0.5 + r() ** 3 * 0.3), (r() - 0.5) * 0.3), { s: 0.5 + r() ** 4 * 1.6, b: 0.3 + r() * 0.7, tone: r() < 0.55 ? TONE.sky : r() < 0.6 ? TONE.teal : TONE.pale, kind: r() < 0.3 ? KIND.twinkle : 0, phase: r() }); }
    // 가운데 빛기둥과 위아래 릴
    for (const y of [0.05, 7.55]) for (const R of [0.5, 1.55, 1.62]) ink.line(circle(R, 48).map(([x, z]) => [REEL.x + x, y, REEL.z + z] as V), { closed: true, b: 1.3, w: 1.5, tone: TONE.pale });
    for (const y of [0.05, 7.55]) for (let k = 0; k < 5; k++) { const a = (k / 5) * TAU; ink.line(circle(0.36, 26, Math.cos(a) * 1.03, Math.sin(a) * 1.03).map(([x, z]) => [REEL.x + x, y, REEL.z + z] as V), { closed: true, b: 1.1, w: 1.2, tone: TONE.sky }); }
    for (let k = 0; k < 14; k++) { const a = (k / 14) * TAU; ink.line(Array.from({ length: 12 }, (_, j) => [REEL.x + Math.cos(a) * 0.5, lerp(0.05, 7.55, j / 11), REEL.z + Math.sin(a) * 0.5] as V), { b: 0.7, w: 1, tone: TONE.sky, kind: KIND.flow, phase: k / 14 }); }
    for (let i = 0; i < 5200; i++) { const a = r() * TAU, R = 0.5 * Math.sqrt(r()); ink.dot([REEL.x + Math.cos(a) * R, r() * 7.5, REEL.z + Math.sin(a) * R], { s: 0.6 + r() ** 4 * 1.8, b: 0.5 + r() * 0.6, tone: r() < 0.5 ? TONE.pale : TONE.sky, kind: KIND.twinkle, phase: r() }); }
  });
}

/** 웹툰: 두루마리 셋이 위에서 흘러내려 바닥에 펴진다. 곁에 말풍선이 떠오른다 */
export function toon(ink: Ink) {
  const r = ink.r, tones = [TONE.coral, TONE.yellow, TONE.teal];
  ROLL.set.forEach((q, i) => {
    for (const s of [-1, 1]) for (const [o, b, w] of [[0, 2.1, 1.9], [-0.07, 0.8, 1]] as const) for (let k = 0; k < 6; k++) ink.line(Array.from({ length: 15 }, (_, j) => roll(i, s * ROLL.w * 0.5, ((k + j / 14) / 6) * LONG, -o)), { b, w, tone: tones[i], order: (k / 6) * 0.8 });
    ink.line([roll(i, -ROLL.w / 2, LONG), roll(i, ROLL.w / 2, LONG)], { b: 2, w: 1.8, tone: tones[i], order: 0.9 });
    // 위의 심
    const a = roll(i, -ROLL.w * 0.58, 0), b = roll(i, ROLL.w * 0.58, 0); for (let k = 0; k < 10; k++) { const t = (k / 10) * TAU, d: V = [Math.sin(q.yaw) * Math.cos(t) * 0.16, Math.sin(t) * 0.16 + 0.08, Math.cos(q.yaw) * Math.cos(t) * 0.16]; ink.line([[a[0] + d[0], a[1] + d[1], a[2] + d[2]], [b[0] + d[0], b[1] + d[1], b[2] + d[2]]], { b: 1.1, w: 1.2, tone: TONE.pale }); }
    for (const p of [a, b]) ink.line([[p[0], p[1] + 0.2, p[2]], [p[0], 9.3, p[2]]], { b: 0.5, w: 1, tone: TONE.pale });
    for (let k = 0; k < 7200; k++) { const s = r() < 0.5 ? -1 : 1, x = s * (ROLL.w * 0.5 + r() ** 3 * 0.3), t = r() * LONG; ink.dot(roll(i, x, t, (r() - 0.4) * 0.16), { s: 0.5 + r() ** 4 * 1.6, b: 0.3 + r() * 0.7, tone: r() < 0.6 ? tones[i] : TONE.pale, kind: r() < 0.3 ? KIND.twinkle : 0, phase: r() }); }
  });
  // 말풍선
  ([[-4.85, 6.1, -1.2, 0.56, TONE.coral], [-5.0, 3.3, -0.6, 0.42, TONE.lime], [4.95, 6.5, -1.2, 0.46, TONE.yellow], [4.95, 4.1, -0.6, 0.58, TONE.teal]] as const).forEach(([x, y, z, s, tone], i) => ink.move(RIG.bob, i * 0.23, () => {
    const at = board([x, y, z], -x * 0.06), p = circle(1, 44).map(([a, b]) => [a * s * 1.3, b * s * 0.86] as [number, number]), tail: [number, number][] = [[s * 0.35, -s * 0.8], [s * 0.72, -s * 1.28], [s * 0.72, -s * 0.7]];
    ink.line(p.filter(([a, b]) => !(b < 0 && a > s * 0.36 && a < s * 0.71)).map((q) => at(...q)).concat(), { b: 1.9, w: 1.7, tone }); ink.line(tail.map((q) => at(...q)), { b: 1.9, w: 1.7, tone });
    for (let k = -1; k <= 1; k++) solid(ink, [circle(s * 0.11, 14, k * s * 0.42, 0)], at, { glow: 1.1, tone });
  }));
}
