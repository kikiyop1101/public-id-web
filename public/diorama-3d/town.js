// 세이프타운 2판(2026-12-24) — 동네·빛·움직임. 제품 GLB(diorama.glb)와 화면 조작은 index.html에 있다.
// 해가 바로 드는 빛 = 그림자 지도(한 번만 굽는다) · 하늘빛과 구석의 어둠 = Blender에서 구운 값(서 있는 것은 꼭짓점, 바닥은 tex/ground.webp)
import * as THREE from 'three';

const TILE = { brick: 2, paver: 2.4, stone: 2.4, asphalt: 4, concrete: 3.6, slab: 3, plaster: 3, wood: 1.2, grass: 2.4 };          // 그림 한 장의 실제 크기(m)
const SPEC = {                                                                                                          // 거칠기 · 금속 · 결의 세기
  brick: [.88, 0, .9], paver: [.88, 0, .8], stone: [.66, 0, .5], asphalt: [.93, 0, .55], concrete: [.85, 0, .7], slab: [.88, 0, .5], plaster: [.92, 0, .6], wood: [.64, 0, .8], grass: [1, 0, 1.1],
  metal: [.45, .2, 1], window: [.1, 0, 0], plain: [.6, 0, 0], steel: [.42, .35, 0], gloss: [.24, 0, 0], paint: [.78, 0, 0], lamp: [.5, 0, 0], leaf: [.9, 0, 0], glass: [.06, 0, 0],
};
export const U = { uGao: { value: null }, uTime: { value: 0 }, uCloud: { value: .2 }, uExpo: { value: 1 }, uSat: { value: .92 } };

const HEAD = /* glsl */`
uniform sampler2D uGao; uniform float uTime, uCloud, uSat, uExpo, uWall, uGlass, uTown, uF0; uniform vec4 uMat; uniform vec2 uPaint; varying vec3 vWp;
float tAO = 1., tGl = 0.;
float tH(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float tN(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(tH(i), tH(i+vec2(1,0)), f.x), mix(tH(i+vec2(0,1)), tH(i+vec2(1,1)), f.x), f.y); }
float tCloud(){ vec2 p = vWp.xz*.013 + uTime*vec2(-.011, .005); return 1. - uCloud*smoothstep(.45, .8, tN(p)*.65 + tN(p*2.3+7.)*.35); }
float tGround(){ vec2 q = vec2((vWp.x+60.)/182.4, (42.-vWp.z)/84.); float a = texture2D(uGao, q).r; a = a*a*1.25; return mix(a, 1., clamp((vWp.y-.3)/1.5, 0., 1.)); }
`;

/** 모든 재료에 같은 빛 규칙을 입힌다. 재료마다 다른 값은 uniform이라 셰이더는 몇 벌만 만든다(첫 화면이 빨리 뜬다).
 *  o.town 동네 물건(없으면 제품 — 그늘에서도 색이 살게 어둠을 덜 먹인다)
 *  o.uv 자리 좌표로 결 펴기(한 장의 m) · o.ao 'v' 꼭짓점 'g' 바닥 그림 'vg' 둘 다 숫자 = 고정 · o.macro 큰 얼룩으로 되풀이 가리기 · o.leaf 흔들림 · o.paint 차체 색 */
