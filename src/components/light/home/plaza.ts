import { even, type Ink, KIND, lerp, norm, TAU, TONE, type V } from "../kit";
import { GATE_BOX } from "./size";

// 배경: 비 갠 밤의 광장. 가운데 빛의 아치가 서고, 뒤로 강을 건너는 다리와 먼 도시가 켜져 있다.

function tree(ink: Ink, x: number, z: number, h: number) {
  const r = ink.r, grow = (p: V, a: V, l: number, d: number) => {
    const q: V = [p[0] + a[0] * l, p[1] + a[1] * l, p[2] + a[2] * l]; ink.line([p, q], { b: 0.42 + d * 0.13, w: 0.9 + d * 0.5, tone: TONE.soft, order: 1 - d / 5 });
    if (d < 2) for (let i = 0; i < 9; i++) ink.dot([q[0] + (r() - 0.5) * 0.9, q[1] + (r() - 0.5) * 0.8, q[2] + (r() - 0.5) * 0.9], { s: 1.4 + r() * 1.7, b: 0.4 + r() * 0.5, tone: r() < 0.22 ? TONE.leaf : TONE.soft, kind: r() < 0.2 ? KIND.twinkle : 0, phase: r() });
    if (d > 0) for (let i = 0; i < (d > 3 ? 3 : 2); i++) { const t = r() * TAU, s = 0.42 + r() * 0.3; grow(q, norm([a[0] + Math.cos(t) * s, a[1] + 0.12, a[2] + Math.sin(t) * s]), l * (0.66 + r() * 0.14), d - 1); }
  };
  grow([x, 0, z], [0, 1, 0], h * 0.36, 4);
}

