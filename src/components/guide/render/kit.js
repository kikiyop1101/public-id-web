// 부착 가이드 그림의 부품 — 장갑 낀 손·바닥 블록·시트·연장(2026-12-24). 길이 단위 1 = 100mm(실제 크기 비율).
// 손은 뼈대(둥근 원뿔)를 부드럽게 이어 붙인 부피를 표면으로 바꿔 만든다. 바깥 모델·그림은 쓰지 않는다.
import * as T from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { RoundedBoxGeometry } from "three/addons/geometries/RoundedBoxGeometry.js";

export const C = { navy: "#16303d", navy2: "#21424f", teal: "#069cbb", tealD: "#0b6c7d", lime: "#cada1f", knit: "#dfe4e3", paper: "#f7f8f7", wood: "#cf9a5b", rubber: "#22282c" };
export const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), lerp = (a, b, k) => a + (b - a) * k, ease = (x) => { x = clamp(x); return x * x * (3 - 2 * x); }, seg = (t, a, b) => ease((t - a) / (b - a));
export const rng = (s) => () => { s |= 0; s = (s + 0x6d2b79f5) | 0; let t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
const mat = (color, o = {}) => new T.MeshPhysicalMaterial({ color, roughness: 0.72, metalness: 0, ...o });
export const mesh = (g, m, x = 0, y = 0, z = 0, cast = true) => { const o = new T.Mesh(g, m); o.position.set(x, y, z); o.castShadow = cast; o.receiveShadow = true; return o; };
export const cyl = (r1, r2, h, m, x, y, z, n = 40) => mesh(new T.CylinderGeometry(r1, r2, h, n), m, x, y, z);

/* ── 손 ── */
const V = (x, y, z) => new T.Vector3(x, y, z), smin = (a, b, k) => { const h = Math.max(k - Math.abs(a - b), 0) / k; return Math.min(a, b) - h * h * k * 0.25; };
function cone(px, py, pz, s) {   // 둥근 원뿔까지의 거리
  const { ax, ay, az, bx, by, bz, r1, r2, l2, rr, a2, il2 } = s, X = px - ax, Y = py - ay, Z = pz - az, y = X * bx + Y * by + Z * bz, z = y - l2;
  const ex = X * l2 - bx * y, ey = Y * l2 - by * y, ez = Z * l2 - bz * y, x2 = ex * ex + ey * ey + ez * ez, y2 = y * y * l2, z2 = z * z * l2, k = Math.sign(rr) * rr * rr * x2;
  if (Math.sign(z) * a2 * z2 > k) return Math.sqrt(x2 + z2) * il2 - r2;
  if (Math.sign(y) * a2 * y2 < k) return Math.sqrt(x2 + y2) * il2 - r1;
  return (Math.sqrt(x2 * a2 * il2) + y * rr) * il2 - r1;
}
const bone = (a, b, r1, r2, down, tip) => { const bx = b.x - a.x, by = b.y - a.y, bz = b.z - a.z, l2 = bx * bx + by * by + bz * bz, rr = r1 - r2; return { ax: a.x, ay: a.y, az: a.z, bx, by, bz, r1, r2, l2, rr, a2: l2 - rr * rr, il2: 1 / l2, down, tip }; };
const D = Math.PI / 180;
export const POSE = {
  flat: { curl: [[4, 9, 7], [3, 8, 6], [4, 9, 7], [7, 11, 8]], splay: [-9, -2, 5, 13], thumb: [[0.72, -0.02, -0.62], [0.92, -0.05, -0.32]] },
  fist: { curl: [[52, 92, 62], [56, 94, 62], [58, 94, 62], [60, 92, 62]], splay: [-3, -1, 1, 4], thumb: [[0.72, -0.62, 0.05], [0.52, -0.5, 0.62]] },
  pinch: { curl: [[38, 48, 30], [54, 66, 40], [64, 82, 50], [70, 88, 50]], splay: [-4, 0, 2, 5], thumb: [[0.86, -0.52, 0.1], [0.94, -0.28, 0.16]] },
  grip: { curl: [[30, 52, 34], [32, 54, 36], [36, 56, 38], [42, 58, 40]], splay: [-6, -1, 4, 9], thumb: [[0.72, -0.66, -0.12], [0.86, -0.46, 0.12]] },
};
export function hand(pose, { side = "R", arm = [-1, 0.42, 0], res = 0.031, len = 11 } = {}) {
  const P = POSE[pose], Z = [-0.335, -0.112, 0.112, 0.32], X = [0.47, 0.53, 0.49, 0.39], L = [0.82, 0.9, 0.83, 0.65], R = [0.122, 0.126, 0.121, 0.108];
  const palm = [], fing = [], dn = V(0, -1, 0);
  Z.forEach((z, i) => { const b = V(X[i], i === 1 || i === 2 ? 0.03 : 0, z); palm.push(bone(V(-0.52, 0, z * 0.55), b, 0.185, 0.15, dn, 0));
    let p = b.clone(), a = 0; const q = new T.Quaternion().setFromAxisAngle(V(0, 1, 0), -P.splay[i] * D), f = [], ln = [0.46, 0.31, 0.23], r = R[i];
    for (let j = 0; j < 3; j++) { a += P.curl[i][j] * D; const d = V(Math.cos(a), -Math.sin(a), 0).applyQuaternion(q), n = V(-Math.sin(a), -Math.cos(a), 0).applyQuaternion(q), e = p.clone().addScaledVector(d, L[i] * ln[j]); f.push(bone(p, e, r * (1 - j * 0.07), r * (0.93 - j * 0.07), n, j)); p = e; } fing.push(f); });
  palm.push(bone(V(-0.5, 0, 0.02), V(-1.0, 0.02, 0), 0.225, 0.2, dn, 0), bone(V(-0.4, -0.05, -0.17), V(0.04, -0.1, -0.43), 0.2, 0.165, V(0.3, -0.95, 0), 0), bone(V(-0.4, -0.05, 0.2), V(0.2, -0.05, 0.3), 0.19, 0.15, dn, 0));
  { let p = V(0.04, -0.1, -0.43); const f = [], l = [0.4, 0.33]; P.thumb.forEach((t, j) => { const d = V(...t).normalize(), e = p.clone().addScaledVector(d, l[j]); const n = V(-d.y, d.x, 0).cross(V(0, 0, 1)); f.push(bone(p, e, 0.142 - j * 0.014, 0.126 - j * 0.014, n.lengthSq() ? V(0.2, -0.6, 0.77) : dn, j + 1)); p = e; }); fing.push(f); }
  const sdf = (x, y, z) => { let p = 1e9; for (const b of palm) p = smin(p, cone(x, y, z, b), 0.13); let d = 1e9; for (const f of fing) { let c = 1e9; for (const b of f) c = smin(c, cone(x, y, z, b), 0.035); d = smin(d, smin(p, c, 0.1), 0.014); } return d; };
  // 표면 뽑기(칸마다 한 점, 부호가 바뀌는 모서리마다 네모 한 장)
  const lo = [-1.02, -1.15, -0.95], hi = [1.62, 0.32, 0.72], n = lo.map((l, i) => Math.ceil((hi[i] - l) / res) + 1), [nx, ny, nz] = n, F = new Float32Array(nx * ny * nz), id = (i, j, k) => i + nx * (j + ny * k);
  for (let k = 0; k < nz; k++) for (let j = 0; j < ny; j++) for (let i = 0; i < nx; i++) F[id(i, j, k)] = sdf(lo[0] + i * res, lo[1] + j * res, lo[2] + k * res);
  const at = new Int32Array(nx * ny * nz).fill(-1), pos = [], idx = [];
  for (let k = 0; k < nz - 1; k++) for (let j = 0; j < ny - 1; j++) for (let i = 0; i < nx - 1; i++) {
    let c = 0, sx = 0, sy = 0, sz = 0; const g = (a, b, e) => F[id(i + a, j + b, k + e)];
    const E = (a, b, e, a2, b2, e2) => { const f = g(a, b, e), h = g(a2, b2, e2); if (f < 0 !== h < 0) { const t = f / (f - h); sx += a + (a2 - a) * t; sy += b + (b2 - b) * t; sz += e + (e2 - e) * t; c++; } };
    for (const [u, v] of [[0, 0], [0, 1], [1, 0], [1, 1]]) { E(0, u, v, 1, u, v); E(u, 0, v, u, 1, v); E(u, v, 0, u, v, 1); }
    if (c) { at[id(i, j, k)] = pos.length / 3; pos.push(lo[0] + (i + sx / c) * res, lo[1] + (j + sy / c) * res, lo[2] + (k + sz / c) * res); }
  }
  const quad = (a, b, c, d, f) => { if (a < 0 || b < 0 || c < 0 || d < 0) return; f ? idx.push(a, b, c, a, c, d) : idx.push(a, c, b, a, d, c); };
  for (let k = 1; k < nz - 1; k++) for (let j = 1; j < ny - 1; j++) for (let i = 1; i < nx - 1; i++) {
    const f = F[id(i, j, k)] < 0;
    if (f !== F[id(i + 1, j, k)] < 0) quad(at[id(i, j - 1, k - 1)], at[id(i, j, k - 1)], at[id(i, j, k)], at[id(i, j - 1, k)], f);
    if (f !== F[id(i, j + 1, k)] < 0) quad(at[id(i - 1, j, k - 1)], at[id(i - 1, j, k)], at[id(i, j, k)], at[id(i, j, k - 1)], f);
    if (f !== F[id(i, j, k + 1)] < 0) quad(at[id(i - 1, j - 1, k)], at[id(i, j - 1, k)], at[id(i, j, k)], at[id(i - 1, j, k)], f);
  }
  const nor = new Float32Array(pos.length), col = new Float32Array(pos.length), e = 0.012, knit = new T.Color(C.knit), coat = new T.Color(C.tealD), all = [...palm, ...fing.flat()], m = side === "L" ? -1 : 1, tmp = new T.Color(), nv = V(0, 0, 0);
  for (let i = 0; i < pos.length; i += 3) {
    const [x, y, z] = [pos[i], pos[i + 1], pos[i + 2]]; nv.set(sdf(x + e, y, z) - sdf(x - e, y, z), sdf(x, y + e, z) - sdf(x, y - e, z), sdf(x, y, z + e) - sdf(x, y, z - e)).normalize();
    let b = all[0], bd = 1e9; for (const q of all) { const d = cone(x, y, z, q); if (d < bd) { bd = d; b = q; } }
    const u = nv.dot(b.down) + (b.tip === 2 ? 1.25 : b.tip === 1 ? 0.28 : 0) + Math.sin(x * 23 + z * 17) * 0.05 + (x < -0.6 ? -1.2 : 0), k = clamp((u - 0.12) / 0.14);
    tmp.copy(knit).lerp(coat, k); col.set([tmp.r, tmp.g, tmp.b], i); nor.set([nv.x, nv.y, nv.z * m], i); pos[i + 2] *= m;
  }
  if (m < 0) for (let i = 0; i < idx.length; i += 3) { const t = idx[i + 1]; idx[i + 1] = idx[i + 2]; idx[i + 2] = t; }
  const g = new T.BufferGeometry(); g.setAttribute("position", new T.Float32BufferAttribute(pos, 3)); g.setAttribute("normal", new T.BufferAttribute(nor, 3)); g.setAttribute("color", new T.BufferAttribute(col, 3)); g.setIndex(idx);
  const G = new T.Group(); const gm = mat("#fff", { vertexColors: true, roughness: 0.82 }); gm.onBeforeCompile = (q) => { q.vertexShader = q.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvP = position;"); q.fragmentShader = q.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vP;").replace("#include <color_fragment>", "#include <color_fragment>\nfloat kn = smoothstep(0.55, 0.75, diffuseColor.r); float a = vP.z * 120.0, b = vP.x * 95.0; float w = 0.5 + 0.5 * sin(a) * sin(b + 1.6 * abs(sin(a * 0.5))); diffuseColor.rgb *= mix(0.97 + 0.03 * sin(vP.x * 60.0) * sin(vP.z * 60.0 + vP.y * 50.0), 0.80 + 0.22 * w, kn);"); };
  G.add(mesh(g, gm));
  G.userData.tips = fing.map((f) => { const b = f[f.length - 1]; return V(b.ax + b.bx, b.ay + b.by, (b.az + b.bz) * m); });   // 검지·중지·약지·새끼·엄지 끝
  // 손목 뜨개 단과 소매
  const A = new T.Group(); A.position.set(-0.66, 0.0, 0); A.quaternion.setFromUnitVectors(V(-1, 0, 0), V(arm[0], arm[1], (arm[2] || 0) * m).normalize()); G.add(A);
  const FD = [[0.62, 0.0, 0.03, 0.09], [0.98, 2.2, 0.036, 0.12], [1.42, 4.3, 0.03, 0.13], [1.95, 0.9, 0.034, 0.15], [2.6, 3.2, 0.026, 0.17], [3.4, 5.4, 0.03, 0.2], [4.5, 1.6, 0.026, 0.24], [5.9, 4.0, 0.028, 0.28], [7.6, 0.4, 0.026, 0.3]];   // 주름: 손목에서 거리·향한 쪽·깊이·폭
  const fold = (x, a, sd) => { let w = Math.sin(a * 2 + x * 0.55 + sd) * 0.012; for (const [q, c, d, b] of FD) { const u = a - c - sd, e = (-x - q - 0.2 * Math.sin(u + 0.6)) / b, k = 0.5 + 0.5 * Math.cos(u); w += d * k * k * (Math.exp(-e * e) - 0.75 * Math.exp(-((e - 1.5) ** 2) * 0.8)); } return w; };
  const ring = (pts, m2, ribs, amp, sz = 1.2, seed = 0) => { const N = 96, p = [], ix = []; pts.forEach(([x, r], i) => { for (let j = 0; j <= N; j++) { const a = (j / N) * Math.PI * 2, w = ribs ? Math.cos(a * ribs) * amp : fold(x, a, seed); p.push(x, Math.cos(a) * (r + w), Math.sin(a) * (r + w) * sz); if (i && j) { const q = i * (N + 1) + j; ix.push(q, q - N - 1, q - 1, q - 1, q - N - 1, q - N - 2); } } }); const gg = new T.BufferGeometry(); gg.setAttribute("position", new T.Float32BufferAttribute(p, 3)); gg.setIndex(ix); gg.computeVertexNormals(); m2.side = T.DoubleSide; return mesh(gg, m2); };
  A.add(ring([[0.14, 0.205], [0.1, 0.235], [-0.05, 0.245], [-0.36, 0.26], [-0.42, 0.262]], mat(C.knit, { roughness: 0.95 }), 34, 0.008), ring([[0.12, 0.243], [0.05, 0.25], [0.03, 0.248]], mat(C.lime, { roughness: 0.9 }), 34, 0.006));
  const sl = []; for (let i = 0; i <= 260; i++) { const u = (i / 260) ** 1.35; sl.push([-0.3 - u * len, 0.315 + (1 - Math.exp(-u * len * 0.35)) * 0.15 + (i === 0 ? -0.03 : 0)]); }
  A.add(ring([[-0.34, 0.22], [-0.3, 0.27], ...sl], mat(C.navy2, { roughness: 0.88, sheen: 0.5, sheenColor: new T.Color("#7fa4b1") }), 0, 0.015, 1.12, side === "L" ? 1.4 : 0), ring([[-0.6, 0.343], ...Array.from({ length: 10 }, (_, i) => [-0.605 - i * 0.022, 0.356 + i * 0.0012]), [-0.81, 0.352]], mat("#dfe6e4", { roughness: 0.4 }), 0, 0.013, 1.12, side === "L" ? 1.4 : 0));
  return G;
}

