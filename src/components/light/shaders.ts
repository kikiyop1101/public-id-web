// 빛의 거리에 쓰는 셰이더. 모든 재료가 같은 HEAD(움직임·색·안개·초점)를 쓴다.

export const HEAD = /* glsl */ `
precision highp float;
uniform float uTime, uDpr, uFocus, uDof, uFog, uGain;
uniform vec2 uRes, uOrbit;
uniform vec3 uDeep, uPale, uWarm;

const vec3 HUE[8] = vec3[8](vec3(.50, .70, .012), vec3(.13, .52, .06), vec3(.0, .34, .52), vec3(1., .60, .0), vec3(1., .20, .13), vec3(.42, .24, .95), vec3(.12, .42, 1.), vec3(1., .84, .62));
vec3 tint(float t) { vec3 c = t < .35 ? mix(uDeep, uPale, t / .35) : mix(uPale, uWarm, (t - .35) / .35); if (t > .722) c = HUE[clamp(int((t - .74) / .035 + .5), 0, 7)]; return c; }
mat2 rot(float a) { float c = cos(a), s = sin(a); return mat2(c, s, -s, c); }
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
float vnoise(vec2 p) { vec2 i = floor(p), f = fract(p); f = f * f * (3. - 2. * f); return mix(mix(hash(i), hash(i + vec2(1, 0)), f.x), mix(hash(i + vec2(0, 1)), hash(i + 1.), f.x), f.y); }
float fbm(vec2 p) { float s = 0., a = .5; for (int i = 0; i < 4; i++) { s += a * vnoise(p); p = p * 2.03 + 17.1; a *= .5; } return s; }

/* 떠 있기 · 한 바퀴 돌기 · 떠오르기 · 천의 흔들림 · 숨쉬기 */
vec3 rigMove(vec3 p, float rig, float ph) {
  if (rig < .5) return p;
  if (rig < 1.5) { float a = uTime * .8 + ph * 6.283; p.y += sin(a) * .09; p.x += sin(a * .63 + 1.) * .035; return p; }
  if (rig < 2.5) { float a = uTime * .8 + ph * 6.283; p.xz = rot(uTime * .11) * (p.xz - uOrbit) + uOrbit; p.y += sin(a) * .08; return p; }
  if (rig < 3.5) { float k = fract(ph + uTime * .045); p.y += k * 3.4; p.x += sin(k * 5. + ph * 40.) * .35 * k; p.z += cos(k * 4. + ph * 25.) * .3 * k; return p; }
  if (rig < 4.5) { float a = uTime * 1.1 + p.x * .9 + p.y * 1.4 + p.z * .8; p.z += sin(a) * .06; p.y += cos(a * .8) * .035; return p; }
  p.x += sin(uTime * 1.3) * .03 * p.y; p.y *= 1. + sin(uTime * 1.9) * .006; return p;
}
float pulse(float kind, float u, float ph) {
  if (kind < .5) return 1.;
  if (kind < 1.5) { float k = fract(ph * 7. + u * 3. - uTime * .32); return .45 + 1.9 * exp(-k * 7.) + .5 * exp(-(1. - k) * 26.); }
  if (kind < 2.5) { float k = fract(uTime / 7. - ph * .62); return .3 + 1.5 * smoothstep(0., .03, k) * (1. - smoothstep(.45, .9, k)); }
  if (kind < 3.5) return .45 + .9 * pow(max(0., .5 + .5 * sin(uTime * (1. + ph * 2.4) + ph * 60.)), 3.);
  if (kind < 4.5) return step(.16, fract(ph * 13.7 + floor(uTime * .11 + ph * 9.) * .37)) * .85 + .15;
  return .25 + 1.6 * pow(max(0., .5 + .5 * sin(ph * 26. - uTime * 1.1)), 4.);
}
float lightOn(vec3 n, vec3 p, float amount) {
  if (amount < .02) return 1.;
  vec3 v = normalize(cameraPosition - p); float f = dot(n, v), d = max(dot(n, normalize(vec3(-.55, .75, .35))), 0.);
  float l = f < 0. ? .04 : .12 + .5 * d + 2.1 * pow(max(0., 1. - f), 3.);
  return mix(1., l, amount);
}
float haze(float z) { return exp(-max(0., z - uFocus) * uFog); }
`;