export function plaza(ink: Ink) {
  const r = ink.r, z0 = GATE_BOX.z;
  // 광장 바닥: 아치에서 퍼져 나오는 부챗살 줄눈과 동심원
  for (let i = 1; i < 26; i++) { const R = 4.6 + i * 1.15, b = 0.34 * Math.exp(-i * 0.07); ink.line(Array.from({ length: 73 }, (_, k) => { const a = -0.12 + (k / 72) * (Math.PI + 0.24); return [Math.cos(a) * R, 0.012, z0 + Math.sin(a) * R] as V; }), { b, w: 0.95, tone: TONE.soft, kind: i % 4 ? 0 : KIND.ring, phase: i / 26 }); }
  for (let k = 0; k <= 40; k++) { const a = (k / 40) * Math.PI; for (let i = k % 2; i < 22; i += 2) { const A = 4.6 + i * 1.15, B = A + 1.15; ink.line([[Math.cos(a) * A, 0.012, z0 + Math.sin(a) * A], [Math.cos(a) * B, 0.012, z0 + Math.sin(a) * B]], { b: 0.26 * Math.exp(-i * 0.07), w: 0.95, tone: TONE.soft }); } }
  // 아치 발치를 두르는 낮은 기단
  for (const s of [-1, 1]) { const a = s * 2.95, b = s * 4.75, f = z0 + 0.75, n = z0 - 0.75; for (const y of [0.02, 0.16]) ink.line([[a, y, f], [b, y, f], [b, y, n]], { b: 0.75, w: 1.1, tone: TONE.pale }); ink.line([[b, 0.02, f], [b, 0.16, f]], { b: 0.7, tone: TONE.pale }); }
  // 양옆의 나무와 낮은 등
  for (const s of [-1, 1]) {
    [[7.6, -3.5, 4.6], [9.8, -8, 5.6], [7.9, -13.5, 5], [10.6, 0.5, 4.4], [12.6, -5, 6], [11.6, -17, 6], [15, -11, 6]].forEach(([x, z, h]) => tree(ink, s * (x + r() * 0.8), z + r(), h));
    for (let i = 0; i < 9; i++) { const x = s * (6.5 + (i % 2) * 0.2), z = 3.2 - i * 3.1; ink.line([[x, 0, z], [x, 0.95, z]], { b: 0.7, w: 1.7, tone: TONE.soft }); ink.dot([x, 1.0, z], { s: 8, b: 2, tone: TONE.cream }); ink.dot([x, 1.0, z], { s: 40, b: 0.09, tone: TONE.cream }); }
    ink.line(even([[s * 6.1, 0.02, 9], [s * 6.1, 0.02, -34]], 1.6), { b: 0.5, w: 1.2, tone: TONE.soft });
    // 긴 의자
    for (const z of [-1.6, -7.8]) { const x = s * 7.4; for (let q = 0; q < 5; q++) ink.line([[x - 0.3 + q * 0.15, 0.46, z - 0.95], [x - 0.3 + q * 0.15, 0.46, z + 0.95]], { b: 0.5, tone: TONE.pale }); for (const e of [-0.8, 0.8]) ink.line([[x - 0.26, 0, z + e], [x - 0.26, 0.45, z + e], [x + 0.26, 0.45, z + e], [x + 0.26, 0, z + e]], { b: 0.5, tone: TONE.soft }); }
  }
  // 강을 건너는 다리: 주탑 둘과 부채처럼 펼친 줄
  const bz = -52, deck = 5.2; ink.line(even([[-90, deck, bz], [90, deck, bz]], 3), { b: 1.0, w: 1.5, tone: TONE.pale }); ink.line(even([[-90, deck - 0.7, bz], [90, deck - 0.7, bz]], 3), { b: 0.6, w: 1.1, tone: TONE.soft });
  for (let x = -88; x < 90; x += 2.4) ink.dot([x, deck + 0.5, bz], { s: 9, b: 1.9, tone: TONE.cream, kind: KIND.window, phase: r() });
  for (const x of [-27, 27]) {
    for (const s of [-1, 1]) ink.line([[x + s * 2.1, 0, bz], [x + s * 0.4, 24, bz]], { b: 1.0, w: 1.8, tone: TONE.pale }); ink.line([[x - 1.3, 11.5, bz], [x + 1.3, 11.5, bz]], { b: 0.8, tone: TONE.pale });
    for (const s of [-1, 1]) for (let i = 1; i < 13; i++) ink.line([[x + s * 0.4, 23.6 - i * 0.55, bz], [x + s * (2 + i * 1.95), deck, bz]], { b: 0.62, w: 0.95, tone: i % 3 ? TONE.soft : TONE.lime, kind: KIND.flow, phase: i / 13 });
    ink.dot([x, 24.4, bz], { s: 12, b: 2, tone: TONE.coral, kind: KIND.twinkle, phase: 0.2 });
  }
  // 먼 도시
  for (let i = 0; i < 64; i++) {
    const w = 3 + r() * 5, h = 5 + r() ** 2 * 19, x = (r() - 0.5) * 150, d = -78 - r() * 16;
    ink.quad([x, 0, d], [x + w, 0, d], [x + w, h, d], [x, h, d], { rig: -1, glow: 0.004, tone: 0.07 }); ink.line([[x, 0, d], [x, h, d], [x + w, h, d], [x + w, 0, d]], { b: 0.55, w: 1, tone: TONE.soft });
    for (let k = 0; k < h * 1.9; k++) if (r() < 0.75) ink.dot([x + 0.4 + Math.floor(r() * (w / 0.9)) * 0.9, 1 + Math.floor(r() * (h / 1.2)) * 1.2, d + 0.1], { s: 9, b: 1.2 + r() * 1.5, tone: r() < 0.26 ? TONE.cream : TONE.pale, kind: KIND.window, phase: r() });
  }
  // 아치에서 날리는 빛 가루와 공기 속의 먼지
  for (let i = 0; i < 1500; i++) { const a = r() * Math.PI, R = GATE_BOX.R + (r() - 0.35) * 1.5 * r(), t = 1 - a / Math.PI; ink.dot([Math.cos(a) * R, Math.sin(a) * R, z0 + (r() - 0.3) * 2.2], { s: 0.6 + r() ** 5 * 2.2, b: 0.5 + r() * 0.6, tone: t < 0.33 ? TONE.lime : t < 0.6 ? TONE.leaf : TONE.teal, kind: KIND.twinkle, phase: r() }); }
  for (let i = 0; i < 700; i++) ink.dot([(r() - 0.5) * 26, r() * 7, lerp(6, -30, r())], { s: 0.6 + r() ** 5 * 1.6, b: 0.25 + r() * 0.35, tone: TONE.pale, kind: KIND.twinkle, phase: r() });
}
