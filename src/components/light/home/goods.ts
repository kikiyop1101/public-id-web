import { curve, even, type Ink, KIND, lerp, type Mask, noise, norm, sub, TAU, TONE, type V } from "../kit";
import type { Sheet } from "../letters";
import { arches, board, card, wide, word } from "../shapes";

// 친환경 홍보판촉물: 타이벡 손가방(짙은 몸통, 끈으로 여미는 흰 안감, 넓은 손잡이)과 파우치, 탁상용 배너. 실제 납품한 모양을 따랐다.
type Bag = { at: V; yaw: number; w: number; d: number; h: number; tone: number; glow: number };

/** 모서리 둥근 네모를 따라 한 바퀴(0~1) */
const rim = (t: number, a: number, b: number): [number, number] => { const q = t * TAU, c = Math.cos(q), s = Math.sin(q), k = 0.34; return [Math.sign(c) * Math.abs(c) ** k * a, Math.sign(s) * Math.abs(s) ** k * b]; };

function bag(ink: Ink, g: Bag, logo?: Mask) {
  const r = ink.r, C = Math.cos(g.yaw), S = Math.sin(g.yaw), put = (x: number, y: number, z: number): V => [g.at[0] + x * C + z * S, g.at[1] + y, g.at[2] - x * S + z * C], n = 84;
  const crease = (t: number, y: number) => (noise(t * 26, y * 3.4) - 0.5) * 0.05 + (noise(t * 9 + 5, y * 1.6) - 0.5) * 0.07;
  const body = (t: number, k: number): V => { const f = 1 + 0.24 * k, [x, z] = rim(t, (g.w / 2) * f, (g.d / 2) * (1 + 0.12 * k)), q = 1 + crease(t, k * g.h); return put(x * q, 0.03 + k * g.h, z * q); };
  const side = (f: (t: number, k: number) => V, t: number, k: number): V => { const a = f(t - 0.004, k), b = f(t + 0.004, k), u = norm(sub(b, a)); return norm([u[2], 0.05, -u[0]]); };
  const wall = (f: (t: number, k: number) => V, m: number, o: { tone: number; glow: number }) => { for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const a = i / n, b = (i + 1) / n, c = j / m, d = (j + 1) / m, N = (t: number, k: number): V => { const q = side(f, t, k); return [-q[0], q[1], -q[2]]; }; const G = (t: number, k: number) => o.glow * (0.7 + 0.9 * noise(t * 30, k * 7)); ink.tri(f(a, c), f(b, c), f(b, d), { n: [N(a, c), N(b, c), N(b, d)], glow: [G(a, c), G(b, c), G(b, d)], tone: o.tone }); ink.tri(f(a, c), f(b, d), f(a, d), { n: [N(a, c), N(b, d), N(a, d)], glow: [G(a, c), G(b, d), G(a, d)], tone: o.tone }); } };
  const out = (f: (t: number, k: number) => V) => (t: number, k: number): V => { const q = side(f, t, k); return [-q[0], q[1], -q[2]]; }, bn = out(body);
  wall(body, 9, { tone: g.tone, glow: g.glow });
  for (let i = 0; i < 56; i++) { const t = i / 56; ink.line(Array.from({ length: 13 }, (_, k) => body(t, k / 12)), { b: 0.62, w: 1, tone: g.tone, n: (k) => bn(t, k / 12), shade: 0.7, order: 0.25 }); }
  for (const [k, b] of [[0, 1.8], [0.02, 1], [1, 2.3], [0.93, 0.9]] as const) ink.line(Array.from({ length: n }, (_, i) => body(i / n, k)), { closed: true, b, w: 1.6, tone: g.tone, order: 0.2 + k * 0.5 });
  // 바느질 자국
  for (let i = 0; i < 120; i++) ink.line([body(i / 120, 0.955), body((i + 0.55) / 120, 0.955)], { b: 1.3, w: 1.2, tone: TONE.cream, order: 0.6 });
  // 타이벡의 구김: 짧게 꺾이는 결
  for (let i = 0; i < 620; i++) { let t = r(), k = r(); const p: V[] = [body(t, k)], dir = r() * TAU, N = bn(t, k); for (let q = 0; q < 3; q++) { t += Math.cos(dir + (r() - 0.5) * 1.6) * 0.012; k = Math.min(1, Math.max(0, k + Math.sin(dir + (r() - 0.5) * 1.6) * 0.03)); p.push(body(t, k)); } ink.line(p, { b: 0.85, w: 0.95, tone: g.tone, n: N, shade: 0.6, taper: 0.7, order: 0.3 + r() * 0.5 }); }
  for (let i = 0; i < 2600; i++) { const t = r(), k = r(); ink.dot(body(t, k), { s: 0.7 + r() ** 4 * 1.3, b: 0.75, tone: g.tone, n: bn(t, k) }); }
  // 흰 안감: 위로 부풀었다가 끈으로 오므라든다
  const lining = (t: number, k: number): V => { const f = 1.24 * (1 - 0.1 * k - 0.62 * k * k * k), [x, z] = rim(t, (g.w / 2) * f * 0.97, (g.d / 2) * f * 0.93), e = 1 + (noise(t * 34, k * 2.2) - 0.5) * (0.1 + 0.42 * k) + Math.sin(t * TAU * 15) * 0.05 * k; return put(x * e, 0.03 + g.h * 0.96 + k * g.h * 0.42 + (k > 0.9 ? Math.sin(t * TAU * 15) * 0.05 : 0), z * e); }, ln = out(lining);
  wall(lining, 7, { tone: TONE.pale, glow: 0.2 });
  for (let i = 0; i < 72; i++) { const t = i / 72; ink.line(Array.from({ length: 11 }, (_, k) => lining(t, k / 10)), { b: 0.85, w: 1, tone: TONE.pale, n: (k) => ln(t, k / 10), shade: 0.6, order: 0.55 }); }
  ink.line(Array.from({ length: 150 }, (_, i) => lining(i / 150, 1)), { closed: true, b: 2, w: 1.4, order: 0.7 }); ink.line(Array.from({ length: 150 }, (_, i) => lining(i / 150, 0.86)), { closed: true, b: 1.3, w: 1.6, tone: TONE.cream, order: 0.7 });
  for (let i = 0; i < 1500; i++) { const t = r(), k = r(); ink.dot(lining(t, k), { s: 0.7 + r() ** 4 * 1.5, b: 0.85, n: ln(t, k) }); }
  // 여미는 끈과 고리
  const knot = lining(0.27, 0.86), cord = (dx: number, l: number) => { const p = curve([knot, [knot[0] + dx * 0.4, knot[1] - l * 0.35, knot[2] + 0.12], [knot[0] + dx, knot[1] - l, knot[2] + 0.1]], 10); ink.line(p, { b: 2, w: 2, tone: TONE.cream, order: 0.8 }); ink.dot(p[p.length - 1], { s: 7, b: 1.6, tone: TONE.cream }); }; cord(0.08, g.h * 0.36); cord(-0.1, g.h * 0.3);
  // 넓은 손잡이 두 줄
  for (const f of [1, -1]) {
    const x = g.w * 0.36, z = f * (g.d / 2) * 1.12, y = g.h * 0.93, way = even(curve([[-x, y - 0.28, z], [-x, y, z * 1.04], [-x * 1.04, y + g.h * 0.34, z * 1.35], [-x * 0.55, y + g.h * 0.66, z * 1.5], [x * 0.55, y + g.h * 0.66, z * 1.5], [x * 1.04, y + g.h * 0.34, z * 1.35], [x, y, z * 1.04], [x, y - 0.28, z]] as V[], 14), 0.05), W = 0.17;
    const edge = (k: number) => way.map((p, i) => { const a = way[Math.max(0, i - 1)], b = way[Math.min(way.length - 1, i + 1)], u = norm(sub(b, a)); return put(p[0] - u[1] * k * W * 0.5, p[1] + u[0] * k * W * 0.5, p[2]); });
    const A = edge(-1), B = edge(1); for (let i = 0; i < A.length - 1; i++) ink.quad(A[i], A[i + 1], B[i + 1], B[i], { glow: 0.16, tone: TONE.cream });
    for (const k of [-1, -0.5, 0, 0.5, 1]) ink.line(edge(k), { b: Math.abs(k) === 1 ? 1.9 : 0.6, w: Math.abs(k) === 1 ? 1.6 : 1, tone: TONE.cream, order: 0.4 }); for (let i = 0; i < A.length; i += 1) ink.line([A[i], B[i]], { b: 0.4, w: 0.9, tone: TONE.cream });
  }
  // 앞면에 찍은 우리 로고
  if (logo) { const front: Sheet = (u, v, z = 0) => { const k = 0.5 + v / g.h, zz = (g.d / 2) * (1 + 0.12 * k) + 0.05 + z; return put(u, 0.03 + k * g.h, zz); }; word(ink, logo, front, 0, 0.02, (g.w * 0.86) / (logo.w / logo.h), { glow: 2.2, z: 0.02 }); }
}

