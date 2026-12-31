import {
  AddEquation, BackSide, BufferAttribute, BufferGeometry, CustomBlending, DataTexture, DoubleSide, FloatType, HalfFloatType, InstancedBufferAttribute, InstancedBufferGeometry,
  LinearFilter, LinearMipmapLinearFilter, Matrix4, Mesh, OneFactor, OneMinusSrcAlphaFactor, type Object3D, PerspectiveCamera, PlaneGeometry, Points, RGBAFormat, Scene, ShaderMaterial, SphereGeometry,
  UnsignedByteType, Vector2, Vector3, Vector4, WebGLRenderer, WebGLRenderTarget, type Texture,
} from "three";
import type { Mask, Pack, V } from "./kit";
import { DOT_F, DOT_V, DOWN_F, FLOOR_F, FLOOR_V, LAST_F, QUAD_V, SEG_F, SEG_V, SKY_F, SKY_V, TRI_F, TRI_V, UP_F } from "./shaders";

/** 장면마다의 카메라. at = 바라보는 곳, az·el = 도는 각과 올려다보는 각, shift = 화면 속 자리(-1~1, 오른쪽·위가 +), dof = 초점 밖이 흐려지는 정도, within = 화면 크기(px)에 따라 정하는 가로 자리(shift[0] 대신 쓴다) */
export type Pose = { at: V; az: number; el: number; dist: number; fov: number; shift: [number, number]; dof: number; focus?: number; within?: (w: number, h: number) => number };
/** 장면 하나의 생김새. set = 뒤에 까는 배경, water = 바닥이 물인가, orbit = 도는 것의 가운데 */
export type Plan = { wide: Pose; tall: Pose; set: string; deep: V; pale: V; warm: V; haze: V; night: V; gain: number; fog: number; glow: number; water?: number; orbit?: [number, number] };
export type Order = { id: string; dots: number; masks: Record<string, Mask> };
export type Made = { id: string; pack: Pack };
/** 배경에 늘 서 있는 따로 짠 물건(빛의 아치, 걸린 그림). through = 지나 들어갈 때의 카메라 */
export type Extra = { group: Object3D; through?: (tall: boolean) => { at: V; dist: number; fov: number }; tick?: (s: { time: number; pass: number; w: number; h: number; mirror: boolean; to: string; t: number }) => void; dispose: () => void };

type Look = { seg: Mesh | null; tri: Mesh | null; tex: Texture[]; u: { uShow: { value: number }; uLeave: { value: number } } };
const CHANGE = 3.1; // 모습이 바뀌는 데 걸리는 시간(초)
const ease = (x: number) => x * x * (3 - 2 * x), lerp = (a: number, b: number, t: number) => a + (b - a) * t;

export class Stage {
  gl: WebGLRenderer; cam = new PerspectiveCamera(40, 1, 0.1, 220); private mirror = new PerspectiveCamera(); private hub = new Vector4(); private flip = new Matrix4().makeScale(1, -1, 1);
  private world = new Scene(); private flat = new Scene(); private lens = new PerspectiveCamera(); private quad: Mesh;
  u = {
    uTime: { value: 0 }, uDpr: { value: 1 }, uFocus: { value: 12 }, uDof: { value: 3 }, uFog: { value: 0.02 }, uGain: { value: 1 }, uRes: { value: new Vector2(1, 1) },
    uDeep: { value: new Vector3() }, uPale: { value: new Vector3() }, uWarm: { value: new Vector3() }, uOrbit: { value: new Vector2() },
    uHaze: { value: new Vector3() }, uNight: { value: new Vector3() },
  };
  private ground: Mesh; private gu; private dots: Points | null = null; private du;
  private looks = new Map<string, Look>(); private set = new Map<string, Look & { dots: Points }>();
  private main: WebGLRenderTarget; private refl: WebGLRenderTarget; private downs: WebGLRenderTarget[] = []; private ups: WebGLRenderTarget[] = [];
  private mats: Record<"down" | "up" | "last", ShaderMaterial>;
  private from: string | null = null; to: string | null = null; private t = 1; private next: string | null = null;
  private w = 1; private h = 1; private dpr = 1; private frame = 0; private last = 0; private clock = 6; private slow: number[] = []; private late = 0;
  /** 손으로 돌린 각도와 마우스가 있는 자리 */
  drag = { x: 0, y: 0 }; mouse = { x: 0, y: 0 }; private soft = { x: 0, y: 0, mx: 0, my: 0 };
  onShow: (id: string) => void = () => {};
  /** 그래픽카드가 없는 기기처럼 도저히 못 그릴 때(초당 8장 아래로 3초) */
  onSlow: () => void = () => {};
  /** 멈춤 단추를 누른 상태. 형상의 움직임만 서고, 손으로 돌리는 것은 그대로 된다 */
  held = false;
  frozen: number | null = null; fps = 0;
  /** 아치 속으로 들어간 정도 0~1 */
  pass = 0; private extra: Extra | null = null;