export function light(m, o) {
  const T = o.uv, big = !!o.macro, num = typeof o.ao === 'number';
  m.onBeforeCompile = (s) => {
    Object.assign(s.uniforms, U, { uMat: { value: new THREE.Vector4(T || 1, o.ns || 0, .5 / (o.mean || .8), o.macro || 0) }, uWall: { value: num ? o.ao : 1 }, uGlass: { value: o.clear ? 1 : o.glass ? .55 : 0 }, uF0: { value: o.clear ? .1 : o.glass ? .15 : o.paint && o.town ? .055 : .04 }, uTown: { value: o.town ? 1 : 0 }, uPaint: { value: new THREE.Vector2(...(o.paint || [0, 1])) } });
    if (T) { s.uniforms.tMap = { value: o.map }; s.uniforms.tNor = { value: o.nmap }; }
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp; uniform float uTime;')
      .replace('#include <project_vertex>', `${o.leaf ? '{ vec3 ip = vec3(instanceMatrix[3]); float k = position.y*position.y; transformed.x += k*(sin(uTime*1.1+ip.x*.35+ip.z*.2)*.010 + sin(uTime*2.7+position.y*9.+ip.x)*.004); transformed.z += k*cos(uTime*.9+ip.z*.3)*.008; }' : ''}
        #include <project_vertex>
        { vec4 w4 = vec4(transformed, 1.); \n#ifdef USE_INSTANCING\n w4 = instanceMatrix*w4; \n#endif\n vWp = (modelMatrix*w4).xyz; }`);
    let f = s.fragmentShader.replace('#include <common>', `#include <common>\n${HEAD}${T ? `uniform sampler2D tMap, tNor;
      vec2 tUv; vec3 tT, tB;
      void tProj(vec3 n){ vec3 a = abs(n); if(a.y>.7){ tUv = vec2(vWp.x,-vWp.z); tT = vec3(1,0,0); tB = vec3(0,0,-1); } else if(a.x>a.z){ tUv = vec2(-vWp.z,vWp.y); tT = vec3(0,0,-1); tB = vec3(0,1,0); } else { tUv = vWp.xy; tT = vec3(1,0,0); tB = vec3(0,1,0); } tUv /= uMat.x; }` : ''}`)
      .replace('#include <color_fragment>', `
        ${T ? `tProj(inverseTransformDirection(normalize(vNormal), viewMatrix)); { vec3 c = texture2D(tMap, tUv).rgb; ${big ? 'float mv = textureLod(tMap, tUv*.113+.37, 5.).g + textureLod(tMap, tUv*.031+.11, 4.).g; c *= mix(1., mv*uMat.z, uMat.w);' : ''} diffuseColor.rgb *= c; }` : ''}
        #if defined(USE_COLOR_ALPHA)
          diffuseColor.rgb *= vColor.rgb*vColor.rgb; tAO = mix(vColor.a*1.25, 1., uGlass);
        #elif defined(USE_COLOR) || defined(USE_INSTANCING_COLOR)
          ${o.paint ? `{ float mx = max(diffuseColor.r, max(diffuseColor.g, diffuseColor.b)), mn = min(diffuseColor.r, min(diffuseColor.g, diffuseColor.b));
            float k = uPaint.x*smoothstep(.62, .86, mn); tGl = uPaint.x*step(diffuseColor.r*1.18, diffuseColor.b); diffuseColor.rgb = mix(diffuseColor.rgb, vColor.rgb*clamp(mx*uPaint.y, 0., 1.), k); }` : 'diffuseColor.rgb *= vColor.rgb;'}
        #endif
        if (uTown > .5) diffuseColor.rgb = mix(vec3(dot(diffuseColor.rgb, vec3(.2126,.7152,.0722))), diffuseColor.rgb, uSat);
        ${o.ao === 'g' ? 'tAO = tGround();' : o.ao === 'vg' ? 'tAO *= tGround();' : num ? 'tAO = uWall;' : ''}`)
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>' + (o.paint ? '\nroughnessFactor = mix(roughnessFactor, .07, tGl);' : ''))      // 차 유리·전조등은 매끈하게
      .replace('#include <lights_physical_fragment>', '#include <lights_physical_fragment>\nif (metalnessFactor < .01) material.specularColor = vec3(mix(uF0, .13, tGl));')      // 유리는 거울기가 세다
      .replace('#include <lights_fragment_end>', '#include <lights_fragment_end>\n{ float cl = tCloud(); reflectedLight.directDiffuse *= cl; reflectedLight.directSpecular *= cl; if (uTown < .5) reflectedLight.directDiffuse *= vec3(.92, 1.01, 1.17); }')      // 제품은 노르스름한 햇빛을 덜어 흰 바탕이 희게 보인다
      .replace('#include <aomap_fragment>', 'tAO = pow(max(tAO, .02), 1.4); if (uTown < .5) tAO = mix(tAO, 1.18, .72); reflectedLight.indirectDiffuse *= tAO; reflectedLight.indirectSpecular *= mix(min(tAO, 1.), 1., .15);' + (o.leaf ? 'reflectedLight.directDiffuse *= .55 + .45*tAO;' : ''));
    // 제품: 햇빛에 날아가지 않게 밝기만 눌러 출력 원본의 채도를 지킨다
    if (!o.town) f = f.replace('#include <opaque_fragment>', '{ float pk = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b))*uExpo; if (pk > .5) outgoingLight *= (.5 + .75*(1. - exp((.5 - pk)/.75)))/pk; }\n#include <opaque_fragment>');
    // 제품 도안 가장자리 — 화면 한 칸 안에서 반반으로 나눠, 멀리서도 얇은 검은 테두리가 깎이지 않게 한다
    if (!o.town) f = f.replace('#include <alphatest_fragment>', '#ifdef ALPHA_TO_COVERAGE\n{ float aw = max(fwidth(diffuseColor.a), 1e-4); diffuseColor.a = clamp((diffuseColor.a-.5)/aw+.5, 0., 1.); if (diffuseColor.a == 0.) discard; }\n#else\n#include <alphatest_fragment>\n#endif');
    if (T) f = f.replace('#include <normal_fragment_maps>', '{ vec3 wn = inverseTransformDirection(normal, viewMatrix); vec2 t = (texture2D(tNor, tUv).xy*2.-1.)*uMat.y; wn = normalize(wn + tT*t.x + tB*t.y); normal = normalize((viewMatrix*vec4(wn, 0.)).xyz); }');
    if (o.glass) f = f.replace('#include <normal_fragment_maps>', '{ vec3 q = floor(vColor.rgb*255.+.5); vec2 h = vec2(tH(q.rg*.017), tH(q.gb*.013+.7)) - .5; normal = normalize(normal + (viewMatrix*vec4(h.x*.09, h.y*.13, -h.x*.09, 0.)).xyz); }');      // 유리마다 살짝 다른 각도로 비친다
    if (o.clear) f = f.replace('#include <opaque_fragment>', '#include <opaque_fragment>\ngl_FragColor.a = .14 + .72*pow(1. - abs(dot(normalize(vViewPosition), normal)), 3.);');
    if (o.leaf) f = f.replace('#include <normal_fragment_begin>', 'float faceDirection = 1.; vec3 normal = normalize(vNormal); vec3 nonPerturbedNormal = normal;');
    s.fragmentShader = f;
  };
  m.customProgramCacheKey = () => ['t', T ? 1 : 0, big, num ? 'n' : o.ao, o.leaf || 0, o.paint ? 1 : 0, o.town ? 1 : 0, o.glass ? 1 : 0, o.clear ? 1 : 0].join('|');
  return m;
}

