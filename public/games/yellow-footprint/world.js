/* 학교 앞 거리 — 디오라마 판 위에 차도·횡단보도·보도블록·학교·담장·교문·문구점·가로수·신호등·차를 짓는다.
   1 = 1m. 횡단보도 흰 줄 0.5m·간격 0.5m, 정지선은 횡단보도 2.5m 앞(사내 도로 장면 도구와 같은 값). 노란발자국 정본 배치는 game.js의 일감이 갖는다. */
import * as THREE from './three.min.js';
import { TAU, V, M, lerp, clamp, smooth, seeded, weave, limb, rbox, turned, disc, Mold, TOWN, LEAF, SHINY, mesh, canvasTex, flat, decalMat, FONT, CALM } from './kit.js';
import { makeChar } from './chars.js';
import { Rig } from './moves.js';

export const SW = 0.12;       // 인도 높이
export const ROAD = 4;        // 차도 반폭(z -4..4)
export const BAND_Z = 5.05;   // 노란정지선(점자블록 바로 뒤)
export const YEL = '#ffe101'; // 인쇄 원본 바탕색(실측)
export const T = {};
const ARCH = (g, w) => { const a = g.createLinearGradient(0, 0, w, 0); a.addColorStop(0, '#CADA1F'); a.addColorStop(0.42, '#7cc63f'); a.addColorStop(1, '#069CBB'); return a; };
const PLATE = { x0: -19, x1: 19, z0: -18.2, z1: 13 };

// ---------- 그림(캔버스) ----------
export function buildTextures(img) {
  const R = seeded(11), rr = (g, x, y, w, h, r) => { g.beginPath(); g.roundRect(x, y, w, h, r); };
  // 보도블록: 300mm 회색 블록(4.8m 한 칸). 노란 제품이 먼저 보이게 바탕은 차분한 회색으로 두고, 짙은 띠 두 줄이 넓은 바닥을 나눈다
  T.walk = canvasTex(1024, 1024, (g, w) => {
    g.fillStyle = '#9d9890'; g.fillRect(0, 0, w, w);
    const n = 16, s = w / n, tint = [[205, 202, 195], [209, 206, 199], [200, 198, 192], [207, 202, 193], [203, 203, 199]];
    for (let j = 0; j < n; j++) for (let i = 0; i < n; i++) {
      const x = i * s + (j % 2) * s * 0.5, y = j * s, t = R(), deep = j === 9 || j === 10, c = tint[Math.floor(R() * 5)], k = (deep ? 0.8 : 1) * (0.975 + t * 0.045);
      const draw = (X) => {
        g.fillStyle = `rgb(${c.map((q, a) => Math.round(q * k * (deep ? [0.98, 1, 1.03][a] : 1)))})`; rr(g, X + 1.6, y + 1.6, s - 3.2, s - 3.2, 5); g.fill();
        g.strokeStyle = 'rgba(255,253,247,.42)'; g.lineWidth = 1.6; g.beginPath(); g.moveTo(X + 3.6, y + s - 8); g.lineTo(X + 3.6, y + 8); g.quadraticCurveTo(X + 3.6, y + 3.6, X + 8, y + 3.6); g.lineTo(X + s - 8, y + 3.6); g.stroke();
        g.strokeStyle = 'rgba(70,64,56,.2)'; g.beginPath(); g.moveTo(X + s - 3.6, y + 8); g.lineTo(X + s - 3.6, y + s - 8); g.quadraticCurveTo(X + s - 3.6, y + s - 3.6, X + s - 8, y + s - 3.6); g.lineTo(X + 8, y + s - 3.6); g.stroke();
      };
      draw(x); if (x + s > w) draw(x - w);
    }
    for (let i = 0; i < 3400; i++) { g.fillStyle = R() > 0.5 ? `rgba(72,66,58,${R() * 0.13})` : `rgba(255,255,255,${R() * 0.16})`; g.fillRect(R() * w, R() * w, 2, 2); }
  });
  T.asphalt = canvasTex(512, 512, (g, w) => {
    g.fillStyle = '#4a5763'; g.fillRect(0, 0, w, w);
    for (let i = 0; i < 9000; i++) { const v = R(); g.fillStyle = v > 0.5 ? `rgba(255,255,255,${v * 0.06})` : `rgba(10,18,28,${0.16 * (1 - v)})`; const s = 1 + R() * 2; g.fillRect(R() * w, R() * w, s, s); }
  });
  // 점자블록(점형) 300mm
  T.dots = canvasTex(256, 256, (g, w) => {
    g.fillStyle = '#e6d6ad'; g.fillRect(0, 0, w, w); g.strokeStyle = '#a8946a'; g.lineWidth = 6; g.strokeRect(0, 0, w, w);
    for (let j = 0; j < 6; j++) for (let i = 0; i < 6; i++) {
      const x = 32 + i * 38.4, y = 32 + j * 38.4;
      g.fillStyle = 'rgba(120,98,60,.5)'; g.beginPath(); g.arc(x + 2.5, y + 3.5, 12.5, 0, TAU); g.fill();
      const q = g.createRadialGradient(x - 4, y - 5, 1, x, y, 12); q.addColorStop(0, '#fffbe9'); q.addColorStop(1, '#dfcd9f'); g.fillStyle = q; g.beginPath(); g.arc(x, y, 11.5, 0, TAU); g.fill();
    }
  });
  for (const k of ['walk', 'asphalt', 'dots']) T[k].wrapS = T[k].wrapT = THREE.RepeatWrapping;
  // 흙먼지 얼룩
  T.dirt = canvasTex(256, 256, (g, w) => {
    for (let i = 0; i < 26; i++) { const x = w * (0.2 + R() * 0.6), y = w * (0.2 + R() * 0.6), r = 24 + R() * 34, q = g.createRadialGradient(x, y, 0, x, y, r); q.addColorStop(0, 'rgba(136,100,62,.22)'); q.addColorStop(1, 'rgba(136,100,62,0)'); g.fillStyle = q; g.fillRect(0, 0, w, w); }
    for (let i = 0; i < 420; i++) { const a = R() * TAU, d = Math.pow(R(), 0.7) * w * 0.44; g.fillStyle = ['rgba(104,78,50,.75)', 'rgba(140,112,78,.7)', 'rgba(92,82,70,.6)'][i % 3]; g.beginPath(); g.arc(w / 2 + Math.cos(a) * d, w / 2 + Math.sin(a) * d, 0.8 + R() * 2, 0, TAU); g.fill(); }
  });
  T.mark = (aspect) => canvasTex(256, Math.round(256 / aspect), (g, w, h) => {
    const p = 7, r = 16; g.fillStyle = 'rgba(6,156,187,.2)'; rr(g, p, p, w - p * 2, h - p * 2, r); g.fill();
    g.lineWidth = 9; g.setLineDash([22, 14]); g.strokeStyle = '#069CBB'; rr(g, p, p, w - p * 2, h - p * 2, r); g.stroke();
  });
  // 가로등용 친환경 그래픽 직물시트 무늬(둘레 0.66m × 높이 2m)
  T.lampSheet = canvasTex(352, 1024, (g, w, h) => {
    g.fillStyle = '#f5f8f8'; g.fillRect(0, 0, w, h);
    for (let y = 30; y < h; y += 46) for (let x = (y / 46) % 2 ? 18 : 40; x < w; x += 44) { g.fillStyle = ((x + y) / 2) % 3 < 1 ? 'rgba(6,156,187,.22)' : 'rgba(202,218,31,.35)'; g.beginPath(); g.arc(x, y, 6, 0, TAU); g.fill(); }
    g.fillStyle = ARCH(g, w); g.fillRect(0, 0, w, 34); g.fillRect(0, h - 34, w, 34);
    g.fillStyle = '#16303D'; rr(g, w * 0.32, 90, w * 0.36, h - 180, 26); g.fill();
    g.fillStyle = '#ffffff'; g.font = `800 64px ${FONT}`; g.textAlign = 'center'; g.textBaseline = 'middle';
    [...'아이가먼저'].forEach((ch, i) => g.fillText(ch, w / 2, 190 + i * 132));
    g.fillStyle = '#CADA1F'; g.beginPath(); g.arc(w / 2, 120, 9, 0, TAU); g.fill();
  });
  // 불법 광고물(전단) — 실제 업체명 없이 모양만
  T.flyer = ['#f6b9c9', '#c4e6a6', '#bcd9f5'].map((bg, k) => canvasTex(128, 176, (g, w, h) => {
    g.fillStyle = bg; g.fillRect(0, 0, w, h);
    g.fillStyle = '#2b2b2b'; g.font = `800 34px ${FONT}`; g.textAlign = 'center'; g.fillText(['급매', '모집', '할인'][k], w / 2, 48);
    g.fillStyle = 'rgba(0,0,0,.35)'; for (let i = 0; i < 6; i++) g.fillRect(16, 66 + i * 16, w - 32 - (i % 2) * 22, 7);
    g.fillStyle = 'rgba(255,255,255,.75)'; g.fillRect(40, 0, 48, 10); g.fillRect(40, h - 10, 48, 10);
  }));
  // 보행 신호등 그림(선 사람·걷는 사람)
  const man = (walk) => canvasTex(128, 128, (g) => {
    g.fillStyle = '#10181d'; g.fillRect(0, 0, 128, 128); g.strokeStyle = g.fillStyle = walk ? '#3dffa0' : '#ff5548'; g.lineCap = g.lineJoin = 'round';
    g.beginPath(); g.arc(walk ? 68 : 64, 25, 12, 0, TAU); g.fill();
    const L = (lw, ...p) => { g.lineWidth = lw; g.beginPath(); p.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.stroke(); };
    if (walk) { L(18, [65, 49], [60, 74]); L(10, [66, 47], [84, 60], [92, 72]); L(10, [62, 48], [46, 60], [42, 76]); L(12, [60, 76], [76, 92], [80, 114]); L(12, [59, 76], [52, 96], [36, 110]); }
    else { L(22, [64, 50], [64, 76]); L(9, [48, 48], [46, 78]); L(9, [80, 48], [82, 78]); L(12, [57, 78], [56, 114]); L(12, [71, 78], [72, 114]); }
  });
  T.road = canvasTex(512, 1024, (g, w, h) => { // 노면 글자: 운전자가 읽게 진행 방향으로 길게 늘인 두 줄
    g.fillStyle = '#f7f6f0'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = `800 150px ${FONT}`;
    [['어린이', 0.25], ['보호구역', 0.75]].forEach(([t, y]) => { g.save(); g.translate(w / 2, h * y); g.scale((w * 0.94) / g.measureText(t).width, 3.1); g.fillText(t, 0, 8); g.restore(); });
  });
  T.stand = man(false); T.walkman = man(true);
  T.foot = img.foot; T.band = img.band; T.bollard = img.bollard;

  // 간판·표지·노면 글자를 한 장에 모은다
  T.uv = {};
  T.atlas = canvasTex(1024, 1024, (g, W0, H0) => {
    const put = (name, x, y, w, h, fn) => { g.save(); g.translate(x, y); g.beginPath(); g.rect(0, 0, w, h); g.clip(); fn(w, h); g.restore(); T.uv[name] = [(x + 1) / W0, 1 - (y + h - 1) / H0, (x + w - 1) / W0, 1 - (y + 1) / H0]; };
    const mid = (t, x, y, f, c) => { g.font = `${f} ${FONT}`; g.fillStyle = c; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(t, x, y); };
    put('banner', 0, 0, 1024, 300, (w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); g.fillStyle = ARCH(g, w); g.fillRect(0, h - 30, w, 30); mid('노란발자국 캠페인', w / 2, 72, '700 56px', '#0b6c7d'); mid('아이가 먼저, 안전한 통학로', w / 2, 176, '800 84px', '#16303D'); });
    put('school', 0, 304, 640, 140, (w, h) => { g.fillStyle = '#ffffff'; g.fillRect(0, 0, w, h); mid('우리초등학교', w / 2, h / 2 + 5, '800 82px', '#16303D'); });
    put('plaque', 644, 304, 380, 110, (w, h) => { g.fillStyle = '#23424f'; g.fillRect(0, 0, w, h); g.strokeStyle = '#d9c38a'; g.lineWidth = 5; g.strokeRect(9, 9, w - 18, h - 18); mid('우리초등학교', w / 2, h / 2 + 4, '700 50px', '#f6ecd2'); });
    put('shopL', 0, 448, 510, 140, (w, h) => { g.fillStyle = '#0b6c7d'; g.fillRect(0, 0, w, h); mid('문구점', w / 2, h / 2 + 5, '800 88px', '#ffffff'); });
    put('shopR', 514, 448, 510, 140, (w, h) => { g.fillStyle = '#fdf6e8'; g.fillRect(0, 0, w, h); mid('빵집', w / 2, h / 2 + 5, '800 88px', '#7a4a2c'); });
    put('n30', 0, 592, 256, 256, (w) => { g.fillStyle = '#d8342c'; g.beginPath(); g.arc(w / 2, w / 2, 124, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(w / 2, w / 2, 96, 0, TAU); g.fill(); mid('30', w / 2, w / 2 + 8, '800 124px', '#1b2024'); });
    put('zone', 260, 592, 400, 110, (w, h) => { g.fillStyle = '#1d5fae'; g.fillRect(0, 0, w, h); mid('어린이보호구역', w / 2, h / 2 + 3, '700 54px', '#ffffff'); });
    put('kit', 664, 592, 256, 160, (w, h) => { g.fillStyle = '#d9b98a'; g.fillRect(0, 0, w, h); g.fillStyle = '#ffffff'; g.fillRect(18, 38, w - 36, 84); mid('캠페인 키트', w / 2, 82, '800 38px', '#16303D'); });
    
    put('clock', 700, 756, 92, 92, (w) => { g.fillStyle = '#16303D'; g.beginPath(); g.arc(46, 46, 45, 0, TAU); g.fill(); g.fillStyle = '#ffffff'; g.beginPath(); g.arc(46, 46, 37, 0, TAU); g.fill(); g.strokeStyle = '#16303D'; g.lineCap = 'round'; for (let i = 0; i < 12; i++) { const a = i * TAU / 12; g.lineWidth = i % 3 ? 2 : 4; g.beginPath(); g.moveTo(46 + Math.sin(a) * 31, 46 - Math.cos(a) * 31); g.lineTo(46 + Math.sin(a) * 34, 46 - Math.cos(a) * 34); g.stroke(); } g.lineWidth = 6; g.beginPath(); g.moveTo(46, 46); g.lineTo(46 + 12, 46 + 14); g.stroke(); g.lineWidth = 4; g.beginPath(); g.moveTo(46, 46); g.lineTo(46, 20); g.stroke(); });
  });
}

