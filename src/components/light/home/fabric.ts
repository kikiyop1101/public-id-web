import { curve, even, type Ink, KIND, len, lerp, type Mask, sub, TAU, TONE, type V } from "../kit";
import type { Sheet } from "../letters";
import { arches, around, pillar, word } from "../shapes";

// 친환경 그래픽 직물시트: 왼쪽은 오송역 기둥에 시공한 역 이름 시트, 오른쪽은 우리 무늬를 인쇄한 원단이 풀리며 기둥을 감는다.
export function fabric(ink: Ink, m: Record<string, Mask>) {
  const r = ink.r;
  // 오송역 기둥
  const a = { x: -2.75, z: 0.1, R: 0.78, h: 5.3 }; pillar(ink, a.x, a.z, a.R, a.h, { b: 0.95 });
  const face = around(a.x, a.z, a.R, 0.1, 2.55); const w = 1.12, h = 3.3;
  // 휜 면에 붙이느라 가로로 잘게 나눠 채운다
  for (let i = 0; i < 12; i++) { const u0 = lerp(-w / 2, w / 2, i / 12), u1 = lerp(-w / 2, w / 2, (i + 1) / 12); ink.quad(face(u0, -h / 2), face(u1, -h / 2), face(u1, h / 2), face(u0, h / 2), { glow: 0.5, tone: TONE.teal }); }
  ink.line(even([[-w / 2, -h / 2, 0], [w / 2, -h / 2, 0], [w / 2, h / 2, 0], [-w / 2, h / 2, 0], [-w / 2, -h / 2, 0]] as V[], 0.12).map(([u, v]) => face(u, v, 0.01)), { b: 2.4, w: 1.9, tone: TONE.teal, order: 0.3 });
  for (let j = 1; j < 48; j++) ink.line(Array.from({ length: 9 }, (_, i) => face(lerp(-w / 2, w / 2, i / 8), -h / 2 + (j / 48) * h, 0.006)), { b: 0.1, w: 0.95, tone: TONE.pale, order: 0.3 + (j / 48) * 0.5 });
  word(ink, m["오"], face, 0, 0.92, 0.74, { glow: 2, z: 0.02 }); word(ink, m["송"], face, 0, 0.12, 0.74, { glow: 2, z: 0.02 }); word(ink, m["Osong"], face, 0, -0.62, 0.26, { glow: 1.7, z: 0.02 });

  // 원단이 감기는 기둥
  const p = { x: 2.55, z: 0.15, R: 0.8, h: 5.4 }; pillar(ink, p.x, p.z, p.R, p.h, { b: 0.9 });
  const W = 1.12, turns = 2.42, a0 = -1.95, R = p.R + 0.05, helix: V[] = [];
  for (let i = 0; i <= 150; i++) { const t = i / 150, q = a0 + t * turns * TAU; helix.push([p.x + Math.sin(q) * R, 0.28 + t * 3.55, p.z + Math.cos(q) * R]); }
  // 바닥에 세워 둔 두루마리에서 기둥까지, 물결치며 이어지는 자락
  const c: V = [-1.0, 0.1, 2.35], roll: V[] = []; for (let i = 0; i <= 96; i++) { const t = i / 96, q = -t * 4.2 * TAU + 0.5, k = 0.16 + t * 0.26; roll.push([c[0] + Math.cos(q) * k, c[1], c[2] + Math.sin(q) * k]); }
  const end = roll[roll.length - 1], free = curve([end, [end[0] + 0.55, 0.1, end[2] + 0.42], [0.5, 0.1, 2.35], [1.05, 0.14, 1.75], [1.35, 0.2, 1.15], helix[0]], 14);
  const strip = (path: V[], o: { b: number; skip?: boolean }) => {
    const q = even(path, 0.09), cum = [0]; for (let i = 1; i < q.length; i++) cum.push(cum[i - 1] + len(sub(q[i], q[i - 1]))); const L = cum[q.length - 1];
    const at: Sheet = (u, v, d = 0) => { let i = Math.min(q.length - 2, Math.max(0, Math.floor((u / L) * (q.length - 1)))); while (i > 0 && cum[i] > u) i--; while (i < q.length - 2 && cum[i + 1] < u) i++; const t = (u - cum[i]) / (cum[i + 1] - cum[i] || 1), A = q[i], B = q[i + 1], l = Math.hypot(B[0] - A[0], B[2] - A[2]) || 1; return [lerp(A[0], B[0], t) - ((B[2] - A[2]) / l) * d, lerp(A[1], B[1], t) + v, lerp(A[2], B[2], t) + ((B[0] - A[0]) / l) * d]; };
    for (let i = 0; i < q.length - 1; i++) ink.quad(at(cum[i], 0, -0.008), at(cum[i + 1], 0, -0.008), at(cum[i + 1], W, -0.008), at(cum[i], W, -0.008), { glow: 0.035, tone: TONE.pale });
    for (const v of [0, W]) { ink.line(q.map((_, i) => at(cum[i], v)), { b: 2.1 * o.b, w: 1.9, tone: TONE.pale, kind: KIND.flow, phase: v ? 0.2 : 0.5, order: 0.2 }); ink.along(q.map((_, i) => at(cum[i], v)), 0.035, { s: 1.1, b: 0.9 * o.b, jitter: 0.03 }); }
    if (!o.skip) { const cell = W / 3, n = Math.floor(L / cell); arches(ink, at, n, 3, cell, { glow: 0.62, line: 1.1 }); arches(ink, (u, v) => at(u, v, -0.02), n, 3, cell, { glow: 0.3, line: 0.6 }); }
    for (let u = 0.07; u < L; u += 0.14) ink.line([at(u, 0, 0.016), at(u, W, 0.016)], { b: 0.2, w: 0.9, tone: TONE.pale, order: u / L });
    return L;
  };
  strip(roll, { b: 0.8, skip: true }); strip(free, { b: 1.1 }); strip(helix, { b: 1.15 });
  ink.line(roll.map((q) => [q[0], q[1] + W, q[2]] as V), { b: 1.2, w: 1.2, tone: TONE.lime, order: 0.2 });
  // 이음 자리에서 튀는 빛
  for (let i = 0; i < 1500; i++) { const q = helix[Math.floor(r() * helix.length)], k = 1 + r() ** 3 * 0.9; ink.dot([p.x + (q[0] - p.x) * k, q[1] + r() * W, p.z + (q[2] - p.z) * k], { s: 0.7 + r() ** 4 * 1.7, b: 0.7, tone: [TONE.lime, TONE.teal, TONE.pale][Math.floor(r() * 3)], kind: KIND.twinkle, phase: r() }); }
  for (let i = 0; i < 700; i++) ink.dot([-3 + r() * 6.4, r() ** 2 * 5, 2.6 - r() * 3], { s: 0.6 + r() ** 4 * 1.4, b: 0.5, kind: KIND.twinkle, phase: r() });
}
