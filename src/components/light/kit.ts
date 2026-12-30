// 빛으로 짓는 도구. 형상 하나 = 선(seg) + 점(dot) + 면(tri). 모두 작업자(worker) 안에서 돈다.

export type V = [number, number, number];
export type P2 = [number, number];
/** 글자를 그린 그림(가로, 세로, 밝기 0~255) */
export type Mask = { w: number; h: number; a: Uint8Array };

/** 움직임의 종류. 셰이더(shaders.ts)의 rigMove와 짝이다. 소수 자리는 저마다의 때(phase)로 쓴다 */
export const RIG = { still: 0, bob: 1, orbit: 2, rise: 3, sway: 4, breathe: 5 } as const;
/** 빛의 버릇. 셰이더의 pulse와 짝이다 */
export const KIND = { still: 0, flow: 1, step: 2, twinkle: 3, window: 4, ring: 5 } as const;
/** 색. 0(깊은 청록) → 0.35(박하빛) → 0.7(그 장면의 온기)로 이어지고, 그 위는 우리 색을 하나씩 집어 쓴다 */
const hue = (i: number) => 0.74 + i * 0.035;
export const TONE = { deep: 0, soft: 0.17, pale: 0.35, warm: 0.7, lime: hue(0), leaf: hue(1), teal: hue(2), yellow: hue(3), coral: hue(4), violet: hue(5), sky: hue(6), cream: hue(7) } as const;

export type Pack = {
  segA: Float32Array; segB: Float32Array; segN: Int8Array; segC: Uint8Array; segF: Uint8Array; segs: number;
  dotP: Float32Array; dotC: Uint8Array; dotN: Uint8Array; dots: number;
  triP: Float32Array; triN: Float32Array; triC: Float32Array; tris: number;
};

export const TAU = Math.PI * 2;
export const add = (a: V, b: V): V => [a[0] + b[0], a[1] + b[1], a[2] + b[2]];
export const sub = (a: V, b: V): V => [a[0] - b[0], a[1] - b[1], a[2] - b[2]];
export const mul = (a: V, k: number): V => [a[0] * k, a[1] * k, a[2] * k];
export const dot = (a: V, b: V) => a[0] * b[0] + a[1] * b[1] + a[2] * b[2];
export const cross = (a: V, b: V): V => [a[1] * b[2] - a[2] * b[1], a[2] * b[0] - a[0] * b[2], a[0] * b[1] - a[1] * b[0]];
export const len = (a: V) => Math.hypot(a[0], a[1], a[2]);
export const norm = (a: V): V => { const l = len(a) || 1; return [a[0] / l, a[1] / l, a[2] / l]; };
export const lerp = (a: number, b: number, t: number) => a + (b - a) * t;
export const mix3 = (a: V, b: V, t: number): V => [lerp(a[0], b[0], t), lerp(a[1], b[1], t), lerp(a[2], b[2], t)];
export const clamp = (x: number, a = 0, b = 1) => Math.min(b, Math.max(a, x));
export const smooth = (a: number, b: number, x: number) => { const t = clamp((x - a) / (b - a)); return t * t * (3 - 2 * t); };