// 간판 조각을 모아 한 번에 그린다
const signs = { P: [], N: [], U: [], I: [] };
function sign(name, w, h, m) {
  const [u0, v0, u1, v1] = T.uv[name], b = signs.P.length / 3, n = V(0, 0, 1).transformDirection(m);
  for (const [x, y, u, v] of [[-1, -1, u0, v0], [1, -1, u1, v0], [1, 1, u1, v1], [-1, 1, u0, v1]]) { const p = V(x * w / 2, y * h / 2, 0).applyMatrix4(m); signs.P.push(p.x, p.y, p.z); signs.N.push(n.x, n.y, n.z); signs.U.push(u, v); }
  signs.I.push(b, b + 1, b + 2, b, b + 2, b + 3);
}
function uvGrid(x0, x1, z0, z1, y, nx, nz, scale, shade) { // 바닥 격자(가까운 물체가 드리운 옅은 그늘을 꼭짓점 색으로)
  const P = [], C = [], U = [], I = [], N = [];
  for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i++) { const x = lerp(x0, x1, i / nx), z = lerp(z0, z1, j / nz), c = shade ? shade(x, z) : 1; P.push(x, y, z); N.push(0, 1, 0); C.push(c, c * 0.995 + 0.005, c * 0.985 + 0.015); U.push(x / scale, -z / scale); }
  for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * (nx + 1) + i, b = a + nx + 1; I.push(a, b, a + 1, a + 1, b, b + 1); }
  const g = new THREE.BufferGeometry(), F = THREE.Float32BufferAttribute;
  g.setAttribute('position', new F(P, 3)); g.setAttribute('normal', new F(N, 3)); g.setAttribute('color', new F(C, 3)); g.setAttribute('uv', new F(U, 2)); g.setIndex(I);
  return g;
}
const blobN = (cx, cy, cz, r, k = 1) => { const g = new THREE.IcosahedronGeometry(r, k), p = g.attributes.position; g.deleteAttribute('uv'); for (let i = 0; i < p.count; i++) { const x = p.getX(i), y = p.getY(i), z = p.getZ(i), n = 1 + 0.09 * Math.sin(x * 7 / r + cx * 9) * Math.sin(y * 6 / r + cy * 7) * Math.sin(z * 7 / r + cz * 8); p.setXYZ(i, cx + x * n, cy + y * n * 0.93, cz + z * n); } g.computeVertexNormals(); return g; };

// ---------- 부품 ----------
const once = (amount, ground, fn) => { const m = new Mold(); fn(m); return m.bake(amount, ground); };
function treeKind(seed, greens) { // 면이 또렷한 잎 뭉치
  const m = new Mold(), R = seeded(seed); m.sway = [];
  const h = 1.5;
  m.add(limb([[0, 0, 0], [0.03, h * 0.5, 0.02], [-0.02, h, 0], [0, h + 0.4, 0]], (t) => 0.13 - 0.05 * t + 0.05 * Math.pow(1 - t, 6), 8, 7), '#96704d', {});
  for (const s of [-1, 1]) m.add(limb([[0, h * 0.78, 0], [s * 0.3, h * 1.08, s * 0.1], [s * 0.42, h * 1.3, s * 0.12]], (t) => 0.055 - 0.025 * t, 6, 4), '#96704d', {});
  const L = [[0, 2.35, 0, 0.86], [0.62, 2.02, 0.2, 0.6], [-0.6, 2.08, -0.12, 0.62], [0.1, 1.95, 0.6, 0.56], [-0.08, 2.05, -0.58, 0.56], [0.3, 2.92, -0.05, 0.58], [-0.34, 2.82, 0.14, 0.54]];
  L.forEach(([x, y, z, r], i) => { const c = new THREE.Color(greens[i % greens.length]), k = 0.94 + R() * 0.12, X = x + (R() - 0.5) * 0.2, Z = z + (R() - 0.5) * 0.2; m.add(blobN(X, y, Z, r), (px, py, pz, nx, ny) => { const q = k * (0.8 + 0.26 * smooth(-0.7, 0.9, ny)) * (0.88 + 0.14 * smooth(1.5, 3.2, py)); return new THREE.Color(c.r * q, c.g * q, c.b * q); }, { sway: (px, py) => smooth(1.2, 3.2, py), o: 0.9 }); });
  return m.bake(0.6, 0.2);
}
function hedgeKind(seed) { const m = new Mold(), R = seeded(seed); m.sway = []; const c = ['#7fb850', '#8cc45a', '#74ad49']; for (let i = 0; i < 4; i++) m.add(blobN(-0.42 + i * 0.28 + R() * 0.05, 0.3 + R() * 0.06, (R() - 0.5) * 0.12, 0.27 + R() * 0.05), c[i % 3], { sway: 0.12 }); return m.bake(0.6, 0.5); }
// 창문 한 칸: 틀·유리·문틀 십자·창턱
function pane(m, x, y, z, w, h, { frame = '#ffffff', glass = '#8fc3d4', cross = true, sill = true } = {}) {
  m.add(rbox(w + 0.14, h + 0.14, 0.1, 0.03, 1), frame, { m: M(x, y, z), o: 0.3 });
  m.add(new THREE.PlaneGeometry(w, h), glass, { m: M(x, y, z + 0.054), o: 0, k: 0 });
  m.add(new THREE.PlaneGeometry(w * 0.2, h * 1.02), '#cfe8ef', { m: M(x - w * 0.2, y, z + 0.058), o: 0, k: 0 });
  if (cross) { m.add(rbox(0.05, h, 0.04, 0.01, 1), frame, { m: M(x, y, z + 0.06), o: 0 }); m.add(rbox(w, 0.045, 0.04, 0.01, 1), frame, { m: M(x, y + h * 0.12, z + 0.06), o: 0 }); }
  if (sill) m.add(rbox(w + 0.24, 0.07, 0.2, 0.025, 1), frame, { m: M(x, y - h / 2 - 0.09, z + 0.05), o: 0.4 });
}
function awning(m, x, y, z, w, d, c1, c2) { // 물결 끝 줄무늬 차양
  const n = Math.round(w / 0.36), s = w / n;
  for (let i = 0; i < n; i++) m.add(weave((u, v) => { const X = x - w / 2 + (i + u) * s, t = Math.min(v / 0.8, 1), dr = v > 0.8 ? (v - 0.8) / 0.2 : 0; return [X, y - t * d * 0.42 - dr * (0.13 + 0.06 * Math.sin(u * Math.PI)), z + t * d + 0.02 * Math.sin(u * Math.PI) * t]; }, 4, 5, { open: true }), i % 2 ? c1 : c2, { o: i % 2 ? 0 : 0.5 });
}
const seam = (m, pts, r, c, o = 0) => m.add(limb(pts, () => r, 6, 2), c, { o });

