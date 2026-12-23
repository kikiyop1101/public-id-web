/* 몸짓 — 걷기(무릎·발목이 접히는 두 마디 다리), 쪼그려 앉기, 빗자루·이형지·고무망치·직물시트 손놀림, 환호·고개 젓기, 눈 깜빡임.
   자세를 숫자 묶음으로 정하고 부드럽게 따라가게 한 다음 뼈에 옮긴다. */
import { TAU, lerp, clamp, smooth, rnd } from './kit.js';

const PI = Math.PI, sin = Math.sin, cos = Math.cos;
const bump = (t, a, b, c) => smooth(a, b, t) * (1 - smooth(b, c, t));       // a에서 올라 b에서 꼭대기, c에서 내려옴

// 두 마디(허벅지·종아리, 위팔·아래팔)를 앞뒤 면에서 접어 (y,z)에 닿게 한다. knee=1 무릎은 앞, -1 팔꿈치는 뒤
function reach(y, z, a, b, knee) {
  const D = clamp(Math.hypot(y, z), Math.abs(a - b) + 0.012, (a + b) * 0.9985), t = Math.atan2(-z, -y);
  const p = Math.acos(clamp((a * a + D * D - b * b) / (2 * a * D), -1, 1)), q = PI - Math.acos(clamp((a * a + b * b - D * D) / (2 * a * b), -1, 1));
  return [t - knee * p, knee * q];
}