/** 비치는 세상: 구름 흐린 하늘 + 먼 건물 띠 + 얼룩진 땅 — 유리·차체에 비치고 그늘을 채운다. */
export function sky(renderer) {
  const W = 1024, H = 512, c = document.createElement('canvas'); c.width = W; c.height = H; const g = c.getContext('2d');
  const a = g.createLinearGradient(0, 0, 0, H); a.addColorStop(0, '#9fbdd8'); a.addColorStop(.3, '#cbddea'); a.addColorStop(.495, '#f6f4ee'); a.addColorStop(.505, '#dcd6ca'); a.addColorStop(1, '#bdb5a8'); g.fillStyle = a; g.fillRect(0, 0, W, H);
  let r = 7; const R = () => (r = (r * 16807) % 2147483647) / 2147483647;
  const puff = (x, y, w, k, col) => { const q = g.createRadialGradient(0, 0, 0, 0, 0, w); q.addColorStop(0, col); q.addColorStop(1, col.replace(/[\d.]+\)$/, '0)')); g.save(); g.translate(x, y); g.scale(1, k); g.fillStyle = q; g.fillRect(-w, -w, w * 2, w * 2); g.restore(); };
  for (let i = 0; i < 90; i++) puff(R() * W, 60 + R() * 160, 40 + R() * 100, .4, 'rgba(255,255,255,.34)');
  for (let i = 0; i < 46; i++) puff(R() * W, 290 + R() * 190, 40 + R() * 90, .45, R() < .5 ? 'rgba(96,108,96,.30)' : 'rgba(244,240,230,.34)');      // 나무·길·밝은 바닥
  for (let x = -20; x < W;) { const w = 18 + R() * 46, h = 12 + R() * R() * 74, v = 150 + R() * 58 | 0; g.fillStyle = `rgb(${v},${v + 4},${v + 5})`; g.fillRect(x, H / 2 - h, w, h + 8); g.fillStyle = 'rgba(70,82,92,.28)'; for (let y = H / 2 - h + 5; y < H / 2 - 4; y += 8) g.fillRect(x + 4, y, w - 8, 3.4); x += w + R() * 14; }      // 먼 건물
  const t = new THREE.CanvasTexture(c); t.mapping = THREE.EquirectangularReflectionMapping; t.colorSpace = THREE.SRGBColorSpace;
  const p = new THREE.PMREMGenerator(renderer), e = p.fromEquirectangular(t).texture; p.dispose(); t.dispose(); return e;
}