// ---------- 짓기 ----------
export const props = {};
export const cars = [];
const lightsOn = {};
let foots = [];
export function buildWorld(scene) {
  const add = (o) => (scene.add(o), o), town = new Mold(), leaf = new Mold(); leaf.sway = [];
  const R = seeded(5);
  foots = [];
  const base = (x, z, w, d, k = 0.5) => foots.push([x, z, w / 2, d / 2, k]);

  // --- 거리 뒤편: 학교 ---
  const wall = '#f6ecd8', trim = '#ffffff', teal = '#0f93ad', roof = '#5f8f9c';
  const X0 = 1.35, Z0 = -14.3;
  town.stamp(once(0.6, 0.35, (m) => {
    m.add(rbox(15.6, 0.3, 3.4, 0.08, 1), '#d9cdb8', { m: M(0, 0.15, 0) });
    m.add(rbox(15, 4.9, 3, 0.1, 1), wall, { m: M(0, 2.6, 0) });
    m.add(rbox(15.5, 0.34, 3.5, 0.1, 1), roof, { m: M(0, 5.1, 0) }); m.add(rbox(15.1, 0.16, 3.1, 0.05, 1), '#f3f0e6', { m: M(0, 5.32, 0) });
    m.add(rbox(15.1, 0.16, 3.1, 0.05, 1), teal, { m: M(0, 2.78, 0) });
    m.add(rbox(3.7, 6.5, 3.5, 0.1, 1), '#fbf4e4', { m: M(0, 3.4, 0.1) });                                  // 가운데 시계탑
    const gable = new THREE.Shape(); gable.moveTo(-2.15, 0); gable.lineTo(0, 1.25); gable.lineTo(2.15, 0); gable.closePath();
    m.add(new THREE.ExtrudeGeometry(gable, { depth: 3.9, bevelEnabled: true, bevelSize: 0.06, bevelThickness: 0.06, bevelSegments: 1 }), roof, { m: M(0, 6.55, -1.85) });
    m.add(rbox(4.6, 0.2, 4.1, 0.07, 1), trim, { m: M(0, 6.55, 0.1) });
    for (let r = 0; r < 2; r++) for (const s of [-1, 1]) for (let i = 0; i < 4; i++) pane(m, s * (2.75 + i * 1.42), 1.55 + r * 2.3, 1.5, 0.95, 1.12);
    pane(m, -0.9, 3.55, 1.85, 0.8, 1.05); pane(m, 0.9, 3.55, 1.85, 0.8, 1.05);
    for (const s of [-1, 1]) { m.add(rbox(0.26, 2.05, 0.26, 0.06, 1), trim, { m: M(s * 1.45, 1.2, 2.75) }); m.add(rbox(0.95, 1.75, 0.08, 0.03, 1), '#0b6c7d', { m: M(s * 0.5, 1.15, 1.87) }); m.add(new THREE.PlaneGeometry(0.62, 1.05), '#a9d5e0', { m: M(s * 0.5, 1.35, 1.915), o: 0, k: 0 }); m.add(rbox(0.05, 0.4, 0.05, 0.02, 1), '#e8d9a8', { m: M(s * 0.12, 1.1, 1.94), o: 0 }); }
    m.add(rbox(3.6, 0.2, 1.5, 0.07, 1), teal, { m: M(0, 2.3, 2.45) }); m.add(rbox(3.3, 0.12, 1.4, 0.04, 1), '#e4d9c6', { m: M(0, 0.33, 2.5) }); m.add(rbox(3.7, 0.12, 1.9, 0.04, 1), '#d9cdb8', { m: M(0, 0.18, 2.6) });
    for (const s of [-1, 1]) for (let i = 0; i < 4; i++) m.add(rbox(1.05, 0.3, 0.42, 0.06, 1), '#c78f63', { m: M(s * (2.75 + i * 1.42), 0.42, 1.78), o: 0.4 });
  }), M(X0, SW, Z0));
  for (const s of [-1, 1]) for (let i = 0; i < 4; i++) leaf.stamp(hedgeKind(40 + i), M(X0 + s * (2.75 + i * 1.42), SW + 0.45, Z0 + 1.78, 0, i, 0, 0.72, 0.6, 0.6));
  sign('school', 2.9, 0.64, M(X0, SW + 4.72, Z0 + 1.87)); sign('clock', 0.86, 0.86, M(X0, SW + 5.62, Z0 + 1.88));
  base(X0, Z0, 15, 3.4); base(X0, Z0 + 2, 3.6, 2);

  // --- 담장·교문·난간 ---
  const zF = -8.45, wallPiece = once(0.55, 0.35, (m) => { // 1.5m 한 칸: 벽돌 밑단 + 청록 난간
    m.add(rbox(1.5, 0.5, 0.26, 0.03, 1), '#d98f6c', { m: M(0, 0.25, 0) }); m.add(rbox(1.54, 0.08, 0.34, 0.03, 1), '#f1e6d2', { m: M(0, 0.53, 0) });
    for (let r = 0; r < 4; r++) { m.add(rbox(1.46, 0.012, 0.006, 0.002, 1), '#f0cdb4', { m: M(0, 0.1 + r * 0.115, 0.131), o: 0, k: 0 }); for (let i = 0; i < 4; i++) m.add(rbox(0.012, 0.1, 0.006, 0.002, 1), '#f0cdb4', { m: M(-0.56 + i * 0.375 + (r % 2) * 0.18, 0.045 + r * 0.115, 0.131), o: 0, k: 0 }); }
    for (let i = 0; i < 5; i++) m.add(limb([[-0.6 + i * 0.3, 0.55, 0], [-0.6 + i * 0.3, 1.18, 0]], () => 0.022, 6, 2), '#0a8296', { o: 0.3 });
    for (const y of [0.74, 1.08]) seam(m, [[-0.75, y, 0], [0.75, y, 0]], 0.026, '#0a8296', 0.3);
    m.add(limb([[-0.75, 0.55, 0], [-0.75, 1.26, 0]], () => 0.04, 8, 2), '#0b8ea4', {}); m.add(rbox(0.12, 0.05, 0.12, 0.02, 1), '#ffffff', { m: M(-0.75, 1.3, 0), o: 0 });
  });
  for (let x = -5.7; x < -1.3; x += 1.5) town.stamp(wallPiece, M(x, SW, zF));
  for (let x = 5.05; x < 9.4; x += 1.5) town.stamp(wallPiece, M(x, SW, zF));
  base(-3.7, zF, 5.6, 0.4); base(6.6, zF, 5, 0.4);
  const pillar = once(0.5, 0.35, (m) => { m.add(rbox(0.62, 2, 0.62, 0.05, 1), '#c97f5c', { m: M(0, 1, 0) }); for (let r = 0; r < 7; r++) m.add(rbox(0.63, 0.014, 0.63, 0.004, 1), '#ecc4a8', { m: M(0, 0.28 + r * 0.25, 0), o: 0, k: 0.3 }); m.add(rbox(0.8, 0.16, 0.8, 0.05, 1), '#f4ead8', { m: M(0, 2.06, 0) }); m.add(rbox(0.72, 0.2, 0.72, 0.04, 1), '#a9674a', { m: M(0, 0.1, 0) }); m.add(turned([[0, 0.34], [0.1, 0.31], [0.16, 0.2], [0.14, 0.08], [0.07, 0], [0, 0]], 14), '#fff6dc', { m: M(0, 2.13, 0) }); });
  for (const x of [-0.95, 3.65]) { town.stamp(pillar, M(x, SW, zF + 0.02)); base(x, zF, 0.7, 0.7); }
  sign('plaque', 0.54, 0.158, M(-0.95, SW + 1.55, zF + 0.345)); sign('plaque', 0.54, 0.158, M(3.65, SW + 1.55, zF + 0.345));
  town.stamp(once(0.4, 0.3, (m) => { // 옆으로 밀어 둔 교문
    for (let i = 0; i < 9; i++) seam(m, [[i * 0.2, 0.12, 0], [i * 0.2, 1.3, 0]], 0.022, '#0a8296', 0.2);
    for (const y of [0.14, 0.72, 1.3]) seam(m, [[-0.08, y, 0], [1.68, y, 0]], 0.034, '#0b8ea4', 0.3);
    for (const x of [0.2, 1.4]) m.add(disc(0.09, 0.06, 'z', 14), '#3a444c', { m: M(x, 0.08, 0) });
  }), M(4.05, SW, zF - 0.35));
  sign('banner', 3.5, 1.025, M(-3.7, SW + 0.78, zF + 0.19));
  for (const s of [-1, 1]) seam(town, [[-3.7 + s * 1.75, SW + 1.27, zF + 0.17], [-3.7 + s * 1.95, SW + 1.33, zF + 0.05]], 0.012, '#ffffff');
  for (let x = -6; x < 9.6; x += 1.12) if (x < -1.6 || x > 6.2) leaf.stamp(hedgeKind(20 + Math.round(R() * 5)), M(x, SW, zF - 0.62, 0, R() * 3, 0, 1.15));

  // --- 문구점·빵집 ---
  const shop = (o) => once(0.6, 0.35, (m) => {
    const { w, c, ac, roofC } = o, D = 3.4, z1 = D / 2;
    m.add(rbox(w + 0.2, 0.16, D + 0.3, 0.04, 1), '#cfc3ae', { m: M(0, 0.08, 0) });
    m.add(rbox(w, 4.3, D, 0.1, 1), c, { m: M(0, 2.25, 0) });
    m.add(rbox(w + 0.3, 0.26, D + 0.3, 0.08, 1), roofC, { m: M(0, 4.45, 0) }); m.add(rbox(w - 0.1, 0.24, D - 0.1, 0.05, 1), '#efe7d8', { m: M(0, 4.56, 0) });
    m.add(rbox(w * 0.96, 0.86, 0.16, 0.05, 1), o.sg, { m: M(0, 2.62, z1 + 0.06) });                       // 간판 판
    m.add(rbox(w * 0.56, 1.35, 0.12, 0.04, 1), '#ffffff', { m: M(-w * 0.17, 1.0, z1 + 0.02) }); m.add(new THREE.PlaneGeometry(w * 0.56 - 0.18, 1.17), '#9fd0dd', { m: M(-w * 0.17, 1.0, z1 + 0.085), o: 0, k: 0.3 });
    m.add(rbox(0.95, 1.9, 0.12, 0.04, 1), o.door, { m: M(w * 0.32, 1.05, z1 + 0.02) }); m.add(new THREE.PlaneGeometry(0.62, 1.1), '#b8dde6', { m: M(w * 0.32, 1.32, z1 + 0.085), o: 0, k: 0 }); m.add(rbox(0.05, 0.3, 0.06, 0.02, 1), '#f3dfa6', { m: M(w * 0.32 - 0.36, 1.05, z1 + 0.1), o: 0 });
    awning(m, 0, 2.18, z1 + 0.05, w * 0.96, 0.95, ac[0], ac[1]);
    for (const s of [-1, 0, 1]) { pane(m, s * w * 0.31, 3.6, z1, 0.92, 0.82, { frame: '#ffffff' }); m.add(rbox(1.0, 0.18, 0.24, 0.05, 1), '#b9784e', { m: M(s * w * 0.31, 3.1, z1 + 0.16), o: 0.4 }); for (let i = 0; i < 5; i++) m.add(blobN(s * w * 0.31 - 0.36 + i * 0.18, 3.24, z1 + 0.17, 0.095, 0), i % 2 ? o.fl : '#7fb850', { o: 0 }); }
    m.add(rbox(0.9, 0.5, 0.55, 0.06, 1), '#e8edee', { m: M(w * 0.25, 4.9, -0.4) }); m.add(disc(0.18, 0.03), '#aab6bb', { m: M(w * 0.25, 4.9, -0.115), o: 0 });
    o.extra(m, w, z1);
  });
  const ballsC = ['#ef6f63', '#58b6d8', '#9ccc4a', '#f7b7c4', '#8a6cc0'];
  town.stamp(shop({ w: 5.4, c: '#f7d9cf', ac: ['#0f93ad', '#ffffff'], sg: '#0b6c7d', roofC: '#c9705a', door: '#2f7f8d', fl: '#f58fa0', extra: (m, w, z) => {
    for (let i = 0; i < 2; i++) { // 뽑기 기계
      const X = -w * 0.5 + 0.55 + i * 0.62; m.add(rbox(0.46, 0.62, 0.42, 0.05, 1), i ? '#2d9fb8' : '#e8574f', { m: M(X, 0.32, z + 1.15) }); m.add(rbox(0.42, 0.44, 0.38, 0.08, 1), '#e6f3f6', { m: M(X, 0.85, z + 1.15) }); m.add(rbox(0.5, 0.1, 0.46, 0.04, 1), i ? '#2d9fb8' : '#e8574f', { m: M(X, 1.11, z + 1.15) });
      for (let q = 0; q < 9; q++) m.add(blobN(X - 0.13 + (q % 3) * 0.13, 0.7 + Math.floor(q / 3) * 0.12, z + 1.335, 0.06, 1), ballsC[(q * 2 + i) % 5], { o: 0, k: 0 }); m.add(disc(0.08, 0.05, 'z', 14), '#ffffff', { m: M(X, 0.34, z + 1.37), o: 0 });
    }
    for (let q = 0; q < 3; q++) { const X = 0.35 + q * 0.62; m.add(rbox(0.54, 0.3, 0.42, 0.03, 1), '#c99a66', { m: M(X, 0.46, z + 0.85, 0.28) }); for (let e = 0; e < 6; e++) m.add(blobN(X - 0.16 + (e % 3) * 0.16, 0.6 + (e > 2 ? 0.05 : 0), z + 0.92 - (e > 2 ? 0.16 : 0), 0.085, 1), ballsC[(e + q) % 5], { o: 0 }); for (const s of [-1, 1]) seam(m, [[X + s * 0.2, 0, z + 0.8], [X + s * 0.2, 0.34, z + 0.8]], 0.022, '#9d744a'); }
    for (let q = 0; q < 6; q++) m.add(rbox(0.26, 0.34 + (q % 3) * 0.08, 0.04, 0.01, 1), ballsC[q % 5], { m: M(-w * 0.17 - 1.1 + q * 0.42, 0.72, z + 0.1), o: 0, k: 0.2 });
  } }), M(12.2, SW, -10.9));
  sign('shopL', 2.5, 0.686, M(12.2, SW + 2.62, -10.9 + 1.7 + 0.146)); base(12.2, -10.9, 5.5, 3.5); base(10.4, -8.1, 1.3, 0.6); base(13.2, -8.35, 1.8, 0.5);
  town.stamp(shop({ w: 4.8, c: '#fbe9c4', ac: ['#7fbf5a', '#ffffff'], sg: '#fdf6e8', roofC: '#7a5a44', door: '#8a5a3c', fl: '#f7b7c4', extra: (m, w, z) => {
    for (let q = 0; q < 5; q++) m.add(limb([[-w * 0.17 - 0.85 + q * 0.42, 0.62, z + 0.11], [-w * 0.17 - 0.62 + q * 0.42, 0.66, z + 0.11]], () => 0.095, 10, 3), q % 2 ? '#d99a55' : '#c98243', { o: 0, k: 0.2 });
    m.add(rbox(w * 0.52, 0.05, 0.16, 0.02, 1), '#b9784e', { m: M(-w * 0.17, 0.52, z + 0.12), o: 0 });
    m.add(turned([[0, 0.78], [0.42, 0.78], [0.44, 0.74], [0.05, 0.72], [0.04, 0.06], [0.24, 0.02], [0.24, 0], [0, 0]], 18), '#ffffff', { m: M(-1.35, 0, z + 1.35) });
    for (const s of [-1, 1]) { m.add(rbox(0.4, 0.06, 0.4, 0.025, 1), '#8a5a3c', { m: M(-1.35 + s * 0.68, 0.44, z + 1.35) }); m.add(rbox(0.05, 0.42, 0.38, 0.02, 1), '#8a5a3c', { m: M(-1.35 + s * 0.87, 0.68, z + 1.35) }); for (const a of [-1, 1]) for (const b of [-1, 1]) seam(m, [[-1.35 + s * 0.68 + a * 0.16, 0, z + 1.35 + b * 0.16], [-1.35 + s * 0.68 + a * 0.16, 0.42, z + 1.35 + b * 0.16]], 0.02, '#6b4632'); }
    m.add(turned([[0, 2.0], [0.1, 1.98], [0.95, 1.66], [0.97, 1.6], [0.06, 1.72], [0.03, 1.6], [0.03, 0.76], [0, 0.76]], 12), '#ef7d6e', { m: M(-1.35, 0, z + 1.35) });
    m.add(rbox(0.5, 0.72, 0.05, 0.03, 1), '#4a3a30', { m: M(1.75, 0.4, z + 1.15, -0.22) }); for (let q = 0; q < 3; q++) m.add(rbox(0.3 - q * 0.05, 0.035, 0.01, 0.004, 1), '#f3ead9', { m: M(1.75, 0.56 - q * 0.14, z + 1.185 + q * 0.03, -0.22), o: 0, k: 0 });
  } }), M(-10.6, SW, -10.9));
  sign('shopR', 2.4, 0.659, M(-10.6, SW + 2.62, -10.9 + 1.7 + 0.146)); base(-10.6, -10.9, 4.9, 3.5); base(-12, -7.85, 1.8, 0.8);

  // --- 뒤편 아파트(멀리 있는 옅은 덩어리) ---
  for (const [x, z, w, h, c, f] of [[-15.6, -15.6, 4.2, 8.6, '#d8e8ea', '#a9ccd4'], [-10.4, -16.4, 4, 7, '#eadfd6', '#c4b6b2'], [11.6, -16.2, 4.2, 7.8, '#dfe8dc', '#b2cbb8'], [16.4, -15, 3.8, 6.4, '#e9e2ef', '#bfb6d0']]) {
    town.stamp(once(0.4, 0.3, (m) => { m.add(rbox(w, h, 2.6, 0.12, 1), c, { m: M(0, h / 2, 0) }); m.add(rbox(w + 0.16, 0.2, 2.8, 0.06, 1), f, { m: M(0, h, 0) }); m.add(rbox(1, 0.7, 1.2, 0.08, 1), c, { m: M(w * 0.2, h + 0.4, 0) }); for (let y = 1; y < h - 0.6; y += 1.05) for (let i = 0; i < 4; i++) { m.add(rbox(w * 0.19, 0.6, 0.06, 0.03, 1), f, { m: M((i - 1.5) * w * 0.235, y, 1.3), o: 0 }); m.add(rbox(w * 0.2, 0.18, 0.12, 0.03, 1), '#ffffff', { m: M((i - 1.5) * w * 0.235, y - 0.26, 1.33), o: 0 }); } }), M(x, SW, z)); base(x, z, w, 2.6);
  }

  // --- 가로수 ---
  const kinds = [treeKind(3, ['#79b84c', '#8ac85a', '#6dad45', '#97d066']), treeKind(8, ['#8cc152', '#9fd063', '#7bb248']), treeKind(15, ['#5fae5b', '#74bf68', '#54a052'])];
  const grate = once(0.4, 0, (m) => { m.add(new THREE.RingGeometry(0.3, 0.62, 4, 1, Math.PI / 4), '#7d7a74', { m: M(0, 0.012, 0, -Math.PI / 2), o: 0 }); m.add(new THREE.CircleGeometry(0.44, 4, Math.PI / 4), '#6d5138', { m: M(0, 0.008, 0, -Math.PI / 2), o: 0, k: 0 }); });
  [[-15.5, -5.1, 1.05, 0], [-7.6, -5.1, 0.95, 1], [7.9, -5.1, 1, 0], [15.6, -5.1, 1.08, 2], [-14.6, 5.15, 1.06, 2], [-8.9, 5.15, 0.96, 0], [10.4, 5.15, 1, 1], [16.2, 5.15, 1.05, 0], [-4.9, -11.6, 0.95, 2], [7.4, -11.4, 0.98, 1], [-7, -13.8, 1.2, 0], [9.4, -13.6, 1.15, 2], [-1.9, -10.4, 0.62, 1], [4.8, -10.4, 0.62, 1]]
    .forEach(([x, z, s, k]) => { leaf.stamp(kinds[k], M(x, SW, z, 0, x * 1.7, 0, s), 0.95 + R() * 0.1); if (Math.abs(z) < 6) town.stamp(grate, M(x, SW, z)); base(x, z, 0.8, 0.8, 0.3); });

  { // 화면 앞쪽 바닥에 드리우는 가로수 그림자(나무는 판 앞 끝 너머라 그림자만 그린다)
    const gm = new Mold(); gm.sway = []; for (const [x, z, k, s] of [[-7.8, 12.2, 0, 1.25], [-4.9, 12.9, 2, 1.15], [3.1, 12.7, 1, 1.2], [6.4, 12.1, 0, 1.3], [10.4, 12.6, 2, 1.2]]) gm.stamp(kinds[k], M(x, SW, z, 0, x, 0, s));
    const g = mesh(gm.geometry(), new THREE.MeshBasicMaterial({ colorWrite: false, depthWrite: false })); g.receiveShadow = false; add(g);
  }

  // --- 이쪽 인도 가장자리: 벤치·화분·재료 상자 ---
  town.stamp(once(0.6, 0.3, (m) => { for (let i = 0; i < 4; i++) m.add(rbox(1.7, 0.05, 0.1, 0.02, 1), '#cf9c63', { m: M(0, 0.45, -0.18 + i * 0.12) }); for (let i = 0; i < 3; i++) m.add(rbox(1.7, 0.1, 0.045, 0.018, 1), '#cf9c63', { m: M(0, 0.6 + i * 0.13, -0.27 - i * 0.025, -0.15) }); for (const s of [-1, 1]) { m.add(rbox(0.07, 0.45, 0.42, 0.03, 1), '#3f4d56', { m: M(s * 0.66, 0.22, 0) }); m.add(rbox(0.07, 0.5, 0.06, 0.02, 1), '#3f4d56', { m: M(s * 0.66, 0.66, -0.26, -0.15) }); } }), M(-8.6, SW, 9.6, 0, 0.5)); base(-8.6, 9.6, 1.7, 0.6, 0.35);
  const pot = once(0.6, 0.35, (m) => { m.add(rbox(1.7, 0.42, 0.62, 0.07, 1), '#f0e6d4', { m: M(0, 0.21, 0) }); m.add(rbox(1.74, 0.08, 0.66, 0.03, 1), '#ffffff', { m: M(0, 0.42, 0) }); });
  for (const [x, z, ry] of [[9.4, 8.2, -0.35], [-10.8, 7.2, 0.4], [12.6, 7.4, -0.2]]) { town.stamp(pot, M(x, SW, z, 0, ry)); base(x, z, 1.7, 0.7, 0.4); for (let i = 0; i < 2; i++) { const a = -0.42 + i * 0.84; leaf.stamp(hedgeKind(30 + i), M(x + Math.cos(ry) * a, SW + 0.36, z - Math.sin(ry) * a, 0, ry, 0, 0.8)); } for (let i = 0; i < 7; i++) { const a = -0.72 + i * 0.24, zz = 0.12 * Math.sin(i * 4); town.add(blobN(x + Math.cos(ry) * a + Math.sin(ry) * zz, SW + 0.78 + 0.06 * Math.sin(i * 7), z - Math.sin(ry) * a + Math.cos(ry) * zz, 0.075, 0), ['#f58fa0', '#ffffff', '#b8a2de'][i % 3], { o: 0 }); } }
  town.stamp(once(0.5, 0.35, (m) => { // 재료 상자: 두루마리와 발자국 상자
    m.add(rbox(0.86, 0.5, 0.58, 0.025, 1), '#d2b07e', { m: M(0, 0.25, 0) }); for (const s of [-1, 1]) m.add(rbox(0.84, 0.012, 0.26, 0.004, 1), '#dfc194', { m: M(0, 0.545, s * 0.38, s * 0.55), o: 0 });
    m.add(rbox(0.62, 0.16, 0.42, 0.02, 1), '#c9a26d', { m: M(1.0, 0.08, 0.05, 0, 0.3) });
    for (const [x, z, c, l, rz] of [[-0.2, -0.08, '#ffd200', 0.66, 0.12], [0.02, 0.05, '#ffe101', 0.7, -0.1], [0.24, -0.04, '#eef5f2', 0.62, 0.06]]) { m.add(limb([[x, 0.36, z], [x + rz, 0.36 + l, z]], () => 0.072, 16, 2), c, {}); m.add(limb([[x + rz, 0.36 + l, z], [x + rz * 1.08, 0.36 + l * 1.085, z]], () => 0.034, 10, 2), '#b98a55', { o: 0 }); }
    m.add(limb([[0.86, 0.19, 0.1], [1.2, 0.19, 0]], () => 0.022, 8, 2), '#c98f55', { o: 0.4 }); m.add(limb([[0.83, 0.19, 0.03], [0.87, 0.19, 0.19]], () => 0.045, 12, 2), '#33383d', { o: 0.4 });
  }), M(-4.35, SW, 9.2, 0, 0.35)); base(-4.25, 9.2, 1.4, 0.8, 0.45);
  sign('kit', 0.62, 0.36, M(-4.35 + Math.sin(0.35) * 0.292, SW + 0.25, 9.2 + Math.cos(0.35) * 0.292, 0, 0.35));

  // --- 신호등·표지·가로등·볼라드 ---
  const poleC = '#5b6a72', pole = (m, h, r = 0.055) => { m.add(turned([[r, h], [r * 1.05, h * 0.5], [r * 1.25, 0.34], [r * 2.1, 0.3], [r * 2.3, 0.05], [r * 3, 0.03], [r * 3, 0], [0, 0]], 12), poleC, {}); m.add(turned([[0, h + 0.04], [r * 0.9, h + 0.02], [r, h]], 12), poleC, { o: 0 }); };
  const ped = { stand: [], walk: [] }, lampPos = { red: [], amb: [], grn: [] };
  const pedAt = (x, z, f) => {
    town.stamp(once(0.5, 0.3, (m) => { pole(m, 2.75); m.add(rbox(0.42, 0.86, 0.24, 0.05, 1), '#222b31', { m: M(0, 2.34, 0.14) }); for (const y of [2.54, 2.14]) m.add(weave((u, v) => { const a = lerp(-1.75, 1.75, u); return [Math.sin(a) * 0.17, y + 0.02 + Math.cos(a) * 0.15, 0.26 + v * 0.13 * (0.5 + 0.5 * Math.cos(a * 0.8))]; }, 10, 1, { open: true }), '#151b1f', { o: 0 }); m.add(rbox(0.16, 0.26, 0.1, 0.03, 1), '#e6eaeb', { m: M(0, 1.02, 0.09) }); m.add(disc(0.04, 0.03, 'z', 12), '#0f93ad', { m: M(0, 1.02, 0.145), o: 0 }); }), M(x, SW, z, 0, f > 0 ? 0 : Math.PI)); base(x, z, 0.4, 0.4, 0.25);
    for (const [k, y] of [['stand', 2.54], ['walk', 2.14]]) ped[k].push(M(x, SW + y, z + f * 0.268, 0, f > 0 ? 0 : Math.PI));
  };
  pedAt(-4.3, 4.62, -1); pedAt(4.7, -4.62, 1);
  const icon = (ms, tex) => { const P = [], U = [], I = []; ms.forEach((m, i) => { for (const [x, y] of [[-1, -1], [1, -1], [1, 1], [-1, 1]]) { const p = V(x * 0.15, y * 0.15, 0).applyMatrix4(m); P.push(p.x, p.y, p.z); U.push((x + 1) / 2, (y + 1) / 2); } I.push(i * 4, i * 4 + 1, i * 4 + 2, i * 4, i * 4 + 2, i * 4 + 3); }); const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); const m = new THREE.Mesh(g, new THREE.MeshBasicMaterial({ map: tex, toneMapped: false })); add(m); return m.material; };
  lightsOn.stand = icon(ped.stand, T.stand); lightsOn.walk = icon(ped.walk, T.walkman);
  const carSignal = (x, z, f, d) => { // 차도 위로 팔을 뻗은 차량 신호등(f=1이면 -x 쪽을 본다, d = 팔을 뻗는 쪽)
    town.stamp(once(0.4, 0.3, (m) => { pole(m, 4.5, 0.08); seam(m, [[0, 4.3, 0], [0, 4.36, 2.9]], 0.05, poleC, 0.4); seam(m, [[0, 3.6, 0], [0, 4.32, 0.9]], 0.026, poleC); m.add(rbox(0.26, 0.42, 1.24, 0.08, 1), '#222b31', { m: M(-0.02, 4.32, 2.5) }); for (let i = 0; i < 3; i++) m.add(weave((u, v) => { const a = lerp(-1.9, 1.9, u); return [-0.15 - v * 0.14 * (0.4 + 0.6 * Math.cos(a * 0.75)), 4.32 + Math.cos(a) * 0.17, 2.12 + i * 0.38 + Math.sin(a) * 0.17]; }, 10, 1, { open: true }), '#151b1f', { o: 0 }); }), M(x, SW, z, 0, 0, 0, f, 1, d));
    ['red', 'amb', 'grn'].forEach((k, i) => lampPos[k].push([x - f * 0.165, SW + 4.32, z + d * (2.12 + i * 0.38), -f])); base(x, z, 0.5, 0.5, 0.25);
  };
  carSignal(8.3, 4.75, 1, -1); carSignal(-8.3, -4.75, -1, 1);
  for (const k of ['red', 'amb', 'grn']) { const P = lampPos[k], im = new THREE.InstancedMesh(new THREE.CircleGeometry(0.13, 20), new THREE.MeshBasicMaterial({ toneMapped: false }), P.length); P.forEach(([x, y, z, s], i) => im.setMatrixAt(i, M(x, y, z, 0, s * Math.PI / 2))); add(im); lightsOn[k] = im.material; }
  town.stamp(once(0.4, 0.3, (m) => { pole(m, 2.75); m.add(disc(0.39, 0.05, 'z', 30), '#e9eef0', { m: M(0, 2.4, 0.08) }); m.add(rbox(1.02, 0.32, 0.05, 0.03, 1), '#e9eef0', { m: M(0, 1.84, 0.06) }); }), M(-6.4, SW, 4.75, 0, -0.5)); base(-6.4, 4.75, 0.4, 0.4, 0.25);
  { const c = Math.cos(-0.5), s = Math.sin(-0.5), at = (y, d) => M(-6.4 + s * d, SW + y, 4.75 + c * d, 0, -0.5); sign('n30', 0.72, 0.72, at(2.4, 0.115)); sign('zone', 0.96, 0.264, at(1.84, 0.09)); }
  const LX = 5.3, LZ = 4.72;
  town.stamp(once(0.5, 0.3, (m) => { m.add(turned([[0.06, 4.5], [0.075, 2.6], [0.09, 0.44], [0.15, 0.38], [0.16, 0.1], [0.23, 0.05], [0.23, 0], [0, 0]], 18), '#8b99a0', {}); m.add(limb([[0, 4.42, 0], [0, 4.85, -0.12], [0, 4.95, -0.6], [0, 4.86, -1.1]], (t) => 0.05 - 0.012 * t, 10, 10), '#8b99a0', {}); m.add(turned([[0, 0.16], [0.1, 0.14], [0.26, 0.02], [0.27, -0.02], [0.2, -0.04], [0, -0.05]], 16), '#5b6a72', { m: M(0, 4.8, -1.15) }); m.add(turned([[0.19, -0.03], [0.15, -0.09], [0, -0.12]], 14), '#fff3cf', { m: M(0, 4.8, -1.15), o: 0, k: 0 }); }), M(LX, SW, LZ)); base(LX, LZ, 0.5, 0.5, 0.35);
  props.lamp = { position: V(LX, SW, LZ) };
  props.bollards = [-2.85, 2.85, 4.05].map((x) => { base(x, 4.6, 0.24, 0.24, 0.4); return { position: V(x, SW, 4.6) }; });
  const bol = once(0.4, 0.3, (m) => m.add(turned([[0, 0.8], [0.03, 0.796], [0.052, 0.775], [0.06, 0.745], [0.06, 0.06], [0.095, 0.05], [0.1, 0.02], [0.1, 0], [0, 0]], 20), '#2a3036', {}));
  const bm = new Mold(); props.bollards.forEach((b) => { bm.stamp(bol, M(b.position.x, SW, b.position.z)); for (const y of [0.56, 0.64]) bm.add(limb([[b.position.x, SW + y, b.position.z], [b.position.x, SW + y + 0.028, b.position.z]], () => 0.0615, 20, 2), '#b9c4c9', { o: 0 }); });
  const bmesh = add(mesh(bm.geometry(), SHINY)); bmesh.name = 'bollards';

  // --- 연석·빗물받이·맨홀 ---
  const curb = once(0, 0, (m) => m.add(rbox(1.49, SW + 0.14, 0.2, 0.045, 1), '#e2ddd0', { m: M(0, (SW + 0.012) - (SW + 0.14) / 2, 0) }));
  for (let x = PLATE.x0 + 0.9; x < PLATE.x1 - 0.4; x += 1.5) for (const s of [-1, 1]) town.stamp(curb, M(x, 0, s * 4.1), 0.95 + R() * 0.06);
  const drain = once(0, 0, (m) => { m.add(rbox(0.9, 0.02, 0.3, 0.008, 1), '#5d6870', { m: M(0, 0.008, 0) }); for (let i = 0; i < 9; i++) m.add(rbox(0.045, 0.006, 0.22, 0.002, 1), '#2b343a', { m: M(-0.36 + i * 0.09, 0.019, 0) }); });
  for (const [x, z] of [[-9.8, 3.82], [8.6, 3.82], [-9.4, -3.82], [9.4, -3.82]]) town.stamp(drain, M(x, 0, z));
  town.add(new THREE.CircleGeometry(0.42, 24), '#6b7780', { m: M(8.2, 0.012, 1.1, -Math.PI / 2) }); town.add(new THREE.RingGeometry(0.34, 0.38, 24), '#4d585f', { m: M(8.2, 0.015, 1.1, -Math.PI / 2) });

  // --- 바닥 판 ---
  const rc = (r, x0 = PLATE.x0, x1 = PLATE.x1, z0 = PLATE.z0, z1 = PLATE.z1) => { const s = new THREE.Shape(); s.moveTo(x0 + r, -z1); s.lineTo(x1 - r, -z1); s.absarc(x1 - r, -z1 + r, r, -Math.PI / 2, 0); s.lineTo(x1, -z0 - r); s.absarc(x1 - r, -z0 - r, r, 0, Math.PI / 2); s.lineTo(x0 + r, -z0); s.absarc(x0 + r, -z0 - r, r, Math.PI / 2, Math.PI); s.lineTo(x0, -z1 + r); s.absarc(x0 + r, -z1 + r, r, Math.PI, Math.PI * 1.5); return s; };
  const slab = (c, y, h, inset) => town.add(new THREE.ExtrudeGeometry(rc(1.8, PLATE.x0 + inset, PLATE.x1 - inset, PLATE.z0 + inset, PLATE.z1 - inset), { depth: h, bevelEnabled: false, curveSegments: 10 }), c, { m: M(0, y, 0, -Math.PI / 2), o: 0 });
  slab('#f4ead8', -0.62, 0.6, 0.02); slab('#cfe6ea', -0.92, 0.3, 0.12); slab('#8fc5cf', -1.12, 0.2, 0.3);
  const dark = (x, z) => { let k = 1; for (const [a, b, w, d, q] of foots) { const dx = Math.max(0, Math.abs(x - a) - w), dz = Math.max(0, Math.abs(z - b) - d); k *= 1 - q * Math.exp(-(dx * dx + dz * dz) / 0.34); } return clamp(k, 0.45, 1); };
  const G = new THREE.MeshStandardMaterial({ vertexColors: true, map: T.walk, roughness: 0.88 });
  const front = uvGrid(PLATE.x0, PLATE.x1, 4.2, PLATE.z1, SW, 95, 22, 4.8, dark), farW = uvGrid(PLATE.x0, PLATE.x1, -8.2, -4.2, SW, 95, 10, 4.8, dark);
  for (const g of [front, farW]) { const m = new THREE.Mesh(g, G); m.receiveShadow = true; add(m); }
  // 판 모서리(둥근 부분) 밖의 보도블록은 잘라 보이게 옆면으로 막는다
  town.add(rbox(PLATE.x1 - PLATE.x0, SW + 0.02, 0.05, 0.01, 1), '#d9cfba', { m: M(0, SW / 2 - 0.02, PLATE.z1), o: 0 });
  const yard = new THREE.Mesh(uvGrid(PLATE.x0, PLATE.x1, PLATE.z0, -8.2, SW - 0.004, 76, 20, 6, dark), new THREE.MeshStandardMaterial({ vertexColors: true, color: '#cfe0a0', roughness: 0.95 })); yard.receiveShadow = true; add(yard);
  town.add(rbox(16.4, 0.02, 4.4, 0.008, 1), '#eed9b0', { m: M(1.35, SW + 0.001, -10.6), o: 0 }); town.add(rbox(3.4, 0.03, 4.6, 0.01, 1), '#f3e7cf', { m: M(1.35, SW + 0.006, -10.5), o: 0 });
  const rd = new THREE.Mesh(uvGrid(PLATE.x0, PLATE.x1, -4, 4, 0, 76, 16, 5, (x, z) => { const e = Math.abs(z); return (1 - 0.34 * smooth(3.3, 4, e)) * (1 + 0.05 * Math.sin(z * 3.1 + 0.4) * (e < 3 ? 1 : 0)); }), new THREE.MeshStandardMaterial({ vertexColors: true, map: T.asphalt, roughness: 0.92 })); rd.receiveShadow = true; add(rd);

  // --- 노면 표시: 좌우 2열 횡단보도 + 방향 화살표 + 정지선 + 중앙선 ---
  const pm = new Mold(), W = '#f7f6f0', bar = (x, z, w, d, c = W) => pm.add(new THREE.PlaneGeometry(w, d), c, { m: M(x, 0.008, z, -Math.PI / 2), o: 0 });
  for (let i = 0; i < 7; i++) { bar(1.225, -3.6 + i, 2.35, 0.5); bar(-1.225, 3.6 - i, 2.35, 0.5); }
  const ar = new THREE.Shape(); [[-0.07, -0.21], [0.07, -0.21], [0.07, 0.0], [0.19, 0.0], [0, 0.22], [-0.19, 0.0], [-0.07, 0.0]].forEach(([x, y], i) => (i ? ar.lineTo(x, y) : ar.moveTo(x, y))); ar.closePath();
  for (const [x, z, r] of [[0.65, 3.42, 0], [1.8, 3.42, 0], [-0.65, -3.42, Math.PI], [-1.8, -3.42, Math.PI]]) pm.add(new THREE.ShapeGeometry(ar), W, { m: M(x, 0.009, z, -Math.PI / 2, 0, r), o: 0 });
  bar(-5.1, 2, 0.45, 3.7); bar(5.1, -2, 0.45, 3.7);
  for (const s of [-1, 1]) for (const z of [-0.12, 0.12]) bar(s * (5.4 + (PLATE.x1 - 5.4) / 2), z, PLATE.x1 - 5.4, 0.1, '#f2b61d');
  for (const s of [-1, 1]) for (const x of [-1, 1]) bar(x * (4.9 + (PLATE.x1 - 4.9) / 2), s * 3.62, PLATE.x1 - 4.9, 0.09);
  const paint = new THREE.Mesh(pm.geometry(), decalMat({ vertexColors: true, roughness: 0.7 })); paint.receiveShadow = true; add(paint);
  for (const s of [1, -1]) { // 달려오는 운전자가 읽는 쪽
    const m = new THREE.Mesh(new THREE.PlaneGeometry(2.3, 4), decalMat({ map: T.road, transparent: true, depthWrite: false, roughness: 0.7 })); m.receiveShadow = true;
    m.matrixAutoUpdate = false; m.matrix.makeBasis(V(0, 0, s), V(s, 0, 0), V(0, 1, 0)).setPosition(-s * 9.4, 0.01, s * 1.95); add(m);
  }
  // 점자블록 두 줄
  const dm = new THREE.MeshStandardMaterial({ map: T.dots, roughness: 0.8 });
  for (const z of [4.3, -4.9]) { const g = uvGrid(-2.4, 2.4, z, z + 0.6, SW + 0.006, 1, 1, 0.3), u = g.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, u.getY(i) + z / 0.3); const m = new THREE.Mesh(g, dm); m.receiveShadow = true; add(m); }

  // --- 합쳐서 올리기 ---
  add(mesh(town.geometry(), TOWN)); add(mesh(leaf.geometry(), LEAF));
  const sg = new THREE.BufferGeometry(); sg.setAttribute('position', new THREE.Float32BufferAttribute(signs.P, 3)); sg.setAttribute('normal', new THREE.Float32BufferAttribute(signs.N, 3)); sg.setAttribute('uv', new THREE.Float32BufferAttribute(signs.U, 2)); sg.setIndex(signs.I);
  const sm = new THREE.Mesh(sg, decalMat({ map: T.atlas, alphaTest: 0.5, roughness: 0.75 })); sm.receiveShadow = true; add(sm);

  buildCars(scene); buildWalkers(scene); buildClouds(scene); signal('car');
  return { town, leaf };
}

