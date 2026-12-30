import { BufferAttribute, BufferGeometry, DoubleSide, Group, LinearFilter, Mesh, ShaderMaterial, type Texture, Vector2, VideoTexture } from "three";
import { HEAD } from "./shaders";
import type { Extra, Stage } from "./stage";

import { GATE_BOX as GATE } from "./home/size";

const N = 112;
/** 반원 띠의 면들. at = (왼쪽에서 오른쪽 0~1, 안쪽에서 바깥 0~1, 어느 면인가) */
function band() {
  const { R, r, deep } = GATE, p: number[] = [], n: number[] = [], u: number[] = [], ix: number[] = [];
  const side = (f: number, get: (c: number, s: number, k: number) => [number, number, number, number, number, number]) => {
    const base = p.length / 3;
    for (let i = 0; i <= N; i++) for (let k = 0; k < 2; k++) { const t = i / N, a = Math.PI * (1 - t), q = get(Math.cos(a), Math.sin(a), k); p.push(q[0], q[1], q[2]); n.push(q[3], q[4], q[5]); u.push(t, k, f); }
    for (let i = 0; i < N; i++) { const a = base + i * 2; ix.push(a, a + 1, a + 3, a, a + 3, a + 2); }
  };
  side(0, (c, s, k) => { const q = k ? R : r; return [c * q, s * q, deep / 2, 0, 0, 1]; });
  side(1, (c, s, k) => [c * r, s * r, (k - 0.5) * deep, -c, -s, 0]);
  side(2, (c, s, k) => [c * R, s * R, (k - 0.5) * deep, c, s, 0]);
  side(3, (c, s, k) => { const q = k ? R : r; return [c * q, s * q, -deep / 2, 0, 0, -1]; });
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("normal", new BufferAttribute(new Float32Array(n), 3)); g.setAttribute("at", new BufferAttribute(new Float32Array(u), 3)); g.setIndex(ix); return g;
}
/** 아치 창: 반원 */
function pane() {
  const { r } = GATE, p = [0, 0, 0], ix: number[] = []; for (let i = 0; i <= N; i++) { const a = (Math.PI * i) / N; p.push(Math.cos(a) * r, Math.sin(a) * r, 0); if (i) ix.push(0, i, i + 1); }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setIndex(ix); return g;
}

const BAND_V = /* glsl */ `attribute vec3 at; varying vec3 vP, vN, vA; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vN = normal; vA = at; gl_Position = projectionMatrix * viewMatrix * w; }`;
const BAND_F = HEAD + /* glsl */ `
uniform float uOn; varying vec3 vP, vN, vA;
/* 로고의 라임 → 연두 → 청록 */
vec3 arch(float t) { vec3 a = vec3(.60, .74, .012), b = vec3(.17, .56, .055), c = vec3(.0, .33, .52); return t < .42 ? mix(a, b, t / .42) : mix(b, c, (t - .42) / .58); }
void main() {
  float t = vA.x, k = vA.y, f = vA.z, z = length(cameraPosition - vP); vec3 col = arch(t);
  float draw = smoothstep(0., .02, uOn * 1.02 - t), head = uOn < 1. ? exp(-abs(uOn * 1.02 - t) * 60.) * 3. : 0.;
  if (draw <= 0.) discard;
  float e = min(k, 1. - k), px = fwidth(k), glow;
  if (f < .5) {
    /* 앞면: 유리관 속을 따라 흐르는 가는 빛줄기 일곱 가닥, 또렷한 양 가장자리, 잔 점 */
    float n = k * 7., line = exp(-pow((fract(n) - .5) / max(.055, px * 5.), 2.)) * min(1., .055 / max(px * 5., .001) + .35);
    float run = fract(t * 1.3 - uTime * (.05 + .02 * hash(vec2(floor(n), 3.))) + hash(vec2(floor(n), 9.))), beam = .28 + 2.1 * exp(-run * 9.) + .6 * exp(-(1. - run) * 40.);
    vec2 g = vec2(t * 420., k * 26.); float s = hash(floor(g)), d = exp(-dot(fract(g) - .5, fract(g) - .5) * 14.) * step(.45, s) * (.4 + .6 * sin(uTime * (1. + s) + s * 60.)) * smoothstep(60., 14., z);
    glow = .34 + .10 * (1. - k) + line * beam * .85 + d * .7 + exp(-e * e * 1500.) * 2.6 + exp(-e * 16.) * .5;
  } else if (f < 1.5) glow = .5 + 1.5 * exp(-(1. - k) * 5.) + .5 * exp(-k * 9.) + .22 * step(.5, fract(t * 90.)) * k;
  else if (f < 2.5) glow = .16 + 1.1 * exp(-(1. - k) * 9.);
  else glow = .2;
  gl_FragColor = vec4((col * glow + uPale * (f < .5 ? exp(-e * e * 5200.) * .5 : 0.) + col * head) * haze(z) * uGain, 1.);
}`;

