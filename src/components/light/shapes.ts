import { circle, letters, round, sheet, solid, type Sheet } from "./letters";
import { cross, type Ink, lerp, norm, type Mask, type P2, TAU, TONE, type V } from "./kit";

// 여러 장면이 함께 쓰는 물건: 종이 한 장, 둥근 기둥, 우리 브랜드의 아치 무늬.

/** 공중이나 벽에 세운 종이. c = 가운데, w·h = 크기, yaw·pitch = 돌리고 젖힌 각. (x, y)는 가운데가 0인 제 크기 */
export function board(c: V, yaw = 0, pitch = 0): Sheet {
  const right: V = [Math.cos(yaw), 0, -Math.sin(yaw)], out: V = norm([Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)]);
  return sheet(c, right, cross(out, right), out, 1);
}
/** 종이의 바탕과 테두리 */
export function card(ink: Ink, at: Sheet, w: number, h: number, o: { r?: number; glow?: number; tone?: number; edge?: number; line?: number; deep?: number; order?: number } = {}) {
  const p = round(w, h, o.r ?? 0.06, 4), d = o.deep ?? 0.05, n = p.length;
  for (let i = 1; i < n - 1; i++) ink.tri(at(...p[0], -0.012), at(...p[i], -0.012), at(...p[i + 1], -0.012), { glow: o.glow ?? 0.035, tone: o.tone ?? TONE.pale });
  ink.line(p.map((q) => at(...q)), { closed: true, b: o.line ?? 1.9, w: 1.6, tone: o.edge ?? TONE.pale, order: o.order ?? 0.2 });
  if (d) ink.line(p.map((q) => at(...q, -d)), { closed: true, b: 0.7, w: 1, tone: o.edge ?? TONE.pale, order: o.order ?? 0.2 });
}
/** 글줄을 흉내 낸 짧은 막대들 */
export function rows(ink: Ink, at: Sheet, x: number, y: number, w: number, n: number, gap: number, o: { b?: number; tone?: number; w?: number } = {}) {
  for (let i = 0; i < n; i++) { const l = w * (i === n - 1 ? 0.45 + ink.r() * 0.2 : 0.8 + ink.r() * 0.2); ink.line([at(x, y - i * gap), at(x + l, y - i * gap)], { b: o.b ?? 0.8, w: o.w ?? 1.6, tone: o.tone ?? TONE.pale, order: 0.4 + (i / n) * 0.5 }); }
}
/** 글자 그림을 가운데(x, y)에 높이 size로 놓는다 */
export const word = (ink: Ink, m: Mask | undefined, at: Sheet, x: number, y: number, size: number, o: { glow?: number; tone?: number; z?: number; line?: number } = {}) => {
  if (!m) return; const put: Sheet = (u, v, z = 0) => at(x + u * size, y + v * size, z + (o.z ?? 0.012));
  letters(ink, m, put, { glow: o.glow ?? 1.2, tone: o.tone ?? TONE.pale, ...(o.line ? { line: { b: o.line, w: 1.1, tone: o.tone ?? TONE.pale, order: 0.6 } } : {}) });
};
export const wide = (m: Mask | undefined, size: number) => (m ? (m.w / m.h) * size : 0);

const U: P2[] = [[0.03, 0], [0.03, 0.5], ...circle(0.47, 20, 0.5, 0.5).slice(0, 11).reverse(), [0.97, 0], [0.7, 0], [0.7, 0.5], ...circle(0.2, 14, 0.5, 0.5).slice(0, 8), [0.3, 0]];
/** 우리 브랜드 한 벌의 아치 무늬. 칸마다 바로 선 아치와 뒤집힌 아치가 섞인다 */
export function arches(ink: Ink, at: Sheet, cols: number, lines: number, cell: number, o: { x?: number; y?: number; glow?: number; line?: number } = {}) {
  const x0 = o.x ?? 0, y0 = o.y ?? 0, set = [TONE.lime, TONE.teal, TONE.pale, TONE.leaf];
  for (let j = 0; j < lines; j++) for (let i = 0; i < cols; i++) {
    const k = (i * 7 + j * 5 + ((i * j) % 3)) % 9, up = (i + j) % 2 === 0, tone = set[k % 4], ground = set[(k + 1 + (k % 2)) % 4];
    const p: P2[] = U.map(([x, y]) => [x0 + (i + x) * cell, y0 + (j + (up ? y : 1 - y)) * cell]);
    if (k % 3 === 0) solid(ink, [[[x0 + i * cell, y0 + j * cell], [x0 + (i + 1) * cell, y0 + j * cell], [x0 + (i + 1) * cell, y0 + (j + 1) * cell], [x0 + i * cell, y0 + (j + 1) * cell]]], at, { glow: (o.glow ?? 0.4) * 0.28, tone: ground, z: 0.004 });
    solid(ink, [p], at, { glow: (o.glow ?? 0.4) * (tone === TONE.pale ? 0.6 : 1), tone, z: 0.01 });
    ink.line(p.map((q) => at(...q, 0.014)), { closed: true, tone, b: o.line ?? 0.9, w: 1, order: 0.3 + ((i + j) / (cols + lines)) * 0.6 });
  }
}

/** 둥근 기둥 */
export function pillar(ink: Ink, x: number, z: number, R: number, h: number, o: { tone?: number; b?: number; glow?: number } = {}) {
  const tone = o.tone ?? TONE.soft, b = o.b ?? 0.8, n = 40, P = (a: number, y: number, k = 1): V => [x + Math.sin(a) * R * k, y, z + Math.cos(a) * R * k], N = (a: number): V => [Math.sin(a), 0, Math.cos(a)];
  for (let i = 0; i < n; i++) { const a = (i / n) * TAU, c = ((i + 1) / n) * TAU; for (let j = 0; j < 4; j++) { const y0 = (j / 4) * h, y1 = ((j + 1) / 4) * h; ink.tri(P(a, y0, 0.985), P(c, y0, 0.985), P(c, y1, 0.985), { n: [N(a), N(c), N(c)], glow: o.glow ?? 0.012, tone }); ink.tri(P(a, y0, 0.985), P(c, y1, 0.985), P(a, y1, 0.985), { n: [N(a), N(c), N(a)], glow: o.glow ?? 0.012, tone }); } }
  for (let i = 0; i < n; i += 2) { const a = (i / n) * TAU; ink.line(Array.from({ length: 9 }, (_, j) => P(a, lerp(0.02, h, j / 8))), { b, w: 1, tone, n: N(a), order: 0.3 }); }
  for (const [y, k, q] of [[0.02, 1.16, 1.6], [0.16, 1.16, 1.2], [0.22, 1, 1], [h - 0.2, 1, 1], [h, 1.14, 1.5], [h - 0.14, 1.14, 1]] as const) ink.line(Array.from({ length: 48 }, (_, i) => P((i / 48) * TAU, y, k)), { closed: true, b: b * q, w: 1.3, tone, n: (i) => N((i / 48) * TAU), shade: 0.75, order: y / h });
  for (let i = 0; i < 900; i++) { const a = ink.r() * TAU, y = ink.r() * h; ink.dot(P(a, y), { s: 0.7 + ink.r() ** 4 * 1.3, b: 0.8, tone, n: N(a) }); }
}
/** 기둥 겉면. x = 가운데에서 잰 둘레 길이, y = 높이. face = 정면이 보는 각 */
export const around = (x: number, z: number, R: number, face: number, y0 = 0): Sheet => (u, v, d = 0) => { const a = face + u / R; return [x + Math.sin(a) * (R + d + 0.012), y0 + v, z + Math.cos(a) * (R + d + 0.012)]; };
