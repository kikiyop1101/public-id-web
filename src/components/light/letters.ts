import { Earcut } from "three/src/extras/Earcut.js";
import { add, Ink, inside, KIND, lerp, mul, outline, TAU, TONE, type DotOpt, type LineOpt, type Mask, type P2, type V, within } from "./kit";

/** 글자를 놓는 판. (x, y) = 글자 높이를 1로 본 자리, 나오는 것은 세상 자리 */
export type Sheet = (x: number, y: number, z?: number) => V;
export const sheet = (o: V, right: V, up: V, out: V, size: number): Sheet => (x, y, z = 0) => add(o, add(add(mul(right, x * size), mul(up, y * size)), mul(out, z)));
/** 바닥에 눕힌 판. 글자 위쪽이 보는 이에게서 멀어진다 */
export const lying = (x: number, z: number, size: number, turn = 0, y = 0.02): Sheet => { const c = Math.cos(turn), s = Math.sin(turn); return (u, v, h = 0) => [x + (u * c - v * s) * size, y + h, z - (v * c + u * s) * size]; };

const area = (l: P2[]) => l.reduce((s, [x, y], i) => { const [a, b] = l[(i + 1) % l.length]; return s + x * b - a * y; }, 0);
/** 글자를 빛나는 면으로 채운다. 작은 글자는 이렇게 해야 또렷이 읽힌다 */
export function solid(ink: Ink, loops: P2[][], at: Sheet, o: { glow: number; tone?: number; rig?: number; z?: number }) {
  const big = Math.sign(area(loops.reduce((a, b) => (Math.abs(area(b)) > Math.abs(area(a)) ? b : a), loops[0] ?? [[0, 0]])));
  const outer = loops.filter((l) => Math.sign(area(l)) === big), holes = loops.filter((l) => Math.sign(area(l)) !== big);
  for (const l of outer) {
    const mine = holes.filter((h) => within(h[0], l)), all = [l, ...mine], v = all.flat(), start: number[] = []; let n = l.length; for (const h of mine) { start.push(n); n += h.length; }
    const t = Earcut.triangulate(v.flat(), start), p = (i: number) => at(v[i][0], v[i][1], o.z ?? 0);
    for (let i = 0; i < t.length; i += 3) ink.tri(p(t[i]), p(t[i + 1]), p(t[i + 2]), { glow: o.glow, tone: o.tone ?? TONE.pale, rig: o.rig });
  }
}
/** 글자 한 줄: 가장자리는 선, 안은 빛나는 면이나 점 */
export function letters(ink: Ink, m: Mask, at: Sheet, o: { line?: LineOpt; fill?: DotOpt & { step?: number }; glow?: number; tone?: number; deep?: number; keep?: number }) {
  const loops = outline(m, o.keep ?? 0.004);
  if (o.glow) solid(ink, loops, at, { glow: o.glow, tone: o.tone, rig: o.line?.rig, z: o.deep });
  if (o.line || !o.glow) for (const l of loops) {
    const f = l.map(([x, y]) => at(x, y, o.deep ?? 0)); ink.line(f, { closed: true, b: 1.8, w: 1.4, ...o.line });
    if (o.deep) { ink.line(l.map(([x, y]) => at(x, y, 0)), { closed: true, ...o.line, b: (o.line?.b ?? 1.8) * 0.35, w: 1 }); l.forEach(([x, y], i) => { if (i % 2 === 0) ink.line([at(x, y, 0), at(x, y, o.deep!)], { ...o.line, b: (o.line?.b ?? 1.8) * 0.4, w: 0.9 }); }); }
  }
  if (o.fill) for (const [x, y] of inside(m, o.fill.step ?? 3, ink.r)) ink.dot(at(x, y, o.deep ?? 0), { s: 1, b: 1, ...o.fill });
  return loops;
}
/** 둥근 표지의 테두리를 따라 글자를 두른다. 아래쪽 글자는 뒤집어 세운다 */
export const arced = (cx: number, cz: number, R: number, size: number, top: boolean, y = 0.025): Sheet => (u, v, h = 0) => { const r = top ? R + v * size : R - v * size, a = top ? Math.PI / 2 - (u * size) / R : -Math.PI / 2 + (u * size) / R; return [cx + Math.cos(a) * r, y + h, cz - Math.sin(a) * r]; };