/** 눈에 보이는 하늘 — 지평선 아래는 바탕색 그대로, 위로 갈수록 옅은 하늘색과 엷은 구름. 내려다보는 화면에서는 바탕색만 보인다. */
export function dome(color) {
  const m = new THREE.ShaderMaterial({
    uniforms: { c0: { value: new THREE.Color(color) }, c1: { value: new THREE.Color('#a9c6dc') } }, side: THREE.BackSide, depthWrite: false, depthTest: false,
    vertexShader: 'varying vec3 d; void main(){ d = position; vec4 p = projectionMatrix*vec4(mat3(viewMatrix)*position, 1.); gl_Position = p.xyww; }',
    fragmentShader: `varying vec3 d; uniform vec3 c0, c1;
      float h2(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
      float n2(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.-2.*f); return mix(mix(h2(i), h2(i+vec2(1,0)), f.x), mix(h2(i+vec2(0,1)), h2(i+vec2(1,1)), f.x), f.y); }
      void main(){ vec3 v = normalize(d); float h = max(v.y, 0.); vec3 c = mix(c0, c1, smoothstep(.0, .62, h)*.9);
        if (h > .02) { vec2 q = v.xz/(h+.16)*1.5; float k = n2(q)*.5 + n2(q*2.1+3.)*.3 + n2(q*4.3+9.)*.2; c = mix(c, vec3(.92, .94, .95), smoothstep(.48, .78, k)*smoothstep(.02, .2, h)*.75); }
        gl_FragColor = vec4(c, 1.);
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }`,
  });
  const o = new THREE.Mesh(new THREE.SphereGeometry(100, 32, 16), m); o.frustumCulled = false; o.renderOrder = -2; return o;
}

/** 바탕(전시대) — 동네 둘레는 그림자를 받고 멀어지면 배경으로 사라진다. */
export function table(color) {
  const m = new THREE.MeshStandardMaterial({ color, roughness: 1, transparent: true, depthWrite: false });
  m.onBeforeCompile = (s) => {
    s.vertexShader = s.vertexShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;').replace('#include <project_vertex>', '#include <project_vertex>\nvWp = (modelMatrix*vec4(transformed, 1.)).xyz;');
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying vec3 vWp;')
      .replace('#include <aomap_fragment>', '{ vec2 d = max(abs(vWp.xz-vec2(31.2, 0.))-vec2(91.7, 42.5), 0.); reflectedLight.indirectDiffuse *= 1.-.5*exp(-length(d)*.42)-.16*exp(-length(d)*.07); }')
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n{ vec2 q = (vWp.xz-vec2(31.2, 0.))/vec2(1.5, 1.); gl_FragColor.a = 1.-smoothstep(60., 190., length(q)); }');
  };
  const p = new THREE.Mesh(new THREE.PlaneGeometry(900, 700), m); p.rotation.x = -Math.PI / 2; p.position.set(31.2, -1.415, 0); p.receiveShadow = true; p.renderOrder = -1; return p;
}

const get = (url, n = 3) => new THREE.TextureLoader().loadAsync(url).catch((e) => { if (n < 2) throw e; return new Promise((r) => setTimeout(r, 500)).then(() => get(url, n - 1)); });       // 받다 끊기면 두 번 더
const tex = (url, o = {}) => get(url).then((t) => { t.wrapS = t.wrapT = o.clamp ? THREE.ClampToEdgeWrapping : THREE.RepeatWrapping; t.anisotropy = o.an || 8; if (o.uv) t.flipY = false; if (!o.linear) t.colorSpace = THREE.SRGBColorSpace; return t; });