  constructor(private canvas: HTMLCanvasElement, private plans: Record<string, Plan>, private small: boolean, private still: boolean, private count: number) {
    this.gl = new WebGLRenderer({ canvas, antialias: false, alpha: false, depth: false, stencil: false, powerPreference: "high-performance", failIfMajorPerformanceCaveat: true });
    this.gl.autoClear = false; this.gl.info.autoReset = true;
    const rt = (o: object = {}) => new WebGLRenderTarget(2, 2, { type: HalfFloatType, format: RGBAFormat, minFilter: LinearFilter, magFilter: LinearFilter, depthBuffer: false, ...o });
    this.main = rt({ depthBuffer: true, samples: small ? 0 : 4 });
    this.refl = rt({ depthBuffer: true, generateMipmaps: true, minFilter: LinearMipmapLinearFilter });
    for (let i = 0; i < 6; i++) { this.downs.push(rt()); this.ups.push(rt()); }
    this.world.matrixWorldAutoUpdate = false; this.mirror.matrixAutoUpdate = false; this.mirror.matrixWorldAutoUpdate = false;

    const sky = new Mesh(new SphereGeometry(150, 32, 20), new ShaderMaterial({ vertexShader: SKY_V, fragmentShader: SKY_F, uniforms: this.u, side: BackSide, depthWrite: false, depthTest: false }));
    sky.renderOrder = 0; this.gu = { ...this.u, tRefl: { value: this.refl.texture }, uWater: { value: 0 }, uSplash: { value: 0 }, uTaps: { value: small ? 5 : 9 } };
    const plane = new PlaneGeometry(400, 400, 1, 1).rotateX(-Math.PI / 2);
    this.ground = new Mesh(plane, new ShaderMaterial({ vertexShader: FLOOR_V, fragmentShader: FLOOR_F, uniforms: this.gu }));
    this.ground.renderOrder = 1;
    for (const m of [sky, this.ground]) { m.frustumCulled = false; this.world.add(m); }
    this.du = { ...this.u, uHub: { value: this.hub }, uMix: { value: 1 }, uDot: { value: 1 }, tP0: { value: null as Texture | null }, tC0: { value: null as Texture | null }, tN0: { value: null as Texture | null }, tP1: { value: null as Texture | null }, tC1: { value: null as Texture | null }, tN1: { value: null as Texture | null } };

    const flat = (f: string, uniforms: ShaderMaterial["uniforms"]) => new ShaderMaterial({ vertexShader: QUAD_V, fragmentShader: f, uniforms, depthTest: false, depthWrite: false });
    this.mats = {
      down: flat(DOWN_F, { tMap: { value: null }, uStep: { value: new Vector2() }, uFirst: { value: 0 } }),
      up: flat(UP_F, { tMap: { value: null }, tAdd: { value: null }, uStep: { value: new Vector2() }, uKeep: { value: 0.8 } }),
      last: flat(LAST_F, { tMap: { value: this.main.texture }, tGlow: { value: null }, uTime: this.u.uTime, uGlow: { value: 0.2 }, uRes: this.u.uRes }),
    };
    this.quad = new Mesh(new PlaneGeometry(2, 2), this.mats.last); this.quad.frustumCulled = false; this.flat.add(this.quad);
  }

