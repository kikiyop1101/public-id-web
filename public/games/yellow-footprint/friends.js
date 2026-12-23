/* 등장인물 2 — 퍼이와 친구들 10. 정본 설계표(마스코트-퍼이 00-정본)의 비율·색·소품을 그대로 옮긴 점토 모형.
   새싹·Public-ID 캡·흰 배낭은 퍼이만 쓴다. */
import * as THREE from './three.min.js';
import { TAU, V, M, lerp, clamp, smooth, seeded, weave, blob, dirOf, patch, limb, rbox, Mold } from './kit.js';
import { IDX, Q, blobAt, on, bend, shade, ringPts, squareish, face } from './chars.js';

const tail = (pts, r) => limb(pts, r, Q(14), Q(14));
const stripe = (S, a, e, rx, ry, tilt = 0) => patch(S, { at: [a, e], rx, ry, tilt, shape: squareish(1.15), lift: 0.0035, nu: 16, nv: 4 });

function animal(o) {
  const k = new Mold(IDX), B = o.body, belly = o.belly, slim = o.slim || 1;
  const hy = 0.79, hz = 0.02, hr = o.hr || [0.292, 0.258, 0.25], sq = o.sq ?? 0.88;       // 네모지게 둥근 머리
  const p1 = (c) => Math.sign(c) * Math.pow(Math.abs(c), sq);
  const H = (x, y, z) => { const low = smooth(0.35, -0.45, y); return [p1(x) * hr[0] * (1 + (o.jowl ?? 0.05) * low), hy + p1(y) * hr[1], hz + p1(z) * hr[2] * (1 + 0.03 * low)]; };
  const Bd = (x, y, z) => { const t = y * 0.5 + 0.5, w = slim * (0.262 - 0.075 * smooth(0.35, 1, t) - 0.03 * smooth(0.3, 0, t)); return [x * w * 1.02, 0.35 + y * 0.268, z * w * 0.93 + 0.004]; };
  const J = { hips: [0, 0.16, 0], chest: [0, 0.34, 0], head: [0, 0.57, 0], tail: [0, 0.2, -0.2], pack: [0, 0.4, -0.2], earL: [0.18, hy + 0.2, 0], earR: [-0.18, hy + 0.2, 0] };
  const spine = bend(0.42, 0.18, 'chest', 'hips');
  if (o.wool) { // 뭉게 양털
    const R = seeded(o.wool);
    k.add(blob(Bd, Q(24), Q(16)), shade(B, 0.93), { b: spine });
    for (let i = 0; i < 88; i++) {
      const y = 1 - 2 * (i + 0.5) / 88, a = i * 2.39996, r = Math.sqrt(1 - y * y), d = [Math.sin(a) * r, y, Math.cos(a) * r];
      if (d[2] > 0.78 && Math.abs(y + 0.1) < 0.5) continue;
      const p = Bd(...d), s = 0.05 + R() * 0.02;
      k.add(blobAt(p[0] * 0.98, p[1], p[2] * 0.98, s, s * 0.92, s, 9, 6), B, { b: spine, o: 0.25 });
    }
  } else k.add(blob(Bd, Q(30), Q(22)), B, { b: spine });
  k.add(patch(Bd, { at: [0, o.tumY ?? -0.06], rx: o.tumX ?? 0.72, ry: o.tumR ?? 0.82, lift: o.wool ? 0.03 : 0.0048, dome: o.wool ? 0.03 : 0, nu: Q(36), nv: 7 }), belly, { b: spine, o: 0, k: 0.7 });

  for (const [s, n] of [[1, 'L'], [-1, 'R']]) { // 짧은 다리와 발가락, 물방울 모양 팔
    const lx = s * 0.118 * slim, f = o.feet || B, fb = 'thigh' + n;
    J[fb] = [lx, 0.17, 0]; J['shin' + n] = [lx, 0.1, 0]; J['foot' + n] = [lx, 0.05, 0];
    k.add(limb([[lx, 0.2, 0], [lx, 0.07, 0.004]], () => 0.083, Q(16), 5), B, { b: fb });
    k.add(blob((dx, dy, dz) => [lx * 1.04 + dx * 0.088, 0.044 + Math.max(dy, -0.8) * 0.052, 0.032 + dz * 0.115], Q(20), 12), f, { b: fb });
    for (const q of [-1, 0, 1]) k.add(blobAt(lx * 1.04 + q * 0.045, 0.034, 0.128 - Math.abs(q) * 0.012, 0.024, 0.028, 0.02, 9, 7), f, { b: fb, o: 0.5 });
    const ax = s * (0.205 * slim + 0.012), ay = 0.512, A = 0.2, lo = 'lArm' + n;
    J['uArm' + n] = [ax, ay, 0.005]; J[lo] = [ax + s * 0.035, ay - 0.115, 0.01];
    k.add(limb([[ax - s * 0.03, ay + 0.012, 0], [ax + s * 0.02, ay - 0.08, 0.004], [ax + s * 0.04, ay - A + 0.02, 0.014]], (t) => 0.047 + 0.02 * smooth(0, 1, t), Q(16), Q(10)), o.arm || B, { b: bend(ay - 0.085, ay - 0.145, 'uArm' + n, lo) });
    for (const q of [-1, 1]) k.add(limb([[ax + s * 0.045 + q * 0.02, ay - A - 0.018, 0.067], [ax + s * 0.045 + q * 0.02, ay - A - 0.036, 0.056]], () => 0.0035, 5, 2), shade(o.arm || B, 0.6), { b: lo, o: 0, k: 0 });
    if (n === 'R') J.hand = [ax + s * 0.044, ay - A - 0.03, 0.045];
  }

  k.add(blob(H, Q(38), Q(28)), o.head || B, { b: 'head' });
  const md = o.mask ? 0.004 : o.mzd ?? 0.03;                                                 // 볼록한 주둥이
  if (o.mask) k.add(o.mask(H), o.muzzle, { b: 'head', o: 0, k: 0.6 });
  else if (o.muzzle) k.add(patch(H, { at: [0, -0.33], rx: o.mzx ?? 0.62, ry: o.mzy ?? 0.4, lift: 0.004, dome: md, nu: Q(34), nv: 7, shape: (a) => 1 + 0.05 * Math.cos(4 * a) }), o.muzzle, { b: 'head', o: 0, k: 0.5 });
  const HF = (x, y, z) => { const p = H(x, y, z), g = o.muzzle ? md * smooth(0.55, 0.85, z) * smooth(0.25, -0.1, y) : 0; return [p[0], p[1], p[2] + g]; };
  k.add(blob((x, y, z) => { const p = on(HF, 0, o.ny ?? -0.13, 0.012); return [p[0] + x * (o.nw || 0.034) * (1 + 0.25 * y), p[1] + y * 0.6 * (o.nw || 0.034) + 0.002, p[2] + z * 0.018]; }, Q(16), 10), o.nose || '#3b2920', { b: 'head', o: 0, k: 0 });
  const F = { ex: 0.42, ey: 0.06, rx: 0.145, ry: 0.175, iris: '#2a1711', iris2: '#4a2a1c', white: [1.55, 1.5], wx: 0.03, brow: o.brow === false ? null : [0.47, 0.05, 0.0085], browColor: o.browColor || shade(B, 0.42),
    cheek: [0.72, -0.2, 0.1, 0.06], mouth: [0, -0.38, 0.145], lip: 0.0052, lipColor: '#4a2a20', mouthLift: 0.011, ...(o.face || {}) };
  face(k, HF, F);
  J.eyes = on(H, 0, F.ey, -0.015); J.brow = on(H, 0, 0.45, -0.015); J.mouthA = on(H, 0, F.mouth[1], -0.04); J.mouthB = on(H, 0, F.mouth[1] + 0.04, -0.04);
  ears(k, J, o, hy, hr);
  if (o.extra) o.extra({ k, J, H, HF, Bd, hy, hz, hr, spine });
  return { mold: k, J, h: 1.09 + (o.tall || 0), kind: 'animal', ua: 0.12, la: 0.12, sh: 0.512, leg: 0.17, headY: hy };
}