export const SEG_V = HEAD + /* glsl */ `
uniform float uShow, uLeave;
attribute vec2 corner; attribute vec4 iA, iB, iN, iC, iF;
varying float vU, vSide, vW, vH, vReach; varying vec3 vCol;
void main() {
  float rig = iN.w, ph = iF.x / 255., order = iC.w;
  vec3 a = rigMove(iA.xyz, rig, ph), b = rigMove(iB.xyz, rig, ph);
  float go = smoothstep(order * .5, order * .5 + .5, uLeave);
  vReach = clamp(uShow * 1.7 - order * .7, 0., 1.) * (go > .999 ? 0. : 1.);
  a.y = mix(a.y, .02, go * go); b.y = mix(b.y, .02, go * go);
  vec4 ca = viewMatrix * vec4(a, 1.), cb = viewMatrix * vec4(b, 1.);
  const float n = -.12;
  if (vReach <= 0. || (ca.z > n && cb.z > n)) { gl_Position = vec4(2., 2., 2., 1.); return; }
  if (ca.z > n) ca = mix(ca, cb, (ca.z - n) / (ca.z - cb.z)); if (cb.z > n) cb = mix(cb, ca, (cb.z - n) / (cb.z - ca.z));
  vec4 pa = projectionMatrix * ca, pb = projectionMatrix * cb;
  vec2 sa = pa.xy / pa.w * uRes * .5, sb = pb.xy / pb.w * uRes * .5, d = sb - sa; float l = length(d);
  d = l > .001 ? d / l : vec2(1., 0.);
  float z = -mix(ca.z, cb.z, corner.x), u = mix(iA.w, iB.w, corner.x);
  float w = max(iC.y * 8. * uDpr * clamp(uFocus / z, .3, 2.2), .55), blur = abs(1. - uFocus / z) * uDof * uDpr;
  float bri = iC.x * 3. * pulse(iF.y, u, ph) * lightOn(iN.xyz / 127., mix(a, b, corner.x), iF.w / 255.) * haze(z);
  float ends = smoothstep(0., .22, u) * smoothstep(1., .78, u);
  bri *= mix(1., ends, iF.z / 255.) * (1. - go);
  if (rig > 2.5 && rig < 3.5) { float k = fract(ph + uTime * .045); bri *= smoothstep(0., .12, k) * smoothstep(1., .55, k); }
  vW = w + blur; bri *= w / vW; vH = vW * 1.5 + 1.;
  vec4 p = mix(pa, pb, corner.x); p.xy += vec2(-d.y, d.x) * corner.y * vH / (uRes * .5) * p.w;
  gl_Position = p; vU = u; vSide = corner.y; vCol = tint(iC.z) * bri * uGain;
}`;
export const SEG_F = /* glsl */ `
precision highp float;
varying float vU, vSide, vW, vH, vReach; varying vec3 vCol;
void main() {
  if (vU > vReach) discard;
  float d = vSide * vH, i = exp(-d * d / (vW * vW * .36)), head = vReach < .999 ? 1. + 5. * exp(-(vReach - vU) * 22.) : 1.;
  gl_FragColor = vec4(vCol * i * head, 0.);
}`;