// 정본 배치(정지선 4장 + 발자국 7쌍)를 건너편에도 — 이미 붙어 있는 모습
export function buildFarSet(scene, spots) {
  const P = { band: [], foot: [] };
  for (const s of spots) P[s.kind].push(s);
  for (const s of [...P.band, ...P.foot]) { const m = flat(s.w, s.d, s.mat, -s.x, SW + 0.004, -s.z); m.rotation.z = Math.PI; scene.add(m); }
}

// ---------- 신호 ----------
export function signal(mode) { // car = 차가 가는 때, amber = 바뀌는 중, walk = 건너는 때
  const on = (m, c, v) => m.color.set(c).multiplyScalar(v);
  on(lightsOn.red, '#ff4a3d', mode === 'walk' ? 1 : 0.16); on(lightsOn.amb, '#ffb52e', mode === 'amber' ? 1 : 0.16); on(lightsOn.grn, '#34e08a', mode === 'car' ? 1 : 0.14);
  lightsOn.stand.color.setScalar(mode === 'walk' ? 0.16 : 1); lightsOn.walk.color.setScalar(mode === 'walk' ? 1 : 0.13);
}

// ---------- 차: 둥근 장난감 차 ----------
const WHEEL_R = 0.23;
function carGeo(o) {
  return once(0.55, 0.25, (m) => {
    const { c, L, W, h, cab, x0, roof } = o, dk = '#39454d', gl = '#7fb2c2', y0 = 0.17;
    const shape = (g, fn) => { const p = g.attributes.position; for (let i = 0; i < p.count; i++) { const q = fn(p.getX(i), p.getY(i), p.getZ(i)); p.setXYZ(i, ...q); } g.computeVertexNormals(); return g; };
    m.add(shape(rbox(L, h, W, 0.2, 3), (x, y, z) => { const t = Math.pow(Math.abs(x) / (L / 2), 4); return [x, y - (y > 0 ? 0.09 * t : 0), z * (1 - 0.1 * t)]; }), c, { m: M(0, y0 + h / 2, 0) });
    m.add(rbox(L * 0.985, 0.13, W * 0.985, 0.06, 1), dk, { m: M(0, y0 + 0.05, 0), o: 0.4 });
    const cx = x0, cy = y0 + h - 0.05, tp = (x, y, z) => { const t = clamp((y + cab.h / 2) / cab.h, 0, 1); return [x * (1 - cab.t * t) - cab.s * t, y, z * (1 - 0.13 * t)]; };
    m.add(shape(rbox(cab.l, cab.h, W * 0.9, 0.16, 3), tp), roof || c, { m: M(cx, cy + cab.h / 2, 0) });
    const glass = (x, y, z, w, hh, rx, ry, rz) => m.add(rbox(w, hh, 0.03, 0.014, 2), gl, { m: M(x, y, z, rx, ry, rz), o: 0, k: 0.3 });
    const gy = cy + cab.h * 0.5, n = cab.win;
    for (const s of [-1, 1]) for (let i = 0; i < n; i++) { const w = (cab.l * (1 - cab.t * 0.75) - 0.2) / n; glass(cx - cab.s * 0.5 + (i - (n - 1) / 2) * w, gy, s * W * 0.45 * 0.955, w - 0.07, cab.h * 0.56, s * -0.13 * (cab.h > 0.7 ? 0.6 : 1), 0, 0); m.add(rbox(w * 0.5, 0.045, 0.01, 0.004, 1), '#d3ecf2', { m: M(cx - cab.s * 0.5 + (i - (n - 1) / 2) * w, gy + cab.h * 0.12, s * W * 0.45 * 0.975, 0, 0, 0.6), o: 0, k: 0 }); }
    const slope = Math.atan2(cab.l * cab.t / 2 + cab.s, cab.h), slopeB = Math.atan2(cab.l * cab.t / 2 - cab.s, cab.h);
    m.add(rbox(0.03, cab.h * 0.68, W * 0.68, 0.014, 2), gl, { m: M(cx + cab.l / 2 - Math.tan(slope) * cab.h * 0.5 + 0.012, gy, 0, 0, 0, slope), o: 0, k: 0.3 });
    m.add(rbox(0.03, cab.h * 0.6, W * 0.62, 0.014, 2), gl, { m: M(cx - cab.l / 2 + Math.tan(slopeB) * cab.h * 0.5 - 0.012, gy, 0, 0, 0, -slopeB), o: 0, k: 0.3 });
    for (const s of [-1, 1]) {
      m.add(limb([[L / 2 - 0.05, y0 + h * 0.56, s * W * 0.32], [L / 2 + 0.012, y0 + h * 0.56, s * W * 0.32]], () => 0.095, 16, 2, 0.8), '#fff8dc', { o: 0.2 });
      m.add(rbox(0.05, 0.12, 0.2, 0.024, 1), '#e0483e', { m: M(-L / 2 + 0.005, y0 + h * 0.6, s * W * 0.33), o: 0 });
      m.add(rbox(0.12, 0.1, 0.09, 0.035, 1), c, { m: M(cx + cab.l * 0.38, cy + 0.14, s * (W * 0.5 + 0.03)), o: 0.2 });
      m.add(rbox(0.16, 0.035, 0.02, 0.008, 1), dk, { m: M(cx + 0.06, y0 + h * 0.72, s * (W / 2 + 0.002)), o: 0 });
      for (const x of [-1, 1]) m.add(disc(WHEEL_R + 0.055, 0.22, 'z', 22), dk, { m: M(x * L * 0.31, WHEEL_R + 0.01, s * (W / 2 - 0.1)), o: 0.4 });
    }
    m.add(rbox(0.09, 0.12, W * 0.86, 0.04, 1), '#eef2f2', { m: M(L / 2, y0 + 0.1, 0), o: 0.2 }); m.add(rbox(0.09, 0.12, W * 0.86, 0.04, 1), '#eef2f2', { m: M(-L / 2, y0 + 0.1, 0), o: 0.2 });
    m.add(rbox(0.02, 0.09, 0.3, 0.008, 1), '#ffffff', { m: M(L / 2 + 0.05, y0 + 0.13, 0), o: 0 }); m.add(rbox(0.03, 0.07, W * 0.4, 0.014, 1), dk, { m: M(L / 2 + 0.002, y0 + h * 0.52, 0), o: 0 });
    if (o.extra) o.extra(m, { cx, cy, L, W, h, y0 });
  });
}
let wheels, brakes;
function buildCars(scene) {
  const small = { l: 1.5, h: 0.56, t: 0.26, s: 0.05, win: 2 };
  const kinds = [
    { c: '#f8f6f0', L: 2.7, W: 1.3, h: 0.5, x0: -0.12, cab: small },
    { c: '#19a3bf', L: 2.45, W: 1.3, h: 0.54, x0: -0.06, cab: { l: 1.55, h: 0.6, t: 0.24, s: 0.02, win: 2 }, roof: '#f8f6f0' },
    { c: '#24485e', L: 2.9, W: 1.34, h: 0.5, x0: -0.14, cab: { l: 1.6, h: 0.54, t: 0.3, s: 0.03, win: 2 } },
    { c: '#a8d6b4', L: 2.8, W: 1.4, h: 0.62, x0: -0.05, cab: { l: 2.5, h: 0.82, t: 0.07, s: 0.05, win: 3 }, roof: '#fbf7ec' },
  ];
  const wm = new Mold(); wm.add(disc(WHEEL_R, 0.17, 'z', 24), '#2b3338', {}); for (const s of [-1, 1]) { wm.add(disc(0.135, 0.03, 'z', 18), '#e4e9ea', { m: M(0, 0, s * 0.082), o: 0 }); for (let i = 0; i < 5; i++) wm.add(rbox(0.035, 0.1, 0.012, 0.004, 1), '#aab5ba', { m: M(Math.sin(i * TAU / 5) * 0.06, Math.cos(i * TAU / 5) * 0.06, s * 0.1, 0, 0, -i * TAU / 5), o: 0 }); }
  wheels = new THREE.InstancedMesh(wm.geometry(), SHINY, 16); wheels.castShadow = true; wheels.frustumCulled = false; scene.add(wheels);
  brakes = new THREE.InstancedMesh(new THREE.BoxGeometry(0.03, 0.1, 0.22), new THREE.MeshBasicMaterial({ color: '#ff3a2c', toneMapped: false }), 8); brakes.frustumCulled = false; scene.add(brakes);
  [[0, 1, -12], [1, 1, 1], [2, -1, 11], [3, -1, -5]].forEach(([k, dir, x], i) => {
    const o = kinds[k], g = new THREE.Group(), body = mesh(carGeo(o).geometry(), SHINY); g.add(body); g.rotation.y = dir > 0 ? 0 : Math.PI; scene.add(g);
    cars.push({ g, body, dir, x, v: 3, a: 0, roll: 0, L: o.L, W: o.W, h: o.h, z: dir > 0 ? 2 : -2, i, pitch: 0 });
  });
}
const _m = new THREE.Matrix4(), _w = new THREE.Matrix4();
const HIDE = new THREE.Matrix4().makeScale(0, 0, 0);
// S = 놀이 상태(pedWant·pedGreen). 모두 서면 보행 초록불
const stopOf = (c) => -5.4 - c.L / 2; // 차 앞머리가 정지선 앞에 선다
export function carsUpdate(dt, S, onGreen) {
  const END = PLATE.x1 - 0.6;
  for (const c of cars) {
    let target = 3.4;
    const front = c.x * c.dir, stopAt = stopOf(c);
    if ((S.pedGreen || S.pedWant) && front < stopAt + 0.35 && front > stopAt - 4) target = Math.max(0, (stopAt - front) * 1.6);
    for (const o of cars) if (o !== c && o.dir === c.dir) { const gap = o.x * o.dir - front, need = (o.L + c.L) / 2 + 0.6; if (gap > 0 && gap < need + 0.8) target = Math.min(target, Math.max(0, (gap - need) * 2)); }
    const v0 = c.v; c.v = lerp(c.v, target, Math.min(1, dt * (target < c.v ? 6 : 3))); if (c.v < 0.02) c.v = 0;
    c.a = lerp(c.a, (c.v - v0) / Math.max(dt, 0.004), Math.min(1, dt * 8));
    c.x += c.v * c.dir * dt; c.roll += (c.v * dt) / WHEEL_R;
    if (c.x * c.dir > END) c.x = -END * c.dir;
    const s = smooth(0, 1.7, END - Math.abs(c.x)), bob = 0.008 * Math.sin(c.roll * 1.3 + c.i);
    c.pitch = lerp(c.pitch, clamp(c.a * 0.016, -0.07, 0.05), Math.min(1, dt * 10)); // 멈출 때 앞으로 숙는다
    c.g.position.set(c.x, 0, c.z); c.g.scale.setScalar(Math.max(s, 0.001)); c.body.rotation.z = c.pitch; c.body.position.y = bob;
    c.g.updateMatrix(); const br = c.a < -0.5 || c.v < 0.3;
    for (let q = 0; q < 4; q++) { _w.makeRotationZ(-c.roll).setPosition((q < 2 ? 1 : -1) * c.L * 0.31, WHEEL_R, (q % 2 ? 1 : -1) * (c.W / 2 - 0.045)); wheels.setMatrixAt(c.i * 4 + q, _m.multiplyMatrices(c.g.matrix, _w)); }
    for (let q = 0; q < 2; q++) brakes.setMatrixAt(c.i * 2 + q, br ? _m.multiplyMatrices(c.g.matrix, _w.makeTranslation(-c.L / 2 - 0.012, 0.17 + c.h * 0.6, (q ? 1 : -1) * c.W * 0.33)) : HIDE);
  }
  wheels.instanceMatrix.needsUpdate = brakes.instanceMatrix.needsUpdate = true;
  if (S.pedWant && !S.pedGreen && !cars.some((c) => c.x * c.dir > stopOf(c) + 0.35 && c.x * c.dir < 3 + c.L / 2)) { // 정지선을 넘은 차가 다 빠져나간 뒤에 초록불
    S.pedGreen = true; signal('walk'); onGreen(); }
}