function ears(k, J, o, hy, hr) {
  const c = o.ear || o.body, inn = o.earIn || '#f5b5ab';
  for (const [s, n] of [[1, 'earL'], [-1, 'earR']]) {
    const inner = { b: n, o: 0, k: 0.4 };
    if (o.ears === 'tri') {
      const m = M(s * hr[0] * 0.63, hy + hr[1] * 0.72, -0.01, -0.06, s * 0.2, -s * 0.34);
      J[n] = [s * hr[0] * 0.63, hy + hr[1] * 0.72, -0.01];
      const T3 = (z, r, y1, col, op) => k.add(limb([[0, -0.03, z], [0, y1 * 0.5, z * 1.02], [0, y1, z * 0.6]], (t) => r * (1 - 0.86 * Math.pow(t, 1.15)), Q(16), 8, 0.48), col, { ...op, m });
      T3(0, 0.098, 0.2, c, { b: n }); T3(0.026, 0.062, 0.145, inn, inner);
      if (o.earTip) k.add(limb([[0, 0.115, 0], [0, 0.16, 0], [0, 0.206, 0]], (t) => 0.056 * (1 - 0.8 * t), Q(14), 5, 0.52), o.earTip, { b: n, o: 0, m });
    } else if (o.ears === 'round') {
      const x = s * hr[0] * 0.8, y = hy + hr[1] * 0.83; J[n] = [x * 0.9, y - 0.05, -0.01];
      k.add(limb([[x, y, -0.03], [x, y, 0.012]], () => 0.088, Q(20), 3), c, { b: n });
      k.add(limb([[x, y, 0.06], [x, y, 0.068]], () => 0.056, Q(18), 2, 1), inn, inner);
    } else if (o.ears === 'long') {
      const m = M(s * 0.105, hy + hr[1] * 0.8, -0.02, -0.05, s * 0.12, -s * 0.16), w = (t, k0, k1) => k0 + k1 * Math.sin(Math.PI * clamp(t * 0.9 + 0.12, 0, 1));
      J[n] = [s * 0.1, hy + hr[1] * 0.86, -0.02];
      k.add(limb([[0, 0, 0], [0, 0.18, 0], [0, 0.36, 0]], (t) => w(t, 0.052, 0.02), Q(16), 10, 0.55), c, { b: n, m });
      k.add(limb([[0, 0.05, 0.026], [0, 0.18, 0.032], [0, 0.31, 0.026]], (t) => w(t, 0.026, 0.018), Q(14), 9, 0.42), inn, { ...inner, m });
    } else if (o.ears === 'floppy') { // 옆머리를 덮는 큰 귀
      J[n] = [s * hr[0] * 0.78, hy + hr[1] * 0.62, 0];
      k.add(limb([[s * hr[0] * 0.74, hy + hr[1] * 0.72, -0.01], [s * (hr[0] + 0.035), hy + 0.07, 0], [s * (hr[0] + 0.05), hy - 0.06, 0.012], [s * (hr[0] + 0.03), hy - 0.14, 0.02]], (t) => 0.045 + 0.045 * Math.sin(Math.PI * clamp(t * 0.72 + 0.14, 0, 1)), Q(18), Q(12), 0.52), c, { b: n });
    } else if (o.ears === 'side') { // 옆으로 난 작은 귀(양·미어캣)
      const x = s * hr[0], y = hy + o.earY, [w, h] = o.earS; J[n] = [x, y, 0];
      const ex = o.earX ?? 0.035; k.add(blobAt(x + s * ex, y, 0, w, h, 0.026), c, { b: n });
      k.add(blobAt(x + s * (ex + 0.005), y - 0.002, 0.016, w * 0.66, h * 0.62, 0.016), inn, inner);
    } else if (o.ears === 'spoon') { // 알파카
      const m = M(s * 0.2, hy + hr[1] * 0.72, -0.01, 0, s * 0.25, -s * 0.3); J[n] = [s * 0.17, hy + hr[1] * 0.78, 0];
      k.add(limb([[0, 0, 0], [0, 0.09, 0], [0, 0.19, 0]], (t) => 0.026 + 0.03 * Math.sin(Math.PI * clamp(t * 0.85 + 0.15, 0, 1)), Q(14), 8, 0.6), c, { b: n, m });
      k.add(limb([[0, 0.03, 0.022], [0, 0.09, 0.026], [0, 0.155, 0.02]], (t) => 0.014 + 0.02 * Math.sin(Math.PI * clamp(t * 0.85 + 0.15, 0, 1)), Q(12), 7, 0.45), inn, { ...inner, m });
    }
  }
}
// 머리 둘레 양털 뭉치
function fleece(k, H, seed, col, cut, low, top = 1) {
  const R = seeded(seed);
  for (let i = 0; i < 74; i++) {
    const y = 1 - cut * (i + 0.5) / 74, a = i * 2.39996, r = Math.sqrt(1 - y * y), d = [Math.sin(a) * r, y, Math.cos(a) * r];
    if ((d[2] > 0.45 && y < low) || y > top) continue;
    const p = H(...d), s = 0.054 + R() * 0.024;
    k.add(blobAt(p[0] * 1.02, p[1] + 0.006, p[2] * 1.02 - 0.004, s, s * 0.95, s, 9, 6), col, { b: 'head', o: 0.25 });
  }
}
// 꼬리에 감긴 줄무늬
const bands = (k, pts, r, ts, w, c) => { const cv = new THREE.CatmullRomCurve3(pts.map((p) => V(...p))); for (const t of ts) k.add(limb([cv.getPointAt(t), cv.getPointAt(Math.min(1, t + w))], () => r, Q(14), 2), c, { b: 'tail', o: 0 }); };