export const DOT_V = HEAD + /* glsl */ `
uniform highp sampler2D tP0, tC0, tN0, tP1, tC1, tN1; uniform float uMix, uDot; uniform vec4 uHub;
attribute vec4 seed;
varying vec3 vCol; varying float vSoft;
ivec2 at;
void put(highp sampler2D P, highp sampler2D C, highp sampler2D N, out vec3 p, out float s, out vec3 col, out float bri) {
  vec4 q = texelFetch(P, at, 0), c = texelFetch(C, at, 0), n = texelFetch(N, at, 0);
  float rig = floor(n.w * 255. + .5), kind = floor(c.w * 255. + .5);
  p = rigMove(q.xyz, rig, c.z); s = q.w; col = tint(c.y);
  vec3 m = n.xyz * 2. - 1.; bri = c.x * 3. * pulse(kind, c.z, c.z) * (dot(m, m) > .3 ? lightOn(normalize(m), p, 1.) : 1.);
  if (rig > 2.5 && rig < 3.5) { float k = fract(c.z + uTime * .045); bri *= smoothstep(0., .1, k) * smoothstep(1., .5, k); }
}
void main() {
  at = ivec2(gl_VertexID & 255, gl_VertexID >> 8);
  vec3 a, b, ca, cb, p, col; float sa, sb, ba, bb, s, bri;
  put(tP1, tC1, tN1, b, sb, cb, bb);
  if (uMix >= 1.) { p = b; s = sb; col = cb; bri = bb; }
  else {
    /* 앞의 모습이 한쪽 끝부터 풀려 여섯 가닥 빛 타래로 감기고, 타래가 풀리며 다음 모습이 바닥부터 쌓인다 */
    put(tP0, tC0, tN0, a, sa, ca, ba);
    float lead = clamp(.5 + dot(a - uHub.xyz, vec3(.075, .05, .03)), 0., 1.) * .6 + seed.x * .4, last = clamp(b.y / 6., 0., 1.) * .62 + seed.z * .38;
    float go = smoothstep(lead * .2, lead * .2 + .28, uMix), come = smoothstep(.5 + last * .22, .76 + last * .22, uMix), lie = go * (1. - come);
    float strand = floor(seed.y * 6.), far = seed.z * 2. - 1., turn = (seed.x - .5) * 5.2 + strand * 1.0472 + uMix * 7.;
    float wide = (.05 + .5 * seed.w * seed.w * seed.w) * far, R = uHub.w * (1. - .5 * abs(seed.x - .5) * 2.) + wide;
    vec3 reel = vec3(uHub.x + cos(turn) * R, .3 + uHub.w * (.95 * seed.x + .06 * sin(turn * 2.)) + wide * .5, uHub.z + sin(turn) * R);
    p = mix(mix(a, reel, go), b, come); p.y = max(p.y, .015);
    s = mix(sa, sb, come) * (1. + lie * .15); col = mix(mix(ca, cb, come), uPale, lie * .35); bri = mix(ba, bb, come) * (1. + .5 * lie) + lie * .25;
  }
  vec4 v = viewMatrix * vec4(p, 1.); float z = -v.z;
  gl_Position = projectionMatrix * v;
  float r = s * uDot * uDpr * uFocus / max(z, .2), blur = abs(1. - uFocus / max(z, .2)) * uDof * 1.4 * uDpr, R = max(r, .8) + blur;
  bri *= (r * r) / (R * R);
  if (z < .3) { gl_Position = vec4(2., 2., 2., 1.); }
  gl_PointSize = min(R * 2.6, 64. * uDpr); vSoft = clamp(blur / (r + .01) - .6, 0., 1.);
  vCol = col * bri * haze(z) * uGain * 1.6;
}`;
export const DOT_F = /* glsl */ `
precision highp float;
varying vec3 vCol; varying float vSoft;
void main() {
  float r = length(gl_PointCoord - .5) * 2.; if (r > 1.) discard;
  float core = exp(-r * r * 9.) + .1 * (1. - r), disc = smoothstep(1., .86, r) * (.55 + .45 * r);
  gl_FragColor = vec4(vCol * mix(core, disc, vSoft), 0.);
}`;

export const TRI_V = HEAD + /* glsl */ `
attribute vec4 iT; varying vec3 vP, vN; varying vec4 vT;
void main() { vec3 p = iT.z < 0. ? position : rigMove(position, floor(iT.z), fract(iT.z)); vP = p; vN = normal; vT = iT; gl_Position = projectionMatrix * viewMatrix * vec4(p, 1.); }`;
export const TRI_F = HEAD + /* glsl */ `
uniform float uShow, uLeave; uniform vec3 uHaze; varying vec3 vP, vN; varying vec4 vT;
void main() {
  float on = uShow * (1. - uLeave), k = clamp(vP.y / 6., 0., 1.) * .5 + vnoise(vP.xy * 24. + vP.z * 19.) * .5;
  bool back = vT.z < -.5; if (back ? on < .004 : k > on * 1.25) discard;
  vec3 n = vN; n /= max(length(n), 1e-9); vec3 v = normalize(cameraPosition - vP);
  float f = abs(dot(n, v)), rim = pow(max(0., 1. - f), 3.), d = max(dot(n, normalize(vec3(-.55, .75, .35))), 0.), z = length(cameraPosition - vP);
  float glow = vT.x; if (back) { rim = 0.; d *= .3; glow *= smoothstep(8., 30., z) * (.62 + .38 * smoothstep(.2, .5, abs(fract(vP.y * 9.) - .5))) * (.55 + .9 * vnoise(vP.yz * .7 + vP.x)); } // 배경 건물: 가까울수록 어둡게 물러난다
  vec3 body = mix(vec3(.002, .013, .020), uDeep * .24, .10 + .5 * d) + uDeep * rim * .8 + tint(vT.y) * glow;
  float edge = on < .999 && !back ? smoothstep(.12, 0., on * 1.25 - k) : 0.;
  float a = .94 * vT.w * (back ? on : 1.); if (a < .01) discard;
  float hz = haze(z);
  gl_FragColor = vec4((body * hz * uGain + uHaze * (1. - hz) * .55 + edge * uPale * .6) * a, a);
}`;