const PANE_F = HEAD + /* glsl */ `
uniform sampler2D tFilm, tStill; uniform float uFilm, uPass, uOn, uLight; uniform vec2 uSize, uView; varying vec3 vP; varying vec2 vQ;
vec2 cover(vec2 uv, float box, float film) { return box > film ? vec2(uv.x, (uv.y - .5) * film / box + .5) : vec2((uv.x - .5) * box / film + .5, uv.y); }
void main() {
  /* 멀리서는 창에 걸린 영상, 가까이 들어가면 화면을 채우는 영상. 그 사이를 잇는다 */
  vec2 far = vec2(vQ.x * .5 + .5, vQ.y * .96 + .02), near = cover(gl_FragCoord.xy / uView, uView.x / uView.y, 2.);
  vec2 uv = mix(far, near, smoothstep(.25, .95, uPass));
  vec3 c = mix(texture2D(tStill, uv).rgb, texture2D(tFilm, uv).rgb, uFilm);
  float r = length(vQ), edge = mix(1. - .5 * smoothstep(.62, 1., r), 1., uPass) * (1. - .28 * smoothstep(.25, 0., vQ.y) * (1. - uPass));
  c = pow(c, vec3(1.12)) * edge; c = min(pow(c, vec3(2.2)), .90); c = -log(1. - c) / 1.5;
  gl_FragColor = vec4(c * uLight * smoothstep(.55, 1., uOn), 1.);
}`;
const PANE_V = /* glsl */ `varying vec3 vP; varying vec2 vQ; void main() { vec4 w = modelMatrix * vec4(position, 1.); vP = w.xyz; vQ = position.xy / ${GATE.r.toFixed(2)}; gl_Position = projectionMatrix * viewMatrix * w; }`;

/** 빛의 아치를 세우고, 그 창에 실제 시공 영상을 건다 */
export function gate(s: Stage, still: Texture, film: HTMLVideoElement | null): Extra & { ready: () => void } {
  const g = new Group(), tex = film ? new VideoTexture(film) : null; if (tex) { tex.minFilter = tex.magFilter = LinearFilter; tex.generateMipmaps = false; }
  const u = { ...s.u, uOn: { value: 1 }, uFilm: { value: 0 }, uPass: { value: 0 }, uLight: { value: 0.92 }, uSize: { value: new Vector2(2, 1) }, uView: { value: new Vector2(1, 1) }, tStill: { value: still }, tFilm: { value: (tex ?? still) as Texture } };
  const body = new Mesh(band(), new ShaderMaterial({ vertexShader: BAND_V, fragmentShader: BAND_F, uniforms: u, side: DoubleSide }));
  const glass = new Mesh(pane(), new ShaderMaterial({ vertexShader: PANE_V, fragmentShader: PANE_F, uniforms: u, side: DoubleSide }));
  body.position.z = GATE.z; glass.position.z = GATE.z - GATE.deep * 0.3; for (const m of [glass, body]) { m.frustumCulled = false; m.renderOrder = 2; g.add(m); }
  let on = 0, live = false;
  return {
    group: g,
    through: (tall) => ({ at: [0, 1.5, GATE.z], dist: tall ? 0.9 : 1.1, fov: tall ? 50 : 42 }),
    tick: ({ pass, w, h }) => { u.uPass.value = pass; u.uView.value.set(w, h); if (live) { on = Math.min(1, on + 0.012); u.uFilm.value = on; } u.uLight.value = 0.92 + pass * 0.08; },
    ready: () => { live = true; },
    dispose: () => { tex?.dispose(); still.dispose(); },
  };
}