// ---------- 퍼이의 옆선(위→아래)을 매끄럽게 이은 달걀 몸 ----------
const PROF = [[0, 1.0], [0.06, 0.995], [0.118, 0.97], [0.158, 0.92], [0.182, 0.85], [0.196, 0.77], [0.208, 0.69], [0.224, 0.61], [0.248, 0.53], [0.27, 0.45], [0.283, 0.37], [0.283, 0.29], [0.266, 0.21], [0.226, 0.14], [0.15, 0.09], [0, 0.075]];
function prof(v) {
  const n = PROF.length - 1, f = clamp(v, 0, 1) * n, i = Math.min(n - 1, Math.floor(f)), t = f - i, g = (j) => PROF[clamp(j, 0, n)];
  return [0, 1].map((q) => { const [a, b, c, d] = [g(i - 1)[q], g(i)[q], g(i + 1)[q], g(i + 2)[q]]; return 0.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t * t * t); });
}
const ROW = []; { let v = 0; for (let i = 0; i <= 400; i++) { const y = 1 - (i / 400) * 0.925; while (v < 1 && prof(v)[1] > y) v += 0.002; ROW.push(Math.min(1, v)); } } // 높이 → 자리
const EGG = (a, v) => { const [r, y] = prof(v), q = Math.max(0, r); return [Math.sin(a) * q, y, Math.cos(a) * q * 0.95]; };
const EGGY = (a, y) => EGG(a, ROW[Math.round(clamp((1 - y) / 0.925, 0, 1) * 400)]);

