/* 등장인물 1 — 사람(아이·어른·조용민 대표)과 뼈대. 점토 결 한 덩어리로 짓고 뼈로 움직인다.
   한 사람 = 그리기 호출 1번(그림자 1번). R = 그 인물의 오른손(+z를 보고 설 때 -x). 동물 친구들은 friends.js. */
import * as THREE from './three.min.js';
import { TAU, V, M, lerp, clamp, smooth, seeded, weave, blob, dirOf, ell, patch, limb, rbox, Mold, CLAY, canvasTex, mesh, FONT, COARSE } from './kit.js';
import { FRIENDS } from './friends.js';

const PARENT = {
  hips: null, chest: 'hips', head: 'chest', uArmL: 'chest', lArmL: 'uArmL', uArmR: 'chest', lArmR: 'uArmR',
  thighL: 'hips', shinL: 'thighL', footL: 'shinL', thighR: 'hips', shinR: 'thighR', footR: 'shinR',
  eyes: 'head', brow: 'head', mouthA: 'head', mouthB: 'head', pack: 'chest', tail: null, earL: 'head', earR: 'head',
};
const NAMES = Object.keys(PARENT);
export const IDX = Object.fromEntries(NAMES.map((n, i) => [n, i]));
const DETAIL = COARSE ? 0.68 : 1;                                        // 휴대폰은 면을 줄인다
export const Q = (n) => Math.max(6, Math.round(n * DETAIL));

// ---------- 함께 쓰는 손놀림 ----------
export const blobAt = (cx, cy, cz, rx, ry, rz, nu = 16, nv = 11) => blob(ell(cx, cy, cz, rx, ry, rz), Q(nu), Q(nv));
export const on = (S, a, e, lift = 0) => { const d = dirOf(a, Math.PI / 2 - e), p = S(...d); return [p[0] + d[0] * lift, p[1] + d[1] * lift, p[2] + d[2] * lift]; };
export function wire(S, pts, r, lift = 0.002, nu = 6) { // 겉면을 따라가는 가는 선(입·눈썹)
  return limb(pts.map(([a, e]) => on(S, a, e, lift)), typeof r === 'function' ? r : () => r, nu, 8);
}
export const bend = (y0, y1, up, low) => (x, y) => { const w = smooth(y1, y0, y); return w >= 1 ? [[up, 1]] : w <= 0 ? [[low, 1]] : [[up, w], [low, 1 - w]]; };
const _h = new THREE.Color();
export function shade(c, f) { _h.set(c); _h.r = Math.min(1, _h.r * f); _h.g = Math.min(1, _h.g * f); _h.b = Math.min(1, _h.b * f); return '#' + _h.getHexString(); }
export const ringPts = (n, fn) => Array.from({ length: n + 1 }, (_, i) => fn(i / n));
export const squareish = (p) => (a) => 1 / Math.pow(Math.pow(Math.abs(Math.cos(a)), p) + Math.pow(Math.abs(Math.sin(a)), p), 1 / p);
const grin = (a) => (Math.sin(a) > 0 ? 0.42 + 0.58 * Math.pow(Math.abs(Math.cos(a)), 3) : 1); // 활짝 벌린 입

export function face(k, H, o) { // 눈·눈썹·입·볼 — 사람과 동물이 같이 쓴다
  const { ex, ey, rx, ry } = o, bare = { b: 'eyes', o: 0, k: 0 };
  for (const s of [-1, 1]) {
    if (o.white) k.add(patch(H, { at: [s * (ex + (o.wx || 0)), ey + 0.02], rx: rx * o.white[0], ry: ry * o.white[1], lift: 0.003, dome: 0.006, nu: Q(24), nv: 3 }), '#ffffff', { b: 'eyes', o: 0, k: 0.3 });
    k.add(patch(H, { at: [s * ex, ey], rx, ry, lift: 0.008, dome: rx * 0.05, nu: Q(20), nv: 4 }), o.iris || '#2b1a13', bare);
    if (o.iris2) k.add(patch(H, { at: [s * ex, ey - ry * 0.2], rx: rx * 0.72, ry: ry * 0.66, lift: 0.0115, dome: rx * 0.05, nu: 14, nv: 3 }), o.iris2, bare);
    k.add(patch(H, { at: [s * ex + rx * 0.32, ey + ry * 0.4], rx: rx * 0.34, ry: rx * 0.36, lift: 0.0145 + rx * 0.04, dome: 0.002, nu: 10, nv: 2 }), '#ffffff', bare);
    k.add(patch(H, { at: [s * ex - rx * 0.34, ey - ry * 0.42], rx: rx * 0.16, ry: rx * 0.17, lift: 0.0145 + rx * 0.03, dome: 0.001, nu: 8, nv: 2 }), '#ffffff', bare);
    if (o.cheek) k.add(patch(H, { at: [s * o.cheek[0], o.cheek[1]], rx: o.cheek[2], ry: o.cheek[3], lift: 0.0022, nu: 14, nv: 2 }), o.cheekColor || '#f49a94', { b: 'head', o: 0, k: 0.2 });
    if (o.brow) k.add(wire(H, [[s * (ex - rx * 0.95), o.brow[0]], [s * (ex + rx * 0.05), o.brow[0] + o.brow[1]], [s * (ex + rx * 1.05), o.brow[0] - o.brow[1] * 0.2]], (t) => o.brow[2] * (0.55 + 0.6 * Math.sin(Math.PI * (0.15 + t * 0.7))), 0.002), o.browColor, { b: 'brow', o: 0, k: 0 });
  }
  const [mx, my, mw] = o.mouth; // 자리·폭. 다문 입(mouthA)과 활짝 벌린 입(mouthB)을 번갈아 보인다
  if (o.smile !== false) k.add(wire(H, [[mx - mw, my + mw * 0.34], [mx - mw * 0.55, my - mw * 0.12], [mx, my - mw * 0.26], [mx + mw * 0.55, my - mw * 0.12], [mx + mw, my + mw * 0.34]], o.lip || 0.0042, 0.003), o.lipColor || '#7a3b30', { b: 'mouthA', o: 0, k: 0 });
  const mz = o.mouthLift || 0, mk = mz ? 1.14 : 1; // 주둥이가 볼록한 친구는 입을 더 띄우고 조금 크게
  k.add(patch(H, { at: [mx, my], rx: mw * 1.05 * mk, ry: mw * 0.98 * mk, shape: grin, lift: 0.004 + mz, nu: Q(22), nv: 3 }), '#8f2f2c', { b: 'mouthB', o: 0, k: 0 });
  k.add(patch(H, { at: [mx, my - mw * 0.52 * mk], rx: mw * 0.62 * mk, ry: mw * 0.36 * mk, lift: 0.007 + mz, dome: 0.002, nu: 12, nv: 2 }), '#f07f78', { b: 'mouthB', o: 0, k: 0 });
}

