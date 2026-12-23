/* 빛 — 맑은 오후. 해(따뜻한 옆빛·부드러운 그림자)와 하늘·땅에서 되비친 은은한 빛을 어디서나 같이 쓴다. */
import * as THREE from './three.min.js';
import { V, clamp, smooth, COARSE } from './kit.js';

const SKY = { zenith: [0.60, 0.80, 1.0], horizon: [0.96, 0.98, 0.98], ground: [0.86, 0.74, 0.60] };
export const SUN = V(-7.5, 11.5, 6.2).normalize();

export function lights(scene, { far = 60, size = COARSE ? 1536 : 2048, span = 14 } = {}) {
  // 사방의 빛깔을 아홉 숫자로 눌러 담는다(환경 지도보다 훨씬 가볍다)
  const sh = new THREE.SphericalHarmonics3(), basis = [], n = 640;
  for (let i = 0; i < n; i++) {
    const y = 1 - 2 * (i + 0.5) / n, a = i * 2.39996323, r = Math.sqrt(1 - y * y), d = V(Math.cos(a) * r, y, Math.sin(a) * r);
    const c = y > 0 ? [0, 1, 2].map((q) => SKY.horizon[q] + (SKY.zenith[q] - SKY.horizon[q]) * smooth(0, 0.75, y)) : [0, 1, 2].map((q) => SKY.ground[q] * (1 - 0.35 * clamp(-y, 0, 1)));
    const glow = Math.pow(Math.max(0, d.dot(SUN)), 3) * 0.55;                      // 해 둘레가 더 밝다
    THREE.SphericalHarmonics3.getBasisAt(d, basis);
    for (let j = 0; j < 9; j++) { const w = basis[j] * 4 * Math.PI / n; sh.coefficients[j].add(V((c[0] + glow) * w, (c[1] + glow * 0.93) * w, (c[2] + glow * 0.8) * w)); }
  }
  const amb = new THREE.LightProbe(sh, 0.74);
  const sun = new THREE.DirectionalLight('#ffedd0', 2.9);
  sun.position.copy(SUN).multiplyScalar(30);
  sun.castShadow = true;
  sun.shadow.mapSize.set(size, size);
  Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span, near: 1, far });
  sun.shadow.bias = -0.0006; sun.shadow.radius = COARSE ? 2.4 : 3.6; sun.shadow.intensity = 0.86;
  scene.add(amb, sun, sun.target);
  // 그림자 칸을 보고 있는 곳으로 옮긴다(칸 단위로 맞춰 가장자리가 떨리지 않게)
  const X = V(), Y = V();
  X.crossVectors(V(0, 1, 0), SUN).normalize(); Y.crossVectors(SUN, X);
  const follow = (x, z, half = span) => {
    if (half !== span) { span = half; Object.assign(sun.shadow.camera, { left: -span, right: span, top: span, bottom: -span }); sun.shadow.camera.updateProjectionMatrix(); }
    const step = (span * 2) / size, p = V(x, 0, z); sun.shadow.normalBias = 0.018 + step * 2.2;
    const u = Math.round(p.dot(X) / step) * step, v = Math.round(p.dot(Y) / step) * step, w = p.dot(SUN);
    sun.target.position.set(0, 0, 0).addScaledVector(X, u).addScaledVector(Y, v).addScaledVector(SUN, w);
    sun.position.copy(sun.target.position).addScaledVector(SUN, 30);
  };
  return { sun, amb, follow };
}