  /** 셰이더를 뒤에서 미리 준비한다. 이것 없이 바로 그리면 첫 장에서 화면이 1초쯤 멈춘다 */
  async warm() {
    const g = this.gl, { down, up, last } = this.mats, jobs: Promise<unknown>[] = [];
    g.setRenderTarget(this.main); jobs.push(g.compileAsync(this.world, this.cam));
    g.setRenderTarget(this.downs[0]); for (const m of [down, up]) { this.quad.material = m; jobs.push(g.compileAsync(this.flat, this.lens)); }
    g.setRenderTarget(null); this.quad.material = last; jobs.push(g.compileAsync(this.flat, this.lens));
    await Promise.all(jobs); this.hot = true; if (this.still) this.draw(0);
  }
  private hot = false;
  /** 따로 짠 물건을 세운다 */
  stand(x: Extra) { this.extra = x; this.world.add(x.group); x.group.updateMatrixWorld(true); }
  /** 배경인가: 장면(plans)에 없는 이름은 배경이다 */
  private back(id: string) { return !(id in this.plans); }

  private tex(d: Float32Array | Uint8Array, n: number) {
    const h = Math.max(1, Math.ceil(n / 256)), T = d instanceof Float32Array, full = T ? new Float32Array(256 * h * 4) : new Uint8Array(256 * h * 4); full.set(d.subarray(0, 256 * h * 4) as never);
    const t = new DataTexture(full, 256, h, RGBAFormat, T ? FloatType : UnsignedByteType); t.needsUpdate = true; this.gl.initTexture(t); return t;
  }
  private points(n: number, uniforms: ShaderMaterial["uniforms"]) {
    const g = new BufferGeometry(), seed = new Float32Array(n * 4).map(() => Math.random());
    g.setAttribute("seed", new BufferAttribute(seed, 4)); g.setDrawRange(0, n);
    const p = new Points(g, new ShaderMaterial({ vertexShader: DOT_V, fragmentShader: DOT_F, uniforms, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, transparent: true, depthWrite: false }));
    p.frustumCulled = false; p.renderOrder = 5; return p;
  }

  /** 작업자가 만든 형상을 그림판에 올린다 */
  add({ id, pack: k }: Made) {
    const u = { ...this.u, uShow: { value: 0 }, uLeave: { value: 0 } };
    let seg: Mesh | null = null, tri: Mesh | null = null;
    if (k.segs) {
      const g = new InstancedBufferGeometry();
      g.setAttribute("position", new BufferAttribute(new Float32Array(12), 3)); g.setAttribute("corner", new BufferAttribute(new Float32Array([0, -1, 1, -1, 1, 1, 0, 1]), 2)); g.setIndex([0, 1, 2, 0, 2, 3]);
      g.setAttribute("iA", new InstancedBufferAttribute(k.segA, 4)); g.setAttribute("iB", new InstancedBufferAttribute(k.segB, 4)); g.setAttribute("iN", new InstancedBufferAttribute(k.segN, 4, false));
      g.setAttribute("iC", new InstancedBufferAttribute(k.segC, 4, true)); g.setAttribute("iF", new InstancedBufferAttribute(k.segF, 4, false)); g.instanceCount = k.segs;
      seg = new Mesh(g, new ShaderMaterial({ vertexShader: SEG_V, fragmentShader: SEG_F, uniforms: u, side: DoubleSide, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneFactor, transparent: true, depthWrite: false }));
      seg.frustumCulled = false; seg.renderOrder = 4; seg.visible = false; this.world.add(seg);
    }
    if (k.tris) {
      const g = new BufferGeometry();
      g.setAttribute("position", new BufferAttribute(k.triP, 3)); g.setAttribute("normal", new BufferAttribute(k.triN, 3)); g.setAttribute("iT", new BufferAttribute(k.triC, 4));
      tri = new Mesh(g, new ShaderMaterial({ vertexShader: TRI_V, fragmentShader: TRI_F, uniforms: u, side: DoubleSide, transparent: true, blending: CustomBlending, blendEquation: AddEquation, blendSrc: OneFactor, blendDst: OneMinusSrcAlphaFactor, polygonOffset: true, polygonOffsetFactor: 1, polygonOffsetUnits: 2 }));
      tri.frustumCulled = false; tri.renderOrder = this.back(id) ? 2 : 3; tri.visible = false; this.world.add(tri);
    }
    const tex = [this.tex(k.dotP, k.dots), this.tex(k.dotC, k.dots), this.tex(k.dotN, k.dots)], look: Look = { seg, tri, tex, u };
    if (this.back(id)) {
      const dots = this.points(k.dots, { ...this.u, uHub: { value: this.hub }, uMix: { value: 1 }, uDot: { value: 1 }, tP0: { value: tex[0] }, tC0: { value: tex[1] }, tN0: { value: tex[2] }, tP1: { value: tex[0] }, tC1: { value: tex[1] }, tN1: { value: tex[2] } });
      dots.visible = false; this.world.add(dots); this.set.set(id, { ...look, dots });
    } else {
      this.looks.set(id, look);
      if (!this.dots) { this.dots = this.points(this.count, this.du); this.world.add(this.dots); }
      if (!this.to) this.first(id); else if (this.next === id) { const n = this.next; this.next = null; this.go(n); }
    }
    if (this.still) this.draw(0);
  }
  has(id: string) { return this.looks.has(id); }
  private bind(a: Look, b: Look) { [this.du.tP0, this.du.tC0, this.du.tN0].forEach((s, i) => { s.value = a.tex[i]; }); [this.du.tP1, this.du.tC1, this.du.tN1].forEach((s, i) => { s.value = b.tex[i]; }); }
  private first(id: string) { const l = this.looks.get(id)!; this.from = this.to = id; this.t = 1; this.bind(l, l); this.onShow(id); }
  go(id: string) {
    if (id === this.to && !this.next) return;
    if (!this.looks.has(id) || (this.t < 1 && !this.still)) { this.next = id; return; }
    this.next = null; this.from = this.to; this.to = id; this.t = this.still ? 1 : 0;
    this.bind(this.looks.get(this.from ?? id)!, this.looks.get(id)!); this.onShow(id); if (this.still) this.draw(0);
  }