/** 모서리가 둥근 네모 */
export const round = (w: number, h: number, r: number, n = 6): P2[] => { const o: P2[] = []; for (const [sx, sy, a0] of [[1, 1, 0], [-1, 1, 1], [-1, -1, 2], [1, -1, 3]]) for (let i = 0; i <= n; i++) { const a = (a0 + i / n) * (Math.PI / 2); o.push([sx * (w / 2 - r) + Math.cos(a) * r, sy * (h / 2 - r) + Math.sin(a) * r]); } return o; };
export const circle = (r: number, n = 48, x = 0, y = 0): P2[] => Array.from({ length: n }, (_, i) => [x + Math.cos((i / n) * TAU) * r, y + Math.sin((i / n) * TAU) * r]);
/** 굵은 화살표 */
export const ARROW: P2[] = [[-0.12, -0.5], [0.12, -0.5], [0.12, 0.12], [0.36, 0.12], [0, 0.52], [-0.36, 0.12], [-0.12, 0.12]];
export const CHEVRON: P2[] = [[-0.5, -0.32], [0, 0.12], [0.5, -0.32], [0.5, -0.02], [0, 0.42], [-0.5, -0.02]];

/** 납작한 도형: 테두리, 안을 채우는 결, 점 */
export function plate(ink: Ink, p: P2[], at: Sheet, o: { line?: LineOpt; hatch?: number; dots?: number; tone?: number; b?: number; order?: number; glow?: number; kind?: number; phase?: number }) {
  const tone = o.tone ?? TONE.pale, b = o.b ?? 1;
  ink.line(p.map(([x, y]) => at(x, y)), { closed: true, tone, b: 2 * b, w: 1.7, order: o.order, kind: o.kind, phase: o.phase, ...o.line });
  const ys = p.map((q) => q[1]), y0 = Math.min(...ys), y1 = Math.max(...ys), row = (y: number) => { const xs: number[] = []; for (let i = 0, j = p.length - 1; i < p.length; j = i++) { const [a, c] = p[i], [d, e] = p[j]; if (c > y !== e > y) xs.push(((d - a) * (y - c)) / (e - c) + a); } return xs.sort((q, w) => q - w); };
  if (o.hatch) for (let i = 0.5; i < o.hatch; i++) { const y = lerp(y0, y1, i / o.hatch), xs = row(y); for (let k = 0; k + 1 < xs.length; k += 2) ink.line([at(xs[k], y), at(xs[k + 1], y)], { tone, b: 0.42 * b, w: 0.95, order: o.order, kind: o.kind, phase: o.phase }); }
  if (o.dots) for (let i = 0; i < o.dots; i++) { const y = lerp(y0, y1, ink.r()), xs = row(y); if (xs.length < 2) continue; const k = Math.floor(ink.r() * (xs.length >> 1)) * 2; ink.dot(at(lerp(xs[k], xs[k + 1], ink.r()), y, ink.r() ** 8 * 0.2), { tone, s: 0.8 + ink.r() ** 4 * 1.8, b: (0.5 + ink.r() * 0.6) * b, kind: o.kind ?? (ink.r() < 0.1 ? KIND.twinkle : 0), phase: o.phase ?? ink.r() }); }
  if (o.glow) for (let i = 1; i < p.length - 1; i++) ink.tri(at(p[0][0], p[0][1], -0.012), at(p[i][0], p[i][1], -0.012), at(p[i + 1][0], p[i + 1][1], -0.012), { glow: o.glow, tone });
}