export function rng(seed: number) {
  let s = seed >>> 0;
  return () => { s = (s + 0x6d2b79f5) >>> 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hash = (x: number, y: number) => { const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453; return s - Math.floor(s); };
export function noise(x: number, y: number) {
  const i = Math.floor(x), j = Math.floor(y), u = x - i, v = y - j, a = u * u * (3 - 2 * u), b = v * v * (3 - 2 * v);
  return lerp(lerp(hash(i, j), hash(i + 1, j), a), lerp(hash(i, j + 1), hash(i + 1, j + 1), a), b);
}

/** 늘어나는 배열 */
class Grow<T extends Float32Array | Uint8Array | Int8Array> {
  n = 0;
  constructor(public d: T) {}
  push(...v: number[]) {
    if (this.n + v.length > this.d.length) { const next = new (this.d.constructor as new (n: number) => T)(this.d.length * 2); next.set(this.d as never); this.d = next; }
    for (const x of v) this.d[this.n++] = x;
  }
  done() { return this.d.slice(0, this.n) as T; }
}
const b8 = (x: number) => Math.round(clamp(x) * 255);

export type LineOpt = {
  /** 밝기 0~3 */ b?: number;
  /** 굵기(px, 기준 거리에서) */ w?: number;
  /** 색(TONE) */ tone?: number;
  /** 켜지는 차례 0~1 */ order?: number;
  kind?: number; phase?: number;
  /** 양 끝을 흐리는 정도 */ taper?: number;
  /** 끝으로 갈수록 가늘고 흐려지는 정도 */ fade?: number;
  /** 면의 방향. 주면 등 돌린 쪽이 어두워지고 가장자리가 밝아진다 */ n?: V | ((i: number) => V);
  /** 면의 방향을 얼마나 따르나 */ shade?: number;
  rig?: number; closed?: boolean;
};
export type DotOpt = { s?: number; b?: number; tone?: number; kind?: number; phase?: number; n?: V; rig?: number };

export class Ink {
  A = new Grow(new Float32Array(1 << 16)); B = new Grow(new Float32Array(1 << 16)); N = new Grow(new Int8Array(1 << 16)); C = new Grow(new Uint8Array(1 << 16)); F = new Grow(new Uint8Array(1 << 16));
  dp = new Grow(new Float32Array(1 << 17)); dc = new Grow(new Uint8Array(1 << 17)); dn = new Grow(new Uint8Array(1 << 17));
  tp = new Grow(new Float32Array(1 << 14)); tn = new Grow(new Float32Array(1 << 14)); tc = new Grow(new Float32Array(1 << 14));
  segs = 0; dots = 0; tris = 0;
  /** 놓을 때마다 거치는 자리 바꿈. 쌓아 쓴다 */
  private at: ((p: V) => V)[] = [];
  constructor(public r: () => number) {}

  /** 안에서 만드는 모든 것을 f로 옮겨 놓는다(방향은 회전만 있을 때 맞다) */
  place(f: (p: V) => V, run: () => void) { this.at.push(f); run(); this.at.pop(); }
  /** 안에서 만드는 모든 것이 한 덩어리로 움직인다(RIG). phase는 덩어리마다의 때 */
  private mode: { rig: number; phase: number } | null = null;
  move(rig: number, phase: number, run: () => void) { this.mode = { rig, phase }; run(); this.mode = null; }
  private go(p: V): V { let q = p; for (let i = this.at.length - 1; i >= 0; i--) q = this.at[i](q); return q; }
  private turn(p: V, n: V): V { return this.at.length ? norm(sub(this.go(add(p, mul(n, 0.01))), this.go(p))) : n; }

  line(pts: V[], o: LineOpt = {}) {
    const { b = 1, w = 1.2, tone = TONE.pale, order = this.r(), kind = 0, phase = 0, taper = 0, fade = 0, n, shade = n ? 1 : 0, closed } = o, rig = this.mode?.rig ?? o.rig ?? 0, ph = this.mode?.phase ?? phase;
    const p = pts.map((x) => this.go(x)), m = closed ? p.length : p.length - 1;
    if (m < 1) return;
    const cum = [0];
    for (let i = 0; i < m; i++) cum.push(cum[i] + len(sub(p[(i + 1) % p.length], p[i])));
    const total = cum[m] || 1;
    for (let i = 0; i < m; i++) {
      const s = p[i], e = p[(i + 1) % p.length];
      this.A.push(s[0], s[1], s[2], cum[i] / total); this.B.push(e[0], e[1], e[2], cum[i + 1] / total);
      const q = n ? this.turn(pts[i], typeof n === "function" ? n(i) : n) : [0, 0, 0];
      this.N.push(q[0] * 127, q[1] * 127, q[2] * 127, rig);
      const k = 1 - (fade * cum[i]) / total; this.C.push(b8((b * k) / 3), b8((w * (0.35 + 0.65 * k)) / 8), b8(tone), b8(order));
      this.F.push(b8(ph), this.mode ? 0 : kind, b8(taper), b8(shade));
      this.segs++;
    }
  }
  dot(at: V, o: DotOpt = {}) {
    const { s = 1, b = 1, tone = TONE.pale, n } = o, rig = this.mode?.rig ?? o.rig ?? 0, phase = this.mode?.phase ?? o.phase ?? 0, kind = this.mode ? 0 : o.kind ?? 0, p = this.go(at);
    this.dp.push(p[0], p[1], p[2], s);
    this.dc.push(b8(b / 3), b8(tone), b8(phase), kind);
    const q = n ? this.turn(at, n) : [0, 0, 0];
    this.dn.push(n ? b8(q[0] * 0.5 + 0.5) : 128, n ? b8(q[1] * 0.5 + 0.5) : 128, n ? b8(q[2] * 0.5 + 0.5) : 128, rig);
    this.dots++;
  }
  /** 면 하나. glow = 스스로 내는 빛, tone = 그 색 */
  tri(a: V, b: V, c: V, o: { n?: [V, V, V]; glow?: number | [number, number, number]; tone?: number; rig?: number; fill?: number } = {}) {
    const flat = norm(cross(sub(b, a), sub(c, a))), { glow = 0, tone = TONE.pale, fill = 1 } = o, rig = this.mode ? this.mode.rig + Math.min(0.99, this.mode.phase) : o.rig ?? 0;
    [a, b, c].forEach((p, i) => { const q = this.go(p), n = this.turn(p, o.n?.[i] ?? flat); this.tp.push(q[0], q[1], q[2]); this.tn.push(n[0], n[1], n[2]); this.tc.push(typeof glow === "number" ? glow : glow[i], tone, rig, fill); });
    this.tris++;
  }
  quad(a: V, b: V, c: V, d: V, o: Parameters<Ink["tri"]>[3] = {}) { this.tri(a, b, c, o); this.tri(a, c, d, o); }
  /** 아래(a, b)와 위(d, c)의 빛이 다른 면 */
  fade(a: V, b: V, c: V, d: V, low: number, high: number, o: Parameters<Ink["tri"]>[3] = {}) { this.tri(a, b, c, { ...o, glow: [low, low, high] }); this.tri(a, c, d, { ...o, glow: [low, high, high] }); }

  /** 선을 따라 점을 뿌린다 */
  along(pts: V[], step: number, o: DotOpt & { jitter?: number; closed?: boolean } = {}) {
    const list = o.closed ? [...pts, pts[0]] : pts, j = o.jitter ?? 0;
    for (let i = 0; i < list.length - 1; i++) {
      const l = len(sub(list[i + 1], list[i])), k = l / step, n = Math.floor(k) + (this.r() < k % 1 ? 1 : 0);
      for (let q = 0; q < n; q++) { const p = mix3(list[i], list[i + 1], this.r()); this.dot([p[0] + (this.r() - 0.5) * j, p[1] + (this.r() - 0.5) * j, p[2] + (this.r() - 0.5) * j], { ...o, s: (o.s ?? 1) * (0.6 + this.r() * 0.9), phase: o.phase ?? this.r() }); }
    }
  }
  done(): Pack {
    // 점은 섞어 둔다. 약한 기기에서 앞의 몇 개만 그려도 형상이 고르게 남는다
    const n = this.dots, o = Array.from({ length: n }, (_, i) => i);
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(this.r() * (i + 1)); [o[i], o[j]] = [o[j], o[i]]; }
    const p = this.dp.done(), c = this.dc.done(), d = this.dn.done(), P = new Float32Array(n * 4), C = new Uint8Array(n * 4), D = new Uint8Array(n * 4);
    o.forEach((from, to) => { for (let k = 0; k < 4; k++) { P[to * 4 + k] = p[from * 4 + k]; C[to * 4 + k] = c[from * 4 + k]; D[to * 4 + k] = d[from * 4 + k]; } });
    return { segA: this.A.done(), segB: this.B.done(), segN: this.N.done(), segC: this.C.done(), segF: this.F.done(), segs: this.segs, dotP: P, dotC: C, dotN: D, dots: n, triP: this.tp.done(), triN: this.tn.done(), triC: this.tc.done(), tris: this.tris };
  }
}

/** 점 사이를 부드럽게 잇는다(캣멀롬) */
export function curve(p: V[], n = 12, closed = false): V[] {
  const out: V[] = [], m = closed ? p.length : p.length - 1, at = (i: number) => closed ? p[(i + p.length) % p.length] : p[clamp(i, 0, p.length - 1)];
  for (let i = 0; i < m; i++) for (let k = 0; k < n; k++) {
    const t = k / n, [a, b, c, d] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    out.push([0, 1, 2].map((j) => 0.5 * (2 * b[j] + (c[j] - a[j]) * t + (2 * a[j] - 5 * b[j] + 4 * c[j] - d[j]) * t * t + (3 * b[j] - a[j] - 3 * c[j] + d[j]) * t * t * t)) as V);
  }
  if (!closed) out.push(p[p.length - 1]);
  return out;
}
/** 길이로 고르게 다시 나눈다 */
export function even(p: V[], step: number): V[] {
  const out: V[] = [p[0]]; let left = step;
  for (let i = 1; i < p.length; i++) {
    let a = p[i - 1], l = len(sub(p[i], a));
    while (l >= left) { a = mix3(a, p[i], left / l); out.push(a); l -= left; left = step; }
    left -= l;
  }
  if (len(sub(out[out.length - 1], p[p.length - 1])) > step * 0.3) out.push(p[p.length - 1]);
  return out;
}

/** 그림의 가장자리를 닫힌 선으로 따낸다. 좌표는 그림 가운데가 0, 높이가 1 */
export function outline(m: Mask, keep = 0.0035): P2[][] {
  const { w, h, a } = m, at = (x: number, y: number) => (x < 0 || y < 0 || x >= w || y >= h ? 0 : a[y * w + x]), T = 128;
  const next = new Map<number, number>(), pos = new Map<number, P2>(), K = 2 * (w + 2);
  const id = (x: number, y: number, side: 0 | 1) => (y + 1) * 2 * K + (x + 1) * 2 + side; // side 0 = 가로 변, 1 = 세로 변
  const f = (u: number, v: number) => (T - u) / (v - u || 1);
  for (let y = -1; y < h; y++) for (let x = -1; x < w; x++) {
    const p = at(x, y), q = at(x + 1, y), r = at(x + 1, y + 1), s = at(x, y + 1);
    const c = (p > T ? 8 : 0) | (q > T ? 4 : 0) | (r > T ? 2 : 0) | (s > T ? 1 : 0);
    if (!c || c === 15) continue;
    const top = id(x, y, 0), right = id(x + 1, y, 1), bottom = id(x, y + 1, 0), left = id(x, y, 1);
    const set = (k: number, v: P2) => { if (!pos.has(k)) pos.set(k, v); };
    const link = (from: number, to: number) => next.set(from, to);
    if (p > T !== q > T) set(top, [x + f(p, q), y]);
    if (q > T !== r > T) set(right, [x + 1, y + f(q, r)]);
    if (s > T !== r > T) set(bottom, [x + f(s, r), y + 1]);
    if (p > T !== s > T) set(left, [x, y + f(p, s)]);
    const T4: Record<number, [number, number][]> = {
      1: [[left, bottom]], 2: [[bottom, right]], 3: [[left, right]], 4: [[right, top]], 5: [[left, top], [right, bottom]], 6: [[bottom, top]], 7: [[left, top]],
      8: [[top, left]], 9: [[top, bottom]], 10: [[top, right], [bottom, left]], 11: [[top, right]], 12: [[right, left]], 13: [[right, bottom]], 14: [[bottom, left]],
    };
    for (const [u, v] of T4[c]) link(u, v);
  }
  const loops: P2[][] = [];
  while (next.size) {
    const start = next.keys().next().value as number, loop: P2[] = [];
    let k: number | undefined = start;
    while (k !== undefined && next.has(k)) { loop.push(pos.get(k)!); const to: number = next.get(k)!; next.delete(k); k = to; }
    if (loop.length > 8) loops.push(loop);
  }
  return loops.map((l) => simplify(l.map(([x, y]) => [(x + 0.5 - w / 2) / h, (h / 2 - y - 0.5) / h] as P2), keep)).filter((l) => l.length > 2);
}
function simplify(p: P2[], e: number): P2[] {
  const run = (a: number, b: number, out: P2[]) => {
    let far = 0, at = -1; const [x1, y1] = p[a], [x2, y2] = p[b], l = Math.hypot(x2 - x1, y2 - y1) || 1e-9;
    for (let i = a + 1; i < b; i++) { const d = Math.abs((x2 - x1) * (y1 - p[i][1]) - (x1 - p[i][0]) * (y2 - y1)) / l; if (d > far) { far = d; at = i; } }
    if (far > e && at > 0) { run(a, at, out); run(at, b, out); } else out.push(p[a]);
  };
  const out: P2[] = [], half = p.length >> 1;
  run(0, half, out); run(half, p.length - 1, out); out.push(p[p.length - 1]);
  return out;
}
/** 그림 안에서 고르게 점을 뽑는다. 밝기가 뽑힐 확률이다 */
export function inside(m: Mask, step: number, r: () => number): P2[] {
  const out: P2[] = [];
  for (let y = step / 2; y < m.h; y += step) for (let x = step / 2; x < m.w; x += step) {
    const px = clamp(x + (r() - 0.5) * step * 0.7, 0, m.w - 1), py = clamp(y + (r() - 0.5) * step * 0.7, 0, m.h - 1);
    if (r() * 255 < m.a[Math.floor(py) * m.w + Math.floor(px)]) out.push([(px - m.w / 2) / m.h, (m.h / 2 - py) / m.h]);
  }
  return out;
}
/** 다각형 안인가 */
export const within = (p: P2, poly: P2[]) => { let c = false; for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) { const [a, b] = poly[i], [x, y] = poly[j]; if (b > p[1] !== y > p[1] && p[0] < ((x - a) * (p[1] - b)) / (y - b) + a) c = !c; } return c; };