// ---------- 머리카락: 정수리에서 흘러내린 점토 가닥 ----------
function hair(H, o) {
  const n = o.locks || 9, F = o.front ?? 1.02, SD = o.side ?? 1.62, BK = o.back ?? 2.15, drop = o.drop || 0;
  const f = [], g = weave((u, v) => {
    const a = u * TAU, aw = a > Math.PI ? a - TAU : a, A = Math.abs(aw);
    const k = Math.min(v / 0.84, 1), tuck = v > 0.84 ? (v - 0.84) / 0.16 : 0;
    const lk = Math.abs(Math.sin((aw + (o.sweep || 0.5) * (1 - k)) * n / 2));
    const wv = 0.5 + 0.5 * Math.sin((aw + (o.sweep || 0.5) * (1 - k)) * n * 1.5 + 0.7); // 가닥 속 잔결
    f.push((0.7 + 0.3 * smooth(0, 0.45, lk)) * (0.94 + 0.12 * wv) * (1 + (0.55 + 0.35 * wv) * smooth(0.3, 0.42, k) * smooth(0.62, 0.48, k) * smooth(0.25, 0.8, lk)));
    const fr = 1 - smooth(0.72, 1.12, A), bk = smooth(1.75, 2.35, A);
    let L = lerp(lerp(SD, BK, bk), F, fr) + lk * (o.zig ?? 0.13) * (0.5 + 0.5 * fr);
    if (o.part) L += o.part * aw * fr;                                    // 가르마
    const D = drop * smooth(0.95, 1.35, A);
    const th = (o.th ?? 0.018) + (o.top || 0) * Math.pow(1 - k, 1.5) + (o.lump ?? 0.02) * lk * smooth(0.05, 0.7, k) - 0.006 * smooth(0.12, 0, lk) * smooth(0.1, 0.4, k);
    const flat = o.under ? smooth(1.42, 1.16, k * L) : 0;                     // 모자 속은 눌린다
    const out = lerp(lerp(th, 0.002, flat), -0.014, tuck), t = k * L + Math.sin(tuck * Math.PI) * 0.03;
    if (D > 0 && t > 1.5) {                                               // 귀 아래로 곧게 내려오는 머리
      const d0 = dirOf(a, 1.5), b = H(...d0), f = (t - 1.5) / Math.max(0.12, L - 1.5), w = 1 - (o.curl || 0) * f * f * 0.12;
      return [b[0] * w + d0[0] * out, b[1] - f * D, b[2] * w + d0[2] * out];
    }
    const d = dirOf(a, t), p = H(...d);
    return [p[0] + d[0] * out, p[1] + d[1] * out, p[2] + d[2] * out];
  }, Q(96), Q(26), { poleA: true });
  g.userData.f = f; return g;
}
const glossy = (g, c) => { let i = 0; const f = g.userData.f; return () => shade(c, f[i++]); };
const HAIR = {
  short: { locks: 9, front: 0.98, side: 1.5, back: 2.12, sweep: 0.55, top: 0.012 },
  mop: { locks: 8, front: 1.12, side: 1.72, back: 2.2, sweep: 0.35, th: 0.024, lump: 0.024, top: 0.014 },
  crop: { locks: 12, front: 0.86, side: 1.42, back: 2.0, th: 0.013, lump: 0.016, sweep: 0.9, top: 0.014 },
  bob: { locks: 10, front: 1.06, side: 2.0, back: 2.2, drop: 0.165, curl: 1, sweep: 0.2, th: 0.02 },
  long: { locks: 11, front: 0.9, side: 2.05, back: 2.3, drop: 0.3, curl: 0.6, sweep: 0.25, part: 0.16, th: 0.018 },
  pony: { locks: 9, front: 0.95, side: 1.56, back: 2.05, sweep: 0.3, part: 0.14 },
  twin: { locks: 9, front: 1.04, side: 1.6, back: 2.05, sweep: 0.2 },
  gray: { locks: 10, front: 0.84, side: 1.5, back: 2.05, th: 0.014, lump: 0.017, sweep: 0.8 },
};

