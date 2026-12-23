/* 점토 부품 — 모양 만들기(면 짜기·한 덩어리로 합치기·구석 그늘 굽기)와 재질.
   그림 파일 없이 전부 코드로 짓고, 인물·거리마다 한 덩어리로 합쳐 휴대폰에서도 그리기 호출을 적게 둔다. */
import * as THREE from './three.min.js';

export const TAU = Math.PI * 2;
export const lerp = (a, b, t) => a + (b - a) * t;
export const clamp = (v, a, b) => (v < a ? a : v > b ? b : v);
export const smooth = (a, b, v) => { const t = clamp((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t); };
export const rnd = (a, b) => a + Math.random() * (b - a);
export const V = (x = 0, y = 0, z = 0) => new THREE.Vector3(x, y, z);
export const angDiff = (a, b) => { let d = (b - a) % TAU; if (d > Math.PI) d -= TAU; if (d < -Math.PI) d += TAU; return d; };
export const COARSE = matchMedia('(pointer:coarse)').matches;
export const CALM = matchMedia('(prefers-reduced-motion: reduce)').matches; // 움직임 줄이기
// 같은 거리는 늘 같은 모습이 되게 하는 씨앗 난수
export function seeded(s) { return () => { s = (s * 16807) % 2147483647; return (s - 1) / 2147483646; }; }

// 자리·돌림·크기 → 행렬
const _e = new THREE.Euler(), _q = new THREE.Quaternion(), _p = V(), _s = V();
export function M(x = 0, y = 0, z = 0, rx = 0, ry = 0, rz = 0, sx = 1, sy = sx, sz = sx) {
  return new THREE.Matrix4().compose(_p.set(x, y, z), _q.setFromEuler(_e.set(rx, ry, rz)), _s.set(sx, sy, sz));
}

// ---------- 면 짜기 ----------
// 고리(u)와 줄(v)로 면을 짠다. fn(u,v) → [x,y,z]. poleA·poleB = 그 끝을 한 점으로 모은다. open = u가 닫히지 않는 천 조각.
export function weave(fn, nu, nv, { poleA = false, poleB = false, open = false } = {}) {
  const pos = [], idx = [], row = [], cols = open ? nu + 1 : nu;
  for (let j = 0; j <= nv; j++) {
    const v = j / nv;
    if ((j === 0 && poleA) || (j === nv && poleB)) { row.push(-(pos.length / 3) - 1); pos.push(...fn(0, v)); continue; }
    row.push(pos.length / 3);
    for (let i = 0; i < cols; i++) pos.push(...fn(i / nu, v));
  }
  const at = (j, i) => (row[j] < 0 ? -row[j] - 1 : row[j] + (open ? i : i % nu));
  for (let j = 0; j < nv; j++) for (let i = 0; i < nu; i++) {
    const a = at(j, i), b = at(j, i + 1), c = at(j + 1, i), d = at(j + 1, i + 1);
    if (a !== b) idx.push(a, c, b);
    if (c !== d) idx.push(b, c, d);
  }
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3));
  g.setIndex(idx);
  g.computeVertexNormals();
  return g;
}
// 별 모양 덩어리: 가운데에서 dir 쪽 겉면 자리를 주는 함수 S(dx,dy,dz) → [x,y,z]
export const dirOf = (a, t) => { const s = Math.sin(t); return [Math.sin(a) * s, Math.cos(t), Math.cos(a) * s]; }; // a=0 앞(+z), t=0 위
export function blob(S, nu = 28, nv = 20) {
  return weave((u, v) => S(...dirOf(u * TAU, v * Math.PI)), nu, nv, { poleA: true, poleB: true });
}
export const ell = (cx, cy, cz, rx, ry, rz) => (x, y, z) => [cx + x * rx, cy + y * ry, cz + z * rz];
// 겉면에 붙는 조각(눈·볼·배·무늬). at=[가로각,위아래각], rx·ry=반지름(라디안), shape(각)=테두리, lift=뜬 높이, dome=볼록함
export function patch(S, { at, rx, ry, shape, lift = 0.003, dome = 0, tilt = 0, nu = 20, nv = 4 }) {
  nv = Math.max(nv, 3);
  const c = dirOf(at[0], Math.PI / 2 - at[1]);
  const C = V(...c), R = V(Math.cos(at[0]), 0, -Math.sin(at[0])), U = V().crossVectors(C, R), d = V(), n1 = V(), n2 = V();
  const ct = Math.cos(tilt), st = Math.sin(tilt);
  const P = (px, py) => {
    const qx = px * ct - py * st, qy = px * st + py * ct;
    d.copy(C).addScaledVector(R, Math.tan(qx)).addScaledVector(U, Math.tan(qy)).normalize();
    return S(d.x, d.y, d.z);
  };
  const o = S(...c);
  n1.set(...P(0.05, 0)).sub(n2.set(...P(-0.05, 0)));
  const nn = V().crossVectors(n1, V(...P(0, 0.05)).sub(V(...P(0, -0.05)))).normalize();
  return weave((u, v) => {
    const a = u * TAU, s = shape ? shape(a) : 1, r = Math.min(1, v * nv / (nv - 1)); // 마지막 줄은 아래로 접은 두께
    const q = P(Math.cos(a) * rx * s * r, Math.sin(a) * ry * s * r);
    const h = v >= 1 ? -0.004 : lift + dome * Math.sqrt(1 - r * r * 0.96);
    return [q[0] + nn.x * h, q[1] + nn.y * h, q[2] + nn.z * h];
  }, nu, nv, { poleA: true });
}
// 굵기가 변하는 관(팔·다리·꼬리·줄). pts = 점들, rad(t) = 굵기
export function limb(pts, rad, nu = 12, nv = 10, flat = 1) {
  const curve = new THREE.CatmullRomCurve3(pts.map((p) => (Array.isArray(p) ? V(...p) : p)));
  const fr = curve.computeFrenetFrames(nv, false);
  const T = curve.getTangentAt(0), up = Math.abs(T.y) > 0.9 ? V(0, 0, 1) : V(0, 1, 0);
  let N = V().crossVectors(T, up).normalize();
  const rings = [];
  for (let j = 0; j <= nv; j++) {
    const t = fr.tangents[j]; N = N.clone().addScaledVector(t, -N.dot(t)).normalize();
    rings.push([curve.getPointAt(j / nv), N, V().crossVectors(t, N)]);
  }
  const E = nv > 7 ? 4 : nu > 12 ? 3 : 2, tot = nv + E * 2; // 양 끝은 둥글게 닫는다
  return weave((u, v) => {
    const k = Math.round(v * tot);
    let j, s = 1, push = 0;
    if (k < E) { const q = (k / E) * Math.PI / 2; j = 0; s = Math.sin(q); push = -Math.cos(q); }
    else if (k > nv + E) { const q = ((tot - k) / E) * Math.PI / 2; j = nv; s = Math.sin(q); push = Math.cos(q); } else j = k - E;
    const [c, n, b] = rings[j], r = rad(j / nv), a = u * TAU, x = Math.cos(a) * r * s, y = -Math.sin(a) * r * s * flat, t = fr.tangents[j];
    return [c.x + n.x * x + b.x * y + t.x * push * r, c.y + n.y * x + b.y * y + t.y * push * r, c.z + n.z * x + b.z * y + t.z * push * r];
  }, nu, tot, { poleA: true, poleB: true });
}
// 모서리가 둥근 상자
export function rbox(w, h, d, r = 0.03, seg = 2) {
  r = Math.min(r, w / 2, h / 2, d / 2);
  if (seg === 1 && r <= (COARSE ? 0.04 : 0.02)) return new THREE.BoxGeometry(w, h, d); // 작은 조각은 둥근 티가 안 나니 여섯 면만
  const g = new THREE.BoxGeometry(1, 1, 1, seg * 2 + 1, seg * 2 + 1, seg * 2 + 1), p = g.attributes.position, n = g.attributes.normal;
  const N = seg * 2 + 1, half = [w / 2, h / 2, d / 2], o = V(), q = V();
  for (let i = 0; i < p.count; i++) {
    const c = [p.getX(i), p.getY(i), p.getZ(i)], base = [], dir = [];
    for (let a = 0; a < 3; a++) {
      const k = Math.round((c[a] + 0.5) * N), lo = k <= seg;
      base[a] = lo ? -(half[a] - r) : half[a] - r;
      const t = lo ? (seg - k) / seg : (k - seg - 1) / seg; // 0(가운데)~1(모서리 끝)
      dir[a] = (lo ? -1 : 1) * Math.tan(t * Math.PI / 4);
    }
    o.set(...dir).normalize(); q.set(...base).addScaledVector(o, r);
    p.setXYZ(i, q.x, q.y, q.z); n.setXYZ(i, o.x, o.y, o.z);
  }
  return g;
}
// 돌려 깎은 모양: 옆모습 [[r,y]…]
export function turned(prof, nu = 20) {
  if (prof[0][1] < prof[prof.length - 1][1]) prof = prof.slice().reverse(); // 위에서 아래로
  return weave((u, v) => { const [r, y] = prof[Math.round(v * (prof.length - 1))]; const a = u * TAU; return [Math.sin(a) * r, y, Math.cos(a) * r]; },
    nu, prof.length - 1, { poleA: prof[0][0] === 0, poleB: prof[prof.length - 1][0] === 0 });
}
// 납작한 원판(모서리 살짝 둥글게). axis = 'x'|'y'|'z' 쪽으로 두께 h
export function disc(r, h, axis = 'z', nu = 24) {
  const b = Math.min(h * 0.4, r * 0.12), g = turned([[0, h / 2], [r - b, h / 2], [r - b * 0.3, h / 2 - b * 0.3], [r, h / 2 - b], [r, b - h / 2], [r - b * 0.3, b * 0.3 - h / 2], [r - b, -h / 2], [0, -h / 2]], nu);
  return axis === 'z' ? g.rotateX(Math.PI / 2) : axis === 'x' ? g.rotateZ(Math.PI / 2) : g;
}
export function facet(g) { // 면이 또렷한 저폴리
  const n = g.toNonIndexed(); n.computeVertexNormals(); return n;
}