/* ── 바닥 ── */
const canvas = (w, h, f, srgb = true) => { const c = document.createElement("canvas"); c.width = w; c.height = h; f(c.getContext("2d"), w, h); const t = new T.CanvasTexture(c); if (srgb) t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; return t; };
function stones(g, r, w, h, n, s0, s1, cols, pad = 0) {   // 모난 자갈을 겹치지 않게 뿌린다
  const cell = s1 * 2.1, grid = new Map(), out = [];
  for (let i = 0; i < n * 6 && out.length < n; i++) { const x = r() * w, y = r() * h, s = s0 + (s1 - s0) * r() ** 1.8, cx = Math.floor(x / cell), cy = Math.floor(y / cell); let ok = true; for (let a = -1; a < 2 && ok; a++) for (let b = -1; b < 2 && ok; b++) for (const o of grid.get(`${cx + a},${cy + b}`) || []) if (Math.hypot(o.x - x, o.y - y) < (o.s + s) * 0.86 + pad) { ok = false; break; } if (!ok) continue; const o = { x, y, s }; const k = `${cx},${cy}`; grid.has(k) ? grid.get(k).push(o) : grid.set(k, [o]); out.push(o);
    const v = 5 + Math.floor(r() * 3), a0 = r() * 6.3; g.beginPath(); for (let j = 0; j < v; j++) { const a = a0 + (j / v) * 6.283, q = s * (0.78 + r() * 0.32); g.lineTo(x + Math.cos(a) * q, y + Math.sin(a) * q * 0.88); } g.closePath(); g.fillStyle = cols[Math.floor(r() * cols.length)]; g.lineJoin = "round"; g.fill(); }
  return out;
}
const speck = (g, r, w, h, n, cols, s = 1.6) => { for (let i = 0; i < n; i++) { g.fillStyle = cols[Math.floor(r() * cols.length)]; const q = 0.5 + r() * s; g.fillRect(r() * w, r() * h, q, q); } };
export const GROUND = {
  asphalt: { top: ["#454b4f", ["#383e42", "#5a6165", "#6b7276", "#4b5155", "#30363a"], 1], side: ["#33393d", ["#6f767a", "#8a9194", "#565d61", "#9aa09f", "#474d51"]], bump: 1.6 },
  concrete: { top: ["#c3c6c4", ["#b7bab8", "#cfd1cf", "#adb1af", "#d6d8d6"], 0.5], side: ["#bcbfbd", ["#a2a7a6", "#8f9594", "#cfd2d0", "#b0b4b2"]], bump: 0.35 },
};
export function slabTop(kind, w, d, seed = 3) {   // 윗면 그림·요철
  const K = GROUND[kind], q = 170, W = Math.round(w * q), H = Math.round(d * q);
  const map = canvas(W, H, (g) => { const r = rng(seed); g.fillStyle = K.top[0]; g.fillRect(0, 0, W, H); if (kind === "asphalt") { stones(g, r, W, H, (W * H) / 190, 2.2, 8.5, K.top[1], 1.2); speck(g, r, W, H, (W * H) / 60, ["#2c3235", "#7d8589", "#3a4044"]); } else { speck(g, r, W, H, (W * H) / 22, K.top[1], 2.2); for (let i = 0; i < 90; i++) { g.fillStyle = "rgba(120,126,124,.35)"; g.beginPath(); g.arc(r() * W, r() * H, 1 + r() * 2.6, 0, 7); g.fill(); } } });
  const bump = canvas(W, H, (g) => { const r = rng(seed); g.fillStyle = "#404040"; g.fillRect(0, 0, W, H); if (kind === "asphalt") { stones(g, r, W, H, (W * H) / 190, 2.2, 8.5, ["#b8b8b8", "#e6e6e6", "#9a9a9a", "#d2d2d2"], 1.2); } else speck(g, r, W, H, (W * H) / 22, ["#383838", "#4a4a4a", "#444"], 2.2); }, false);
  return new T.MeshStandardMaterial({ map, bumpMap: bump, bumpScale: K.bump, roughness: 0.94 });
}
export function slabSide(kind, w, h, seed = 9, base = true) {   // 잘린 면: 포장층 아래 잔돌층
  const K = GROUND[kind], q = 190, W = Math.round(w * q), H = Math.round(h * q);
  return new T.MeshStandardMaterial({ roughness: 0.96, map: canvas(W, H, (g) => { const r = rng(seed), y = base ? H * 0.58 : H; g.fillStyle = K.side[0]; g.fillRect(0, 0, W, H); stones(g, r, W, H, (W * H) / 260, 3, 13, K.side[1], 1.6); speck(g, r, W, H, (W * H) / 90, ["#20262a", "#a5abab"]);
    if (base) { g.fillStyle = "#a89a83"; g.fillRect(0, y, W, H - y); g.save(); g.beginPath(); g.rect(0, y + 2, W, H - y); g.clip(); stones(g, r, W, H, (W * H) / 420, 7, 24, ["#c9bda6", "#b7a98f", "#d8ceba", "#a2937a", "#c2c0b8"], 2); g.restore(); g.fillStyle = "rgba(0,0,0,.22)"; g.fillRect(0, y - 1, W, 4); } }) });
}
export function block(kind, w, h, d, base = true) { const s = slabSide(kind, w, h, 9, base), s2 = slabSide(kind, d, h, 21, base), t = slabTop(kind, w, d); const b = mesh(new T.BoxGeometry(w, h, d), [s2, s2, t, t, s, s], 0, -h / 2, 0); return b; }