// ---------- 사람 ----------
function human(o) {
  const kid = !!o.kid, k = new Mold(IDX);
  const D = kid ? { hip: 0.42, tor: 0.275, sh: 0.122, h: [0.186, 0.176, 0.176], nk: 0.02, ua: 0.135, la: 0.125, lim: 1 }
    : { hip: 0.635, tor: 0.4, sh: 0.152, h: [0.186, 0.182, 0.176], nk: 0.035, ua: 0.195, la: 0.18, lim: 1.06 };
  const top = D.hip + D.tor, hy = top + D.nk + D.h[1] * 0.93, hz = 0.012, skin = o.skin, L = D.lim, dep = kid ? 0.8 : 0.72;
  const J = { hips: [0, D.hip, 0], chest: [0, D.hip + D.tor * 0.45, 0], head: [0, top + 0.005, 0], tail: [0, hy, -D.h[2]], earL: [0, hy, 0], earR: [0, hy, 0], pack: [0, top - 0.06, -0.07] };
  const H = (x, y, z) => { const low = smooth(0.15, -0.55, y); return [x * D.h[0] * (1 + 0.055 * low), hy + y * D.h[1] * (y < 0 ? 0.98 : 1), hz + z * D.h[2] * (1 + 0.02 * low)]; };
  const spine = bend(D.hip + D.tor * 0.62, D.hip + 0.04, 'chest', 'hips');

  // 몸통(옷): 어깨가 둥글고 밑단이 살짝 퍼지며 주름이 진다. T(둘레, 위→아래, 띄움)
  const hem = D.hip - (kid ? 0.055 : 0.07), fat = o.fat || 1;
  const wide = (v) => D.sh * fat * (0.36 + 0.64 * Math.pow(smooth(0, 0.2, v), 0.62)) * (1 - 0.03 * smooth(0.25, 0.55, v) + 0.1 * smooth(0.55, 1, v));
  const T = (u, v, up = 0) => {
    const a = u * TAU, s = Math.sin(a), c = Math.cos(a);
    const w = wide(v) * (1 + 0.026 * Math.sin(a * 5 + v * 9) * smooth(0.6, 1, v) + 0.018 * Math.sin(a * 3 - v * 16 + 1) * smooth(0.45, 0.8, v)) + up;
    return [Math.sign(s) * Math.pow(Math.abs(s), 0.86) * w, lerp(top + 0.004, hem, v) + 0.006 * Math.sin(a * 4) * smooth(0.8, 1, v), Math.sign(c) * Math.pow(Math.abs(c), 0.92) * (w * dep + up * 0.3) + 0.006 * smooth(0.3, 0.7, v)];
  };
  const shell = (col, up, v0, v1, u0 = 0, u1 = 1) => k.add(weave((u, v) => { // 옷 한 겹(끝단은 안으로 말아 두께를 준다)
    const t = v < 0.86 ? v / 0.86 : 1, tk = v > 0.86 ? (v - 0.86) / 0.14 : 0, p = T(lerp(u0, u1, u), lerp(v0, v1, t), up - tk * (up + 0.012));
    return [p[0], p[1] + tk * 0.008, p[2]];
  }, Q(34), Q(14), { poleA: v0 === 0, open: u1 - u0 < 1 }), col, { b: spine });
  k.add(limb([[0, top - 0.03, 0], [0, hy - D.h[1] * 0.8, hz * 0.6]], () => (kid ? 0.05 : 0.054), Q(12), 3), skin, { b: 'head' });
  shell(o.shirt, 0, 0, 1);
  k.add(blobAt(0, D.hip - 0.005, 0, D.sh * 0.97, kid ? 0.07 : 0.085, D.sh * dep * 0.93), o.pants, { b: 'hips' });

  for (const [s, n] of [[1, 'L'], [-1, 'R']]) {
    // 팔: 소매 길이 셋(짧은·접은·긴)
    const x = s * (D.sh * fat - (kid ? 0 : 0.006)), y = top - (kid ? 0.052 : 0.062), el = y - D.ua, wr = el - D.la, hb = 'lArm' + n, b = bend(el + 0.03, el - 0.03, 'uArm' + n, hb), sl = o.sleeve || o.shirt;
    J['uArm' + n] = [x, y, 0]; J[hb] = [x + s * 0.004, el, 0];
    if (o.sleeves === 'long') {
      k.add(limb([[x - s * 0.012, y + 0.012, 0], [x, y - D.ua * 0.5, 0], [x + s * 0.004, el, -0.002], [x + s * 0.002, wr + 0.012, 0]], (t) => 0.047 * L * (1 - 0.2 * t) * (1 + 0.05 * Math.sin(t * 26)), Q(14), Q(16)), sl, { b });
      k.add(limb([[x + s * 0.002, wr + 0.034, 0], [x + s * 0.002, wr + 0.012, 0]], () => 0.041 * L, Q(14), 2), o.cuff || sl, { b: hb, o: 0.4 });
    } else {
      const end = o.sleeves === 'roll' ? el + 0.012 : y - D.ua * 0.62;
      k.add(limb([[x, y - D.ua * 0.4, 0], [x + s * 0.004, el, 0], [x + s * 0.002, wr, 0]], (t) => 0.033 * L * (1 - 0.14 * t), Q(12), Q(12)), skin, { b });
      k.add(limb([[x - s * 0.012, y + 0.012, 0], [x, end + 0.006, 0]], (t) => 0.047 * L * (1 + 0.1 * t), Q(14), Q(6)), sl, { b });
      k.add(limb([[x, end + 0.018, 0], [x, end - 0.004, 0]], () => (o.sleeves === 'roll' ? 0.056 : 0.055) * L, Q(14), 2), o.cuff || sl, { b, o: 0.4 });
    }
    k.add(blobAt(x, wr - 0.022, 0.004, 0.031 * L, 0.038 * L, 0.027 * L), skin, { b: hb });
    k.add(blobAt(x - s * 0.006, wr - 0.012, 0.03, 0.0125, 0.021, 0.0125, 8, 7), skin, { b: hb, o: 0 });
    if (n === 'R') J.hand = [x, wr - 0.03, 0.014];

    // 다리: 반바지(치마)는 맨다리에 양말, 긴바지는 밑단
    const lx = s * D.sh * 0.5, kn = D.hip * 0.53, tb = 'thigh' + n, sb = 'shin' + n, fb = 'foot' + n, lb = bend(kn + 0.035, kn - 0.035, tb, sb);
    J[tb] = [lx, D.hip, 0]; J[sb] = [lx, kn, 0]; J[fb] = [lx, 0.075, 0];
    if (o.legs === 'short' || o.skirt) {
      k.add(limb([[lx, D.hip * 0.8, 0], [lx, kn, 0], [lx, 0.07, 0]], (t) => 0.041 * L * (1 - 0.16 * t), Q(12), Q(12)), skin, { b: lb });
      if (kid) {
        k.add(limb([[lx, 0.165, 0], [lx, 0.06, 0]], () => 0.039, Q(12), 4), o.socks || '#ffffff', { b: sb });
        k.add(limb([[lx, 0.168, 0], [lx, 0.156, 0]], () => 0.0435, Q(12), 2), o.socks || '#ffffff', { b: sb, o: 0 });
      }
      if (!o.skirt) k.add(limb([[lx * 0.92, D.hip - 0.01, 0], [lx * 1.06, kn + 0.045, 0]], (t) => 0.062 + 0.011 * t + 0.002 * Math.sin(t * 14), Q(16), Q(7)), o.pants, { b: tb });
    } else {
      k.add(limb([[lx * 0.94, D.hip - 0.01, 0], [lx * 1.02, kn, 0.002], [lx * 1.02, 0.085, -0.002]], (t) => (0.066 - 0.013 * t) * (1 + 0.035 * Math.sin(t * 20) * smooth(0.35, 1, t)), Q(16), Q(16)), o.pants, { b: lb });
      k.add(limb([[lx * 1.02, 0.098, -0.002], [lx * 1.02, 0.078, -0.002]], () => 0.0565, Q(16), 2), o.hem || o.pants, { b: sb, o: 0.3 });
    }
    // 신발: 밑창·몸·끈
    k.add(blob((dx, dy, dz) => [lx * 1.05 + dx * 0.046, 0.015 + dy * 0.017, 0.026 + dz * 0.09], Q(18), 6), o.sole || '#fbfbf8', { b: fb });
    k.add(blob((dx, dy, dz) => { const f = smooth(-0.2, 0.9, dz); return [lx * 1.05 + dx * (0.0405 + 0.003 * f), 0.026 + Math.max(dy, -0.25) * (0.06 - 0.024 * f), 0.022 + dz * 0.08]; }, Q(18), 10), o.shoes, { b: fb });
    for (const [q, w] of [[0.062, 0.045], [0.071, 0.028]]) k.add(limb([[lx * 1.05 - 0.02, q, w], [lx * 1.05 + 0.02, q, w]], () => 0.0045, 6, 3), o.lace || '#ffffff', { b: fb, o: 0 });
  }
  if (o.skirt) { // 주름치마 — 다리를 들면 자락이 따라간다
    const y0 = D.hip + 0.02, y1 = D.hip * o.skirt.len;
    k.add(weave((u, v) => {
      const a = u * TAU, t = Math.min(v / 0.88, 1), tk = v > 0.88 ? (v - 0.88) / 0.12 : 0, w = lerp(D.sh * 0.98, D.sh * o.skirt.flare, Math.pow(t, 0.8)) * (1 + 0.05 * Math.sin(a * 11) * t) - tk * 0.02;
      return [Math.sin(a) * w, lerp(y0, y1, t) + tk * 0.012, Math.cos(a) * w * 0.84];
    }, Q(66), Q(9)), o.skirt.color, { b: (x, y) => { const w = 0.62 * smooth(y0, y1, y) * Math.min(1, Math.abs(x) / 0.04); return [['hips', 1 - w], [x > 0 ? 'thighL' : 'thighR', w]]; } });
  }

  // 머리와 얼굴
  k.add(blob(H, Q(34), Q(26)), skin, { b: 'head' });
  for (const s of [-1, 1]) {
    k.add(blobAt(s * D.h[0] * 1.02, hy - 0.016, hz - 0.006, 0.022, 0.034, 0.024, 12, 9), skin, { b: 'head' });
    k.add(blobAt(s * D.h[0] * 1.11, hy - 0.016, hz + 0.002, 0.007, 0.018, 0.013, 8, 6), shade(skin, 0.82), { b: 'head', o: 0 });
  }
  k.add(blobAt(0, hy - D.h[1] * 0.2, hz + D.h[2] * 0.985, 0.0135, 0.0115, 0.012, 10, 7), shade(skin, 0.95), { b: 'head', o: 0 });
  const e = kid ? 1 : 0.86;
  face(k, H, { ex: 0.38, ey: -0.1, rx: 0.135 * e, ry: 0.185 * e, iris: '#2a1a14', cheek: [0.62, -0.36, 0.13, 0.085], cheekColor: '#f3a196',
    brow: [0.2, 0.045, kid ? 0.0058 : 0.0066], browColor: o.browColor || shade(o.hair, 0.9), mouth: [0, -0.46, 0.15], ...(o.face || {}) });
  J.eyes = on(H, 0, -0.1, -0.012); J.brow = on(H, 0, 0.2, -0.012); J.mouthA = on(H, 0, -0.47, -0.03); J.mouthB = on(H, 0, -0.42, -0.03);
  if (o.lash) for (const s of [-1, 1]) for (const q of [0, 1]) k.add(wire(H, [[s * (0.38 + 0.1 * e), -0.1 + (0.13 - q * 0.05) * e], [s * (0.38 + (0.175 + q * 0.008) * e), -0.1 + (0.185 - q * 0.075) * e]], 0.0028, 0.009, 5), '#2a1a14', { b: 'eyes', o: 0, k: 0 });

  const hc = o.hair, hs = o.hairStyle;
  if (hs === 'curly') { // 대표님 정본: 옆은 짧고 위는 짧은 곱슬 가닥이 겹친다
    k.add(hair(H, { locks: 16, front: 0.92, side: 1.52, back: 2.0, th: 0.005, lump: 0.004, zig: 0.05 }), shade(hc, 0.86), { b: 'head' });
    const R = seeded(77);
    for (let i = 0; i < 84; i++) {
      const a = i * 2.39996, d = dirOf(a, Math.sqrt((i + 0.5) / 84) * 1.12 - 0.1 + (Math.cos(a) > 0 ? 0.06 : -0.02)), p = H(...d), r = 0.024 + R() * 0.012;
      k.add(limb([[-r * 1.3, 0, 0], [0, r * 0.75, 0], [r * 1.35, -r * 0.1, 0]], (q) => r * (0.95 - 0.5 * q), 7, 4), shade(hc, 0.9 + R() * 0.32),
        { b: 'head', o: 0.35, m: M(p[0] + d[0] * 0.014, p[1] + d[1] * 0.02, p[2] + d[2] * 0.012, d[2] * 1.1 + R() * 0.5, a + 1.2 + R() * 1.6, -d[0] * 1.1) });
    }
  } else {
    const hg = hair(H, { ...HAIR[hs], under: (o.extras || []).some((e) => e[0] === 'cap' || e[0] === 'bucket') }); k.add(hg, glossy(hg, hc), { b: 'head' });
    if (hs === 'mop') k.add(limb([[0.004, hy + D.h[1] + 0.012, -0.01], [0.012, hy + D.h[1] + 0.045, -0.022], [0.034, hy + D.h[1] + 0.055, -0.022]], (t) => 0.012 * (1.05 - t), 8, 6), hc, { b: 'head', o: 0 });
    const bunch = (x, y, z, s, len, bone) => { // 묶은 머리
      J[bone] = [x, y, z];
      k.add(limb([[x, y, z], [x + s * 0.045, y - len * 0.25, z - 0.035], [x + s * 0.05, y - len * 0.7, z - 0.03], [x + s * 0.035, y - len, z - 0.005]], (t) => 0.036 * Math.sin(Math.PI * clamp(t * 0.86 + 0.16, 0, 1)) + 0.006, Q(12), Q(10)), hc, { b: bone });
      k.add(limb([[x - 0.006, y + 0.004, z], [x + s * 0.014, y - 0.012, z - 0.012]], () => 0.022, 10, 2), o.tie || '#069CBB', { b: 'head', o: 0 });
    };
    if (hs === 'pony') bunch(0, hy + 0.055, hz - D.h[2] - 0.012, 0, 0.2, 'tail');
    if (hs === 'twin') { bunch(D.h[0] * 0.98, hy + 0.01, hz - 0.045, 1, 0.17, 'earL'); bunch(-D.h[0] * 0.98, hy + 0.01, hz - 0.045, -1, 0.17, 'earR'); }
  }
  dress(k, o, { D, J, H, T, shell, top, hy, hz, kid, spine, dep });
  return { mold: k, J, h: hy + D.h[1] + 0.05, kid, kind: 'human', ua: D.ua, la: D.la + 0.03, sh: top - (kid ? 0.052 : 0.062), leg: D.hip, thigh: D.hip * 0.47, shin: D.hip * 0.53 - 0.075, headY: hy };
}