// ---------- 한 덩어리로 ----------
const _c = new THREE.Color(), _v = V(), _n = V(), _d = V();
export class Mold {
  constructor(bones) { this.P = []; this.N = []; this.C = []; this.I = []; this.B = []; this.Wt = []; this.id = []; this.occ = []; this.bones = bones; this.parts = 0; this.sway = null; }
  // c = 색(글자) 또는 (x,y,z,nx,ny,nz)=>색 · m = 자리 · b = 뼈 이름 또는 (x,y,z)=>[[뼈,무게]…] · o=false면 그늘을 드리우지 않음 · k=그늘 받는 정도
  add(g, c, { m, b, o = 1, k = 1, sway = 0 } = {}) {
    const p = g.attributes.position, n = g.attributes.normal, base = this.P.length / 3, id = ++this.parts;
    if (typeof c === 'string') _c.set(c);
    const fixed = typeof c === 'string', nm = m ? new THREE.Matrix4().copy(m).invert().transpose() : null, flip = m && m.determinant() < 0;
    for (let i = 0; i < p.count; i++) {
      _v.fromBufferAttribute(p, i); _n.fromBufferAttribute(n, i);
      if (m) { _v.applyMatrix4(m); _n.transformDirection(nm); }
      if (!fixed) _c.set(c(_v.x, _v.y, _v.z, _n.x, _n.y, _n.z));
      this.P.push(_v.x, _v.y, _v.z); this.N.push(_n.x, _n.y, _n.z); this.C.push(_c.r, _c.g, _c.b); this.id.push(id, k);
      if (this.sway) this.sway.push(typeof sway === 'function' ? sway(_v.x, _v.y, _v.z) : sway);
      if (this.bones) {
        const w = typeof b === 'function' ? b(_v.x, _v.y, _v.z) : [[b || 'hips', 1]];
        this.B.push(this.bones[w[0][0]], w[1] ? this.bones[w[1][0]] : 0, 0, 0);
        this.Wt.push(w[0][1], w[1] ? w[1][1] : 0, 0, 0);
      }
    }
    const ix = g.index ? g.index.array : Array.from({ length: p.count }, (_, i) => i);
    for (let i = 0; i < ix.length; i += 3) flip ? this.I.push(base + ix[i], base + ix[i + 2], base + ix[i + 1]) : this.I.push(base + ix[i], base + ix[i + 1], base + ix[i + 2]);
    if (o) { // 그늘을 드리우는 타원체로 어림
      g.computeBoundingBox(); const bb = g.boundingBox, ce = bb.getCenter(V()), sz = bb.getSize(V());
      const mm = new THREE.Matrix4().makeTranslation(ce.x, ce.y, ce.z).scale(_s.set(Math.max(sz.x / 2, 0.004), Math.max(sz.y / 2, 0.004), Math.max(sz.z / 2, 0.004)));
      if (m) mm.premultiply(m);
      const c0 = V().setFromMatrixPosition(mm), R = V().setFromMatrixScale(mm);
      this.occ.push({ id, inv: mm.clone().invert(), c: c0, R: Math.max(R.x, R.y, R.z), o });
    }
    return this;
  }
  // 구석 그늘을 꼭짓점 색에 굽는다(가까운 덩어리가 가리는 만큼) + 땅 가까이 어두움
  bake(amount = 0.62, ground = 0.3) {
    const { P, N, C, id, occ } = this, n = P.length / 3;
    for (let i = 0; i < n; i++) {
      const k = id[i * 2 + 1]; if (!k) continue;
      _v.set(P[i * 3], P[i * 3 + 1], P[i * 3 + 2]); _n.set(N[i * 3], N[i * 3 + 1], N[i * 3 + 2]);
      let lit = 1;
      for (const q of occ) {
        if (q.id === id[i * 2]) continue;
        _d.subVectors(q.c, _v); const far = _d.length();
        if (far > q.R * 3.2) continue;
        const cs = _n.dot(_d) / (far || 1);
        _p.copy(_v).applyMatrix4(q.inv); const r = Math.max(_p.length(), 0.92);
        const f = clamp(cs * 0.72 + 0.28, 0, 1) / (r * r) * smooth(3.2, 1.2, far / q.R);
        lit *= 1 - Math.min(0.82, f * q.o * 0.85);
      }
      if (ground) lit *= 1 - ground * Math.exp(-_v.y / 0.16) * clamp(0.65 - _n.y * 0.55, 0, 1);
      const a = (1 - lit) * amount * k;
      C[i * 3] *= 1 - a * 0.86; C[i * 3 + 1] *= 1 - a * 0.95; C[i * 3 + 2] *= 1 - a * 0.9;
    }
    return this;
  }
  // 다 구운 다른 덩어리를 찍어 넣는다(나무·돌기둥처럼 여러 번 쓰는 것). tint = 색을 살짝 바꾼다
  stamp(o, m, tint = 1) {
    const base = this.P.length / 3, nm = new THREE.Matrix4().copy(m).invert().transpose(), n = o.P.length / 3;
    for (let i = 0; i < n; i++) {
      _v.set(o.P[i * 3], o.P[i * 3 + 1], o.P[i * 3 + 2]).applyMatrix4(m); _n.set(o.N[i * 3], o.N[i * 3 + 1], o.N[i * 3 + 2]).transformDirection(nm);
      this.P.push(_v.x, _v.y, _v.z); this.N.push(_n.x, _n.y, _n.z); this.C.push(o.C[i * 3] * tint, o.C[i * 3 + 1] * tint, o.C[i * 3 + 2] * tint);
      if (this.sway) this.sway.push(o.sway ? o.sway[i] : 0);
    }
    const fl = m.determinant() < 0; // 거울로 뒤집으면 면 방향도 뒤집는다
    for (let i = 0; i < o.I.length; i += 3) this.I.push(base + o.I[i], base + o.I[i + (fl ? 2 : 1)], base + o.I[i + (fl ? 1 : 2)]);
    return this;
  }
  geometry() {
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.Float32BufferAttribute(this.P, 3));
    g.setAttribute('normal', new THREE.Float32BufferAttribute(this.N, 3));
    g.setAttribute('color', new THREE.Float32BufferAttribute(this.C, 3));
    if (this.bones) {
      g.setAttribute('skinIndex', new THREE.BufferAttribute(new Uint16Array(this.B), 4));
      g.setAttribute('skinWeight', new THREE.Float32BufferAttribute(this.Wt, 4));
    }
    if (this.sway) g.setAttribute('sway', new THREE.Float32BufferAttribute(this.sway, 1));
    g.setIndex(this.P.length / 3 > 65535 ? new THREE.BufferAttribute(new Uint32Array(this.I), 1) : new THREE.BufferAttribute(new Uint16Array(this.I), 1));
    return g;
  }
}