/** 동네를 세운다. load(url) = 진행률을 재며 받는 함수(index.html), parse = GLTFLoader. */
export async function buildTown({ glb, info, base = 'tex/' }) {
  const names = Object.keys(TILE), g = new THREE.Group(); g.name = 'town'; const M = {}, map = {}, nor = {};
  await Promise.all([...names.flatMap((k) => [tex(base + k + '.webp').then((t) => { map[k] = t; }), tex(base + k + '_n.webp', { linear: true, an: 4 }).then((t) => { nor[k] = t; })]),
    tex(base + 'metal.webp', { uv: 1 }).then((t) => { map.metal = t; }), tex(base + 'metal_n.webp', { linear: true, uv: 1 }).then((t) => { nor.metal = t; }), tex(base + 'window.webp', { uv: 1 }).then((t) => { map.window = t; }), tex(base + 'leaf.webp', { uv: 1 }).then((t) => { map.leaf = t; }),
    tex(base + 'ground.webp', { linear: true, clamp: true }).then((t) => { U.uGao.value = t; })]);
  const MEAN = { paver: .82, asphalt: .66, grass: .74, slab: .83, concrete: .84, stone: .86, plaster: .9 };
  const mat = (name) => {
    if (M[name]) return M[name]; const pre = name[0], k = name.slice(2), [r, me, ns] = SPEC[k], gr = pre === 'g';
    const o = { roughness: r, metalness: me, vertexColors: true, name }; const L = { town: 1, ao: gr ? 'g' : k === 'leaf' || pre === 'p' ? 'vg' : 'v', ns };
    if (TILE[k]) Object.assign(L, { uv: TILE[k], map: map[k], nmap: nor[k], macro: gr || k === 'plaster' ? (k === 'grass' ? .7 : .45) : 0, mean: MEAN[k] || .8 });
    else if (k === 'metal') { o.map = map.metal; o.normalMap = nor.metal; }
    else if (k === 'window') { o.map = map.window; o.envMapIntensity = 1.5; L.glass = 1; }
    else if (k === 'glass') Object.assign(o, { transparent: true, depthWrite: false, side: THREE.DoubleSide, envMapIntensity: 1.6 }), L.clear = 1;      // 정류장·난간 = 비쳐 보이는 유리
    else if (k === 'leaf') Object.assign(o, { map: map.leaf, alphaTest: .42, alphaToCoverage: true, side: THREE.DoubleSide, envMapIntensity: .9 }), L.leaf = 1;
    const m = new THREE.MeshStandardMaterial(o); m.shadowSide = THREE.DoubleSide; // 볕 받는 앞면이 그림자를 드리워야 벽 밑동에 빛 줄이 새지 않는다
    if (k === 'lamp') { m.emissive.set(0xffffff); m.emissiveIntensity = .0; }
    return (M[name] = light(m, L));
  };
  const lib = {}; glb.scene.updateMatrixWorld(true); glb.scene.traverse((o) => { if (o.isMesh) lib[o.name] = o; });
  for (const [n, o] of Object.entries(lib)) {
    if (!/^[egb]_/.test(n)) continue; const m = new THREE.Mesh(o.geometry, mat(o.material.name)); m.scale.copy(o.scale); m.castShadow = n[0] !== 'g' && n !== 'e_glass'; m.receiveShadow = true; m.name = n; m.matrixAutoUpdate = false; m.updateMatrix(); g.add(m);
  }
  // 나무·관목
  const X = new THREE.Matrix4(), Q = new THREE.Quaternion(), Y = new THREE.Vector3(0, 1, 0), P = new THREE.Vector3(), S = new THREE.Vector3(), CO = new THREE.Color();
  const put = (im, i, x, y, z, deg, sx, sy) => { Q.setFromAxisAngle(Y, THREE.MathUtils.degToRad(deg)); im.setMatrixAt(i, X.compose(P.set(x, z, -y), Q, S.set(sx, sy, sx))); };
  for (const [kind, list] of Object.entries(info.inst)) for (const part of ['leaf', 'plain']) {
    const o = lib[`${kind}_${part}`], im = new THREE.InstancedMesh(o.geometry, mat('p_' + part), list.length); im.castShadow = im.receiveShadow = true; im.name = 'plants';
    list.forEach(([x, y, z, deg, sx, sy, br], i) => { put(im, i, x, y, z, deg, sx, sy); const b = Math.sqrt(br); im.setColorAt(i, CO.setRGB(b, b, b * .99)); }); g.add(im);
  }
  // 서 있는 차 · 지게차 · 천천히 지나가는 차
  const edge = [new THREE.Plane(new THREE.Vector3(1, 0, 0), 60.45), new THREE.Plane(new THREE.Vector3(-1, 0, 0), 122.85)], movers = [];
  for (const kind of ['car_a', 'car_b', 'forklift']) {
    const o = lib[kind], t = o.material.map; t.anisotropy = 8; const body = kind === 'forklift' ? [0, 1] : [1, 1];      // 차체(그림의 흰 칸)만 다른 색으로
    const mk = () => light(new THREE.MeshStandardMaterial({ map: t, roughness: kind === 'forklift' ? .42 : .24, metalness: 0, envMapIntensity: 1.25, shadowSide: THREE.DoubleSide, name: kind }), { ao: 'g', paint: body, town: kind !== 'forklift' });
    const L = kind === 'forklift' ? [[kind, 84.2, -27.3, .27, 0, '#ffffff']] : info.cars.filter((c) => c[0] === kind); const im = new THREE.InstancedMesh(o.geometry, mk(), L.length); im.castShadow = im.receiveShadow = true; im.name = kind;
    L.forEach(([, x, y, z, deg, c], i) => { put(im, i, x, y, z, deg, 1, 1); im.setColorAt(i, CO.set(c)); }); g.add(im);
    if (kind !== 'forklift') for (const [x0, lane, dir, sp, c] of (kind === 'car_a' ? [[-20, -4.65, 1, 5.2, '#f4f3ef'], [96, 1.75, -1, 6.4, '#c7ccd0']] : [[60, 4.65, -1, 5.0, '#e4e0d6'], [70, -1.75, 1, 6.0, '#aeb6ba']])) {
      const m = mk(); m.clippingPlanes = edge; const e = new THREE.InstancedMesh(o.geometry, m, 1); put(e, 0, 0, 0, 0, dir > 0 ? 90 : -90, 1, 1); e.setColorAt(0, CO.set(c)); e.castShadow = false; e.receiveShadow = true; e.frustumCulled = false;
      const sh = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 3.1), blob()); sh.material.clippingPlanes = edge; sh.rotation.x = -Math.PI / 2; sh.position.set(.25, .012, -.25); const h = new THREE.Group(); h.add(e, sh); h.position.set(x0, .004, -lane); h.userData = { dir, sp }; g.add(h); movers.push(h);
    }
  }
  // 사람
  const skin = {};
  for (const [n, x, y, z, deg] of info.people || []) {
    const o = lib[n]; if (!o) continue; const k = o.material.name, m = skin[k] || (skin[k] = light(new THREE.MeshStandardMaterial({ map: o.material.map, roughness: .86, name: k }), { ao: 'g', town: 1 })); m.map.anisotropy = 8;
    const p = new THREE.Mesh(o.geometry, m); p.position.set(x, z, -y); p.rotation.y = THREE.MathUtils.degToRad(deg); p.castShadow = p.receiveShadow = true; p.name = 'people'; p.matrixAutoUpdate = false; p.updateMatrix(); g.add(p);
  }
  return { group: g, movers, lib, light };
}