/* ── 시트(실제 출력 도안 600×100mm) ── */
export function sheet(img, { w = 6, d = 1, n = 240, thick = 0.028, back = "#d9dedd" } = {}) {   // bend(s) → [x, y] : 길이 s 자리의 자리
  const g = new T.BufferGeometry(), N = n + 1, P = new Float32Array(N * 2 * 2 * 3), U = new Float32Array(N * 2 * 2 * 2), ix = [], ix2 = [];
  for (let i = 0; i < N; i++) for (let j = 0; j < 2; j++) for (let k = 0; k < 2; k++) { const v = (i * 2 + j) * 2 + k; U.set([i / n, 1 - j], v * 2); }
  const v = (i, j, k) => (i * 2 + j) * 2 + k;
  for (let i = 0; i < n; i++) { ix.push(v(i, 0, 0), v(i, 1, 0), v(i + 1, 0, 0), v(i + 1, 0, 0), v(i, 1, 0), v(i + 1, 1, 0)); ix2.push(v(i, 0, 1), v(i + 1, 0, 1), v(i, 1, 1), v(i + 1, 0, 1), v(i + 1, 1, 1), v(i, 1, 1), v(i, 1, 0), v(i, 1, 1), v(i + 1, 1, 0), v(i + 1, 1, 0), v(i, 1, 1), v(i + 1, 1, 1), v(i, 0, 0), v(i + 1, 0, 0), v(i, 0, 1), v(i + 1, 0, 0), v(i + 1, 0, 1), v(i, 0, 1)); }
  ix2.push(v(n, 0, 0), v(n, 1, 0), v(n, 0, 1), v(n, 0, 1), v(n, 1, 0), v(n, 1, 1), v(0, 0, 0), v(0, 0, 1), v(0, 1, 0), v(0, 0, 1), v(0, 1, 1), v(0, 1, 0));
  g.setAttribute("position", new T.BufferAttribute(P, 3)); g.setAttribute("uv", new T.BufferAttribute(U, 2)); g.setIndex([...ix, ...ix2]); g.addGroup(0, ix.length, 0); g.addGroup(ix.length, ix2.length, 1);
  const front = img ? new T.MeshPhysicalMaterial({ map: img, roughness: 0.62 }) : mat(back, { roughness: 0.5 }), m = mesh(g, [front, mat(back, { roughness: 0.45, metalness: img ? 0.35 : 0 })]);
  m.userData.bend = (f, lift = () => 0) => { for (let i = 0; i < N; i++) { const s = (i / n) * w, [x, y] = f(s), [x2, y2] = f(Math.min(w, s + 0.01)), [x0, y0] = f(Math.max(0, s - 0.01)), a = Math.atan2(y2 - y0, x2 - x0), nx = -Math.sin(a), ny = Math.cos(a); for (let j = 0; j < 2; j++) { const u = lift(s, j); P.set([x + nx * thick, y + ny * thick + u, (j - 0.5) * d], v(i, j, 0) * 3); P.set([x, y + u, (j - 0.5) * d], v(i, j, 1) * 3); } } g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); };
  m.userData.bend((s) => [s - w / 2, 0]); return m;
}