// ---------- 재질 ----------
// 무광 점토·연비닐: 가장자리에 옅은 하늘빛이 도는 결을 더한다
export const uTime = { value: 0 };
function clay(m, { rim = 0.3, sway = false } = {}) {
  m.onBeforeCompile = (s) => {
    s.uniforms.uTime = uTime; s.uniforms.uRim = { value: rim };
    if (sway) {
      s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nattribute float sway;\nuniform float uTime;')
        .replace('#include <begin_vertex>', `#include <begin_vertex>
          float ph = position.x * 0.9 + position.z * 0.7;
          transformed.x += sway * (sin(uTime * 1.3 + ph) * 0.035 + sin(uTime * 2.9 + ph * 2.3 + position.y * 3.0) * 0.012);
          transformed.z += sway * cos(uTime * 1.1 + ph) * 0.02;`);
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nuniform float uRim;').replace('#include <opaque_fragment>', `
      float rimF = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 2.6);
      outgoingLight += diffuseColor.rgb * (0.35 + 0.65 * clamp(normal.y * 0.6 + 0.55, 0.0, 1.0)) * rimF * uRim;
      #include <opaque_fragment>`);
  };
  m.customProgramCacheKey = () => 'clay' + sway; // 재질끼리 셰이더를 같이 써서 준비 시간을 줄인다
  return m;
}
export const CLAY = clay(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.78, metalness: 0 }), { rim: 0.42 });
export const TOWN = clay(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.86, metalness: 0 }), { rim: 0.12 });
export const LEAF = clay(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0 }), { rim: 0.2, sway: true });
export const SHINY = clay(new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.34, metalness: 0 }), { rim: 0.35 });