/** 지나가는 차 밑 부드러운 그림자. */
function blob() {
  const c = document.createElement('canvas'); c.width = 128; c.height = 72; const g = c.getContext('2d'); g.filter = 'blur(7px)'; g.fillStyle = '#000'; g.beginPath(); g.roundRect(17, 14, 94, 44, 12); g.fill();
  return new THREE.MeshBasicMaterial({ color: 0x20262a, map: null, alphaMap: null, transparent: true, opacity: 1, depthWrite: false, ...(() => { const t = new THREE.CanvasTexture(c); return { map: t }; })() });
}

/** 해: 그림자 지도는 동네에 딱 맞춰 한 번만 굽는다. */
export function sunLight(scene, size) {
  const L = new THREE.DirectionalLight(0xffefda, 4.2), d = new THREE.Vector3(-62, 70, 38).normalize(), c = new THREE.Vector3(31.2, 0, 0); L.position.copy(c).addScaledVector(d, 200); L.target.position.copy(c); scene.add(L, L.target);
  L.castShadow = true; L.shadow.mapSize.set(size, size); L.updateMatrixWorld(); L.target.updateMatrixWorld();
  const cam = L.shadow.camera; cam.position.copy(L.position); cam.lookAt(c); cam.updateMatrixWorld(); const inv = cam.matrixWorld.clone().invert(), b = new THREE.Box3(), v = new THREE.Vector3();
  for (const x of [-61, 123.5]) for (const y of [-1.5, 32]) for (const z of [-43, 43]) { if (y > 5 && (x < 0 ? z < -41 : z > 0)) continue; b.expandByPoint(v.set(x, y, z).applyMatrix4(inv)); }
  Object.assign(cam, { left: b.min.x - 1, right: b.max.x + 1, bottom: b.min.y - 1, top: b.max.y + 1, near: 1, far: 420 }); cam.updateProjectionMatrix(); L.shadow.bias = -.0002; L.shadow.normalBias = .05 * 4096 / size; L.shadow.autoUpdate = false; L.shadow.needsUpdate = true; return L;
}