export function goods(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r;
  bag(ink, { at: [0.15, 0, 0.7], yaw: -0.16, w: 2.1, d: 1.2, h: 2.15, tone: TONE.teal, glow: 0.2 }, m.logo);
  bag(ink, { at: [2.95, 0, 0.1], yaw: -0.5, w: 1.15, d: 0.72, h: 1.2, tone: TONE.lime, glow: 0.2 });
  // 탁상용 배너 두 장: 우리 무늬를 인쇄한 타이벡
  for (const [x, z, yaw, k, t] of [[-2.75, 0.35, 0.34, 1, TONE.leaf], [-1.85, 1.75, 0.2, 0.66, TONE.lime]] as const) {
    const w = 1.2 * k, h = 2.3 * k, at = board([x, h / 2 + 0.1, z], yaw, 0.1); card(ink, at, w, h, { r: 0.03, glow: 0.07, edge: t, line: 2 }); arches(ink, at, 3, 4, w / 3, { x: -w / 2, y: -h / 2, glow: 0.6, line: 1 });
    word(ink, m["친환경"], at, -w / 2 + 0.1 * k + wide(m["친환경"], 0.3 * k) / 2, h / 2 - 0.3 * k, 0.3 * k, { glow: 1.8 }); for (let i = 0; i < 2; i++) ink.line([at(-w / 2 + 0.1 * k, h / 2 - (0.52 + i * 0.09) * k), at(w * (0.28 - i * 0.2), h / 2 - (0.52 + i * 0.09) * k)], { b: 1, w: 1.4 });
    ink.line([at(-w / 2 - 0.05, -h / 2 - 0.04), at(w / 2 + 0.05, -h / 2 - 0.04)], { b: 1.6, w: 2.4, tone: TONE.pale }); ink.line([at(-w / 2 - 0.05, h / 2 + 0.03), at(w / 2 + 0.05, h / 2 + 0.03)], { b: 1.6, w: 2.4, tone: TONE.pale });
  }
  // 컵받침 세 장
  for (const [x, z, t] of [[1.75, 2.2, TONE.lime], [2.45, 1.85, TONE.teal], [2.15, 2.75, TONE.yellow]] as const) for (let i = 0; i < 6; i++) ink.line(Array.from({ length: 40 }, (_, q) => { const a = (q / 40) * TAU, R = 0.3 - i * 0.045; return [x + Math.cos(a) * R, 0.04, z + Math.sin(a) * R] as V; }), { closed: true, b: i ? 0.8 : 2, w: i ? 1 : 1.7, tone: t, order: 0.6 });
  for (let i = 0; i < 1500; i++) ink.dot([lerp(-3.4, 3.6, r()), r() ** 1.8 * 4.2, 2.4 - r() * 3.4], { s: 0.7 + r() ** 4 * 1.7, b: 0.6, tone: [TONE.lime, TONE.teal, TONE.cream, TONE.pale][Math.floor(r() * 4)], kind: KIND.twinkle, phase: r() });
}