// ---------- 건너편을 오가는 사람 ----------
const walkers = [];
function buildWalkers(scene) {
  for (const [k, x, a, b, z, sp] of [['elder', -9, -15, -5.4, -6.4, 0.95], ['studentG', 9, 5.2, 15, -5.9, 1.25], ['resident', 12, 5.6, 16, -7, 1.1]]) {
    const ch = makeChar(k), r = new Rig(ch); ch.group.position.set(x, SW, z); ch.group.rotation.y = -Math.PI / 2; scene.add(ch.group);
    walkers.push({ ch, r, a, b, dir: -1, sp, rest: 0, yaw: -Math.PI / 2 });
  }
}
function buildClouds(scene) {
  const m = new Mold(); for (const [x, y, z, r] of [[0, 0, 0, 1], [0.95, -0.12, 0.1, 0.72], [-0.95, -0.1, 0, 0.78], [0.4, 0.42, 0, 0.68], [-0.42, 0.34, 0.1, 0.62], [1.6, -0.3, 0, 0.46], [-1.65, -0.28, 0, 0.5]]) m.add(new THREE.SphereGeometry(r, 16, 12), '#ffffff', { m: M(x, y, z, 0, 0, 0, 1, 0.82, 0.8) });
  m.bake(0.25, 0); const im = new THREE.InstancedMesh(m.geometry(), new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 1, emissive: '#cfe6f0', emissiveIntensity: 0.35, fog: false }), 5);
  im.frustumCulled = false; scene.add(im); props.clouds = im;
}
const CL = [[-15, 10.5, -20, 1.5], [-5, 12.2, -23, 1.15], [5.5, 10.8, -21, 1.35], [15, 12, -22, 1.6], [24, 10, -20, 1.2]];
let tw = 0;
export function streetUpdate(dt, busy) { // 구름·건너편 사람. busy면 횡단보도 쪽을 비켜선다
  tw += CALM ? 0 : dt;
  CL.forEach(([x, y, z, s], i) => props.clouds.setMatrixAt(i, _m.copy(M(((x + tw * 0.22 + 26) % 52) - 26, y + 0.15 * Math.sin(tw * 0.3 + i), z, 0, 0, 0, s)))); props.clouds.instanceMatrix.needsUpdate = true;
  for (const w of walkers) {
    const p = w.ch.group.position; let sp = 0;
    if (busy) { w.yaw = 0; w.busy = true; }
    else if (w.rest > 0) w.rest -= dt;
    else { sp = w.sp; p.x += w.dir * sp * dt; w.yaw = w.dir > 0 ? Math.PI / 2 : -Math.PI / 2; if (p.x < w.a || p.x > w.b) { p.x = clamp(p.x, w.a, w.b); w.dir *= -1; w.rest = 1.2 + (Math.abs(p.x * 7) % 2); } }
    let d = (w.yaw - w.ch.group.rotation.y) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; w.ch.group.rotation.y += d * Math.min(1, dt * 7);
    w.r.update(dt, { speed: sp, headYaw: w.rest > 0 ? 0.5 * Math.sin(tw * 1.6) : 0 });
  }
}