/* ── 연장 ── */
export function mallet() {   // 자루가 +X, 머리는 x=2.55
  const G = new T.Group(), r = mat(C.rubber, { roughness: 0.62 }), h = new T.Group();
  const p = [[0, -0.47], [0.25, -0.47], [0.3, -0.42], [0.315, -0.2], [0.3, 0], [0.315, 0.2], [0.3, 0.42], [0.25, 0.47], [0, 0.47]].map((a) => new T.Vector2(...a)); h.add(mesh(new T.LatheGeometry(p, 56), r)); h.position.x = 2.55; G.add(h);
  const s = new T.LatheGeometry([[0, -0.75], [0.12, -0.74], [0.15, -0.66], [0.142, -0.2], [0.118, 0.5], [0.105, 1.4], [0.1, 2.2], [0.1, 2.86], [0.09, 2.9], [0, 2.9]].map((a) => new T.Vector2(...a)), 40); s.rotateZ(-Math.PI / 2); G.add(mesh(s, mat(C.wood, { roughness: 0.55, clearcoat: 0.25 }))); return G;
}
export function broom() {   // 자루가 +X, 솔이 -X 아래로. userData.sway(k)로 솔이 휜다
  const G = new T.Group(), s = new T.LatheGeometry([[0, -0.3], [0.16, -0.29], [0.17, 0.1], [0.12, 0.5], [0.105, 1.6], [0.12, 2.35], [0.1, 2.5], [0, 2.52]].map((a) => new T.Vector2(...a)), 36); s.rotateZ(-Math.PI / 2); G.add(mesh(s, mat(C.wood, { roughness: 0.6 })));
  const n = 460, k = 7, g = new T.BufferGeometry(), P = new Float32Array(n * k * 2 * 3), ix = [], col = new Float32Array(n * k * 2 * 3), r = rng(11), S = []; const c = new T.Color();
  for (let i = 0; i < n; i++) { const u = r() * 2 - 1, v = r() * 2 - 1; S.push({ z0: u * 0.2, y0: v * 0.13, z1: u * (0.86 + r() * 0.06), y1: v * 0.17, l: 1.5 + r() * 0.16 - Math.abs(u) * 0.12, w: 0.012 + r() * 0.008 }); c.set(["#d8b46a", "#c79f52", "#e6c888", "#b98f45"][Math.floor(r() * 4)]); for (let j = 0; j < k * 2; j++) col.set([c.r, c.g, c.b], (i * k * 2 + j) * 3); for (let j = 0; j < k - 1; j++) { const a = (i * k + j) * 2; ix.push(a, a + 1, a + 2, a + 2, a + 1, a + 3); } }
  g.setAttribute("position", new T.BufferAttribute(P, 3)); g.setAttribute("color", new T.BufferAttribute(col, 3)); g.setIndex(ix);
  const b = mesh(g, new T.MeshStandardMaterial({ vertexColors: true, side: T.DoubleSide, roughness: 0.85 })); G.add(b);
  G.userData.sway = (w) => { S.forEach((q, i) => { for (let j = 0; j < k; j++) { const u = j / (k - 1), x = -0.22 - u * q.l, y = lerp(q.y0, q.y1, u) + w * u * u * 0.55, z = lerp(q.z0, q.z1, u ** 0.8), t = q.w * (1 - u * 0.4), o = (i * k + j) * 6; P.set([x, y, z - t, x, y + t * 0.7, z + t], o); } }); g.attributes.position.needsUpdate = true; g.computeVertexNormals(); g.computeBoundingSphere(); }; G.userData.sway(0);
  for (const [x, sz] of [[-0.24, 0.3], [-0.42, 0.42], [-0.62, 0.53]]) { const t = mesh(new T.TorusGeometry(1, 0.035, 10, 60), mat(C.teal, { roughness: 0.6 }), x, 0, 0); t.rotation.y = Math.PI / 2; t.scale.set(sz, 0.17, 1); t.material.side = T.DoubleSide; G.add(t); }
  return G;
}
export const heatGun = () => { const G = new T.Group(), a = mat(C.teal, { roughness: 0.45, clearcoat: 0.3 }), k = mat(C.navy, { roughness: 0.6 }), m = mat("#b9c2c5", { metalness: 0.75, roughness: 0.32 }); const L = (p, mt) => { const g = new T.LatheGeometry(p.map((q) => new T.Vector2(...q)), 48); g.rotateZ(-Math.PI / 2); return mesh(g, mt); };
  G.add(L([[0, -0.95], [0.3, -0.95], [0.37, -0.86], [0.39, -0.3], [0.36, 0.35], [0.24, 0.62]], a), L([[0.27, 0.5], [0.27, 0.68], [0.24, 0.7]], k), L([[0.2, 0.6], [0.2, 1.35], [0.155, 1.5], [0.155, 1.66], [0.12, 1.66], [0.12, 1.2]], m)); for (let i = 0; i < 5; i++) { const q = mesh(new RoundedBoxGeometry(0.05, 0.3, 0.8, 3, 0.02), k, -0.78 + i * 0.1, 0.1, 0); q.scale.z = 0.98; G.add(q); }
  const h = mesh(new RoundedBoxGeometry(0.44, 1.45, 0.4, 6, 0.17), k, -0.42, -0.86, 0); h.rotation.z = -0.2; G.add(h); const t = mesh(new RoundedBoxGeometry(0.12, 0.3, 0.18, 4, 0.05), mat(C.lime), -0.14, -0.58, 0); t.rotation.z = -0.2; G.add(t);
  return G; };