// 옷가지·소품
function dress(k, o, { D, J, H, T, shell, top, hy, hz, kid, spine, dep }) {
  const front = (v, x, up) => [x, T(0, v)[1], T(0, v)[2] * Math.sqrt(Math.max(0, 1 - Math.pow(Math.abs(x) / (D.sh * 1.05), 2.4))) + up];
  const edge = (u, up, c, r) => { for (const s of [-1, 1]) k.add(limb([[s * 0.052, top + 0.005, 0.03], [s * 0.058, top - 0.06, D.sh * dep * 0.93], ...[0.45, 0.7, 0.95].map((v) => T(s > 0 ? u : 1 - u, v, up))], () => r, 6, 12), shade(c, 0.82), { b: spine, o: 0 }); };
  const chestS = (v, drop, s) => (x, y, z) => { const p = T(Math.atan2(x, z) / TAU, v); return [p[0], top - drop + y * s, p[2]]; };
  for (const [n, c, c2] of o.extras || []) {
    if (n === 'collar') { // 셔츠 깃
      for (const s of [-1, 1]) k.add(rbox(0.066, 0.034, 0.012, 0.005, 1), c, { b: 'chest', o: 0.4, m: M(s * 0.036, top - 0.012, D.sh * 0.44, -0.75, s * 0.42, s * -0.42) });
      k.add(limb(ringPts(8, (t) => { const a = 0.6 + t * (TAU - 1.2); return [Math.sin(a) * 0.056, top + 0.01, Math.cos(a) * 0.052]; }), () => 0.017, 8, 14), c, { b: 'chest', o: 0.4 });
    } else if (n === 'buttons') {
      k.add(limb([0.1, 0.4, 0.7, 0.97].map((v) => front(v, 0, 0.001)), () => 0.007, 6, 10, 1.6), shade(o.shirt, 0.92), { b: spine, o: 0 });
      for (let i = 0; i < 5; i++) k.add(blobAt(...front(0.2 + i * 0.165, 0, 0.007), 0.0075, 0.0075, 0.004, 8, 6), c, { b: spine, o: 0, k: 0 });
    } else if (n === 'neck') { // 둥근 목둘레
      k.add(limb(ringPts(16, (t) => { const a = t * TAU; return [Math.sin(a) * 0.06, top + 0.006 - Math.cos(a) * 0.01, Math.cos(a) * 0.055 + 0.002]; }), () => 0.0095, 8, 20), c, { b: 'chest', o: 0.3 });
    } else if (n === 'hood') {
      k.add(limb(ringPts(12, (t) => { const a = 0.75 + t * (TAU - 1.5); return [Math.sin(a) * 0.088, top + 0.004 - Math.cos(a) * 0.014, Math.cos(a) * 0.078 - 0.012]; }), (t) => 0.02 + 0.016 * Math.sin(t * Math.PI), Q(12), 18), c, { b: 'chest' });
      for (const s of [-1, 1]) k.add(limb([[s * 0.032, top - 0.012, D.sh * 0.52], [s * 0.034, top - 0.07, D.sh * 0.79 + 0.004]], () => 0.0042, 6, 4), '#ffffff', { b: 'chest', o: 0 });
      k.add(patch(chestS(0.72, 0.27, 0.13), { at: [0, 0], rx: 0.62, ry: 0.3, lift: 0.006, shape: squareish(4), nu: 24, nv: 3 }), shade(c, 0.93), { b: spine, o: 0 });
    } else if (n === 'stripes') {
      for (const v of c2) k.add(weave((u, w) => T(u, v + (w - 0.5) * 0.075, w > 0 && w < 1 ? 0.0028 : -0.002), Q(34), 3), c, { b: spine, o: 0 });
    } else if (n === 'badge') { // 가슴 별
      k.add(patch(chestS(0.45, 0.12, 0.12), { at: [0, 0], rx: 0.42, ry: 0.36, lift: 0.0035, nu: 30, nv: 2, shape: (a) => 0.72 + 0.28 * Math.cos(5 * (a - Math.PI / 2)) }), c, { b: spine, o: 0, k: 0.3 });
    } else if (n === 'vest') { // 봉사 조끼: 앞이 열리고 반사띠가 있다
      shell(c, 0.014, 0.07, 0.95, 0.045, 0.955);
      for (const v of [0.52, 0.66]) k.add(weave((u, w) => T(lerp(0.052, 0.948, u), v + (w - 0.5) * 0.07, w > 0 && w < 1 ? 0.018 : 0.008), Q(34), 3, { open: true }), '#f2f7f8', { b: spine, o: 0 });
      edge(0.047, 0.014, c, 0.0075);
    } else if (n === 'cardigan') {
      const up = o.skirt ? 0.034 : 0.011; // 치마 위에 걸치면 허리가 비집고 나오지 않게 더 넉넉히
      shell(c, up, 0.05, 1, 0.055, 0.945); edge(0.057, up + 0.001, c, 0.0095);
    } else if (n === 'backpack') { // 책가방: 몸·뚜껑·앞주머니·지퍼·손잡이·옆주머니·어깨끈·이름표
      const w = kid ? 0.215 : 0.24, h = kid ? 0.255 : 0.3, z = -D.sh * dep - 0.05, y = top - h * 0.53, dk = shade(c, 0.74), zf = D.sh * dep;
      J.pack = [0, top - 0.03, z + 0.05];
      k.add(rbox(w, h, 0.115, 0.045, 3), c, { b: 'pack', m: M(0, y, z) });
      k.add(rbox(w * 1.03, h * 0.42, 0.125, 0.04, 3), dk, { b: 'pack', o: 0.6, m: M(0, y + h * 0.31, z - 0.004, 0.06) });
      k.add(rbox(w * 0.74, h * 0.36, 0.05, 0.022, 2), c2, { b: 'pack', m: M(0, y - h * 0.24, z - 0.062) });
      k.add(limb([[-w * 0.3, y - h * 0.13, z - 0.09], [w * 0.3, y - h * 0.13, z - 0.09]], () => 0.0045, 6, 3), dk, { b: 'pack', o: 0 });
      k.add(limb([[-0.03, y + h * 0.5, z], [-0.024, y + h * 0.5 + 0.03, z], [0.024, y + h * 0.5 + 0.03, z], [0.03, y + h * 0.5, z]], () => 0.008, 8, 8), dk, { b: 'pack', o: 0 });
      k.add(rbox(0.036, 0.024, 0.006, 0.003, 1), '#ffffff', { b: 'pack', o: 0, m: M(0, y + h * 0.27, z - 0.069, 0.06) });
      for (const s of [-1, 1]) {
        k.add(rbox(0.03, h * 0.34, 0.08, 0.013, 2), c2, { b: 'pack', o: 0.4, m: M(s * w * 0.5, y - h * 0.24, z) });
        k.add(limb([[s * 0.062, top - 0.02, -zf * 0.86], [s * 0.07, top + 0.012, -zf * 0.2], [s * 0.074, top - 0.03, zf * 0.78], [s * 0.084, top - 0.1, zf * 1.02], [s * 0.1, top - 0.17, zf * 0.72], [s * (D.sh + 0.004), top - 0.19, 0], [s * 0.09, top - 0.19, -zf * 0.95]], () => 0.0085, 8, Q(26), 1.9), dk, { b: 'chest', o: 0.3 });
      }
    } else if (n === 'lanyard') { // 이름표 목걸이
      const p = front(0.62, 0, 0.018);
      for (const s of [-1, 1]) k.add(limb([[s * 0.05, top + 0.012, 0.005], [s * 0.04, top - 0.06, D.sh * 0.68 + 0.012], [0, p[1] + 0.05, p[2]]], () => 0.0048, 6, 8, 1.4), c, { b: 'chest', o: 0 });
      k.add(rbox(0.058, 0.076, 0.008, 0.005, 1), '#ffffff', { b: 'chest', o: 0.3, m: M(p[0], p[1], p[2] + 0.002) });
      k.add(rbox(0.04, 0.012, 0.004, 0.002, 1), '#069CBB', { b: 'chest', o: 0, m: M(p[0], p[1] + 0.022, p[2] + 0.007) });
      k.add(blobAt(p[0], p[1] - 0.008, p[2] + 0.007, 0.013, 0.015, 0.002, 10, 6), '#cfe3e8', { b: 'chest', o: 0 });
    } else if (n === 'cap') { // 야구 모자: 챙·단추·이음선
      const C = (d) => { const p = H(...d); return [p[0] + d[0] * 0.028, p[1] + d[1] * 0.034, p[2] + d[2] * 0.028]; };
      k.add(weave((u, v) => { const t = Math.min(v / 0.88, 1) * 1.28, tk = v > 0.88 ? (v - 0.88) / 0.12 : 0, d = dirOf(u * TAU, t), p = C(d); return [p[0] - d[0] * tk * 0.03, p[1], p[2] - d[2] * tk * 0.03]; }, Q(36), Q(12), { poleA: true }), c, { b: 'head' });
      for (const [q, col] of [[0, c2 || c], [1, shade(c2 || c, 0.72)]]) k.add(weave((u, v) => { const a = (q ? 0.5 - u : u - 0.5) * 2.1, r = 0.085 * Math.sin(v * Math.PI / 2), p = C(dirOf(a, 1.24)); return [p[0] * (1 + r * 0.7), p[1] - r * 0.24 - a * a * 0.012 * v - q * 0.005, p[2] + Math.cos(a) * r]; }, Q(20), 5, { open: true }), col, { b: 'head', o: q ? 0 : 0.5 });
      k.add(blobAt(0, hy + D.h[1] + 0.035, hz, 0.012, 0.007, 0.012, 10, 6), shade(c, 0.8), { b: 'head', o: 0 });
      for (let i = 0; i < 6; i++) k.add(limb([0.12, 0.45, 0.8, 1.15].map((t) => C(dirOf(i * TAU / 6 + 0.5, t))), () => 0.0032, 5, 6), shade(c, 0.82), { b: 'head', o: 0 });
    } else if (n === 'bucket') { // 벙거지
      k.add(weave((u, v) => {
        const a = u * TAU, t = Math.min(v / 0.6, 1), b = v > 0.6 ? (v - 0.6) / 0.4 : 0, d = dirOf(a, t * 1.12), p = H(...d), bw = b < 0.8 ? b / 0.8 : 1 - (b - 0.8) * 0.6;
        return [p[0] + d[0] * 0.032 + Math.sin(a) * bw * 0.066, p[1] + d[1] * 0.036 - bw * 0.05 - (b > 0.8 ? 0.004 : 0), p[2] + d[2] * 0.032 + Math.cos(a) * bw * 0.066];
      }, Q(40), Q(18), { poleA: true }), c, { b: 'head' });
      k.add(limb(ringPts(24, (t) => { const d = dirOf(t * TAU, 1.1), p = H(...d); return [p[0] + d[0] * 0.035, p[1] + 0.012, p[2] + d[2] * 0.035]; }), () => 0.009, 6, 30, 0.7), c2, { b: 'head', o: 0 });
    } else if (n === 'glasses') { // 안경테
      const z = hz + D.h[2] * 0.97, y = on(H, 0, -0.08)[1], rd = c2 === 'round', f = squareish(rd ? 2 : 5), w = rd ? 0.037 : 0.045, h = rd ? 0.037 : 0.036, g = { b: 'head', o: 0, k: 0 };
      for (const s of [-1, 1]) {
        const cx = s * 0.0635;
        k.add(limb(ringPts(24, (t) => { const a = t * TAU, x = cx + Math.cos(a) * f(a) * w; return [x, y + Math.sin(a) * f(a) * h, z + 0.012 - Math.abs(x) * 0.16]; }), () => (rd ? 0.0045 : 0.0078), 8, 28), c, g);
        k.add(limb([[s * 0.106, y + 0.012, z - 0.006], [s * (D.h[0] + 0.012), y + 0.012, hz + 0.06], [s * (D.h[0] + 0.01), y + 0.004, hz - 0.02]], () => 0.0058, 6, 8), c, g);
      }
      k.add(limb([[-0.02, y + 0.008, z + 0.012], [0, y + 0.013, z + 0.017], [0.02, y + 0.008, z + 0.012]], () => 0.006, 6, 5), c, g);
    } else if (n === 'headphones') { // 대표님 정본: 보라 띠·파랑 컵·분홍 패드
      const R = D.h[0] + 0.03;
      k.add(limb(ringPts(14, (t) => { const a = t * Math.PI; return [Math.cos(a) * R, hy + 0.012 + Math.sin(a) * (D.h[1] + 0.044), hz - 0.012]; }), () => 0.0135, Q(10), Q(24), 1.5), '#8d55c6', { b: 'head' });
      for (const s of [-1, 1]) {
        k.add(limb([[s * R, hy + 0.055, hz - 0.012], [s * (R + 0.012), hy, hz - 0.012]], () => 0.013, 8, 4), '#3d6fd8', { b: 'head', o: 0 });
        k.add(limb([[s * (R - 0.004), hy - 0.022, hz - 0.008], [s * (R + 0.03), hy - 0.022, hz - 0.008]], (t) => 0.05 - 0.012 * t * t, Q(18), 4), '#3d6fd8', { b: 'head' });
        k.add(limb([[s * (R - 0.03), hy - 0.022, hz - 0.006], [s * (R - 0.01), hy - 0.022, hz - 0.006]], () => 0.042, Q(16), 3), '#e2476c', { b: 'head' });
      }
    } else if (n === 'mustache') {
      k.add(wire(H, [[-0.16, -0.36], [0, -0.31], [0.16, -0.36]], (t) => 0.009 * Math.sin(Math.PI * (0.12 + t * 0.76)), 0.004, 8), c, { b: 'head', o: 0, k: 0 });
    }
  }
}