export const SKY_V = /* glsl */ `varying vec3 vD; void main() { vD = position; gl_Position = projectionMatrix * viewMatrix * vec4(position + vec3(cameraPosition.x, 0., cameraPosition.z), 1.); }`;
export const SKY = /* glsl */ `
vec3 skyAt(vec3 d) {
  float y = abs(d.y); vec3 c = mix(uHaze, uNight, smoothstep(0., .42, y));
  float cl = fbm(vec2(atan(d.x, -d.z) * 2.2, y * 7.) + vec2(uTime * .006, 0.));
  c += uHaze * smoothstep(.45, .85, cl) * .55 * smoothstep(.02, .2, y) * (1. - smoothstep(.3, .7, y));
  return c;
}`;
export const SKY_F = HEAD + /* glsl */ `uniform vec3 uHaze, uNight; varying vec3 vD;` + SKY + /* glsl */ `
void main() {
  vec3 d = normalize(vD), c = skyAt(d); vec2 g = vec2(atan(d.x, -d.z) * 60., d.y * 60.), i = floor(g);
  float s = hash(i); vec2 o = fract(g) - .5 - (vec2(hash(i + 3.), hash(i + 7.)) - .5) * .7;
  c += uPale * step(.93, s) * exp(-dot(o, o) * 260.) * .5 * smoothstep(.12, .4, d.y) * (.6 + .4 * sin(uTime * 1.3 + s * 90.));
  gl_FragColor = vec4(c, 1.);
}`;

/** 젖은 바닥. 거꾸로 그려 둔 그림(tRefl)을 물기와 잔돌에 따라 흐리고 세로로 늘여 비춘다. uWater 1이면 호수 */
export const FLOOR_V = /* glsl */ `varying vec3 vP; void main() { vP = position; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }`;
export const FLOOR_F = HEAD + /* glsl */ `
uniform sampler2D tRefl; uniform float uWater, uSplash, uTaps; uniform vec3 uHaze, uNight; varying vec3 vP;
` + SKY + /* glsl */ `
vec2 drops(vec2 p, float rate) {
  vec2 s = vec2(0.);
  for (int k = 0; k < 2; k++) {
    vec2 q = p * (k == 0 ? .9 : 1.55) + float(k) * 7.3, i = floor(q), c = vec2(hash(i), hash(i + 11.)) * .5 + .25; float ph = hash(i + 23.), t = fract(uTime * .45 + ph), on = step(1. - rate, hash(i + floor(uTime * .45 + ph) * 3.7));
    vec2 d = q - i - c; float r = length(d), w = (r - t * .3) * 60.;
    s += on * d / max(r, .01) * sin(w) * exp(-w * w * .025) * (1. - t) * smoothstep(0., .08, t);
  }
  return s;
}
vec2 waves(vec2 p) {
  vec2 s = vec2(0.); float a = 1.;
  for (int i = 0; i < 5; i++) { float f = float(i), w = dot(p, vec2(sin(f * 1.7 + .4), cos(f * 2.3 + .4))) * (1.1 + f * 1.25) + uTime * (.7 + f * .23); s += a * cos(w) * vec2(sin(f * 1.7 + .4), cos(f * 2.3 + .4)); a *= .72; }
  return s;
}
void main() {
  vec3 v = cameraPosition - vP; float z = length(v); v /= z; vec2 uv = gl_FragCoord.xy / uRes, q = vP.xz;
  float near = exp(-z * .045), grain = vnoise(q * 46.) * .6 + vnoise(q * 95.) * .4;
  float pool = smoothstep(.4, .62, fbm(q * .33 + 4.)), dry = 1. - pool;
  vec2 n = (vec2(vnoise(q * 9.), vnoise(q * 9. + 31.)) - .5) * .8 * dry + (vec2(grain, vnoise(q * 60. + 9.)) - .5) * 1.1 * dry * near + (vec2(vnoise(q * 1.7 + uTime * .1), vnoise(q * 1.7 - uTime * .1)) - .5) * .16;
  n += drops(q, .16 + uSplash) * (.45 + pool * .5) * near;
  vec2 lq = q * vec2(1.1, 3.4); vec2 lake = waves(q * 1.1) * .1 + (vec2(vnoise(lq + uTime * .4), vnoise(lq + 20. - uTime * .36)) - .5) * 1.1 + (vec2(vnoise(lq * 2.7 + uTime * .8), vnoise(lq * 2.7 - uTime * .7)) - .5) * .9 + (vec2(vnoise(lq * 7. + uTime), vnoise(lq * 7. - uTime)) - .5) * .5 * near;
  n = mix(n, lake, uWater);
  float size = uFocus / max(z, 1.);
  vec2 off = vec2(n.x * mix(.016, .008, uWater), n.y * mix(.05, .075, uWater)) * clamp(size, .25, 1.6);
  float lod = mix(mix(2.6, .8, pool), .6, uWater), stretch = mix(mix(.075, .03, pool), .035, uWater) * clamp(size, .35, 1.4);
  vec3 r = vec3(0.); float sum = 0., j = hash(gl_FragCoord.xy + fract(uTime) * 61.);
  for (float i = 0.; i < 9.; i++) {
    if (i >= uTaps) break;
    float t = (i + j) / uTaps * 2. - 1., w = exp(-t * t * 2.2);
    r += textureLod(tRefl, uv + off * (1. + t * .4) + vec2(0., t * stretch), lod).rgb * w; sum += w;
  }
  r /= sum;
  vec3 spill = textureLod(tRefl, uv + vec2(0., .03), 5.5).rgb;
  float fres = .16 + .84 * pow(1. - max(v.y, 0.), 3.);
  float k = mix(mix(.42 + .5 * grain, 1.05, pool), .62, uWater) * mix(fres, 1., .28);
  vec3 c = r * k + spill * mix(.10 + .22 * grain * grain, .03, uWater) + uHaze * mix(.05 * dry * (.4 + grain), .22, uWater);
  c = mix(skyAt(vec3(-v.x, .015, -v.z)) * .8, c, exp(-max(0., z - uFocus * 1.2) * mix(.03, .02, uWater)));
  c *= mix(vec3(1.), vec3(.60, .97, .95), .7);
  gl_FragColor = vec4(c, 1.);
}`;