export const can = () => { const G = new T.Group(), m = mat("#cdd5d7", { metalness: 0.7, roughness: 0.3 }); G.add(cyl(0.72, 0.72, 1.5, mat("#f5f7f6", { roughness: 0.5 }), 0, 0.78, 0, 72), cyl(0.725, 0.725, 0.62, mat(C.tealD, { roughness: 0.5 }), 0, 0.72, 0, 72), cyl(0.75, 0.75, 0.07, m, 0, 0.035, 0, 72), cyl(0.75, 0.75, 0.08, m, 0, 1.55, 0, 72), cyl(0.62, 0.62, 0.05, m, 0, 1.59, 0, 72)); const h = mesh(new T.TorusGeometry(0.74, 0.022, 10, 60, Math.PI), m, 0, 1.12, 0); h.rotation.set(0.95, 0, 0); G.add(h); return G; };
export const brush = () => { const G = new T.Group(); G.add(mesh(new RoundedBoxGeometry(1.5, 0.12, 0.3, 5, 0.06), mat(C.wood), 0.95, 0, 0), mesh(new RoundedBoxGeometry(0.34, 0.16, 0.72, 4, 0.04), mat("#cdd5d7", { metalness: 0.7, roughness: 0.3 }), 0.1, 0, 0), mesh(new RoundedBoxGeometry(0.6, 0.13, 0.68, 4, 0.05), mat("#3a4247", { roughness: 0.95 }), -0.32, 0, 0)); return G; };
export const putty = () => { const G = new T.Group(), a = new T.Group(); a.add(cyl(0.66, 0.56, 0.72, mat("#f5f7f6", { roughness: 0.55 }), 0, 0.36, 0, 72), cyl(0.63, 0.55, 0.04, mat("#a7aeb0", { roughness: 0.95 }), 0, 0.725, 0, 72), mesh(new T.TorusGeometry(0.655, 0.03, 12, 72), mat("#f5f7f6"), 0, 0.72, 0)); a.children[2].rotation.x = Math.PI / 2; const band = cyl(0.632, 0.592, 0.3, mat(C.lime, { roughness: 0.6 }), 0, 0.36, 0, 72); a.add(band); G.add(a);
  const k = new T.Group(), sh = new T.Shape(); sh.moveTo(0, -0.12); sh.lineTo(0.85, -0.36); sh.lineTo(0.85, 0.36); sh.lineTo(0, 0.12); const bl = mesh(new T.ExtrudeGeometry(sh, { depth: 0.02, bevelEnabled: false }), mat("#cfd7d9", { metalness: 0.8, roughness: 0.28 })); bl.rotation.x = -Math.PI / 2; k.add(bl, mesh(new RoundedBoxGeometry(1.0, 0.18, 0.26, 5, 0.08), mat(C.navy), -0.48, 0.01, 0)); G.add(k); G.userData.knife = k; return G; };