// ---------- 사람 옷장 ----------
const PEOPLE = {
  student: { kid: true, skin: '#f7cda8', hair: '#4a2f22', hairStyle: 'mop', shirt: '#ffffff', sleeve: '#12a3c0', cuff: '#ffffff', legs: 'short', pants: '#2f4f86', shoes: '#e8574f', extras: [['neck', '#12a3c0'], ['badge', '#cadb2e'], ['backpack', '#0898b6', '#5cc3d4']] },
  studentG: { kid: true, skin: '#f9d3b2', hair: '#5b3524', hairStyle: 'twin', tie: '#ef7d86', shirt: '#f9c4cb', sleeve: '#fff4f2', cuff: '#f9c4cb', skirt: { color: '#4c638f', len: 0.62, flare: 1.5 }, pants: '#4c638f', shoes: '#7a4b3a', lace: '#7a4b3a', sole: '#e9ded0', lash: true, extras: [['neck', '#ffffff'], ['backpack', '#8a6cc0', '#b8a2de']] },
  studentB: { kid: true, skin: '#eebf95', hair: '#241d1a', hairStyle: 'short', shirt: '#8fd0c4', legs: 'short', pants: '#5b5148', shoes: '#ffffff', sole: '#dfe6e8', lace: '#8fd0c4', extras: [['stripes', '#ffffff', [0.42, 0.62, 0.82]], ['neck', '#ffffff'], ['cap', '#24485e', '#ef7d6e'], ['backpack', '#ef7d6e', '#f7aa9c']] },
  teacher: { skin: '#f6caa4', hair: '#4a2f24', hairStyle: 'bob', shirt: '#fbf3e2', sleeves: 'long', sleeve: '#8aa782', skirt: { color: '#33506a', len: 0.42, flare: 1.42 }, pants: '#33506a', shoes: '#7a4b3a', lace: '#7a4b3a', sole: '#5a372b', lash: true, extras: [['cardigan', '#8aa782'], ['neck', '#fbf3e2'], ['lanyard', '#0b6c7d']] },
  company: { skin: '#eec198', hair: '#2a2320', hairStyle: 'crop', shirt: '#ffffff', sleeves: 'roll', pants: '#34465a', shoes: '#4b5661', extras: [['collar', '#ffffff'], ['vest', '#8ecb3f'], ['cap', '#6fb22f', '#5b9a24']] },
  companyW: { skin: '#f8cfae', hair: '#3a2620', hairStyle: 'long', shirt: '#ffffff', sleeves: 'long', pants: '#34465a', shoes: '#ffffff', sole: '#d7dfe2', lash: true, extras: [['collar', '#ffffff'], ['vest', '#8ecb3f']] },
  resident: { skin: '#f3c79f', hair: '#6a4630', hairStyle: 'pony', tie: '#ffffff', shirt: '#9fcfe0', sleeves: 'long', pants: '#5d7ea3', hem: '#86a4c4', shoes: '#ffffff', sole: '#e2e8ea', lash: true, extras: [['hood', '#9fcfe0'], ['bucket', '#f3ead6', '#d9c6a0']] },
  elder: { skin: '#eebf98', hair: '#d9d8d2', hairStyle: 'gray', browColor: '#c9c6bf', shirt: '#fbf7ec', sleeves: 'long', sleeve: '#4f7f78', pants: '#75675a', shoes: '#4f3b30', lace: '#4f3b30', sole: '#3b2c24', fat: 1.06, extras: [['cardigan', '#4f7f78'], ['collar', '#fbf7ec'], ['glasses', '#6b4a34', 'round'], ['mustache', '#e6e4de']] },
  ceo: { skin: '#eab48c', hair: '#3a322e', hairStyle: 'curly', browColor: '#2a2320', shirt: '#7a8456', sleeves: 'roll', pants: '#efe6d3', shoes: '#ffffff', sole: '#eef1f1', face: { brow: [0.33, 0.05, 0.0088], rx: 0.098, ry: 0.13, cheek: [0.62, -0.38, 0.12, 0.07] }, extras: [['collar', '#737d50'], ['buttons', '#5f6842'], ['glasses', '#1d1d1f', 'square'], ['headphones']] },
};
export const CHAR_KEYS = [...Object.keys(PEOPLE), ...Object.keys(FRIENDS)];