const MATS = {};
export function mat(color, o) {
  const k = color + (o ? JSON.stringify(o) : '');
  return MATS[k] || (MATS[k] = new THREE.MeshStandardMaterial(Object.assign({ color, roughness: 0.82, metalness: 0 }, o || {})));
}
export function mesh(geo, m, x = 0, y = 0, z = 0, cast = true) {
  const me = new THREE.Mesh(geo, m);
  me.position.set(x, y, z); me.castShadow = cast; me.receiveShadow = true;
  return me;
}
export const FONT = '"Pretendard Variable", Pretendard, "Apple SD Gothic Neo", "Noto Sans KR", sans-serif';
let ANISO = 4;
export const setAniso = (v) => { ANISO = v; };
export function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = ANISO;
  return t;
}
export function flat(w, d, material, x, y, z) {
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), material);
  m.rotation.x = -Math.PI / 2; m.position.set(x, y, z); m.receiveShadow = true;
  return m;
}
export function decalMat(o) {
  return new THREE.MeshStandardMaterial(Object.assign({ roughness: 0.78, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2 }, o));
}
// 인쇄된 제품(발자국·정지선·볼라드 시트): 톤 매핑을 거치지 않아 인쇄 원본의 노랑이 바래지 않고, 멀리서도 검은 테두리가 남게 그림을 한 단계 또렷한 쪽에서 읽는다
export function printed(m, gain = 0.8) {
  m.toneMapped = false; m.color.multiplyScalar(gain);
  m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <map_fragment>', '#ifdef USE_MAP\n diffuseColor *= texture2D(map, vMapUv, -0.9);\n#endif'); };
  m.customProgramCacheKey = () => 'printed';
  return m;
}
// 부드러운 둥근 그림자 얼룩(바닥에 닿은 느낌)
export const softDot = () => canvasTex(128, 128, (g, w) => {
  const r = g.createRadialGradient(w / 2, w / 2, 0, w / 2, w / 2, w / 2);
  r.addColorStop(0, 'rgba(24,30,44,.62)'); r.addColorStop(0.45, 'rgba(24,30,44,.34)'); r.addColorStop(1, 'rgba(24,30,44,0)');
  g.fillStyle = r; g.fillRect(0, 0, w, w);
});