/* ── 무대: 빛·카메라 ── */
export function stage(w, h, { az = 0.42, el = 0.72, size = 9, at = [0, 0, 0], ss = 2, alpha = false, bg = ["#f3f6f6", "#dde6e8"], shadow = 0.17, fov = 12 } = {}) {
  const r = new T.WebGLRenderer({ antialias: true, alpha: true, preserveDrawingBuffer: true }); r.setPixelRatio(ss); r.setSize(w, h, false); r.shadowMap.enabled = true; r.shadowMap.type = T.PCFShadowMap; r.toneMapping = T.NeutralToneMapping; r.toneMappingExposure = 1.02; r.setClearColor(0, 0);
  const s = new T.Scene(), env = new T.PMREMGenerator(r).fromScene(new RoomEnvironment(), 0.04).texture; s.environment = env; s.environmentIntensity = 0.34;
  s.add(new T.HemisphereLight("#ffffff", "#b9c6c9", 0.62)); const sun = new T.DirectionalLight("#fff8ec", 2.1); sun.position.set(-6, 11, 5); sun.castShadow = true; sun.shadow.mapSize.set(4096, 4096); Object.assign(sun.shadow.camera, { left: -9, right: 9, top: 8, bottom: -8, near: 0.5, far: 40 }); sun.shadow.radius = 4.5; sun.shadow.bias = -0.0003; sun.shadow.normalBias = 0.02; s.add(sun);
  const cam = new T.PerspectiveCamera(fov, w / h, 1, 400), dist = size / 2 / Math.tan((fov * Math.PI) / 360) / (w / h), c = V(...at); cam.position.set(c.x + Math.sin(az) * Math.cos(el) * dist, c.y + Math.sin(el) * dist, c.z + Math.cos(az) * Math.cos(el) * dist); cam.lookAt(c);
  const fl = mesh(new T.PlaneGeometry(80, 80), new T.ShadowMaterial({ opacity: shadow, color: "#16303d" }), 0, 0, 0, false); fl.rotation.x = -Math.PI / 2; s.add(fl);
  const out = document.createElement("canvas"); out.width = w; out.height = h; const g = out.getContext("2d"); g.imageSmoothingQuality = "high";
  return { s, cam, sun, floor: fl, out, g, w, h, shoot(over) { r.render(s, cam); g.clearRect(0, 0, w, h); if (!alpha) { const b = g.createLinearGradient(0, 0, 0, h); b.addColorStop(0, bg[0]); b.addColorStop(1, bg[1]); g.fillStyle = b; g.fillRect(0, 0, w, h); } g.drawImage(r.domElement, 0, 0, w, h); over?.(g); return out; }, project(p) { const q = V(...p).project(cam); return [((q.x + 1) / 2) * w, ((1 - q.y) / 2) * h]; }, dispose() { r.dispose(); r.forceContextLoss(); } };
}
export const loadTex = (u) => new Promise((ok, no) => new T.TextureLoader().load(u, (t) => { t.colorSpace = T.SRGBColorSpace; t.anisotropy = 16; ok(t); }, undefined, no));
export { T, mat, V, canvas, stones, speck };