// ---------- 뼈대에 입히기 ----------
const CACHE = {};
export function sculpt(key) { // 모양은 종류마다 한 번만 짓는다
  if (CACHE[key]) return CACHE[key];
  const r = FRIENDS[key] ? FRIENDS[key]() : human(PEOPLE[key]);
  r.mold.bake(0.62, 0.22); r.geo = r.mold.geometry(); r.tris = r.mold.I.length / 3; r.mold = null;
  return (CACHE[key] = r);
}
export function makeChar(key) {
  const r = sculpt(key), group = new THREE.Group(), bones = {}, list = [], root = new THREE.Bone(), far = [0, 0.3, 0];
  for (const n of NAMES) {
    const b = new THREE.Bone(), pn = PARENT[n] || (n === 'tail' ? (r.kind === 'human' ? 'head' : 'hips') : null), j = r.J[n] || far, pj = pn ? r.J[pn] || far : [0, 0, 0];
    b.position.set(j[0] - pj[0], j[1] - pj[1], j[2] - pj[2]); b.userData.p = b.position.clone();
    (pn ? bones[pn] : root).add(b); bones[n] = b; list.push(b);
  }
  const m = new THREE.SkinnedMesh(r.geo, CLAY);
  m.add(root); m.updateMatrixWorld(true); m.bind(new THREE.Skeleton(list), m.matrixWorld);
  m.castShadow = m.receiveShadow = true; m.boundingSphere = new THREE.Sphere(V(0, r.h / 2, 0), r.h * 0.95);
  group.add(m);
  const hand = new THREE.Group(), e = r.J.lArmR; hand.position.set(r.J.hand[0] - e[0], r.J.hand[1] - e[1], r.J.hand[2] - e[2]); bones.lArmR.add(hand);
  if (r.capText) bones.head.add(capText(r.J.head));
  return { group, mesh: m, bones, hand, kind: r.kind, kid: !!r.kid, h: r.h, leg: r.leg, thigh: r.thigh, shin: r.shin, ua: r.ua, la: r.la, sh: r.sh, chestY: r.J.chest[1], hipY: r.J.hips[1], headY: r.headY, tris: r.tris, key };
}
let capM;
function capText(j) { // 퍼이 모자 앞 글자
  if (!capM) capM = new THREE.MeshStandardMaterial({ transparent: true, roughness: 0.8, map: canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#ffffff'; g.font = `700 50px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText('Public-ID', w / 2, h / 2 + 2); }) });
  const g = weave((u, v) => { const a = (u - 0.5) * 1.05, y = 0.946 + (1 - v) * 0.062, r = Math.sin(Math.acos(clamp((y - 0.925) / 0.135, 0, 1))) * 0.174 + 0.0035; return [Math.sin(a) * r, y - j[1], Math.cos(a) * r - 0.005]; }, 12, 4, { open: true });
  const uv = []; for (let q = 0; q <= 4; q++) for (let i = 0; i <= 12; i++) uv.push(i / 12, 1 - q / 4);
  g.setAttribute('uv', new THREE.Float32BufferAttribute(uv, 2));
  return mesh(g, capM, 0, 0, 0, false);
}

// ---------- 손에 드는 것 ----------
const TOOLS = {};
function toolGeo(name) {
  if (TOOLS[name]) return TOOLS[name];
  const k = new Mold();
  if (name === 'hammer') { // 고무망치
    k.add(limb([[0, 0, -0.03], [0, 0, 0.17]], (t) => 0.0125 + 0.003 * Math.cos(t * 6), 10, 8), '#c98f55');
    k.add(limb([[0, 0, -0.045], [0, 0, 0.045]], () => 0.0165, 10, 4), '#2f3a42');
    k.add(limb([[0, -0.066, 0.19], [0, 0.066, 0.19]], (t) => 0.04 - 0.004 * Math.sin(t * Math.PI), 18, 6), '#33383d');
    for (const s of [-1, 1]) k.add(limb([[0, s * 0.052, 0.19], [0, s * 0.07, 0.19]], () => 0.043, 18, 2), '#22262a');
  } else if (name === 'broom') {
    k.add(limb([[0, 0.42, -0.2], [0, -0.42, 0.24]], () => 0.0125, 10, 6), '#d9a867');
    k.add(limb([[0, 0.45, -0.215], [0, 0.34, -0.165]], () => 0.0155, 10, 3), '#069CBB');
    k.add(rbox(0.2, 0.05, 0.05, 0.018, 2), '#0b6c7d', { m: M(0, -0.44, 0.25, 0.48) });
    for (let i = 0; i < 9; i++) for (const q of [0, 1]) k.add(limb([[-0.088 + i * 0.022, -0.455, 0.248 + q * 0.018], [-0.108 + i * 0.027, -0.58, 0.29 + q * 0.03]], (t) => 0.011 + 0.003 * t, 6, 3), q ? '#e8c877' : '#dcb75f', { o: 0.4 });
  } else if (name === 'roll' || name === 'rollLamp') { // 직물시트 두루마리
    const lamp = name === 'rollLamp';
    k.add(limb([[-0.13, 0, 0.05], [0.13, 0, 0.05]], () => 0.042, 18, 4), lamp ? '#eef5f2' : '#FFD200');
    for (const s of [-1, 1]) {
      if (lamp) k.add(limb([[s * 0.1, 0, 0.05], [s * 0.13, 0, 0.05]], () => 0.0435, 18, 2), s > 0 ? '#CADA1F' : '#069CBB', { o: 0 });
      k.add(limb([[s * 0.125, 0, 0.05], [s * 0.147, 0, 0.05]], () => 0.022, 14, 2), '#c79a62');
    }
  } else if (name === 'camera') { // 토리의 사진기
    k.add(rbox(0.13, 0.088, 0.06, 0.016, 2), '#2b3238', { m: M(0, 0.02, 0.05) });
    k.add(limb([[0, 0.02, 0.075], [0, 0.02, 0.115]], () => 0.03, 16, 3), '#454f57');
    k.add(limb([[0, 0.02, 0.114], [0, 0.02, 0.12]], () => 0.022, 14, 2), '#7fc3d6', { o: 0 });
    k.add(rbox(0.036, 0.022, 0.04, 0.006, 1), '#e9eef0', { m: M(0, 0.074, 0.05) });
    k.add(blobAt(0.045, 0.067, 0.05, 0.01, 0.006, 0.01, 8, 6), '#e8574f', { o: 0 });
  }
  return (TOOLS[name] = k.bake(0.5, 0).geometry());
}
export const makeTool = (name) => mesh(toolGeo(name), CLAY);