export const QUAD_V = /* glsl */ `varying vec2 vUv; void main() { vUv = position.xy * .5 + .5; gl_Position = vec4(position.xy, 0., 1.); }`;
export const DOWN_F = /* glsl */ `
precision highp float; uniform sampler2D tMap; uniform vec2 uStep; uniform float uFirst; varying vec2 vUv;
vec3 g(vec2 o) { vec3 c = texture2D(tMap, vUv + o * uStep).rgb; if (!(c.r + c.g + c.b < 1e4)) c = vec3(0.); return uFirst > .5 ? c / (1. + max(c.r, max(c.g, c.b)) * .5) : c; }
void main() { gl_FragColor = vec4(g(vec2(0.)) * .25 + (g(vec2(-1., -1.)) + g(vec2(1., -1.)) + g(vec2(-1., 1.)) + g(vec2(1., 1.))) * .125 + (g(vec2(-2., 0.)) + g(vec2(2., 0.)) + g(vec2(0., -2.)) + g(vec2(0., 2.))) * .0625, 1.); }`;
export const UP_F = /* glsl */ `
precision highp float; uniform sampler2D tMap, tAdd; uniform vec2 uStep; uniform float uKeep; varying vec2 vUv;
vec3 g(float x, float y) { return texture2D(tMap, vUv + vec2(x, y) * uStep).rgb; }
void main() { vec3 c = g(0., 0.) * 4. + (g(-1., 0.) + g(1., 0.) + g(0., -1.) + g(0., 1.)) * 2. + g(-1., -1.) + g(1., -1.) + g(-1., 1.) + g(1., 1.); gl_FragColor = vec4(texture2D(tAdd, vUv).rgb + c / 16. * uKeep, 1.); }`;
export const LAST_F = /* glsl */ `
precision highp float; uniform sampler2D tMap, tGlow; uniform float uTime, uGlow; uniform vec2 uRes; varying vec2 vUv;
float hash(vec2 p) { vec3 q = fract(vec3(p.xyx) * .1031); q += dot(q, q.yzx + 33.33); return fract((q.x + q.y) * q.z); }
void main() {
  vec2 d = vUv - .5; vec3 c = texture2D(tMap, vUv).rgb + texture2D(tGlow, vUv).rgb * uGlow;
  c *= 1. - dot(d, d) * .55;
  c = 1. - exp(-c * 1.5); c = pow(c, vec3(1. / 2.2)); c = mix(c, c * c * (3. - 2. * c), .55);
  float l = dot(c, vec3(.3, .59, .11)); c = max(mix(vec3(l), c, 1.16), 0.);
  c += (hash(gl_FragCoord.xy + fract(uTime) * 91.) - .5) * .022;
  gl_FragColor = vec4(c, 1.);
}`;