export class Rig {
  constructor(ch) {
    this.c = ch; this.B = ch.bones; this.human = ch.kind === 'human'; this.s = this.human ? ch.leg / 0.42 : 1;
    this.P = {}; this.ph = Math.random(); this.t = Math.random() * 20; this.blinkT = rnd(1, 4); this.talk = 0; this.joy = 0; this.sad = 0; this.kick = 0; this.jump = 0; this.wave = 0;
    this.springs = {}; this.lastY = 0; this.vy = 0;
    this.B.mouthB.scale.setScalar(0.01);
  }
  spring(n, target, dt, k, d) { const s = this.springs[n] || (this.springs[n] = [0, 0]); s[1] += ((target - s[0]) * k - s[1] * d) * dt; s[0] = clamp(s[0] + s[1] * dt, -1.1, 1.1); return s[0]; }
  // o = { speed(m/초), work: {kind, t(0~1|-1), crouch, h(손 높이)}, handsUp, cheer, headYaw }
  update(dt, o) {
    const { c, B, human, s } = this, A = {}, w = o.work, mv = o.speed > 0.05;
    this.t += dt; const T = this.t;
    // ---- 바탕: 숨쉬기·무게 옮기기 ----
    Object.assign(A, { hy: 0, hz: 0, hx: 0, hr: 0.018 * sin(T * 0.9), cx: 0.02 * sin(T * 1.9), cy: 0, nx: 0.02 * sin(T * 1.9 + 1), ny: (o.headYaw || 0) + 0.12 * sin(T * 0.43) * sin(T * 0.17 + 2), nz: 0.03 * sin(T * 0.7),
      uR: 0.05 + 0.03 * sin(T * 1.3), zR: 0.1, eR: -0.16, uL: 0.05 - 0.03 * sin(T * 1.3), zL: 0.1, eL: -0.16, tp: 0, fyL: 0, fzL: 0, fpL: 0, fyR: 0, fzR: 0, fpR: 0 });
    let rate = 12, wristFree = true;
    if (mv) {
      const stride = human ? lerp(0.5, 0.78, clamp(o.speed / 3, 0, 1)) * s : 0.62; // 한 바퀴(두 걸음)에 가는 거리
      this.ph = (this.ph + (o.speed * dt) / (stride * 1.42)) % 1;
      const ph = this.ph, run = clamp(o.speed / 3, 0.3, 1), sw = sin(ph * TAU);
      if (human) {
        A.hy = (0.018 + 0.026 * run) * s * Math.abs(sin(ph * TAU + 0.5)) - 0.024 * s; A.hx = 0.05 + 0.08 * run; A.cy = -0.2 * sw; A.hr = 0.045 * cos(ph * TAU); A.nx = -0.06;
        for (const [n, q] of [['L', ph], ['R', (ph + 0.5) % 1]]) { // 딛기 0~.5, 들기 .5~1
          const R = stride * 0.44, st = q < 0.5, k = st ? q / 0.5 : (q - 0.5) / 0.5;
          A['fz' + n] = st ? lerp(R * 0.62, -R * 0.78, k) : lerp(-R * 0.78, R * 0.62, k * k * (3 - 2 * k));
          A['fy' + n] = st ? smooth(0.72, 1, k) * 0.035 * s : (0.035 + 0.1 * sin(PI * Math.pow(k, 0.8))) * s * (0.6 + 0.4 * run);
          A['fp' + n] = st ? lerp(-0.25, 0, smooth(0, 0.2, k)) + 0.55 * smooth(0.62, 1, k) : lerp(0.7, -0.25, smooth(0.1, 0.85, k));
        }
        A.uR = -0.75 * run * sin(ph * TAU + PI); A.uL = -A.uR; A.uR -= 0.06; A.uL -= 0.06; A.eR = -0.55 - 0.5 * run; A.eL = A.eR; A.zR = A.zL = 0.13;
      } else { // 짧은 다리는 뒤뚱뒤뚱
        A.hy = 0.035 * Math.abs(sw); A.hr = 0.13 * sw; A.cy = 0.16 * cos(ph * TAU); A.hx = 0.05; A.nz = -0.07 * sw;
        A.fzL = 0.55 * cos(ph * TAU); A.fzR = -A.fzL; A.fyL = Math.max(0, sw) * 0.035; A.fyR = Math.max(0, -sw) * 0.035;
        A.uR = 0.55 * cos(ph * TAU); A.uL = -A.uR; A.zR = A.zL = 0.28; A.eR = A.eL = -0.35;
      }
      rate = 24;
    }
    // ---- 일하는 손 ----
    let hR = null, hL = null; // 손이 닿을 자리(바닥에서 y, 앞으로 z)
    if (w && !mv) {
      const t = w.t, on = t >= 0, low = w.crouch;
      if (low) {
        if (human) { A.hy = -0.2 * s; A.hz = -0.07 * s; A.hx = 0.42; A.cx = 0.3; A.nx = -0.24; A.fzL = 0.085 * s; A.fzR = -0.1 * s; A.fpR = 0.62; A.fyR = 0.03 * s; }
        else { A.hy = -0.045; A.hx = 0.3; A.cx = 0.1; A.nx = -0.1; A.fzL = -0.3; A.fzR = -0.3; }
      } else { A.hx = 0.05; A.nx = 0.1; }
      const G = human ? 0.1 : 0.15, far = human ? 0.3 * s : 0.33;                    // 바닥 손 높이·앞 거리
      const lap = [human ? 0.3 * s : 0.3, human ? 0.16 * s : 0.26];
      if (w.kind === 'hammer') {
        const up = on ? bump(t, 0, 0.4, 0.6) : 0, back = on ? bump(t, 0.6, 0.74, 1) : 0;
        hR = [lerp(G + 0.05, 0.62 * s + (human ? 0 : 0.1), up) + back * 0.1, lerp(far, 0.06, up)];
        hL = [G, far * 0.75]; A.tp = lerp(0.2, -1.9, up) - back * 0.45; A.cx -= up * 0.3; A.cy = -up * 0.35; A.nx += up * 0.1; wristFree = false; rate = on && t > 0.38 && t < 0.72 ? 46 : 22; A.zR = 0.02 + up * 0.2; A.zL = 0.2;
      } else if (w.kind === 'peel') {
        const p = on ? smooth(0.1, 0.85, t) : 0;
        hR = [lerp(G, 0.66 * s, p), lerp(far * 1.05, 0.12 * s, p)]; hL = [G, far * 0.85]; A.cx -= p * 0.32; A.cy = -0.3 * p; A.zR = 0.05 + 0.5 * p; A.zL = 0.15; rate = 20;
      } else if (w.kind === 'sweep') {
        const k = on ? sin(t * TAU) : 0.2 * sin(T * 2), y = human ? 0.55 + 0.06 * (s - 1) : 0.42;
        hR = [y, 0.17 * s + 0.09 * k]; hL = [y + 0.12, 0.13 * s + 0.05 * k]; A.cy = 0.42 * k; A.cx = 0.16; A.hx = 0.1; A.nx = 0.14; A.tp = human ? 0.12 - 0.3 * k : -0.25 - 0.3 * k; A.zR = 0.02; A.zL = -0.12; A.fzL = human ? 0.07 * s : 0; A.fzR = human ? -0.06 * s : 0; wristFree = false; rate = 20;
      } else if (w.kind === 'wrap') {
        const q = on ? t * TAU : 0, y = clamp((w.h || 0.6), G, human ? 1.02 * s : 0.72), z = human ? 0.27 * s : 0.34;
        hR = [y + 0.05 * sin(q), z - 0.05 * s * (1 - cos(q))]; hL = [y + 0.03 - 0.05 * sin(q), z - 0.04 * s * (1 - cos(q + PI))]; A.cy = 0.42 * sin(q); A.zR = 0.12 + 0.3 * sin(q); A.zL = 0.12 - 0.3 * sin(q); A.tp = 0; wristFree = false; A.cx += 0.05; A.nx -= clamp((y - 0.7 * s) * 0.5, -0.3, 0.4); rate = 20;
      } else if (w.kind === 'pick') {
        const p = on ? smooth(0.05, 0.42, t) : 0.4, b = on ? smooth(0.5, 0.8, t) : 0;
        hR = [lerp(0.7 * s, (human ? 1.18 : 0.8) * s, p) - b * 0.25 * s, lerp(0.2, 0.3 * s, p) - b * 0.24 * s]; A.cx = -0.12 * p; A.nx = -0.4; A.hy = 0.03 * p * s; if (human) { A.fpL = A.fpR = 0.4 * p; A.fyL = A.fyR = 0.03 * p * s; } rate = 20;
      } else { hR = lap; hL = lap; }
    }
    // ---- 기분: 손들기·환호·고개 젓기·인사 ----
    const up = o.handsUp || 0;
    if (up > 0) { const v = sin(T * 7.5) * 0.16; A.uR = lerp(A.uR, -2.92, up); A.eR = lerp(A.eR, -0.12, up); const z = human ? (c.kid ? 0.52 : 0.34) : 0.85; A.zR = lerp(A.zR, z + v, up); if (o.cheer) { A.uL = -2.92; A.eL = -0.12; A.zL = z - v; } A.nx -= 0.12 * up; rate = Math.max(rate, 14); }
    if (this.wave > 0) { this.wave -= dt; A.uR = -2.6; A.eR = -0.35; A.zR = (human ? 0.6 : 0.9) + 0.3 * sin(T * 13); A.nz = 0.12; rate = Math.max(rate, 16); }
    if (this.joy > 0) { this.joy -= dt; if (!hR) { A.uR = A.uL = -2.75; A.zR = A.zL = (human ? 0.5 : 0.85) + 0.12 * sin(T * 16); A.eR = A.eL = -0.3; } A.nx -= 0.2; rate = Math.max(rate, 18); }
    if (this.sad > 0) { this.sad -= dt; A.ny = 0.55 * sin((0.9 - this.sad) * 15) * smooth(0, 0.25, this.sad); A.nx = 0.12; rate = Math.max(rate, 30); }
    // ---- 부드럽게 따라가기 ----
    const P = this.P, k = 1 - Math.exp(-dt * rate), kh = 1 - Math.exp(-dt * 11);
    for (const q in A) P[q] = P[q] === undefined ? A[q] : lerp(P[q], A[q], q === 'hy' || q === 'hz' || q === 'hx' || q === 'cx' ? (mv ? k : kh) : k);
    // 폴짝(눌렸다 늘어남)
    let jy = 0, sq = 0;
    if (this.jump > 0) { this.jump -= dt; const q = 1 - Math.max(0, this.jump) / 0.42; sq = q < 0.2 ? -0.13 * (q / 0.2) : q < 0.5 ? 0.09 * (1 - (q - 0.2) / 0.3) : q > 0.86 ? -0.1 * sin((q - 0.86) / 0.14 * PI) : 0; jy = q > 0.2 && q < 0.86 ? sin((q - 0.2) / 0.66 * PI) * 0.2 * (0.7 + 0.3 * s) : 0; }
    if (this.kick > 0) { this.kick = Math.max(0, this.kick - dt * 6); sq -= 0.035 * sin(this.kick * PI); }
    c.mesh.scale.set(1 - sq * 0.5, 1 + sq, 1 - sq * 0.5); c.mesh.position.y = jy;
    // ---- 뼈에 옮기기 ----
    const h0 = B.hips.userData.p; B.hips.position.set(h0.x, h0.y + P.hy, h0.z + P.hz); B.hips.rotation.set(P.hx, 0, P.hr);
    B.chest.rotation.set(P.cx, P.cy, -P.hr * 0.7); B.head.rotation.set(P.nx - (P.hx + P.cx) * 0.55, P.ny - P.cy * 0.8, P.nz);
    if (human) for (const n of ['L', 'R']) {
      const ty = 0.075 + P['fy' + n] - (h0.y + P.hy), tz = P['fz' + n] - P.hz, cs = cos(-P.hx), sn = sin(-P.hx);
      const [a, b] = reach(ty * cs - tz * sn, ty * sn + tz * cs, c.thigh, c.shin, 1);
      B['thigh' + n].rotation.set(a, 0, -P.hr); B['shin' + n].rotation.x = b; B['foot' + n].rotation.x = -(P.hx + a + b) + P['fp' + n];
    } else for (const n of ['L', 'R']) { const b = B['thigh' + n], p = b.userData.p; b.rotation.set(-P.hx + P['fz' + n] * (mv ? -1 : 1), 0, -P.hr); b.position.set(p.x, p.y + P['fy' + n] - P.hy, p.z); }
    // 팔: 손 자리가 있으면 접어서 닿게, 없으면 흔들기
    const px = P.hx + P.cx, cyy = h0.y + P.hy + (c.chestY - c.hipY) * cos(P.hx), czz = P.hz + (c.chestY - c.hipY) * sin(P.hx), sy = cyy + (c.sh - c.chestY) * cos(px), sz = czz + (c.sh - c.chestY) * sin(px);
    for (const [n, hd, sg] of [['R', hR, -1], ['L', hL, 1]]) {
      let u = A['u' + n], e = A['e' + n];
      if (hd) { const y = hd[0] - sy, z = hd[1] - sz, cs = cos(-px), sn = sin(-px); [u, e] = reach(y * cs - z * sn, y * sn + z * cs, c.ua, c.la, -1); }
      const ku = 1 - Math.exp(-dt * Math.max(rate, 16)); P['pu' + n] = lerp(P['pu' + n] ?? u, u, ku); P['pe' + n] = lerp(P['pe' + n] ?? e, e, ku);
      B['uArm' + n].rotation.set(P['pu' + n], 0, sg * P['z' + n]); B['lArm' + n].rotation.x = P['pe' + n];
    }
    c.hand.rotation.x = wristFree ? 0 : P.tp - (px + P.puR + P.peR); c.hand.rotation.y = wristFree ? 0 : -P.cy * 0.6;
    // 늦게 따라오는 것들(가방·귀·꼬리·묶은 머리)
    const y = P.hy + jy, vy = (y - this.lastY) / Math.max(dt, 0.004); this.lastY = y; this.vy = lerp(this.vy, vy, 0.4);
    const drag = -this.vy * 0.22, fw = mv ? o.speed * 0.05 : 0;
    B.pack.rotation.x = this.spring('pack', drag * 0.6 - fw * 0.3, dt, 260, 14) * 0.5;
    const tl = this.spring('tail', drag * 1.6 - fw, dt, 130, 9);
    B.tail.rotation.set(human ? -tl * 0.9 - P.nx * 0.5 : tl * 0.5, 0, human ? 0 : 0.22 * sin(T * (mv ? 9 : 2.6 + (this.joy > 0 ? 12 : 0))));
    const er = this.spring('ear', drag * 1.5 - fw * 0.8, dt, 170, 11);
    B.earL.rotation.set(er * 0.8, 0, -Math.abs(er) * 0.25); B.earR.rotation.set(er * 0.8, 0, Math.abs(er) * 0.25);
    // 얼굴: 깜빡임·말하기·눈썹
    this.blinkT -= dt; if (this.blinkT < -0.13) this.blinkT = rnd(1.6, 4.6);
    const glad = this.joy > 0 || (up > 0.5 && o.cheer), shut = this.blinkT < 0 ? 0.1 : glad ? (human ? 0.82 + 0.12 * sin(T * 6) : 1.04) : 1;
    B.eyes.scale.y = lerp(B.eyes.scale.y, shut, 1 - Math.exp(-dt * 40));
    if (this.talk > 0) this.talk -= dt;
    const open = glad ? 1 : this.talk > 0 ? clamp(0.55 + 0.6 * sin(T * 17) * sin(T * 5.3 + 1), 0.12, 1) : 0, m = B.mouthB.scale;
    const mo = lerp(m.y, open, 1 - Math.exp(-dt * 26)); m.set(mo > 0.05 ? lerp(0.75, 1, mo) : 0.01, Math.max(0.01, mo), mo > 0.05 ? 1 : 0.01);
    B.mouthA.scale.setScalar(mo > 0.1 ? 0.01 : 1);
    B.brow.position.y = B.brow.userData.p.y + (glad ? 0.012 : this.sad > 0 ? -0.006 : 0) + (this.talk > 0 ? 0.004 : 0);
  }
}