export const FRIENDS = {
  pui() { // 청록 펭귄
    const k = new Mold(IDX), J = { hips: [0, 0.13, 0], chest: [0, 0.34, 0], head: [0, 0.62, 0], tail: [0, 0.18, -0.24], pack: [0, 0.6, -0.22], earL: [0, 1.115, 0], earR: [0, 1.115, 0] };
    const spine = (x, y) => { const h = smooth(0.58, 0.72, y), c = smooth(0.14, 0.38, y); return h > 0 ? [['head', h], ['chest', 1 - h]] : [['chest', c], ['hips', 1 - c]]; };
    k.add(weave((u, v) => EGG(u * TAU, v), Q(40), Q(34), { poleA: true, poleB: true }), '#0a9dbb', { b: spine });
    k.add(weave((u, v) => { // 하트 모양 이마에서 배까지 이어지는 흰 앞판
      const s = u * 2 - 1, A = Math.abs(s), y0 = 0.915 - 0.055 * Math.pow(1 - Math.min(1, A * 2.1), 1.4) - 0.1 * Math.pow(Math.max(0, A - 0.45) / 0.55, 2), y = lerp(y0, 0.125 + 0.05 * s * s, v);
      const w = (y > 0.68 ? lerp(0.6, 0.9, smooth(0.64, 0.8, y)) : lerp(0.96, 0.6, smooth(0.3, 0.66, y))) * (1 - 0.55 * Math.pow(Math.max(0, (0.27 - y) / 0.15), 2));
      const e = v <= 0 || v >= 1 || A >= 1 ? -0.003 : 0.0042, p = EGGY(s * w, y), n = Math.hypot(p[0], p[2]) || 1;
      return [p[0] * (1 + e / n), p[1], p[2] * (1 + e / n)];
    }, Q(30), Q(48), { open: true }), '#ffffff', { b: spine, o: 0, k: 0.7 });
    const HS = (x, y, z) => EGGY(Math.atan2(x, z), 0.79 + Math.asin(clamp(y, -1, 1)) * 0.19);
    face(k, HS, { ex: 0.46, ey: 0.17, rx: 0.145, ry: 0.27, iris: '#2a1711', iris2: '#5a3120', mouth: [0, -0.2, 0.02], smile: false, cheek: [0.82, -0.14, 0.12, 0.1], brow: null });
    const bz = 0.19; // 부리 위·혀·아래
    k.add(blob((x, y, z) => [x * 0.066, 0.782 + Math.max(y, -0.25) * 0.03 - z * z * 0.006, bz + Math.max(z, 0) * 0.07 * (1 - 0.35 * x * x)], Q(20), 12), '#FFC60A', { b: 'head' });
    k.add(blob((x, y, z) => [x * 0.05, 0.762 + y * 0.013 - z * 0.012, bz - 0.004 + Math.max(z, 0) * 0.052], Q(16), 8), '#c8423a', { b: 'mouthB', o: 0, k: 0 });
    k.add(blob((x, y, z) => [x * 0.052, 0.75 + Math.min(y, 0.2) * 0.02 - z * 0.016, bz - 0.006 + Math.max(z, 0) * 0.055], Q(16), 10), '#f3b400', { b: 'mouthB', o: 0 });
    J.eyes = on(HS, 0, 0.17, -0.02); J.brow = [0, 0.86, 0.1]; J.mouthA = [0, 0.77, 0.1]; J.mouthB = [0, 0.772, 0.16];
    // Public-ID 캡과 새싹
    k.add(weave((u, v) => { const a = u * TAU, t = Math.min(v / 0.86, 1), tk = v > 0.86 ? (v - 0.86) / 0.14 : 0, q = t * Math.PI / 2, r = Math.sin(q) * (0.172 - tk * 0.02) * (1 + 0.012 * Math.abs(Math.cos(a * 3))); return [Math.sin(a) * r, 0.925 + Math.cos(q) * 0.135, Math.cos(a) * r - 0.006]; }, Q(36), Q(12), { poleA: true }), '#0b7f97', { b: 'head' });
    for (const [q, col] of [[0, '#0a8aa3'], [1, '#086273']]) k.add(weave((u, v) => { const a = (q ? 0.5 - u : u - 0.5) * 2.3, r = 0.1 * Math.sin(v * Math.PI / 2); return [Math.sin(a) * (0.168 + r * 0.85), 0.932 - r * 0.2 - a * a * 0.014 * v - q * 0.006, Math.cos(a) * (0.164 + r * 1.05) - 0.006]; }, Q(24), 5, { open: true }), col, { b: 'head', o: q ? 0 : 0.5 });
    k.add(limb([[0, 1.055, -0.005], [0.004, 1.09, -0.004], [0.002, 1.12, 0]], () => 0.0085, 8, 5), '#6aa52a', { b: 'head', o: 0 });
    for (const s of [-1, 1]) k.add(limb([[0, 1.115, 0], [s * 0.04, 1.145, 0.004], [s * 0.088, 1.152, 0.008]], (t) => 0.006 + 0.024 * Math.sin(Math.PI * clamp(t * 0.92 + 0.05, 0, 1)), Q(12), 9, 0.4), s > 0 ? '#9ccc2e' : '#86bd2a', { b: s > 0 ? 'earL' : 'earR', o: 0.3 });
    for (const [s, n] of [[1, 'L'], [-1, 'R']]) { // 날개팔·노란 발
      const ax = s * 0.215, ay = 0.565, lx = s * 0.115; J['uArm' + n] = [ax, ay, 0]; J['lArm' + n] = [ax + s * 0.055, ay - 0.13, 0.006]; if (n === 'R') J.hand = [ax + s * 0.075, ay - 0.27, 0.03];
      k.add(limb([[ax - s * 0.03, ay + 0.02, 0], [ax + s * 0.035, ay - 0.09, 0], [ax + s * 0.075, ay - 0.2, 0.008], [ax + s * 0.082, ay - 0.285, 0.018]], (t) => 0.034 + 0.03 * Math.sin(Math.PI * clamp(t * 0.8 + 0.14, 0, 1)), Q(16), Q(13), 1.35), '#0b8fab', { b: bend(ay - 0.09, ay - 0.17, 'uArm' + n, 'lArm' + n) });
      J['thigh' + n] = [lx, 0.15, 0]; J['shin' + n] = [lx, 0.1, 0]; J['foot' + n] = [lx, 0.05, 0];
      k.add(limb([[lx, 0.14, 0], [lx, 0.05, 0.005]], () => 0.052, 12, 4), '#f5bd08', { b: 'thigh' + n });
      for (const q of [-1, 0, 1]) k.add(blob((x, y, z) => [lx * 1.06 + q * 0.052 + x * 0.043, 0.032 + Math.max(y, -0.75) * 0.036, 0.05 + z * 0.09 - Math.abs(q) * 0.014], Q(14), 9), '#FFC60A', { b: 'thigh' + n, o: 0.6 });
    }
    const z = -0.31, w = '#f1f3f1', p = { b: 'pack' }; // 흰 배낭과 잎 이름표
    k.add(rbox(0.36, 0.36, 0.17, 0.05, 3), w, { ...p, m: M(0, 0.45, z) });
    k.add(rbox(0.385, 0.14, 0.19, 0.035, 3), '#fafbf9', { ...p, o: 0.7, m: M(0, 0.575, z - 0.004, 0.08) });
    k.add(rbox(0.25, 0.13, 0.05, 0.025, 2), '#fafbf9', { ...p, m: M(0, 0.36, z - 0.095) });
    k.add(limb([[-0.11, 0.395, z - 0.122], [0.11, 0.395, z - 0.122]], () => 0.004, 6, 3), '#b9c2c2', { ...p, o: 0 });
    k.add(limb([[0, 0.53, z - 0.103], [0, 0.44, z - 0.1]], () => 0.013, 6, 4, 0.5), '#dfe4e1', { ...p, o: 0.3 });
    k.add(rbox(0.006, 0.05, 0.04, 0.002, 1), '#e8eee0', { ...p, o: 0, m: M(-0.184, 0.36, z) }); k.add(blobAt(-0.188, 0.36, z, 0.003, 0.016, 0.01, 8, 6), '#5fae2f', { ...p, o: 0 });
    for (const s of [-1, 1]) k.add(limb([[s * 0.13, 0.6, -0.22], [s * 0.185, 0.63, -0.08], [s * 0.21, 0.59, 0.07], [s * 0.235, 0.47, 0.1], [s * 0.27, 0.34, 0.03], [s * 0.24, 0.29, -0.16]], () => 0.016, 8, Q(24), 1.7), '#eef1ef', { b: 'chest', o: 0.4 });
    return { mold: k, J, h: 1.12, kind: 'animal', ua: 0.14, la: 0.15, sh: 0.565, leg: 0.15, headY: 0.8, capText: true };
  },
  boksil: () => animal({ body: '#cd9358', belly: '#f8e3bd', muzzle: '#f8e3bd', ears: 'floppy', ear: '#bf8347', mzx: 0.74, mzy: 0.44, face: { mouth: [0, -0.4, 0.17] },
    extra({ k, Bd, spine }) { // 노란 안전조끼
      const T = (a, y, up) => { const r = Math.sqrt(Math.max(0, 1 - y * y)), p = Bd(Math.sin(a) * r, y, Math.cos(a) * r), n = Math.hypot(p[0], p[2]) || 1; return [p[0] * (1 + up / n), p[1], p[2] * (1 + up / n)]; };
      const ves = (u0, y0, y1, up, c, o) => k.add(weave((u, v) => T(lerp(u0, TAU - u0, u), lerp(y0, y1, v), v <= 0 || v >= 1 || u <= 0 || u >= 1 ? -0.004 : up), Q(40), 9, { open: true }), c, { b: spine, o });
      ves(0.42, 0.82, -0.42, 0.016, '#FFD21A', 0.6); ves(0.44, 0.06, -0.12, 0.022, '#d8dee1', 0);
      for (const s of [-1, 1]) k.add(limb([0.84, 0.5, 0.1, -0.2, -0.42].map((y) => T(s * 0.42, y, 0.012)), () => 0.0095, 6, 14), '#eab800', { b: spine, o: 0 });
      k.add(tail([[0, 0.22, -0.2], [0.03, 0.25, -0.3], [0.06, 0.31, -0.35], [0.07, 0.36, -0.34]], (t) => 0.042 * (1.05 - 0.45 * t)), '#cd9358', { b: 'tail' });
    } }),
  mongsil: () => animal({ body: '#fbf4e4', head: '#fbeed9', belly: '#fff8ea', wool: 21, nose: '#f0a39b', nw: 0.018, ny: -0.12, ears: 'side', ear: '#f8e6cd', earIn: '#f4bba9', earY: 0.1, earS: [0.062, 0.042], tumR: 0.62, tumX: 0.62, hr: [0.258, 0.238, 0.226],
    face: { white: null, brow: null, mouth: [0, -0.32, 0.12], ex: 0.4, ey: 0.05, rx: 0.17, ry: 0.21, cheek: [0.72, -0.2, 0.13, 0.08] },
    extra({ k, H }) {
      fleece(k, H, 9, '#fffaf0', 1.62, 0.62);
      for (const [x, y, s] of [[0, 1.055, 0.085], [-0.09, 1.03, 0.07], [0.09, 1.03, 0.07]]) k.add(blobAt(x, y, 0.085, s, s * 0.85, s, 12, 9), '#fffaf0', { b: 'head', o: 0.4 });
      k.add(limb(ringPts(16, (t) => { const a = t * TAU; return [Math.sin(a) * 0.2, 0.575 - Math.cos(a) * 0.012, Math.cos(a) * 0.19]; }), () => 0.036, Q(12), 26), '#b9d11c', { b: 'chest' }); // 라임 목도리
      k.add(limb([[-0.09, 0.575, 0.2], [-0.105, 0.5, 0.262], [-0.1, 0.39, 0.268]], (t) => 0.03 + 0.012 * t, 10, 8, 0.4), '#c5dc25', { b: 'chest', o: 0.5 });
    } }),
  hodam: () => animal({ body: '#f3932a', belly: '#fcedc6', muzzle: '#fcedc6', ears: 'round', earIn: '#fbe7bf', feet: '#fcedc6', nose: '#4a2c22', mzx: 0.56, mzy: 0.38, face: { mouth: [0, -0.39, 0.17] }, browColor: '#3b2418',
    extra({ k, H, Bd, spine }) {
      const d = '#3f2819', add = (S, a, e, rx, ry, t, b) => k.add(stripe(S, a, e, rx, ry, t), d, { b, o: 0, k: 0.3 });
      for (const [e, r] of [[0.98, 0.22], [1.18, 0.16]]) add(H, 0, e, r, 0.055, 0, 'head');
      add(H, 0, 1.0, 0.05, 0.2, 0, 'head'); add(H, Math.PI, 0.3, 0.05, 0.62, 0, 'head');
      for (const e of [0.75, 0.4, 0.05, -0.3]) add(H, Math.PI, e, 0.3, 0.07, 0, 'head');
      for (const s of [-1, 1]) {
        for (const [a, e, r] of [[1.35, 0.42, 0.24], [1.3, 0.1, 0.28], [1.32, -0.24, 0.26]]) add(H, s * a, e, r, 0.075, -s * 0.12, 'head');
        for (const [a, e, r] of [[1.35, 0.35, 0.24], [1.4, -0.02, 0.28], [1.35, -0.4, 0.22]]) add(Bd, s * a, e, r, 0.09, 0, spine);
      }
      for (const e of [0.55, 0.15, -0.25]) add(Bd, Math.PI, e, 0.42, 0.09, 0, spine);
      k.add(limb(ringPts(16, (t) => { const a = t * TAU, f = Math.max(0, Math.cos(a)); return [Math.sin(a) * 0.19, 0.585 - f * f * 0.12, Math.cos(a) * (0.18 + f * 0.05)]; }), () => 0.0065, 6, 30), '#4a3528', { b: 'chest', o: 0 }); // 호루라기
      k.add(limb([[-0.03, 0.432, 0.262], [0.034, 0.432, 0.262]], () => 0.0265, Q(14), 3), '#c3ccd1', { b: 'chest' }); k.add(rbox(0.05, 0.022, 0.026, 0.006, 1), '#dde4e8', { b: 'chest', o: 0, m: M(0.045, 0.448, 0.262) });
      const pts = [[0, 0.2, -0.2], [0.08, 0.17, -0.3], [0.19, 0.2, -0.33], [0.26, 0.31, -0.31], [0.27, 0.42, -0.3]];
      k.add(tail(pts, () => 0.04), '#f3932a', { b: 'tail' }); bands(k, pts, 0.0415, [0.3, 0.48, 0.66, 0.84], 0.07, d);
    } }),
  miri: () => animal({ body: '#e3bf80', belly: '#f8e8c5', muzzle: '#fbeed0', slim: 0.86, hr: [0.262, 0.236, 0.236], sq: 0.94, ears: 'side', ear: '#5a4030', earIn: '#3d2a20', earS: [0.042, 0.056], earX: 0.01, earY: 0.05, mzx: 0.42, mzy: 0.3, mzd: 0.045, nw: 0.026, browColor: '#c79c5c',
    face: { white: [1.4, 1.38], wx: 0.01, ex: 0.44, rx: 0.13, ry: 0.155, mouth: [0, -0.4, 0.12] },
    extra({ k, H }) {
      for (const s of [-1, 1]) {
        k.add(patch(H, { at: [s * 0.5, 0.05], rx: 0.32, ry: 0.34, tilt: s * -0.5, shape: (a) => 1 + 0.14 * Math.cos(2 * a), lift: 0.002, nu: Q(24), nv: 4 }), '#57392a', { b: 'head', o: 0, k: 0.3 }); // 눈가 무늬
        k.add(limb([[s * 0.036, 0.485, 0.225], [s * 0.04, 0.395, 0.24]], (t) => 0.027 + 0.008 * t, Q(14), 5), '#2b3238', { b: 'chest' });                                                                  // 쌍안경
        k.add(limb([[s * 0.036, 0.49, 0.225], [s * 0.1, 0.57, 0.13], [s * 0.12, 0.6, 0.02]], () => 0.005, 6, 8), '#2b3238', { b: 'chest', o: 0 });
      }
      k.add(rbox(0.05, 0.03, 0.03, 0.008, 1), '#3a444c', { b: 'chest', o: 0, m: M(0, 0.45, 0.232) });
      k.add(tail([[0, 0.2, -0.18], [0.03, 0.12, -0.28], [0.08, 0.1, -0.37], [0.13, 0.13, -0.44]], (t) => 0.036 * (1.05 - 0.6 * t)), '#dcb574', { b: 'tail' });
      k.add(limb([[0.108, 0.114, -0.41], [0.135, 0.132, -0.445]], (t) => 0.02 - 0.006 * t, 10, 3), '#57392a', { b: 'tail', o: 0 });
    } }),
  paka: () => animal({ body: '#fbf6ea', head: '#fdf3df', belly: '#f3ddb9', wool: 33, tumR: 0.5, tumX: 0.52, tumY: -0.12, muzzle: '#f6e3c4', mzx: 0.33, mzy: 0.27, mzd: 0.05, nose: '#8a5f49', nw: 0.022, ny: -0.2, ears: 'spoon', ear: '#fbf2df', earIn: '#ecc9a2', feet: '#e9cba0', tall: 0.06, hr: [0.252, 0.256, 0.232],
    face: { white: null, brow: null, ex: 0.44, ey: 0.04, rx: 0.15, ry: 0.19, mouth: [0, -0.42, 0.09], cheek: [0.74, -0.2, 0.12, 0.08], cheekColor: '#f5bfa0' },
    extra({ k, H, hy }) {
      fleece(k, H, 5, '#fffbf1', 1.75, 0.5, 0.66);
      for (let i = 0; i < 5; i++) k.add(blobAt(-0.13 + i * 0.065, hy + 0.165 - Math.abs(i - 2) * 0.012, 0.2 - Math.abs(i - 2) * 0.014, 0.045, 0.038, 0.036, 10, 8), '#fffbf1', { b: 'head', o: 0.4 });
      k.add(weave((u, v) => { const a = u * TAU, t = Math.min(v / 0.9, 1), q = t * Math.PI / 2, r = (0.196 + (v > 0.9 ? -0.02 : 0)) * Math.sin(q) * (1 + 0.022 * Math.abs(Math.cos(a * 15))); return [Math.sin(a) * r, hy + 0.215 + Math.cos(q) * 0.14, Math.cos(a) * r - 0.01]; }, Q(90), 10, { poleA: true }), '#b4d321', { b: 'head' }); // 라임 비니(뜨개 골)
      k.add(weave((u, v) => { const a = u * TAU, q = v * TAU, r = 0.196 + Math.cos(q) * 0.024 + 0.004 * Math.abs(Math.cos(a * 15)); return [Math.sin(a) * r, hy + 0.21 + Math.sin(q) * 0.032, Math.cos(a) * r - 0.01]; }, Q(90), 8), '#a3c41a', { b: 'head' });
      for (let i = 0; i < 16; i++) { const y = 1 - 2 * (i + 0.5) / 16, a = i * 2.4, r = Math.sqrt(1 - y * y); k.add(blobAt(Math.sin(a) * r * 0.03, hy + 0.365 + y * 0.03, Math.cos(a) * r * 0.03 - 0.01, 0.022, 0.022, 0.022, 7, 6), '#c8e03a', { b: 'head', o: 0.2 }); }
    } }),
  nabi: () => animal({ body: '#f7cf55', belly: '#fff0c9', muzzle: '#fff3d6', ears: 'tri', earIn: '#f7a79b', nose: '#f29a90', nw: 0.022, mzx: 0.56, mzy: 0.36, face: { brow: null, mouth: [0, -0.38, 0.13] },
    extra({ k, H, Bd, spine }) {
      const d = '#e2a02e', n = '#1b3a52', st = (S, a, e, rx, ry, t, b) => k.add(stripe(S, a, e, rx, ry, t), d, { b, o: 0, k: 0.3 });
      for (const x of [-0.2, 0, 0.2]) st(H, x, 0.86 - Math.abs(x) * 0.2, 0.052, 0.17, -x * 0.5, 'head');
      for (const s of [-1, 1]) {
        for (const [a, e] of [[1.35, 0.2], [1.32, -0.08], [1.36, -0.34]]) st(H, s * a, e, 0.2, 0.055, 0, 'head');
        for (const e of [0.2, -0.12]) st(Bd, s * 1.4, e, 0.2, 0.07, 0, spine);
        k.add(limb([[s * 0.015, 0.56, 0.215], [s * 0.06, 0.572, 0.228], [s * 0.112, 0.575, 0.212]], (t) => 0.014 + 0.034 * smooth(0, 0.9, t), Q(12), 8, 0.5), n, { b: 'chest' }); // 네이비 리본
        k.add(limb([[s * 0.014, 0.55, 0.222], [s * 0.05, 0.488, 0.238]], (t) => 0.012 + 0.016 * t, 10, 5, 0.4), n, { b: 'chest', o: 0.4 });
      }
      for (const e of [0.45, 0.1, -0.25]) st(Bd, Math.PI, e, 0.34, 0.075, 0, spine);
      k.add(blobAt(0, 0.56, 0.236, 0.022, 0.026, 0.018, 12, 8), '#234c6a', { b: 'chest', o: 0.3 });
      const pts = [[0, 0.2, -0.2], [0.08, 0.15, -0.3], [0.18, 0.17, -0.34], [0.25, 0.27, -0.33], [0.24, 0.36, -0.32]];
      k.add(tail(pts, () => 0.036), '#f7cf55', { b: 'tail' }); bands(k, pts, 0.0375, [0.42, 0.62, 0.82], 0.06, d);
    } }),
  raon: () => animal({ body: '#f9bd33', belly: '#ffeec0', muzzle: '#ffeec0', ears: 'none', mzx: 0.36, mzy: 0.28, mzd: 0.042, nose: '#4a2e22', browColor: '#b06a1c', hr: [0.258, 0.246, 0.236], face: { mouth: [0, -0.4, 0.12] },
    extra({ k, J, hy }) {
      const R = seeded(3), mane = '#df8d22', n = '#1b3a52';
      for (let q = 0; q < 3; q++) { // 갈기 세 겹
        const m = [15, 15, 12][q], rr = [0.285, 0.275, 0.2][q], z = [0.05, -0.07, -0.17][q];
        for (let i = 0; i < m; i++) { const a = (i / m) * TAU + q * 0.2, s = (q ? 0.092 : 0.078) + R() * 0.012; k.add(blobAt(Math.sin(a) * rr, hy + 0.01 + Math.cos(a) * rr * 0.98, z, s, s, s * 0.85, 11, 8), shade(mane, 0.94 + R() * 0.14), { b: 'head', o: 0.35 }); }
      }
      k.add(blobAt(0, hy + 0.02, -0.12, 0.24, 0.25, 0.17), mane, { b: 'head' });
      for (const [x, y] of [[-0.08, 0.31], [0.02, 0.335], [0.1, 0.305]]) k.add(blobAt(x, hy + y, 0.05, 0.07, 0.055, 0.065, 11, 8), mane, { b: 'head', o: 0.3 });
      for (const [s, b] of [[1, 'earL'], [-1, 'earR']]) { J[b] = [s * 0.2, hy + 0.2, 0.05]; k.add(limb([[s * 0.232, hy + 0.222, 0.06], [s * 0.232, hy + 0.222, 0.1]], () => 0.058, Q(16), 3), '#f9bd33', { b }); k.add(limb([[s * 0.232, hy + 0.222, 0.138], [s * 0.232, hy + 0.222, 0.146]], () => 0.034, Q(14), 2, 1), '#ffe3a0', { b, o: 0 }); }
      k.add(limb([[0, 0.55, 0.2], [0, 0.522, 0.228]], (t) => 0.026 - 0.008 * t, 8, 3, 0.8), n, { b: 'chest' }); // 네이비 넥타이
      k.add(limb([[0, 0.52, 0.228], [0, 0.45, 0.255], [0, 0.375, 0.268], [0, 0.335, 0.268]], (t) => (t < 0.8 ? 0.014 + 0.022 * t : 0.032 * (1 - t) / 0.2 + 0.002), 8, 12, 0.42), n, { b: 'chest', o: 0.4 });
      k.add(tail([[0, 0.2, -0.2], [0.07, 0.15, -0.3], [0.17, 0.16, -0.36], [0.24, 0.25, -0.36]], () => 0.021), '#f9bd33', { b: 'tail' }); k.add(blobAt(0.25, 0.28, -0.36, 0.045, 0.06, 0.045), mane, { b: 'tail' });
    } }),
  yeoul: () => animal({ body: '#f2663c', belly: '#fff6ec', muzzle: '#fff8f0', ears: 'tri', earIn: '#5b3226', earTip: '#6b3a2a', nose: '#3b2620', nw: 0.026, jowl: 0.16, browColor: '#a83c1e', face: { white: [1.45, 1.42], mouth: [0, -0.4, 0.15], cheek: null },
    mask: (H) => weave((u, v) => { // 뺨에서 턱까지 흰 털
      const s = u * 2 - 1, A = Math.abs(s), e0 = -0.04 - 0.3 * Math.pow(1 - Math.min(1, A * 1.6), 1.2) + 0.03 * A, e = lerp(e0, -1.15 + 0.35 * s * s, v), d = dirOf(s * 1.42 * (1 - 0.1 * v), Math.PI / 2 - e), p = H(...d), f = v <= 0 || v >= 1 || A >= 1 ? -0.003 : 0.004;
      return [p[0] + d[0] * f, p[1] + d[1] * f, p[2] + d[2] * f];
    }, Q(36), Q(14), { open: true }),
    extra({ k, HF }) {
      const fr = { b: 'head', o: 0, k: 0 }, c0 = '#4a352c'; // 둥근 안경
      for (const s of [-1, 1]) {
        const c = on(HF, s * 0.43, 0.06, 0.034);
        k.add(limb(ringPts(20, (t) => { const a = t * TAU; return [c[0] + Math.cos(a) * 0.074, c[1] + Math.sin(a) * 0.074, c[2] - s * Math.cos(a) * 0.022]; }), () => 0.0052, 6, 26), c0, fr);
        k.add(limb([[c[0] + s * 0.072, c[1], c[2] - 0.02], [s * 0.285, c[1] + 0.005, 0.12], [s * 0.3, c[1], 0.02]], () => 0.0048, 6, 6), c0, fr);
      }
      const c = on(HF, 0, 0.09, 0.03); k.add(limb([[-0.056, c[1] - 0.012, c[2] - 0.004], [0, c[1] + 0.004, c[2] + 0.008], [0.056, c[1] - 0.012, c[2] - 0.004]], () => 0.0048, 6, 4), c0, fr);
      k.add(tail([[0, 0.2, -0.18], [0.1, 0.17, -0.3], [0.2, 0.25, -0.34], [0.25, 0.4, -0.33]], (t) => 0.05 + 0.075 * Math.sin(Math.PI * clamp(t * 0.8 + 0.08, 0, 1))), '#f2663c', { b: 'tail' });
      k.add(tail([[0.225, 0.345, -0.335], [0.25, 0.42, -0.33], [0.262, 0.52, -0.32]], (t) => 0.099 * (1 - 0.86 * t)), '#fff6ec', { b: 'tail', o: 0 });
    } }),
  tori: () => animal({ body: '#bfc4ca', belly: '#fbf5ea', muzzle: '#fbf5ea', ears: 'long', earIn: '#f6ab9f', nose: '#f29a90', nw: 0.018, mzx: 0.6, mzy: 0.42, hr: [0.262, 0.236, 0.232], tall: 0.28, face: { white: null, brow: null, ex: 0.42, rx: 0.16, ry: 0.2, mouth: [0, -0.36, 0.13] },
    extra({ k, H, hy }) {
      const y = '#FFD21A'; // 노란 헤드폰
      for (const s of [-1, 1]) k.add(patch(H, { at: [s * 0.42, 0.06], rx: 0.27, ry: 0.32, lift: 0.0025, nu: Q(22), nv: 3 }), '#fbf5ea', { b: 'head', o: 0, k: 0.4 });
      k.add(patch(H, { at: [0, -0.335], rx: 0.045, ry: 0.05, lift: 0.036, shape: squareish(4), nu: 12, nv: 2 }), '#ffffff', { b: 'head', o: 0, k: 0 });
      k.add(limb(ringPts(16, (t) => { const a = t * Math.PI; return [Math.cos(a) * 0.298, hy + 0.02 + Math.sin(a) * 0.275, -0.012]; }), () => 0.017, Q(12), 26, 1.3), y, { b: 'head' });
      for (const s of [-1, 1]) { k.add(limb([[s * 0.268, hy - 0.01, 0], [s * 0.335, hy - 0.01, 0]], (t) => 0.082 - 0.012 * t * t, Q(22), 5, 1), y, { b: 'head' }); }
      for (let i = 0; i < 14; i++) { const q = 1 - 2 * (i + 0.5) / 14, a = i * 2.4, r = Math.sqrt(1 - q * q); k.add(blobAt(Math.sin(a) * r * 0.04, 0.24 + q * 0.04, -0.27 + Math.cos(a) * r * 0.035, 0.035, 0.035, 0.035, 8, 7), '#fbf5ea', { b: 'tail', o: 0.2 }); } // 솜꼬리
    } }),
};