  /** 저절로 돌지 않는 상태(움직임 줄이기)에서 손으로 돌렸을 때 한 번 다시 그린다 */
  nudge() { if (this.still) this.draw(0); }

  size(w: number, h: number) {
    this.w = w; this.h = h; const cap = this.small ? 1.6 : 1.75;
    if (!this.frame) this.dpr = Math.min(devicePixelRatio || 1, cap);
    this.fit(); if (this.still || !this.running) this.draw(0);
  }
  private fit() {
    const W = Math.max(2, Math.round(this.w * this.dpr)), H = Math.max(2, Math.round(this.h * this.dpr));
    this.gl.setPixelRatio(1); this.gl.setSize(W, H, false); this.main.setSize(W, H); this.refl.setSize(W >> 1, H >> 1);
    this.downs.forEach((d, i) => { const k = 2 ** (i + 1), a = Math.max(2, Math.round(W / k)), b = Math.max(2, Math.round(H / k)); d.setSize(a, b); this.ups[i].setSize(a, b); });
    this.u.uRes.value.set(W, H); this.cam.aspect = W / H;
  }

  private aim(k: number) {
    const tall = this.w / this.h < 0.85, L = (id: string) => this.plans[id][tall ? "tall" : "wide"], a = L(this.from!), b = L(this.to!);
    const mid = tall ? 0 : Math.min(1, Math.max(0, (1.5 - this.w / this.h) / 0.65)); // 태블릿처럼 정사각에 가까운 화면: 물러나서 가운데로
    const m = (x: number, y: number) => lerp(x, y, k), s = this.soft, T = this.u.uTime.value, X = (p: Pose) => p.within?.(this.w, this.h) ?? p.shift[0];
    let az = m(a.az, b.az) + s.x + s.mx * 0.09 + Math.sin(T * 0.16) * 0.055, el = Math.min(1.2, Math.max(0.045, m(a.el, b.el) + s.y + s.my * 0.035 + Math.sin(T * 0.21 + 1) * 0.012)), dist = m(a.dist, b.dist) * (1 + mid * 0.42) + Math.sin(k * Math.PI) * 2.2;
    let at = [0, 1, 2].map((i) => m(a.at[i], b.at[i])), sx = m(X(a), X(b)) * (1 - mid * 0.75), sy = m(a.shift[1], b.shift[1]) + mid * 0.24, fov = m(a.fov, b.fov); const c = this.cam;
    this.hub.set(at[0], at[1], at[2], tall ? 3.4 : 3.9);
    const end = this.pass > 0 ? this.extra?.through?.(tall) : undefined;
    if (end) { const q = ease(this.pass); az *= 1 - q; el *= 1 - q; at = at.map((x, i) => lerp(x, end.at[i], Math.min(1, q * 1.25))); dist *= (end.dist / dist) ** q; sx *= 1 - q; sy *= 1 - q; fov = lerp(fov, end.fov, q); }
    c.position.set(at[0] + Math.sin(az) * Math.cos(el) * dist, Math.max(0.35, at[1] + Math.sin(el) * dist), at[2] + Math.cos(az) * Math.cos(el) * dist);
    c.lookAt(at[0], at[1], at[2]); c.fov = fov; c.updateProjectionMatrix();
    c.projectionMatrix.elements[8] = -sx; c.projectionMatrix.elements[9] = -sy;
    c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); c.updateMatrixWorld();
    const r = this.mirror; r.projectionMatrix.copy(c.projectionMatrix); r.projectionMatrixInverse.copy(c.projectionMatrixInverse);
    r.matrixWorldInverse.multiplyMatrices(c.matrixWorldInverse, this.flip); r.matrixWorld.copy(r.matrixWorldInverse).invert(); r.near = c.near; r.far = c.far;
    this.u.uFocus.value = dist * m(a.focus ?? 1, b.focus ?? 1); this.u.uDof.value = m(a.dof, b.dof);
  }
  private paint(k: number) {
    const a = this.plans[this.from!], b = this.plans[this.to!], v = (n: "deep" | "pale" | "warm" | "haze" | "night", u: { value: Vector3 }) => u.value.set(lerp(a[n][0], b[n][0], k), lerp(a[n][1], b[n][1], k), lerp(a[n][2], b[n][2], k));
    v("deep", this.u.uDeep); v("pale", this.u.uPale); v("warm", this.u.uWarm); v("haze", this.u.uHaze); v("night", this.u.uNight);
    this.u.uGain.value = lerp(a.gain, b.gain, k); this.u.uFog.value = lerp(a.fog, b.fog, k); this.mats.last.uniforms.uGlow.value = lerp(a.glow, b.glow, k);
    this.gu.uWater.value = lerp(a.water ?? 0, b.water ?? 0, k); const o = b.orbit ?? a.orbit; if (o) this.u.uOrbit.value.set(o[0], o[1]);
  }

  draw(dt: number) {
    if (!this.hot || !this.to || this.w < 2) return;
    if (this.frozen === null) { if (!this.held || this.t < 1) this.clock += dt; } else this.clock = this.frozen;
    this.u.uTime.value = this.still ? 6 : this.clock;
    if (this.t < 1) { this.t = Math.min(1, this.t + (dt / CHANGE) * (this.next ? 2.4 : 1)); }
    else if (this.next && this.looks.has(this.next)) { const n = this.next; this.next = null; this.go(n); }
    const s = this.soft, q = this.still || this.frozen !== null ? 1 : 1 - Math.exp(-dt * 5);
    s.x += (this.drag.x - s.x) * q; s.y += (this.drag.y - s.y) * q; s.mx += (this.mouse.x - s.mx) * q * 0.5; s.my += (this.mouse.y - s.my) * q * 0.5;
    const t = this.t, k = ease(Math.min(1, Math.max(0, (t - 0.12) / 0.76)));
    this.aim(k); this.paint(k); this.du.uMix.value = t; this.gu.uSplash.value = Math.sin(Math.min(1, t * 1.15) * Math.PI) * 0.55 * +(t < 1);
    this.u.uDpr.value = this.dpr;
    for (const [id, l] of this.looks) {
      const on = id === this.to, off = id === this.from && t < 1 && !on;
      l.u.uShow.value = on ? Math.min(1, Math.max(0, (t - 0.42) / 0.58)) : 1; l.u.uLeave.value = off ? Math.min(1, t / 0.42) : 0;
      const see = on ? t > 0.42 : off && t < 0.42; if (l.seg) l.seg.visible = see; if (l.tri) l.tri.visible = see;
    }
    const wa = this.plans[this.from!].set, wb = this.plans[this.to!].set;
    for (const [id, l] of this.set) {
      const v = wb === id ? (wa === id ? 1 : Math.max(0, (k - 0.5) * 2)) : wa === id ? Math.max(0, 1 - k * 2) : 0;
      l.u.uShow.value = v; l.u.uLeave.value = 0; if (l.seg) l.seg.visible = v > 0; if (l.tri) l.tri.visible = v > 0; l.dots.visible = v > 0.35;
    }
    this.compose();
  }
  private compose() {
    const g = this.gl, res = this.u.uRes.value, W = res.x, H = res.y;
    // 거꾸로 된 세상을 먼저 그려 바닥에 비출 그림을 만든다
    this.ground.visible = false; res.set(W >> 1, H >> 1); this.u.uDpr.value = this.dpr / 2; const grain = this.dots?.geometry.drawRange.count ?? 0; if (this.dots && this.small) this.dots.geometry.setDrawRange(0, grain >> 1);
    this.tick(W >> 1, H >> 1, true); g.setRenderTarget(this.refl); g.clear(); g.render(this.world, this.mirror); this.tick(W, H, false);
    this.ground.visible = true; res.set(W, H); this.u.uDpr.value = this.dpr; if (this.dots) this.dots.geometry.setDrawRange(0, grain);
    g.setRenderTarget(this.main); g.clear(); g.render(this.world, this.cam);
    // 번지는 빛: 줄여 가며 흐리고 다시 키워 더한다
    const { down, up, last } = this.mats; let src: Texture = this.main.texture, sw = W, sh = H;
    this.quad.material = down;
    this.downs.forEach((d, i) => { down.uniforms.tMap.value = src; down.uniforms.uStep.value.set(1 / sw, 1 / sh); down.uniforms.uFirst.value = i ? 0 : 1; g.setRenderTarget(d); g.render(this.flat, this.lens); src = d.texture; sw = d.width; sh = d.height; });
    this.quad.material = up;
    for (let i = this.downs.length - 2; i >= 0; i--) { up.uniforms.tMap.value = src; up.uniforms.tAdd.value = this.downs[i].texture; up.uniforms.uStep.value.set(1 / sw, 1 / sh); g.setRenderTarget(this.ups[i]); g.render(this.flat, this.lens); src = this.ups[i].texture; sw = this.ups[i].width; sh = this.ups[i].height; }
    last.uniforms.tGlow.value = src; this.quad.material = last; g.setRenderTarget(null); g.render(this.flat, this.lens);
  }

  private tick(w: number, h: number, mirror: boolean) { this.extra?.tick?.({ time: this.u.uTime.value, pass: this.pass, w, h, mirror, to: this.to!, t: this.t }); }

  running = false;
  play() { if (this.running || this.still) return; this.running = true; this.last = performance.now(); this.slow = []; this.late = 0; const loop = (now: number) => { if (!this.running) return; this.frame = requestAnimationFrame(loop); const gap = (now - this.last) / 1000, d = Math.min(0.1, gap); this.last = now; this.late = Math.max(0, this.late + (gap > 0.125 ? Math.min(1.5, gap) : -gap)); if (this.late > 3) return this.onSlow(); this.watch(d); this.draw(d); }; this.frame = requestAnimationFrame(loop); }
  stop() { this.running = false; cancelAnimationFrame(this.frame); }
  /** 느린 기기에서는 화소와 점을 덜어 부드러움을 지킨다 */
  private watch(d: number) {
    this.slow.push(d); if (this.slow.length < 45) return;
    const mid = this.slow.toSorted((a, b) => a - b)[22]; this.fps = 1 / mid; this.slow = [];
    if (mid > (this.small ? 0.03 : 0.021) && this.frozen === null) {
      if (this.dpr > (this.small ? 0.9 : 0.75)) { this.dpr = Math.max(this.small ? 0.9 : 0.75, this.dpr * 0.84); this.fit(); }
      else if (this.dots && this.dots.geometry.drawRange.count > 12000) this.dots.geometry.setDrawRange(0, Math.round(this.dots.geometry.drawRange.count * 0.75));
    }
  }
  get state() { return { dpr: +this.dpr.toFixed(2), dots: this.dots?.geometry.drawRange.count ?? 0, fps: Math.round(this.fps), t: this.t, to: this.to }; }
  dispose() {
    this.stop(); this.extra?.dispose(); this.world.traverse((o) => { const m = o as Mesh; m.geometry?.dispose(); (m.material as ShaderMaterial | undefined)?.dispose?.(); });
    for (const l of [...this.looks.values(), ...this.set.values()]) l.tex.forEach((t) => t.dispose());
    for (const r of [this.main, this.refl, ...this.downs, ...this.ups]) r.dispose(); this.quad.geometry.dispose(); Object.values(this.mats).forEach((m) => m.dispose()); this.gl.dispose();
  }
}
