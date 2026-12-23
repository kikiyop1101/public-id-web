/* 노란발자국 캠페인 미니게임 — ㈜퍼블릭아이디
   놀이 규칙·이야기·화면. 3D 모양은 전부 코드로 만든다(kit 부품 · chars 사람 · friends 퍼이와 친구들 · moves 몸짓 · world 거리 · light 빛).
   제품 그림만 자사 원본에서 가져온다(assets/foot-a·band-a·bollard-a.webp, 만드는 법 = tools/make_product_tex.py).
   사실 문구 근거: BRAND_CONSTANTS(성적서 원장 H — 미끄럼 FITI 72 BPN·MPI R10, GD·사회적기업), 효과근거 은행 §7, 홈페이지 /subscribe. */
import * as THREE from './three.min.js';
import { TAU, V, M, lerp, clamp, smooth, rnd, angDiff, COARSE, CALM, seeded, weave, limb, patch, Mold, CLAY, uTime, mesh, setAniso, canvasTex, flat, decalMat, printed, softDot, FONT } from './kit.js';
import { makeChar, makeTool, sculpt, CHAR_KEYS } from './chars.js';
import { Rig } from './moves.js';
import { lights } from './light.js';
import { SW, ROAD, BAND_Z, YEL, T, props, cars, buildTextures, buildWorld, buildFarSet, carsUpdate, streetUpdate, signal } from './world.js';

// ---------- 도구 ----------
const $ = (s) => document.querySelector(s);

// ---------- 렌더러·장면 ----------
let renderer;
try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' }); } catch (e) { document.body.classList.add('no3d'); throw e; } // 3D가 안 되는 기기는 완성 그림을 보여 준다
const DPR = Math.min(devicePixelRatio, COARSE ? 1.6 : 2);
renderer.setPixelRatio(DPR);
renderer.setSize(innerWidth, innerHeight);
renderer.toneMapping = THREE.NeutralToneMapping;
renderer.shadowMap.enabled = true;
renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.debug.checkShaderErrors = false;
setAniso(Math.min(8, renderer.capabilities.getMaxAnisotropy()));
const canvas = renderer.domElement;
canvas.id = 'scene';
canvas.tabIndex = 0;
canvas.setAttribute('role', 'application'); // aria-label이 읽히려면 역할이 필요하다(2026-11-04 접근성)
canvas.setAttribute('aria-label', '캠페인 장면 — 누르면 그곳으로 걸어가고, 반짝이는 곳을 누르면 일해요');
$('#app').prepend(canvas);

const scene = new THREE.Scene();
const SKY = canvasTex(4, 512, (g, w, h) => { const a = g.createLinearGradient(0, 0, 0, h); a.addColorStop(0, '#8fd0ea'); a.addColorStop(0.45, '#c5e8f1'); a.addColorStop(0.75, '#e6f5f5'); a.addColorStop(1, '#eef7f3'); g.fillStyle = a; g.fillRect(0, 0, w, h); });
scene.background = SKY;
scene.fog = new THREE.Fog('#d3edf3', 30, 74);
const camera = new THREE.PerspectiveCamera(40, innerWidth / innerHeight, 0.3, 120);
const light = lights(scene);
const INVIS = new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false });
const boxGeo = new THREE.BoxGeometry(1, 1, 1);

// ---------- 소리(파일 없이 코드로) ----------
const Sound = {
  ctx: null, muted: false,
  ensure() {
    if (this.ctx) { if (this.ctx.state === 'suspended') this.ctx.resume(); return; }
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return;
    this.ctx = new AC();
    this.out = this.ctx.createGain();
    this.out.gain.value = 0.55;
    this.out.connect(this.ctx.destination);
    const b = this.ctx.createBuffer(1, this.ctx.sampleRate, this.ctx.sampleRate);
    const d = b.getChannelData(0);
    for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
    this.nb = b;
  },
  env(node, a, peak, dur) {
    const t = this.ctx.currentTime, g = this.ctx.createGain();
    g.gain.setValueAtTime(0.0001, t);
    g.gain.exponentialRampToValueAtTime(peak, t + a);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    node.connect(g); g.connect(this.out);
  },
  noise(dur, type, f0, f1, peak, a = 0.004) {
    const c = this.ctx, t = c.currentTime, s = c.createBufferSource(), f = c.createBiquadFilter();
    s.buffer = this.nb; f.type = type; f.Q.value = 0.8;
    f.frequency.setValueAtTime(f0, t);
    if (f1) f.frequency.exponentialRampToValueAtTime(f1, t + dur);
    s.connect(f); this.env(f, a, peak, dur);
    s.start(t, Math.random() * 0.5); s.stop(t + dur + 0.05);
  },
  tone(freq, dur, type = 'sine', peak = 0.2, a = 0.004, slide) {
    const c = this.ctx, t = c.currentTime, o = c.createOscillator();
    o.type = type; o.frequency.setValueAtTime(freq, t);
    if (slide) o.frequency.exponentialRampToValueAtTime(slide, t + dur);
    this.env(o, a, peak, dur);
    o.start(t); o.stop(t + dur + 0.05);
    return o;
  },
  play(name) {
    if (this.muted) return;
    this.ensure();
    if (!this.ctx) return;
    const later = (ms, f) => setTimeout(() => { if (!this.muted) f(); }, ms);
    switch (name) {
      case 'tak': this.tone(185, 0.11, 'sine', 0.55, 0.002, 70); this.noise(0.05, 'bandpass', 1900, 0, 0.32, 0.001); break;
      case 'sweep': this.noise(0.26, 'bandpass', 2800, 900, 0.16, 0.06); break;
      case 'peel': this.noise(0.34, 'highpass', 1400, 5200, 0.14, 0.03); break;
      case 'wrap': this.noise(0.22, 'bandpass', 1200, 700, 0.13, 0.03); break;
      case 'pick': this.noise(0.12, 'highpass', 2600, 4000, 0.12, 0.005); break;
      case 'done': this.tone(660, 0.14, 'triangle', 0.2); later(110, () => this.tone(990, 0.22, 'triangle', 0.18)); break;
      case 'join': [523, 659, 784].forEach((f, i) => later(i * 95, () => this.tone(f, 0.16, 'triangle', 0.16))); break;
      case 'card': this.tone(784, 0.1, 'sine', 0.11); later(90, () => this.tone(1175, 0.16, 'sine', 0.11)); break;
      case 'beep': this.tone(988, 0.09, 'square', 0.05); break;
      case 'shutter': this.noise(0.05, 'highpass', 3000, 0, 0.4, 0.001); later(80, () => this.noise(0.07, 'highpass', 2000, 0, 0.3, 0.001)); break;
      case 'whistle': {
        const o = this.tone(2650, 0.75, 'sine', 0.13, 0.02);
        const l = this.ctx.createOscillator(), lg = this.ctx.createGain();
        l.frequency.value = 26; lg.gain.value = 140; l.connect(lg); lg.connect(o.frequency);
        l.start(); l.stop(this.ctx.currentTime + 0.8);
        break;
      }
      case 'fanfare': [523, 659, 784, 1046].forEach((f, i) => later(i * 120, () => this.tone(f, 0.28, 'triangle', 0.16))); break;
    }
  },
};

// ---------- 등장인물 ----------
const FRIEND_DEFS = {
  pui: { name: '퍼이', role: '안내' },
  boksil: { name: '복실', role: '현장 시공', line: '현장 시공 담당 복실이에요. 같이 해요!' },
  mongsil: { name: '몽실', role: '직물시트', line: '직물시트 담당 몽실이에요. 꼼꼼하게 붙여요!' },
  hodam: { name: '호담', role: '스쿨존 지킴이', line: '스쿨존 지킴이 호담 출동!' },
  miri: { name: '미리', role: '안전점검', line: '안전점검 담당 미리예요. 잘 붙었나 볼게요!' },
  paka: { name: '파카', role: '배송', line: '직물시트 배송 왔어요~' },
  nabi: { name: '나비', role: '디자인 시안', line: '디자인 시안 담당 나비예요!' },
  raon: { name: '라온', role: '영업', line: '영업 담당 라온이에요. 다음 동네도 같이 가요!' },
  yeoul: { name: '여울', role: '기획', line: '기획 담당 여울이에요. 계획대로 착착!' },
  tori: { name: '토리', role: 'SNS·사진', line: 'SNS 담당 토리예요. 기념사진 찍을게요!' },
};
const ROLES = {
  student: { label: '학생', desc: '우리 학교 앞을 지켜요', team: ['teacher', 'studentG', 'studentB'], teamName: '우리초등학교 학생들과 함께' },
  teacher: { label: '선생님', desc: '아이들과 함께해요', team: ['studentG', 'student', 'studentB'], teamName: '우리초등학교 선생님·학생들과 함께' },
  company: { label: '기업 봉사자', desc: '임직원 봉사로 함께해요', team: ['companyW', 'company', 'studentG'], teamName: '기업 임직원 봉사단과 함께' },
  resident: { label: '동네 주민', desc: '우리 동네를 지켜요', team: ['elder', 'resident', 'studentB'], teamName: '우리 동네 주민들과 함께' },
};

const agents = [];
const labelsEl = $('#labels'), toastBox = $('#toasts');
const spots = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map: softDot(), transparent: true, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -3, polygonOffsetUnits: -3 }), 24); // 발밑 그늘
spots.frustumCulled = false; spots.renderOrder = 2; scene.add(spots);
class Agent {
  constructor(ch, o) {
    this.ch = ch; this.g = ch.group; this.name = o.name; this.role = o.role || '';
    this.speed = o.speed || 2.3; this.isPlayer = !!o.player; this.helper = !!o.helper;
    this.rate = o.rate || rnd(1.5, 1.9);
    this.dest = null; this.task = null; this.queue = 0; this.cool = 0; this.timer = rnd(0.5, 1.5);
    this.strokeT = -1; this.strokeKind = null; this.yaw = o.yaw || 0; this.toolName = null; this.sp = 0;
    this.cheer = 0; this.headYaw = 0; this.handsUp = 0; this.joined = o.joined !== false;
    this.rig = new Rig(ch);
    this.g.position.set(o.x, SW, o.z); this.g.rotation.y = this.yaw;
    scene.add(this.g); agents.push(this);
    if (this.isPlayer) { // 앞사람에게 가려도 내 캐릭터가 청록 그림자로 비친다
      const m = ch.mesh, vm = new THREE.MeshBasicMaterial({ color: '#6fe6f8', depthFunc: 6, depthWrite: false, toneMapped: false }); // 6 = GreaterDepth(다른 것 뒤에 있을 때만 그린다)
      vm.onBeforeCompile = (c) => { c.fragmentShader = c.fragmentShader.replace('void main() {', 'void main() {\n if (mod(floor(gl_FragCoord.x) + floor(gl_FragCoord.y), 2.) < 1.) discard;'); }; // 촘촘한 점으로 비쳐 겹친 팔다리도 한 겹으로 보인다
      const s = new THREE.SkinnedMesh(m.geometry, vm);
      s.bind(m.skeleton, m.bindMatrix); s.boundingSphere = m.boundingSphere; s.renderOrder = 1; m.renderOrder = 2; m.add(s); this.veil = s;
    }
    this.tag = document.createElement('div'); this.tag.className = 'tag' + (this.isPlayer ? ' me' : '');
    this.tag.textContent = this.isPlayer ? '나' : (o.tag || this.name);
    this.tagAlways = !!o.tagAlways || this.isPlayer; this.tagUntil = 0;
    labelsEl.appendChild(this.tag);
  }
  goTo(p, cb) { this.dest = V(p.x, 0, p.z); this.onArrive = cb || null; }
  setTool(n) {
    if (this.toolName === n) return;
    this.toolName = n;
    if (this.tool) this.ch.hand.remove(this.tool);
    this.tool = n ? makeTool(n) : null;
    if (this.tool) { if (n === 'broom' && this.ch.kind !== 'human') this.tool.scale.setScalar(0.75); if (this.isPlayer) this.tool.renderOrder = 3; this.ch.hand.add(this.tool); }
  }
  stroke() { // 한 번 일하기(애니메이션 → 타격 순간 task.hit)
    if (!this.task || this.strokeT >= 0) return false;
    this.strokeKind = this.task.anim(); this.strokeT = 0; this.hitDone = false;
    return true;
  }
  update(dt) {
    const p = this.g.position; let moving = false, v = 0;
    if (this.dest) {
      const dx = this.dest.x - p.x, dz = this.dest.z - p.z, d = Math.hypot(dx, dz);
      if (d > 0.04) {
        this.sp = lerp(this.sp, this.speed * (d < 0.35 && this.onArrive ? 0.6 : 1), Math.min(1, dt * 9)); // 천천히 떼고 다가가며 늦춘다
        const st = Math.min(d, Math.max(this.sp, this.speed * 0.3) * dt);
        p.x += (dx / d) * st; p.z += (dz / d) * st; v = st / Math.max(dt, 0.001);
        this.yaw += angDiff(this.yaw, Math.atan2(dx, dz)) * Math.min(1, dt * 12);
        moving = true;
      } else { this.dest = null; const f = this.onArrive; this.onArrive = null; if (f) f(); }
    }
    if (!moving) { this.sp *= 0.8; if (this.faceYaw !== undefined) this.yaw += angDiff(this.yaw, this.faceYaw) * Math.min(1, dt * 8); }
    this.g.rotation.y = this.yaw;
    const gy = p.z > -ROAD - 0.02 && p.z < ROAD + 0.02 ? 0 : SW;
    p.y = lerp(p.y, gy, Math.min(1, dt * 14));
    // 일하는 동작
    const working = !moving && this.task && this.standing;
    if (this.strokeT >= 0) {
      this.strokeT += dt / 0.4;
      if (!this.hitDone && this.strokeT >= (this.strokeKind === 'hammer' ? 0.62 : 0.5)) { this.hitDone = true; if (this.strokeKind === 'hammer') this.rig.kick = 1; if (this.task) this.task.hit(this); }
      if (this.strokeT >= 1) this.strokeT = -1;
    }
    const w = working || this.strokeT >= 0 ? this.work || (this.work = {}) : null;
    if (w) { w.t = this.strokeT; w.kind = this.strokeT >= 0 ? this.strokeKind : this.task ? this.task.anim() : 'idle'; if (this.task) { w.crouch = this.task.crouch; w.h = this.task.handH; } }
    this.rig.update(dt, { speed: moving ? v : 0, work: moving ? null : w, handsUp: this.handsUp, cheer: this.cheer, headYaw: this.headYaw });
  }
}
const _im = new THREE.Matrix4();
function spotsUpdate() {
  let i = 0;
  for (const a of agents) { const p = a.g.position, s = a.ch.kind === 'human' ? (a.ch.kid ? 0.62 : 0.66) : 0.82, j = a.ch.mesh.position.y; if (i < 24) spots.setMatrixAt(i++, _im.makeScale(s * (1 - j * 0.9), 1, s * 0.92 * (1 - j * 0.9)).setPosition(p.x, p.y + 0.006, p.z)); }
  spots.count = i; spots.instanceMatrix.needsUpdate = true;
}

// ---------- 일감 ----------
const tasks = [];
const picks = [];
class Task {
  constructor(o) { Object.assign(this, o); this.n = 0; this.done = false; this.workers = new Set(); tasks.push(this); }
  get avail() { return !this.done && this.unlocked(); }
  stand(i) { // 옆에 서서 일이 가려지지 않게 한다
    const [x, z] = (this.sides || [[0, this.standZ], [-0.46, this.standZ], [0.46, this.standZ]])[i % 3];
    return V(this.pos.x + x, 0, Math.max(this.pos.z + z, ROAD + 0.5));
  }
  hit(by) {
    if (this.done) return;
    this.n++;
    this.onHit(this.n, by);
    if (this.n >= this.need) { this.done = true; this.workers.forEach((a) => { if (a.task === this) { a.task = null; a.standing = false; } }); this.workers.clear(); this.onDone(by); cheerAround(this.pos, by); }
  }
  addPick(m) { m.userData.task = this; picks.push(m); }
}

// ---------- 조각(흙먼지·반짝이·색종이) — 두 덩어리로 한 번에 그린다 ----------
const N_PART = COARSE ? 140 : 240;
const partMat = () => new THREE.MeshBasicMaterial({ side: THREE.DoubleSide });
const pools = { puff: new THREE.InstancedMesh(new THREE.IcosahedronGeometry(1, 1), partMat(), N_PART), paper: new THREE.InstancedMesh(new THREE.PlaneGeometry(1.5, 1), partMat(), N_PART) };
const parts = { puff: [], paper: [] };
const _c = new THREE.Color();
for (const k in pools) { const m = pools[k]; for (let i = 0; i < N_PART; i++) m.setColorAt(i, _c.set('#ffffff')); m.count = 0; m.frustumCulled = false; m.renderOrder = 4; scene.add(m); }
function burst(pos, colors, n, o = {}) {
  const k = o.kind || 'puff', list = parts[k], cs = Array.isArray(colors) ? colors : [colors], sx = o.spread ?? 0.3, sz = o.spreadZ ?? sx, vx = o.vx ?? 0.6;
  for (let i = 0; i < n && list.length < N_PART; i++) {
    list.push({ p: V(pos.x + rnd(-sx, sx), pos.y + rnd(0, 0.05), pos.z + rnd(-sz, sz)), v: V(rnd(-1, 1) * vx + (o.dx || 0), rnd(0.6, 1.6) * (o.vy ?? 1), rnd(-1, 1) * vx + (o.dz || 0)), c: new THREE.Color(cs[i % cs.length]), s: rnd(0.5, 1) * (o.size || 0.05), life: rnd(0.6, 1) * (o.life || 0.9), t: 0, g: o.g ?? 3, r: V(rnd(0, 6), rnd(0, 6), rnd(0, 6)), w: rnd(4, 10), floor: o.floor });
  }
}
function partsUpdate(dt) {
  for (const k in pools) {
    const list = parts[k], im = pools[k]; if (!list.length && !im.count) continue;
    for (let i = list.length - 1; i >= 0; i--) {
      const q = list[i]; q.t += dt; if (q.t > q.life) { list.splice(i, 1); continue; }
      q.v.y -= q.g * dt; if (k === 'paper') { q.v.y = Math.max(q.v.y, -1.1); q.v.x *= 1 - dt * 1.4; q.v.z *= 1 - dt * 1.4; } q.p.addScaledVector(q.v, dt); if (q.p.y < SW + 0.012) { q.p.y = SW + 0.012; q.v.set(0, 0, 0); q.w = 0; }
    }
    list.forEach((q, i) => { const e = q.t / q.life, s = q.s * (k === 'puff' ? smooth(0, 0.12, e) * (1 - e * e) : 1 - smooth(0.8, 1, e)), a = q.w * q.t; im.setMatrixAt(i, _im.copy(M(q.p.x, q.p.y, q.p.z, q.r.x + a, q.r.y + a * 0.7, q.r.z, Math.max(s, 0.0001)))); im.setColorAt(i, q.c); });
    im.count = list.length; im.instanceMatrix.needsUpdate = true; im.instanceColor.needsUpdate = true;
  }
}
const CONFETTI = ['#069CBB', '#CADA1F', '#7cc63f', '#ffffff', '#5cc3d4', '#ef8f86'];
function party(x, z, n = 70) { if (CALM) return; for (const s of [-1, 1]) burst(V(x + s * 2.4, SW + 0.2, z + 0.5), CONFETTI, COARSE ? n * 0.6 : n, { kind: 'paper', size: 0.075, vy: 4.6, vx: 0.9, dx: -s * 1.5, dz: -0.3, g: 6.5, life: 3.2, spread: 0.2 }); }
const rings = [];
const ringGeo = new THREE.RingGeometry(0.86, 1, 40).rotateX(-Math.PI / 2);
function ring(pos, color = '#ffffff', r = 0.35, dur = 0.4) {
  const m = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color, transparent: true, opacity: 0.9, depthWrite: false }));
  m.position.copy(pos); m.position.y += 0.02; m.scale.setScalar(r * 0.3); m.renderOrder = 3;
  scene.add(m); rings.push({ m, t: 0, r, dur });
}
const anims = []; // 짧은 트윈
function tween(dur, fn, done) { anims.push({ t: 0, dur, fn, done }); }
const later = (sec, fn) => tween(sec, () => {}, fn);

function cheerAround(pos, by) { // 하나 끝날 때마다 노란 반짝이와 둘레 사람의 폴짝
  burst(V(pos.x, SW + 0.06, pos.z), ['#ffe101', '#ffffff', '#fff3a0'], 16, { spread: 0.3, vy: 1.9, vx: 0.9, g: 4.6, size: 0.042 });
  ring(V(pos.x, SW, pos.z), '#ffe101', 0.85, 0.6);
  for (const a of agents) if (a === by || (!a.task && !a.dest && a.g.position.distanceTo(pos) < 2.6)) later(a === by ? 0.12 : rnd(0.1, 0.3), () => { if (!a.dest) { a.rig.jump = 0.42; a.rig.joy = 0.62; } });
}
// 아직 못 하는 곳을 누르면: 산호색 가위표와 고개 젓기(글 없이도 보이게)
const cross = new Mold(); for (const s of [-1, 1]) cross.add(limb([[-0.15, 0, -0.15 * s], [0.15, 0, 0.15 * s]], () => 0.035, 8, 3), '#ef6a5b', {});
const nope = new THREE.Group(); nope.add(new THREE.Mesh(cross.geometry(), new THREE.MeshBasicMaterial({ vertexColors: true, transparent: true, depthTest: false, toneMapped: false })), new THREE.Mesh(new THREE.RingGeometry(0.27, 0.32, 36).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ color: '#ef6a5b', transparent: true, depthTest: false, toneMapped: false }))); nope.children.forEach((m) => (m.renderOrder = 6)); nope.visible = false; scene.add(nope);
let nopeT = 0, guideKick = 0;
function refuse(p) { nope.position.set(p.x, p.y + 0.05, p.z); nopeT = 0.8; nope.visible = true; player.rig.sad = 0.9; guideKick = 1; }

// ---------- 게임 상태 ----------
const S = {
  state: 'loading', role: 'student', t0: 0,
  dirtDone: 0, footDone: 0, bandDone: 0, slotDone: 0, flyerDone: 0, lampDone: 0, bolDone: 0,
  steps: [false, false, false, false, false, false],
  cards: [], joinedFlags: {}, pedWant: false, pedGreen: false,
};
let player, ceo, pui;
const friends = {};
const team = [];
let kids = [];

function slotsAll() { return tasks.filter((t) => t.type === 'slot'); }
function unlockedLate() { return S.steps[0] && S.slotDone >= 5; }

// 정본 배치: 노란정지선 4장(1200×300mm, 오른쪽 2장이 "왼쪽! 오른쪽!") + 노란발자국 7쌍(238×240mm) — 인도 위, 발끝은 차도 쪽
const FEET = [[0.19, 5.64], [0.89, 5.64], [1.58, 5.64], [2.27, 5.64], [0.54, 6.2], [1.23, 6.2], [1.92, 6.2]];
function buildTasks() {
  // 1) 바닥 쓸기 구역 3곳
  const zones = [{ x: -1.2, z: BAND_Z, w: 2.7, d: 0.8 }, { x: 1.25, z: BAND_Z, w: 2.7, d: 0.8 }, { x: 1.23, z: 5.95, w: 3, d: 1.25 }];
  zones.forEach((zn, i) => {
    const m = new THREE.MeshStandardMaterial({ map: T.dirt, transparent: true, depthWrite: false, roughness: 1, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -1 });
    const pl = flat(zn.w + 0.5, zn.d + 0.4, m, zn.x, SW + 0.004, zn.z); scene.add(pl);
    const lit = litter(zn, i);
    const pick = mesh(boxGeo, INVIS, zn.x, SW + 0.15, zn.z, false); pick.scale.set(zn.w, 0.3, zn.d); scene.add(pick);
    const t = new Task({
      type: 'dirt', zone: i, pos: V(zn.x, SW, zn.z), need: 3, sides: [[-0.55, zn.d / 2 + 0.32], [0.55, zn.d / 2 + 0.32], [0, zn.d / 2 + 0.45]], crouch: false, mesh: pl,
      unlocked: () => true, verb: () => '빗자루로 쓸기', anim: () => 'sweep', tool: () => 'broom',
      onHit(n, by) {
        Sound.play('sweep');
        const dir = by ? Math.sign(zn.x + 0.01 - by.g.position.x) || 1 : 1;
        burst(V(zn.x + rnd(-zn.w / 4, zn.w / 4), SW, zn.z), ['#d8c5a2', '#c9b48f', '#e8dabd'], 16, { spread: 0.6, spreadZ: 0.25, vy: 0.6, vx: 0.5, dx: dir * 1.1, g: 0.7, size: 0.085, life: 0.9 });
        lit(n, dir);
        tween(0.3, (k) => { m.opacity = lerp(1 - (n - 1) / 3, 1 - n / 3, k); });
      },
      onDone() { pl.visible = false; S.dirtDone++; revealZone(i); events.dirtDone(); },
    });
    t.addPick(pick);
  });

  // 2) 붙일 자리: 노란정지선 4장 + 노란발자국 7쌍
  const half = (x) => { const t = T.band.clone(); t.repeat.set(0.5, 1); t.offset.set(x, 0); t.needsUpdate = true; return t; };
  const bandMat = [null, null, half(0), half(0.5)].map((t) => printed(decalMat(t ? { map: t, roughness: 0.6 } : { color: YEL, roughness: 0.6 })));
  const footMat = printed(decalMat({ map: T.foot, transparent: true, depthWrite: false, alphaTest: 0.04, roughness: 0.6 }));
  const all = [];
  for (let k = 0; k < 4; k++) all.push({ kind: 'band', zone: k < 2 ? 0 : 1, x: -1.8 + k * 1.2, z: BAND_Z, w: 1.196, d: 0.3, mat: bandMat[k] });
  FEET.forEach(([x, z]) => all.push({ kind: 'foot', zone: 2, x, z, w: 0.238, d: 0.24, mat: footMat }));
  all.forEach(makeSlot); buildFarSet(scene, all);

  // 3) 가로등: 광고물 3장 떼기 → 직물시트 감기
  const L = props.lamp.position, RL = 0.09;
  const flyers = [[-0.6, 1.02], [0.02, 1.42], [0.62, 1.8]].map(([a, h], i) => {
    const m = new THREE.Mesh(new THREE.CylinderGeometry(RL, RL, 0.36, 8, 1, true, a - 1.35, 2.7), new THREE.MeshStandardMaterial({ map: T.flyer[i], roughness: 0.9, side: THREE.DoubleSide }));
    m.position.set(L.x, SW + h, L.z); m.scale.setScalar(1 + i * 0.012); m.scale.y = 1; m.castShadow = true;
    scene.add(m);
    const pk = mesh(boxGeo, INVIS, L.x + Math.sin(a) * 0.1, SW + h, L.z + 0.08, false); pk.scale.set(0.42, 0.42, 0.3); scene.add(pk);
    const t = new Task({
      type: 'flyer', pos: V(L.x, SW, L.z), need: 1, sides: [[[-0.5, 0.42], [-0.3, 0.55], [0.46, 0.5]][i], [-0.5, 0.42], [0.5, 0.42]], crouch: false,
      unlocked: unlockedLate, verb: () => '광고물 떼기', anim: () => 'pick', tool: () => null,
      onHit() {
        Sound.play('pick');
        const v = V(rnd(-0.6, 0.6), 1.2, 1.1), sp = V(rnd(-4, 4), rnd(-3, 3), rnd(-4, 4));
        m.geometry = new THREE.PlaneGeometry(0.24, 0.34); m.position.x += Math.sin(a) * 0.1; m.position.z += Math.cos(a) * 0.1; m.scale.setScalar(1); pk.visible = false;
        tween(1.0, (k, dt) => { m.position.addScaledVector(v, dt); v.y -= 5 * dt; m.rotation.x += sp.x * dt; m.rotation.z += sp.z * dt; if (m.position.y < SW + 0.01) { m.position.y = SW + 0.01; v.set(0, 0, 0); } m.material.opacity = 1 - Math.max(0, k - 0.6) / 0.4; m.material.transparent = true; }, () => scene.remove(m));
      },
      onDone() { S.flyerDone++; events.flyerDone(); },
    });
    t.addPick(pk);
    return t;
  });
  const lampWrap = wrapMesh(T.lampSheet, 0.103, 2.0, L.x, SW + 0.48, L.z, false);
  const lampPick = mesh(boxGeo, INVIS, L.x, SW + 1.2, L.z, false); lampPick.scale.set(0.7, 2.4, 0.7); scene.add(lampPick);
  const lamp = new Task({
    type: 'lamp', pos: V(L.x, SW, L.z), need: 3, sides: [[-0.5, 0.36], [0.5, 0.36], [0, 0.66]], crouch: false, handH: 1.15,
    unlocked: () => unlockedLate() && flyers.every((f) => f.done), verb: () => '직물시트 감기', anim: () => 'wrap', tool: () => 'rollLamp',
    onHit(n) { Sound.play('wrap'); growWrap(lampWrap, n / 3); burst(V(L.x, SW + 0.3 + 2 * n / 3, L.z + 0.1), ['#CADA1F', '#5cc3d4', '#ffffff'], 10, { spread: 0.15, vy: 0.4, g: 0.6, size: 0.035 }); },
    onDone() { Sound.play('done'); shine(lampWrap.mesh); S.lampDone = 1; updateBoard('cLamp', 1, 1); events.lampDone(); },
  });
  lamp.addPick(lampPick);

  // 4) 검정 볼라드 3개 → 노란볼라드(둘레 350mm·시트 높이 700mm)
  props.bollards.forEach((b) => {
    const P = b.position;
    const w = wrapMesh(T.bollard, 0.0635, 0.7, P.x, SW + 0.062, P.z, true);
    const pk = mesh(boxGeo, INVIS, P.x, SW + 0.45, P.z, false); pk.scale.set(0.6, 1, 0.6); scene.add(pk);
    const t = new Task({
      type: 'bollard', pos: V(P.x, SW, P.z), need: 3, sides: [[-0.44, 0.34], [0.44, 0.34], [0, 0.6]], crouch: true, handH: 0.44,
      unlocked: unlockedLate, verb: () => '노란 직물시트 감기', anim: () => 'wrap', tool: () => 'roll',
      onHit(n) { Sound.play('wrap'); growWrap(w, n / 3); burst(V(P.x, SW + 0.15 + 0.6 * n / 3, P.z + 0.12), ['#ffe101', '#ffffff'], 9, { spread: 0.12, vy: 0.4, g: 0.6, size: 0.035 }); },
      onDone() { Sound.play('done'); shine(w.mesh); S.bolDone++; updateBoard('cBol', S.bolDone, 3); events.bollardDone(); },
    });
    t.addPick(pk);
  });
}

// 바닥의 낙엽·잔돌: 쓸 때마다 3분의 1씩 빗자루가 가는 쪽으로 쓸려 나간다
function litter(zn, zi) {
  const n = 36, R = seeded(70 + zi), leaf = weave((u, v) => { const x = (u - 0.5) * 2, w = 0.5 * Math.pow(Math.sin(Math.PI * clamp(v * 0.94 + 0.03, 0, 1)), 0.8); return [x * w, 0.16 * Math.abs(x) * w + 0.14 * Math.pow(v - 0.5, 2), v - 0.5]; }, 4, 6, { open: true });
  const im = new THREE.InstancedMesh(leaf, new THREE.MeshStandardMaterial({ roughness: 0.9, side: THREE.DoubleSide }), n), it = [];
  for (let i = 0; i < n; i++) {
    const stone = i % 4 === 3, s = stone ? 0.03 + R() * 0.02 : 0.09 + R() * 0.06;
    it.push({ p: V(zn.x + (R() - 0.5) * zn.w, SW + 0.012, zn.z + (R() - 0.5) * zn.d), r: [R() * 0.4, R() * TAU, R() * 0.4], s: stone ? [s, s, s] : [s * 1.1, s, s * 1.35], k: 1 }); im.setColorAt(i, _c.set(stone ? '#8d8272' : ['#c98a34', '#b8652f', '#d9a441', '#94913f', '#a8562c'][Math.floor(R() * 5)]));
  }
  const put = (i) => { const q = it[i]; im.setMatrixAt(i, _im.copy(M(q.p.x, q.p.y, q.p.z, ...q.r, q.s[0] * q.k, q.s[1] * q.k, q.s[2] * q.k))); };
  it.forEach((_, i) => put(i)); im.castShadow = im.receiveShadow = true; im.frustumCulled = false; scene.add(im);
  return (hit, dir) => it.forEach((q, i) => {
    if (i % 3 !== hit - 1) { q.p.x += dir * rnd(0, 0.12); put(i); im.instanceMatrix.needsUpdate = true; return; }
    const v = V(dir * rnd(1.4, 2.8), rnd(0.7, 1.9), rnd(-0.5, 0.9)), w = rnd(-9, 9), t0 = rnd(0, 0.15);
    tween(1 + t0, (k, dt) => { if (k * (1 + t0) < t0) return; v.y -= 4.4 * dt; q.p.addScaledVector(v, dt); q.r[0] += w * dt; q.r[2] += w * 0.6 * dt; if (q.p.y < SW + 0.012) { q.p.y = SW + 0.012; v.y *= -0.3; v.x *= 0.7; v.z *= 0.7; } q.k = 1 - smooth(0.6, 1, k); put(i); im.instanceMatrix.needsUpdate = true; });
  });
}

// 직물시트 감기: 뒤왼쪽에서 시작해 두루마리가 돌며 풀린다
function wrapMesh(tex, r, h, x, y, z, face) {
  const nu = 60, a0 = -Math.PI * 0.72, P = [], N = [], U = [], I = [];
  for (let i = 0; i <= nu; i++) { const a = a0 + (i / nu) * (TAU + 0.12), rr = r + 0.0016 * (i / nu); for (const v of [0, 1]) { P.push(Math.sin(a) * rr, v * h, Math.cos(a) * rr); N.push(Math.sin(a), 0, Math.cos(a)); U.push(face ? 0.5 + a / (Math.PI * 140 / 180) : 0.5 + a / TAU, v); } if (i < nu) { const q = i * 2; I.push(q, q + 2, q + 1, q + 1, q + 2, q + 3); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('normal', new THREE.Float32BufferAttribute(N, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.setDrawRange(0, 0);
  const m = new THREE.Mesh(g, printed(new THREE.MeshStandardMaterial({ map: tex, roughness: 0.68, side: THREE.DoubleSide, emissive: '#ffffff', emissiveMap: tex, emissiveIntensity: 0 }), 0.9));
  m.position.set(x, y, z); m.castShadow = m.receiveShadow = true; scene.add(m);
  const roll = mesh(new THREE.CylinderGeometry(1, 1, h, 16), new THREE.MeshStandardMaterial({ color: face ? YEL : '#eef5f2', roughness: 0.7 })); roll.visible = false; scene.add(roll);
  return { mesh: m, roll, v: 0, nu, a0, r, h };
}
function growWrap(w, to) {
  const from = w.v; w.v = to; w.roll.visible = true;
  tween(0.36, (k) => {
    const s = lerp(from, to, k * (2 - k)), a = w.a0 + s * TAU, rr = lerp(0.052, 0.02, s), p = w.mesh.position;
    w.mesh.geometry.setDrawRange(0, Math.floor(s * w.nu) * 6);
    w.roll.position.set(p.x + Math.sin(a) * (w.r + rr), p.y + w.h / 2, p.z + Math.cos(a) * (w.r + rr)); w.roll.scale.set(rr, 1, rr); w.roll.rotation.y = -s * 30;
  }, () => { if (to >= 1) { w.roll.visible = false; w.mesh.geometry.setDrawRange(0, Infinity); } });
}
function shine(m) {
  const mt = m.material;
  tween(0.9, (k) => { mt.emissiveIntensity = Math.sin(k * Math.PI) * 0.4; }, () => { mt.emissiveIntensity = 0; });
}

function makeSlot(o) {
  const mw = o.kind === 'foot' ? 0.36 : o.w + 0.03, md = o.kind === 'foot' ? 0.36 : o.d + 0.06;
  const markMat = new THREE.MeshBasicMaterial({ map: T.mark(mw / md), transparent: true, opacity: 0, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -2, toneMapped: false });
  const mark = flat(mw, md, markMat, o.x, SW + 0.005, o.z); scene.add(mark);
  // 스티커: 아직 안 눌린 동안 가장자리가 들려 있다가 두드릴 때마다 가라앉는다
  const nx = o.kind === 'foot' ? 6 : 14, nz = 5, geo = new THREE.PlaneGeometry(o.w, o.d, nx, nz), gp = geo.attributes.position, sMat = printed(o.mat.clone(), 1);
  sMat.emissive.set('#ffffff'); sMat.emissiveIntensity = 0; if (sMat.map) sMat.emissiveMap = sMat.map; else sMat.emissive.set(YEL);
  const lift = (l, wob) => { for (let i = 0; i < gp.count; i++) { const x = gp.getX(i) / (o.w / 2), y = gp.getY(i) / (o.d / 2), e = Math.max(Math.pow(Math.abs(x), 3), Math.pow(Math.abs(y), 3) * 0.7); gp.setZ(i, l * (0.28 + e * (0.7 + 0.3 * Math.sin(x * 5 + y * 3 + o.x * 9))) + wob * Math.sin(x * 7 + o.x) * (1 - e)); } gp.needsUpdate = true; geo.computeVertexNormals(); };
  const st = new THREE.Mesh(geo, sMat); st.rotation.x = -Math.PI / 2; st.position.set(o.x, SW + 0.005, o.z); st.visible = false; st.receiveShadow = true; st.castShadow = true; scene.add(st);
  // 이형지(떼어 내는 종이) — 왼쪽 끝부터 말려 올라가다 날아간다
  const pg = new THREE.PlaneGeometry(o.w, o.d, 16, 1), pp = pg.attributes.position;
  const paper = new THREE.Mesh(pg, new THREE.MeshStandardMaterial({ color: '#fbfdfd', roughness: 0.55, transparent: true, side: THREE.DoubleSide })); paper.rotation.x = -Math.PI / 2; paper.position.set(o.x, SW + 0.06, o.z); paper.visible = false; paper.castShadow = true; scene.add(paper);
  const x0 = Array.from({ length: pp.count }, (_, i) => pp.getX(i)), rr = Math.min(0.07, o.w * 0.16);
  const curl = (k) => { const f = -o.w / 2 + k * (o.w + rr * 3.4); for (let i = 0; i < pp.count; i++) { const d = f - x0[i]; if (d <= 0) { pp.setX(i, x0[i]); pp.setZ(i, 0); } else if (d < Math.PI * rr) { pp.setX(i, f - rr * Math.sin(d / rr)); pp.setZ(i, rr * (1 - Math.cos(d / rr))); } else { pp.setX(i, f + d - Math.PI * rr); pp.setZ(i, 2 * rr); } } pp.needsUpdate = true; pg.computeVertexNormals(); };
  const pick = mesh(boxGeo, INVIS, o.x, SW + 0.12, o.z, false); pick.scale.set(Math.max(o.w, 0.6), 0.24, Math.max(o.d, 0.5)); scene.add(pick);
  const t = new Task({
    type: 'slot', kind: o.kind, zone: o.zone, pos: V(o.x, SW, o.z), need: 5, crouch: true,
    sides: o.kind === 'band' ? [[-0.36, 0.44], [0.36, 0.44], [0, 0.5]] : [[-0.42, 0.1], [0.42, 0.1], [0, 0.46]],
    mark, sticker: st, revealed: false,
    unlocked() { return this.revealed; },
    verb() { return this.n === 0 ? '이형지 떼고 붙이기' : `고무망치로 두드리기 ${this.n}/4`; },
    anim() { return this.n === 0 ? 'peel' : 'hammer'; },
    tool() { return this.n === 0 ? null : 'hammer'; },
    onHit(n) {
      if (n === 1) {
        Sound.play('peel');
        st.visible = true; markMat.opacity = 0; lift(0.055, 0);
        paper.visible = true; paper.material.opacity = 1;
        tween(0.75, (k) => { curl(smooth(0, 0.6, k)); const q = smooth(0.5, 1, k); paper.position.set(o.x + q * 0.35, SW + 0.06 + q * 0.75, o.z + q * 0.2); paper.rotation.z = q * 0.7; paper.material.opacity = 1 - smooth(0.7, 1, k); }, () => { paper.visible = false; });
        burst(V(o.x, SW + 0.1, o.z), ['#ffffff', '#e9f4f6'], 5, { spread: o.w / 2.5, spreadZ: o.d / 2, vy: 0.7, g: 2, size: 0.028 });
      } else {
        Sound.play('tak');
        const h = n - 1, l0 = 0.055 * (1 - (h - 1) / 4), l1 = 0.055 * (1 - h / 4);
        tween(0.22, (k) => lift(lerp(l0, l1, Math.min(1, k * 2.2)), 0.012 * Math.sin(k * 14) * (1 - k)));
        ring(V(o.x + rnd(-o.w / 3, o.w / 3), SW, o.z + rnd(-o.d / 4, o.d / 4)), '#ffffff', 0.3);
        burst(V(o.x, SW + 0.02, o.z), ['#ffe101', '#ffffff'], 6, { spread: o.w / 2.5, spreadZ: o.d / 2, vy: 0.75, g: 3.4, size: 0.028 });
      }
    },
    onDone() {
      Sound.play('done'); shine(st); tween(0.25, () => {}, () => lift(0, 0));
      S.slotDone++;
      if (o.kind === 'foot') { S.footDone++; updateBoard('cFoot', S.footDone, 7); } else { S.bandDone++; updateBoard('cBand', S.bandDone, 4); }
      events.slotDone(o.kind);
    },
  });
  t.addPick(pick);
}
function revealZone(z) {
  slotsAll().filter((s) => s.zone === z).forEach((s, i) => {
    setTimeout(() => {
      s.revealed = true;
      const m = s.mark.material;
      tween(0.4, (k) => { if (!s.n) { m.opacity = k; s.mark.scale.setScalar(1 + 0.25 * Math.sin(k * Math.PI)); } });
      Sound.play('beep');
    }, i * 90);
  });
}

// ---------- 화면 표시 ----------
function updateBoard(id, n, max) {
  const el = $('#' + id);
  el.querySelector('b').innerHTML = `${n}<small>/${max}</small>`;
  el.classList.remove('bump'); void el.offsetWidth; el.classList.add('bump');
}
function setPeople() {
  const n = agents.filter((a) => a.joined && !a.kidDemo).length;
  $('#peopleN').textContent = n;
  return n;
}
let stepsSeen = 0;
function renderSteps() {
  const first = S.steps.indexOf(false), done = S.steps.filter(Boolean).length;
  document.querySelectorAll('#steps li').forEach((li, i) => {
    li.classList.toggle('done', S.steps[i]);
    li.classList.toggle('now', i === first);
    li.querySelector('i').textContent = S.steps[i] ? '✓' : i + 1;
  });
  if (done > stepsSeen && done < 6) { // 한 단계가 끝나면 색종이와 다 같이 만세
    party(clamp(player.g.position.x, -2, 4), 5.6);
    agents.forEach((a) => later(rnd(0, 0.35), () => { if (!a.dest && !a.kidDemo) { a.rig.jump = 0.42; a.rig.joy = 1.1; } }));
  }
  stepsSeen = done;
}
const bubbles = [];
function say(agent, text, dur = 3.8) {
  bubbles.filter((b) => b.agent === agent).forEach((b) => (b.until = 0));
  const el = document.createElement('div'); el.className = 'bubble';
  el.innerHTML = `<span class="who">${agent.isPlayer ? '나' : agent.name}</span>${text}`;
  labelsEl.appendChild(el);
  bubbles.push({ agent, el, until: now + dur });
  agent.rig.talk = Math.min(dur * 0.75, 0.5 + text.length * 0.07);
}
const CARDS = {
  sweep: { k: '부착 준비', t: '붙이기 전엔 바닥부터 깨끗하게', p: '먼지·모래·물기를 없애야 단단히 붙어요. 맨흙·자갈·탄성포장 바닥에는 붙이지 않아요.' },
  first: { k: '친환경 그래픽 노면표시재', t: '노란발자국은 그리지 않고 붙여요', p: '노란발자국은 친환경 그래픽 노면표시재로 만든 부착식 제품이에요. 이형지를 떼고 붙인 뒤 고무망치로 가장자리부터 두드려 밀착해요.' },
  band: { k: '노란정지선', t: '“왼쪽! 오른쪽!” 멈춰서 살펴요', p: '눈에 띄는 그림과 쉬운 문구로 횡단보도 앞 아이들의 주목도를 높여요.' },
  foot: { k: '노란발자국', t: '인도 안쪽에 아이가 설 자리', p: '발자국은 차도가 아니라 인도 위에, 발끝이 횡단보도를 보게 붙여요. 미끄럼저항 72BPN(FITI 시험)·R10 등급(독일 MPI 시험).' },
  lamp: { k: '친환경 그래픽 직물시트', t: '감싸 두면 광고물이 잘 안 붙어요', p: '광고물 부착 방지 시험(KTR)에서 테이프가 표면에 붙지 않았어요. 직물시트는 프탈레이트 4종 불검출(SGS).' },
  bollard: { k: '노란볼라드', t: '검정 볼라드를 노란볼라드로', p: '새로 세우지 않고, 이미 있는 볼라드에 친환경 그래픽 직물시트를 감아 꾸며요. 2023 우수디자인(GD) 선정.' },
  cross: { k: '하교 시간', t: '오후 2~6시를 가장 조심해요', p: '최근 5년 어린이 보행사상자의 50.4%가 하교·하원 시간대인 오후 2~6시에 생겼어요(한국도로교통공단, 2026).' },
  care: { k: '안전시설관리 구독', t: '붙인 뒤에도 1년 동안 관리해요', p: '시공 후 1년 동안 노란발자국·노란볼라드 같은 시공물을 정기 점검·보수해요.' },
};
function card(key) {
  if (S.cards.includes(key)) return;
  S.cards.push(key);
  const c = CARDS[key];
  const el = document.createElement('div'); el.className = 'toast';
  el.innerHTML = `<p class="k">${c.k}</p><h4>${c.t}</h4><p>${c.p}</p>`;
  const box = $('#toasts'); box.appendChild(el);
  while (box.children.length > 2) box.firstChild.remove();
  Sound.play('card');
  setTimeout(() => { el.classList.add('out'); setTimeout(() => el.remove(), 420); }, 8000);
}

// ---------- 합류 ----------
const spawnAgent = (key, o) => new Agent(makeChar(key), o);
function join(key, lineOverride) {
  if (S.joinedFlags[key]) return;
  S.joinedFlags[key] = true;
  const d = FRIEND_DEFS[key];
  const side = Math.random() < 0.5 ? -1 : 1;
  const a = spawnAgent(key, { name: d.name, role: d.role, tag: `${d.name} · ${d.role}`, x: side * 10.5, z: rnd(8, 9.5), helper: true, speed: 2.5 });
  friends[key] = a; a.tagUntil = now + 6;
  Sound.play('join'); setPeople();
  setTimeout(() => { say(a, lineOverride || d.line, 3.6); a.rig.wave = 1.3; }, 300);
  return a;
}
function joinTeam(i) {
  const roleKey = ROLES[S.role].team[i];
  if (!roleKey || S.joinedFlags['team' + i]) return;
  S.joinedFlags['team' + i] = true;
  const nm = { teacher: '선생님', studentG: '친구', student: '친구', studentB: '친구', companyW: '동료', company: '동료', elder: '이웃 어르신', resident: '이웃' }[roleKey];
  const a = spawnAgent(roleKey, { name: nm, x: -10.5, z: rnd(8.2, 9.6), helper: true, speed: 2.4 });
  team.push(a); a.tagUntil = now + 5;
  Sound.play('join'); setPeople();
  setTimeout(() => { say(a, ['저도 같이 할게요!', '여기 도와줄게요!', '우와, 재밌겠다!'][i % 3], 3); a.rig.wave = 1.2; }, 300);
}

// ---------- 이야기 진행 ----------
const events = {
  dirtDone() {
    if (S.dirtDone === 1) { card('sweep'); join('boksil'); joinTeam(0); setTimeout(() => say(ceo, '깨끗해진 자리에 파란 점선이 보이죠? 거기에 붙일 거예요.'), 1200); }
    if (S.dirtDone === 3) { S.steps[0] = true; renderSteps(); say(ceo, '이형지를 떼고 붙인 다음, 고무망치로 가장자리부터 탁탁 두드려요!', 4.5); }
  },
  slotDone(kind) {
    if (S.slotDone === 1) { card('first'); join('mongsil'); joinTeam(1); setTimeout(() => say(pui, '탁탁! 소리 좋다! 발끝이 횡단보도를 보게 붙였어요.'), 900); }
    if (S.slotDone === 4) join('hodam');
    if (kind === 'band' && S.bandDone === 4) { card('band'); join('miri'); joinTeam(2); }
    if (kind === 'foot' && S.footDone === 7) card('foot');
    if (S.slotDone === 5) {
      setTimeout(() => { say(ceo, '가로등 기둥에 붙은 광고물부터 떼고, 직물시트로 감싸 볼까요?', 4.5); join('paka'); }, 800);
      setTimeout(() => join('nabi'), 4000);
    }
    if (S.slotDone === 11) { S.steps[1] = true; renderSteps(); checkAll(); }
  },
  flyerDone() { if (S.flyerDone === 3) say(pui, '깨끗해졌다! 이제 직물시트를 감아요.'); },
  lampDone() {
    S.steps[2] = true; renderSteps();
    setTimeout(flyerGag, 700);
    setTimeout(() => { join('raon'); }, 3800);
    setTimeout(() => { join('yeoul'); }, 5600);
    checkAll();
  },
  bollardDone() {
    if (S.bolDone === 1) card('bollard');
    if (S.bolDone === 3) { S.steps[3] = true; renderSteps(); say(ceo, '검정 볼라드가 노란볼라드가 됐어요!', 3.5); checkAll(); }
  },
};
function flyerGag() { // 감싼 기둥에 전단을 붙여 보지만 미끄러져 떨어진다
  const L = props.lamp.position;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.36), new THREE.MeshStandardMaterial({ map: T.flyer[0], side: THREE.DoubleSide, transparent: true }));
  m.position.set(L.x + 2.2, SW + 2.6, L.z + 1.6); m.castShadow = true; scene.add(m);
  const target = V(L.x, SW + 1.5, L.z + 0.112);
  const from = m.position.clone();
  tween(0.8, (k) => { m.position.lerpVectors(from, target, k * k * (3 - 2 * k)); m.rotation.z = (1 - k) * 3; }, () => {
    Sound.play('pick');
    tween(1.4, (k, dt) => { m.position.y -= dt * (0.25 + k * 2.4); m.rotation.x = -k * 1.4; m.position.z += dt * 0.25; m.material.opacity = 1 - Math.max(0, k - 0.65) / 0.35; if (m.position.y < SW + 0.01) m.position.y = SW + 0.01; }, () => scene.remove(m));
    say(ceo, '보세요, 테이프가 안 붙죠? 직물시트를 감은 기둥은 광고물이 잘 붙지 않아요.', 4.8);
    card('lamp');
  });
}
function checkAll() {
  if (S.steps[0] && S.steps[1] && S.steps[2] && S.steps[3] && S.state === 'play') {
    S.state = 'demo';
    setTimeout(runDemo, 2200);
  }
}

// ---------- 일꾼 생각(도우미) ----------
// 할 일이 없는 사람은 다 붙인 자리와 내 캐릭터 앞을 비켜서 양옆에서 지켜본다
const ASIDE = [[-3.3, 6.2], [3.6, 6.4], [-4.1, 6.8], [4.4, 6.9], [-3.4, 7.3], [3.7, 7.5], [-4.9, 6.1], [5.2, 6.4], [-4.8, 7.6], [5.2, 7.7], [-5.7, 6.9], [6, 7.1], [-5.6, 8.2], [6.1, 8.3], [-6.4, 6.2]];
const inWay = (x, z) => (x > -2.8 && x < 3 && z < 8.6) || (player && Math.abs(x - player.g.position.x) < 1.2 && z > player.g.position.z - 0.3);
function helperThink(a, dt) {
  if (!a.helper || !a.joined || S.state !== 'play') return;
  if (a.task && a.task.done) { a.task = null; a.standing = false; }
  if (!a.task) {
    a.timer -= dt;
    if (a.timer > 0) return;
    a.timer = rnd(0.3, 0.8);
    const p = a.g.position;
    let best = null, bs = 1e9;
    for (const t of tasks) {
      if (!t.avail || t.type === 'flyer' || t.type === 'lamp') continue;
      const cap = t.type === 'dirt' ? 2 : 1;
      if (t.workers.size >= cap) continue;
      let d = Math.hypot(t.pos.x - p.x, t.pos.z - p.z) + t.workers.size * 3;
      for (const b of agents) if (b !== a && b.task && b.task !== t && b.task.pos.distanceTo(t.pos) < (b === player ? 1.2 : 0.85)) d += b === player ? 3.4 : 1.7; // 바로 옆이 붐비면 다른 자리부터
      if (d < bs) { bs = d; best = t; }
    }
    if (best) { assign(a, best); return; }
    if (a.toolName) a.setTool(null);
    if (!a.dest && inWay(p.x, p.z)) {
      const free = ASIDE.filter(([x, z]) => !inWay(x, z) && !agents.some((b) => b !== a && Math.hypot((b.dest || b.g.position).x - x, (b.dest || b.g.position).z - z) < 0.6));
      const s = free.sort((q, r) => Math.hypot(q[0] - p.x, q[1] - p.z) - Math.hypot(r[0] - p.x, r[1] - p.z))[0];
      if (s) a.goTo(V(s[0], 0, s[1]), () => { a.faceYaw = Math.atan2(1 - s[0], 5 - s[1]); });
    }
    return;
  }
  if (a.standing && !a.dest) {
    a.cool -= dt;
    if (a.cool <= 0 && a.strokeT < 0) { a.setTool(a.task.tool()); a.stroke(); a.cool = a.rate; }
  }
}
function faceTask(a, t) {
  a.standing = true;
  const dx = t.pos.x - a.g.position.x, dz = t.pos.z - a.g.position.z;
  a.faceYaw = Math.abs(dx) < 0.2 ? Math.PI : Math.atan2(dx, dz);
}
function assign(a, t) {
  if (a.task && a.task !== t) a.task.workers.delete(a);
  a.task = t; a.standing = false; t.workers.add(a);
  const idx = [...t.workers].indexOf(a);
  a.setTool(t.tool());
  a.goTo(t.stand(idx), () => { if (a.task === t) faceTask(a, t); });
  a.faceYaw = undefined;
}

// ---------- 입력 ----------
const ray = new THREE.Raycaster();
const ndc = new THREE.Vector2();
const groundPlane = new THREE.Plane(V(0, 1, 0), -SW);
const input = { hold: false, keys: {} };
const clickRing = new THREE.Mesh(new THREE.RingGeometry(0.22, 0.3, 32), new THREE.MeshBasicMaterial({ color: '#069CBB', transparent: true, opacity: 0, depthWrite: false, toneMapped: false }));
clickRing.rotation.x = -Math.PI / 2; clickRing.renderOrder = 3; scene.add(clickRing);

function pickAt(cx, cy) {
  const r = canvas.getBoundingClientRect();
  ndc.set(((cx - r.left) / r.width) * 2 - 1, -((cy - r.top) / r.height) * 2 + 1);
  ray.setFromCamera(ndc, camera);
  const hits = ray.intersectObjects(picks, false);
  let locked = null; // 아직 차례가 아닌 일감
  for (const h of hits) { const t = h.object.userData.task; if (t && t.avail) return { task: t }; if (t && !t.done && !locked) locked = h.point; }
  const p = V(); if (ray.ray.intersectPlane(groundPlane, p)) return { ground: p, locked: locked || (p.z < ROAD ? p.clone() : null) };
  return null;
}
function playerTo(t) { assign(player, t); }
function releasePlayerTask() { if (player.task) player.task.workers.delete(player); player.task = null; player.standing = false; }
canvas.addEventListener('pointerdown', (e) => {
  Sound.ensure();
  if (S.state !== 'play') return;
  canvas.setPointerCapture(e.pointerId);
  const hit = pickAt(e.clientX, e.clientY);
  if (!hit) return;
  if (hit.task) { if (player.task !== hit.task) playerTo(hit.task); player.queue = Math.max(player.queue, 1); input.hold = true; }
  else {
    releasePlayerTask();
    const p = hit.ground; p.x = clamp(p.x, -10, 10); p.z = clamp(p.z, ROAD + 0.35, 11);
    player.goTo(p); player.faceYaw = undefined;
    clickRing.position.set(p.x, SW + 0.01, p.z); clickRing.material.opacity = 0.9; clickRing.scale.setScalar(1);
    if (hit.locked) refuse(hit.locked);
  }
});
const stopHold = () => { input.hold = false; };
canvas.addEventListener('pointerup', stopHold); canvas.addEventListener('pointercancel', stopHold);
const actBtn = $('#actionBtn');
actBtn.addEventListener('pointerdown', (e) => {
  e.preventDefault(); Sound.ensure();
  if (S.state !== 'play') return;
  const f = focusTask();
  if (f) { if (player.task !== f) playerTo(f); player.queue = Math.max(player.queue, 1); input.hold = true; actBtn.setPointerCapture(e.pointerId); }
});
actBtn.addEventListener('pointerup', stopHold); actBtn.addEventListener('pointercancel', stopHold);
addEventListener('keydown', (e) => {
  if (e.target.closest && e.target.closest('.modal')) return;
  const k = e.key.toLowerCase();
  input.keys[k] = true;
  if ((k === ' ' || k === 'e') && S.state === 'play') {
    e.preventDefault(); Sound.ensure();
    const f = focusTask(); if (f) { if (player.task !== f) playerTo(f); player.queue = Math.max(player.queue, 1); input.hold = true; }
  }
});
addEventListener('keyup', (e) => { const k = e.key.toLowerCase(); input.keys[k] = false; if (k === ' ' || k === 'e') input.hold = false; });

function focusTask() {
  if (player.task && player.task.avail) return player.task;
  const p = player.g.position; let best = null, bs = 2.2;
  for (const t of tasks) { if (!t.avail) continue; const d = Math.hypot(t.pos.x - p.x, t.pos.z - p.z); if (d < bs) { bs = d; best = t; } }
  return best || recommended();
}
function recommended() {
  const p = player ? player.g.position : V();
  const order = [['dirt'], ['slot'], ['flyer', 'lamp'], ['bollard']];
  for (const types of order) {
    let best = null, bs = 1e9;
    for (const t of tasks) { if (!types.includes(t.type) || !t.avail) continue; const d = Math.hypot(t.pos.x - p.x, t.pos.z - p.z) + t.workers.size * 2; if (d < bs) { bs = d; best = t; } }
    if (best) return best;
  }
  return null;
}

function playerUpdate(dt) {
  if (S.state !== 'play') return;
  const kx = (input.keys.d || input.keys.arrowright ? 1 : 0) - (input.keys.a || input.keys.arrowleft ? 1 : 0);
  const kz = (input.keys.s || input.keys.arrowdown ? 1 : 0) - (input.keys.w || input.keys.arrowup ? 1 : 0);
  if (kx || kz) {
    releasePlayerTask();
    const d = Math.hypot(kx, kz), p = player.g.position;
    player.goTo(V(clamp(p.x + (kx / d) * 0.6, -10, 10), 0, clamp(p.z + (kz / d) * 0.6, ROAD + 0.35, 11)));
  }
  if (player.task && player.task.done) releasePlayerTask();
  player.cool -= dt;
  if (player.task && player.standing && !player.dest && (player.queue > 0 || input.hold) && player.cool <= 0 && player.strokeT < 0) {
    player.setTool(player.task.tool());
    if (player.stroke()) { player.queue = Math.max(0, player.queue - 1); player.cool = 0.42; }
  }
}

// 몸끼리 겹치지 않게
function separate() {
  for (let i = 0; i < agents.length; i++) for (let j = i + 1; j < agents.length; j++) {
    const a = agents[i], b = agents[j];
    if (a.lock || b.lock) continue;
    const pa = a.g.position, pb = b.g.position;
    const dx = pb.x - pa.x, dz = pb.z - pa.z, d = Math.hypot(dx, dz), m = 0.46;
    if (d > 0 && d < m) {
      const push = (m - d) / 2, ux = dx / d, uz = dz / d;
      const fa = a.standing ? 0.12 : 1, fb = b.standing ? 0.12 : 1;
      pa.x -= ux * push * fa; pa.z -= uz * push * fa; pb.x += ux * push * fb; pb.z += uz * push * fb;
    }
  }
}
function pedRed() { S.pedWant = false; S.pedGreen = false; signal('car'); }

// ---------- 연출: 아이들이 건너기 → 기념사진 ----------
const sleep = (s) => new Promise((r) => later(s, r));                                  // 놀이 시계로 잰다(화면이 멈추면 같이 멈춤)
const until = (fn, max = 12) => new Promise((r) => { const st = now, tick = () => (fn() || now - st > max ? r() : requestAnimationFrame(tick)); tick(); });
const cam = { mode: 'follow', pos: V(), look: V() };

const WATCH = [[3.3, 6.2], [-3.05, 6.1], [4.05, 5.95], [-3.75, 5.95], [3.75, 6.85], [-3.4, 6.8], [4.8, 5.9], [-4.45, 6.1], [4.5, 6.7], [-4.15, 6.85], [5.5, 6.2], [-5.1, 5.9], [5.25, 6.9], [-4.9, 6.8], [6.2, 6.3]];
const WATCH_TALL = [[-0.62, 6.35], [3, 6.35]]; // 세로 화면은 폭이 좁아 가까이 선다
async function runDemo() {
  input.hold = false; releasePlayerTask();
  $('#actionWrap').classList.add('hidden');
  agents.forEach((a) => { if (a.task) { a.task.workers.delete(a); a.task = null; } a.standing = false; a.setTool(null); });
  const crowd = agents.filter((a) => a.joined);
  crowd.sort((a, b) => (b === player) - (a === player) || a.ch.h - b.ch.h).forEach((a, i) => { const [x, z] = (innerWidth < innerHeight && WATCH_TALL[i]) || WATCH[i]; a.goTo(V(x, 0, z), () => (a.faceYaw = Math.atan2(1.2 - x, 2.5 - z))); });
  cam.mode = 'demo';
  say(ceo, '이제 아이들이 건너 볼 차례예요!', 3);
  const kb = ['student', 'studentG', 'studentB', 'studentG', 'student'];
  const at = [FEET[0], FEET[1], FEET[2], FEET[3], FEET[5]];
  kids = kb.map((b, i) => {
    const a = spawnAgent(b, { name: '아이', x: at[i][0] * 1.15 - 0.1, z: 11.6 + (i % 3) * 0.7, yaw: Math.PI, speed: 2, joined: false });
    a.kidDemo = true; a.tag.style.display = 'none';
    a.goTo(V(at[i][0], 0, at[i][1] + 0.02), () => (a.faceYaw = Math.PI));
    return a;
  });
  await until(() => kids.every((k) => !k.dest), 10);
  await sleep(0.6);
  kids.forEach((k) => ring(V(k.g.position.x, SW, k.g.position.z), '#ffe101', 0.42, 0.7));
  say(kids[1], '멈춤!', 1.6); await sleep(1.5);
  kids.forEach((k) => (k.headYaw = 0.9)); say(kids[2], '왼쪽!', 1.4); await sleep(1.3);
  kids.forEach((k) => (k.headYaw = -0.9)); say(kids[3], '오른쪽!', 1.4); await sleep(1.3);
  kids.forEach((k) => (k.headYaw = 0));
  Sound.play('whistle'); say(friends.hodam, '삐익~ 초록불! 손 들고 건너요!', 3);
  friends.hodam.rig.wave = 2.4;
  S.pedWant = true; signal('amber');
  await until(() => S.pedGreen, 12);
  await sleep(0.6);
  kids.forEach((k, i) => { k.handsUp = 1; k.goTo(V(k.g.position.x, 0, -ROAD - 0.7), () => { k.handsUp = 0; k.goTo(V(0.3 + i * 0.6, 0, -6.4 - (i % 2) * 0.45), () => { k.faceYaw = 0; k.handsUp = 1; k.cheer = 1; k.rig.jump = 0.42; }); }); });
  await until(() => kids.every((k) => k.g.position.z < -ROAD - 0.5), 12);
  crowd.forEach((a) => later(rnd(0, 0.5), () => { a.rig.jump = 0.42; a.rig.joy = 1.4; }));
  party(1.3, -5.6, 50);
  await sleep(1.2);
  card('cross');
  S.steps[4] = true; renderSteps();
  await sleep(2.2);
  runPhoto();
}

const SHOT = { pos: V(0.05, 4.3, 15.4), look: V(0.05, 2.3, 5), fov: 37.5 };
async function runPhoto() {
  S.state = 'photo';
  const tori = join('tori');
  tori.helper = false;
  tori.g.position.set(-6.5, SW, 9.5);
  card('care');
  say(friends.miri, '1년 동안 제가 점검하러 올게요!', 3.4);
  const crowd = agents.filter((a) => a.joined);
  crowd.sort((a, b) => a.ch.h - b.ch.h);
  const rows = [[], [], []];
  const per = Math.ceil(crowd.length / 3);
  crowd.forEach((a, i) => rows[Math.min(2, Math.floor(i / per))].push(a));
  // 플레이어는 맨 앞줄 가운데
  rows.forEach((r) => { const k = r.indexOf(player); if (k >= 0) r.splice(k, 1); });
  rows[0].splice(Math.floor(rows[0].length / 2), 0, player);
  const zRow = [7.3, 6.5, 5.7];
  rows.forEach((r, ri) => r.forEach((a, i) => {
    const x = -2.3 + (i - (r.length - 1) / 2) * 0.74 + (ri === 1 ? 0.37 : 0);
    a.lock = true;
    a.goTo(V(x, 0, zRow[ri]), () => { a.faceYaw = 0; });
  }));
  cam.mode = 'photo';
  await until(() => crowd.every((a) => !a.dest), 14);
  crowd.forEach((a) => (a.faceYaw = 0));
  say(tori, '다 같이 웃어요~ 하나, 둘, 셋!', 3);
  for (let i = 0; i < 3; i++) { Sound.play('beep'); await sleep(0.7); }
  crowd.forEach((a, i) => { a.handsUp = i % 3 === 0 ? 0 : 1; a.cheer = 1; if (i % 3 === 0) a.rig.joy = 1.2; });
  kids.forEach((k) => { k.handsUp = 1; k.cheer = 1; });
  party(-2, 7.4, 60);
  await sleep(0.55);
  bubbles.forEach((b) => (b.until = 0));
  labelsEl.style.visibility = 'hidden';
  const shot = capture();
  labelsEl.style.visibility = '';
  pedRed(); // 사진을 찍을 때까지 차가 기다려 준다
  Sound.play('shutter');
  if (!CALM) { const fl = $('#flash'); fl.style.transition = 'none'; fl.style.opacity = 1; requestAnimationFrame(() => { fl.style.transition = 'opacity .7s'; fl.style.opacity = 0; }); }
  S.steps[5] = true; renderSteps();
  Sound.play('fanfare');
  await sleep(1.2);
  showFinal(shot);
}

function capture() { // 기기와 상관없이 가로 1600×1000으로 따로 찍는다
  const pr = renderer.getPixelRatio(), fa = camera.aspect, ff = camera.fov;
  const W0 = 1600, H0 = 1000;
  renderer.setPixelRatio(1); renderer.setSize(W0, H0, false);
  camera.aspect = W0 / H0; camera.fov = SHOT.fov; camera.updateProjectionMatrix();
  camera.position.copy(SHOT.pos); camera.lookAt(SHOT.look);
  renderer.render(scene, camera);
  const src = canvas;
  const strip = Math.round(W0 * 0.11);
  const c = document.createElement('canvas'); c.width = W0; c.height = H0 + strip;
  const g = c.getContext('2d');
  g.drawImage(src, 0, 0, W0, H0);
  g.fillStyle = '#ffffff'; g.fillRect(0, H0, W0, strip);
  const ar = g.createLinearGradient(0, 0, W0, 0);
  ar.addColorStop(0, '#CADA1F'); ar.addColorStop(0.42, '#7cc63f'); ar.addColorStop(1, '#069CBB');
  g.fillStyle = ar; g.fillRect(0, H0, W0, Math.max(4, strip * 0.05));
  const pad = strip * 0.32;
  g.fillStyle = '#0F172A'; g.font = `800 ${Math.round(strip * 0.27)}px ${FONT}`; g.textBaseline = 'alphabetic';
  g.fillText('노란발자국 캠페인 · 우리 동네 통학로 지키기', pad, H0 + strip * 0.5);
  const d = new Date();
  g.fillStyle = '#57636b'; g.font = `500 ${Math.round(strip * 0.19)}px ${FONT}`;
  g.fillText(`${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일 · ${ROLES[S.role].teamName} · 함께한 사람 ${setPeople()}명`, pad, H0 + strip * 0.8);
  if (logoImg.complete) { const lh = strip * 0.26, lw = lh * logoImg.width / logoImg.height; g.drawImage(logoImg, W0 - pad - lw, H0 + strip * 0.38, lw, lh); }
  const url = c.toDataURL('image/png');
  renderer.setPixelRatio(pr); renderer.setSize(innerWidth, innerHeight, false);
  camera.aspect = fa; camera.fov = ff; camera.updateProjectionMatrix();
  camera.position.copy(cam.pos); camera.lookAt(cam.look);
  return url;
}
const logoImg = new Image(); logoImg.src = 'assets/logo.png';

function showFinal(shot) {
  const sec = Math.round((performance.now() - S.t0) / 1000);
  const n = setPeople();
  $('#shotImg').src = shot; $('#btnSave').href = shot;
  $('#finalLead').textContent = `${ROLES[S.role].teamName}, ${n}명이 ${sec >= 60 ? Math.floor(sec / 60) + '분 ' : ''}${sec % 60}초 만에 횡단보도 앞을 아이들이 안전하게 기다리는 자리로 바꿨어요.`;
  $('#sum').innerHTML = [['7', '노란발자국(쌍)', 'y'], ['4', '노란정지선(장)', 'y'], ['1', '가로등 직물시트', ''], ['3', '노란볼라드', 'y'], [n, '함께한 사람', '']]
    .map(([v, l, c]) => `<div><b class="${c}">${v}</b><span>${l}</span></div>`).join('');
  $('#notes').innerHTML = S.cards.map((k) => `<div><h5>${CARDS[k].t}</h5><p>${CARDS[k].p}</p></div>`).join('');
  $('#final').classList.remove('hidden');
  S.state = 'final';
}

// ---------- 카메라 ----------
function camUpdate(dt) {
  const portrait = innerWidth < innerHeight;
  let pos, look, fov = portrait ? 47 : 37;
  if (cam.mode === 'follow' && player) {
    const p = player.g.position;
    const tx = clamp(p.x, -6, 6.5), tz = clamp(p.z, 5, 9);
    pos = portrait ? V(tx * 0.8 + 0.4, 7.5, tz + 8.1) : V(tx * 0.92 + 0.1, 5.2, tz + 8.5);
    look = portrait ? V(tx * 0.8 + 0.4, 0.7, tz - 3.3) : V(tx * 0.92 + 0.1, 0.95, tz - 2.9);
    if (!portrait && innerHeight < 480) look.set(look.x, 0.3, tz - 1.4); // 눕힌 휴대폰은 아래 단추에 내 캐릭터가 가리지 않게 올려 잡는다
  } else if (cam.mode === 'demo') {
    pos = portrait ? V(1.1, 8.2, 13.9) : V(0.45, 5.5, 14.3);
    look = portrait ? V(1.1, 1.5, 0) : V(0.45, 0.8, 1.5);
  } else if (cam.mode === 'photo') {
    pos = portrait ? V(-1.75, 5.0, 17.8) : SHOT.pos.clone();
    look = portrait ? V(-1.75, 3.2, 4.4) : SHOT.look.clone(); if (!portrait) fov = SHOT.fov; else fov = 45;
  } else if (cam.mode === 'intro') {
    const t = CALM ? 1.1 : now * 0.09;
    pos = portrait ? V(Math.sin(t) * 3 + 1, 11, 25) : V(Math.sin(t) * 5 - 0.5, 8.2, 20 + Math.cos(t) * 1.2);
    look = portrait ? V(1, 5.4, 0) : V(0.5, 1.1, 0);
  }
  if (!pos) return;
  const k = cam.snap ? 1 : 1 - Math.exp(-dt * (cam.mode === 'follow' ? 4 : 2));
  cam.pos.lerp(pos, k); cam.look.lerp(look, k);
  cam.fov = cam.snap ? fov : lerp(cam.fov || fov, fov, k);
  cam.snap = false;
  if (Math.abs(camera.fov - cam.fov) > 0.01) { camera.fov = cam.fov; camera.updateProjectionMatrix(); }
  camera.position.copy(cam.pos); camera.lookAt(cam.look);
  light.follow(cam.look.x * (cam.mode === 'intro' ? 0.3 : 1), cam.mode === 'follow' ? cam.look.z - 3.6 : -2.5, cam.mode === 'follow' ? 17 : 21);
}
function onResize() {
  camera.aspect = innerWidth / innerHeight;
  camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
}
addEventListener('resize', onResize);

// ---------- 안내 화살표·버튼·라벨 ----------
const guide = new THREE.Group(), gm = new Mold();
gm.add(limb([[0, 0.34, 0], [0, 0.2, 0]], () => 0.05, 14, 3), '#19b3d3', {}); gm.add(new THREE.ConeGeometry(0.15, 0.2, 22).rotateX(Math.PI).translate(0, 0.08, 0), '#069CBB', {});
const gArrow = mesh(gm.geometry(), CLAY, 0, 0, 0, false); guide.add(gArrow);
const gRing = new THREE.Mesh(ringGeo, new THREE.MeshBasicMaterial({ color: '#069CBB', transparent: true, depthWrite: false, toneMapped: false })); gRing.renderOrder = 3; scene.add(gRing);
scene.add(guide);
let lastVerb = '';
function uiUpdate(dt) {
  const playing = S.state === 'play';
  const f = playing ? (player.task && player.task.avail ? player.task : null) : null;
  const near = playing && !f ? focusTask() : null;
  const show = f || (near && Math.hypot(near.pos.x - player.g.position.x, near.pos.z - player.g.position.z) < 2.2 ? near : null);
  const rec = playing ? (f || recommended()) : null;
  guide.visible = gRing.visible = !!rec;
  if (rec) {
    guideKick = Math.max(0, guideKick - dt * 1.1);
    const top = rec.type === 'lamp' ? 1.9 : rec.type === 'flyer' ? 2.12 : rec.type === 'bollard' ? 1.05 : 0.62, b = Math.abs(Math.sin(now * 4.2)), k = guideKick;
    guide.position.lerp(_g.set(rec.pos.x, SW + top + b * (0.12 + k * 0.4), rec.pos.z + (rec.type === 'lamp' || rec.type === 'flyer' ? 0.32 : 0)), Math.min(1, dt * 14));
    guide.rotation.y += dt * 2.4; gArrow.scale.set(1 + k * 0.5 - b * 0.05, 1 + k * 0.5 + b * 0.06, 1 + k * 0.5 - b * 0.05);
    const q = (now * 0.75) % 1, r = rec.type === 'dirt' ? 0.95 : rec.kind === 'band' ? 0.7 : 0.42;
    gRing.position.set(rec.pos.x, SW + 0.014, rec.pos.z); gRing.scale.setScalar(r * (0.55 + 0.5 * q)); gRing.material.opacity = 0.75 * (1 - q) * smooth(0, 0.15, q);
  }
  let verb, prog = 0;
  if (show) { verb = show.verb(); prog = show.n / show.need; } else verb = '바닥을 눌러 움직여요';
  if (verb !== lastVerb) { $('#actVerb').textContent = verb; lastVerb = verb; }
  $('#actBar').style.width = Math.round(prog * 100) + '%';
  actBtn.classList.toggle('idle', !show);
  let hint = '';
  if (playing) {
    if (!S.steps[0]) hint = '흙이 보이는 곳을 누르면 빗자루로 쓸어요. 꾹 누르고 있으면 계속해요.';
    else if (S.slotDone < 5) hint = '파란 점선 자리를 누르고, 이형지를 떼고 고무망치로 두드려요.';
    else if (!S.steps[2]) hint = S.flyerDone < 3 ? '가로등 기둥에 붙은 광고물을 떼요.' : '가로등 기둥을 직물시트로 감싸요.';
    else if (!S.steps[3]) hint = '검정 볼라드를 노란 직물시트로 감싸요.';
    else if (!S.steps[1]) hint = '남은 노란발자국을 마저 붙여요.';
  }
  const h = $('#hint'); if (h.textContent !== hint) h.textContent = hint; h.style.display = hint ? '' : 'none';
}
const tmpV = V(), tmpH = V(), _g = V();
let hud, act, roof, labT = 0, tray = null, trayN = 0;
function labelsUpdate() {
  const w = innerWidth, h = innerHeight;
  if (trayN-- <= 0) { trayN = 9; tray = toastBox.children.length ? toastBox.getBoundingClientRect() : null; } // 자리는 열 장면에 한 번만 잰다(매번 재면 느려진다)
  const at = (el, x, y) => { el.style.transform = `translate(${x.toFixed(1)}px,${y.toFixed(1)}px) translate(-50%,-100%)`; }; // 자리를 다시 재지 않게 옮기기만 한다
  const place = (x, y, z) => { tmpV.set(x, y, z).project(camera); tmpV.x = ((tmpV.x + 1) / 2) * w; tmpV.y = ((1 - tmpV.y) / 2) * h; return tmpV.z < 1; };
  for (const a of agents) {
    const hb = a.ch.bones.head, p = tmpH.setFromMatrixPosition(hb.matrixWorld), tp = a.top || (a.top = p.clone()); // 쪼그려 앉으면 이름표도 따라 내려온다
    tp.lerp(p, p.distanceTo(tp) > 0.6 ? 1 : 0.16); const up = a.ch.h - a.ch.chestY - hb.userData.p.y;
    const on = (a.tagAlways || now < a.tagUntil) && S.state !== 'photo' && S.state !== 'final' && !a.kidDemo && S.state !== 'intro' && place(tp.x, tp.y + up + 0.1, tp.z);
    if (a.tagOn !== on) { a.tagOn = on; a.tag.style.opacity = on ? 1 : 0; }
    if (on) at(a.tag, tmpV.x, tmpV.y);
  }
  let me = null; // 내 캐릭터가 서 있는 자리(말풍선이 덮지 않게)
  if (S.state === 'play' && bubbles.length && player.top) { const t = player.top, q = player.g.position; place(t.x, t.y + 0.5, t.z); me = { x: tmpV.x, t: tmpV.y }; place(q.x, q.y, q.z); me.b = tmpV.y; }
  const put = [], tb = tray; // 말풍선끼리 겹치면 위로 비켜 쌓는다
  for (let i = bubbles.length - 1; i >= 0; i--) {
    const b = bubbles[i], p = b.agent.top || b.agent.g.position, up = b.agent.ch.h - b.agent.ch.chestY - b.agent.ch.bones.head.userData.p.y;
    if (now > b.until) { b.el.remove(); bubbles.splice(i, 1); continue; }
    if (!b.w) { b.w = b.el.offsetWidth; b.h = b.el.offsetHeight; hud = $('#hudTL').getBoundingClientRect(); act = $('#actionWrap').getBoundingClientRect(); roof = $('#board').getBoundingClientRect().bottom; }
    if (!place(p.x, p.y + up + (b.agent.kidDemo ? 0.12 : 0.42), p.z)) { at(b.el, -999, 0); continue; }
    const q = { x: clamp(tmpV.x, b.w / 2 + 8, w - b.w / 2 - 8), y: Math.min(tmpV.y, h - 14), w: b.w, h: b.h };
    if (S.state === 'play' && q.x - q.w / 2 < act.right && q.x + q.w / 2 > act.left) q.y = Math.min(q.y, act.top - 12); // 누르는 단추와 안내 글은 비워 둔다
    if (tb && q.x - q.w / 2 < tb.right && q.x + q.w / 2 > tb.left && q.y > tb.top - 10 && q.y - q.h < tb.bottom + 8) q.y = tb.top > h / 2 ? tb.top - 12 : tb.bottom + q.h + 8; // 알림 카드도 가리지 않는다
    if (me && b.agent !== player && Math.abs(q.x - me.x) < q.w / 2 + 30 && q.y > me.t - 32 && q.y - q.h < me.b) q.y = me.t - 32;
    for (let r = 0; r < 3; r++) for (const o of put) if (Math.abs(q.x - o.x) < (q.w + o.w) / 2 && q.y > o.y - o.h - 12 && q.y - q.h < o.y + 6) q.y = o.y - o.h - 12;
    if (q.y - q.h < hud.bottom && q.x - q.w / 2 < hud.right + 8) q.x = hud.right + 8 + q.w / 2; // 왼쪽 위 안내판은 가리지 않는다
    if (w > h && q.y - q.h < roof + 6 && Math.abs(q.x - w / 2) < q.w / 2 + 215) q.y = roof + q.h + 6; // 위쪽 점수판도 비켜 간다
    if (h > w && q.y - q.h < (tb ? tb.bottom : roof) + 6) { b.until += now - labT; at(b.el, -999, 0); continue; } // 휴대폰에 자리가 없으면 앞 말풍선이 사라진 뒤에 보인다
    b.shift = lerp(b.shift ?? q.y - tmpV.y, q.y - tmpV.y, 0.2); b.dx = lerp(b.dx ?? q.x - tmpV.x, q.x - tmpV.x, 0.3); at(b.el, tmpV.x + b.dx, tmpV.y + b.shift); put.push(q);
  }
  labT = now;
}

// ---------- 시작 화면 ----------
function introPreviews() { // 고르기 그림은 놀이와 같은 렌더러로 찍는다
  const grid = $('#whoGrid'), PW = 264, PH = 300;
  const ps = new THREE.Scene(); ps.fog = new THREE.Fog('#d3edf3', 90, 99); const pl = lights(ps, { span: 1.6, size: 1024 }); pl.follow(0, 0);
  const pc = new THREE.PerspectiveCamera(24, PW / PH, 0.1, 20), pr = renderer.getPixelRatio();
  const pose = { student: { wave: 9, yaw: 0.42 }, teacher: { yaw: -0.4 }, company: { up: 1, yaw: 0.35 }, resident: { wave: 9, yaw: -0.35 } };
  renderer.setPixelRatio(1); renderer.setSize(PW, PH, false); renderer.setClearColor(0, 0);
  Object.entries(ROLES).forEach(([key, r]) => {
    const b = document.createElement('button'); b.className = 'who-btn' + (key === S.role ? ' on' : ''); b.type = 'button';
    b.setAttribute('aria-pressed', key === S.role);
    const cv = document.createElement('canvas'); cv.width = PW; cv.height = PH;
    const ch = makeChar(key), g = new Rig(ch), q = pose[key]; ps.add(ch.group); ch.group.rotation.y = q.yaw; g.t = 1; g.blinkT = 9; if (q.wave) g.wave = q.wave;
    for (let i = 0; i < 40; i++) g.update(1 / 60, { speed: 0, handsUp: q.up || 0, cheer: 0 });
    const h = ch.kid ? 1.3 : 1.68; pc.position.set(0, h * 0.6, h * 2.3); pc.lookAt(0, h * 0.462, 0);
    renderer.render(ps, pc); cv.getContext('2d').drawImage(canvas, 0, 0, PW, PH);
    ps.remove(ch.group);
    b.innerHTML = `<b>${r.label}</b><span>${r.desc}</span>`; b.prepend(cv);
    b.addEventListener('click', () => {
      S.role = key;
      grid.querySelectorAll('.who-btn').forEach((x) => { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', x === b); });
    });
    grid.appendChild(b);
  });
  pl.sun.dispose(); renderer.setPixelRatio(pr); onResize();
}
function startGame() {
  Sound.ensure();
  $('#intro').classList.add('hidden');
  $('#team').textContent = ROLES[S.role].teamName;
  player = new Agent(makeChar(S.role), { name: '나', player: true, x: -0.6, z: 8.4, speed: 3.1, yaw: Math.PI });
  ceo = new Agent(makeChar('ceo'), { name: '조용민 대표', tag: '조용민 대표', tagAlways: true, x: -3.0, z: 7.4, helper: true, rate: 1.25, yaw: 0.9 });
  pui = new Agent(makeChar('pui'), { name: '퍼이', tag: '퍼이', tagAlways: true, x: 1.3, z: 7.5, helper: true, rate: 1.4, yaw: -0.6 });
  friends.pui = pui;
  ceo.timer = 9; pui.timer = 7; ceo.rig.wave = 1.6;
  setPeople(); renderSteps();
  S.state = 'play'; S.t0 = performance.now();
  cam.mode = 'follow';
  setTimeout(() => say(ceo, '반가워요! 퍼블릭아이디 조용민이에요. 오늘은 이 횡단보도 앞을 아이들이 안전하게 기다리는 자리로 바꿔 봐요.', 5.2), 500);
  setTimeout(() => { say(pui, '먼저 흙이 보이는 곳을 눌러서 빗자루로 쓸어 봐요!', 4.2); pui.rig.wave = 1.2; }, 5600);
  canvas.focus();
}

// ---------- 버튼 ----------
$('#btnStart').addEventListener('click', startGame);
$('#btnHelp').addEventListener('click', () => $('#help').classList.remove('hidden'));
$('#btnHelpClose').addEventListener('click', () => $('#help').classList.add('hidden'));
$('#btnSound').addEventListener('click', (e) => { Sound.muted = !Sound.muted; e.currentTarget.textContent = Sound.muted ? '소리 켜기' : '소리 끄기'; });
$('#btnReset').addEventListener('click', () => location.reload());
$('#btnAgain').addEventListener('click', () => location.reload());

// ---------- 화면 밖이면 멈추고, 느린 기기에서는 선명도를 한 단계씩 낮춘다 ----------
let onScreen = true;
new IntersectionObserver((es) => { onScreen = es[es.length - 1].isIntersecting; }).observe(canvas);
const pace = { sum: 0, n: 0, k: 0, was: 0 };
function paceUpdate(ms) {
  if (ms > 200) return;
  pace.sum += ms; if (++pace.n < 70) return;
  const avg = pace.sum / pace.n; pace.sum = pace.n = 0;
  if (pace.was && pace.k < 3 && avg > pace.was * 0.92) { renderer.setPixelRatio(DPR * [1, 0.78][pace.k - 1]); pace.k = 2; } // 낮춰도 빨라지지 않으면 선명도를 되돌린다
  pace.was = 0;
  if (avg < 25 || pace.k >= 3) return;
  pace.was = avg; pace.k++;
  if (pace.k < 3) renderer.setPixelRatio(DPR * [0.78, 0.62][pace.k - 1]);
  else light.sun.castShadow = false;
}

// ---------- 메인 루프 ----------
let now = 0, last = performance.now();
function loop(t) {
  requestAnimationFrame(loop);
  const ms = t - last; last = t;
  if (!onScreen || document.hidden) return;
  paceUpdate(ms);
  const dt = clamp(ms / 1000, 0, 0.05); now += dt; uTime.value = CALM ? 0 : now;
  if (player) { playerUpdate(dt); player.veil.visible = S.state === 'play'; }
  for (const a of agents) { helperThink(a, dt); a.update(dt); }
  if (S.state === 'play') separate();
  if (S.state === 'play') for (const a of agents) { const p = a.g.position; p.x = clamp(p.x, -11, 11); p.z = clamp(p.z, ROAD + 0.3, 11.5); }
  if (!CALM || S.state !== 'intro') { carsUpdate(dt, S, () => {}); streetUpdate(dt, S.state === 'demo'); }
  for (let i = anims.length - 1; i >= 0; i--) { const a = anims[i]; a.t += dt; const k = Math.min(1, a.t / a.dur); a.fn(k, dt); if (k >= 1) { anims.splice(i, 1); if (a.done) a.done(); } }
  partsUpdate(dt); spotsUpdate();
  for (let i = rings.length - 1; i >= 0; i--) { const r = rings[i]; r.t += dt; const k = r.t / r.dur; r.m.scale.setScalar(r.r * (0.3 + k)); r.m.material.opacity = 0.9 * (1 - k); if (k >= 1) { scene.remove(r.m); r.m.material.dispose(); rings.splice(i, 1); } }
  if (clickRing.material.opacity > 0) { clickRing.material.opacity -= dt * 1.6; clickRing.scale.multiplyScalar(1 + dt * 0.8); }
  if (nopeT > 0) { nopeT -= dt; const k = 1 - nopeT / 0.8; nope.scale.setScalar(smooth(0, 0.16, k) * (1 + 0.18 * Math.sin(k * 26) * (1 - k))); nope.children.forEach((m) => (m.material.opacity = 1 - smooth(0.65, 1, k))); if (nopeT <= 0) nope.visible = false; }
  camUpdate(dt);
  uiUpdate(dt);
  renderer.render(scene, camera);
  labelsUpdate();
}

// ---------- 시작 ----------
const breath = () => new Promise((r) => setTimeout(r));
const loader = new THREE.TextureLoader();
const loadTex = (u) => new Promise((r) => loader.load(u, (t) => { t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = Math.min(8, renderer.capabilities.getMaxAnisotropy()); r(t); }, undefined, () => r(null)));
(async () => {
  try { await Promise.race([document.fonts.load(`800 40px ${FONT}`), new Promise((r) => setTimeout(r, 2500))]); } catch { /* 글꼴 없이도 진행 */ }
  const [foot, band, bollard] = await Promise.all(['foot-a', 'band-a', 'bollard-a'].map((n) => loadTex(`assets/${n}.webp`)));
  buildTextures({ foot, band, bollard }); await breath();
  buildWorld(scene); await breath();
  buildTasks(); await breath();
  await renderer.compileAsync(scene, camera);                 // 셰이더를 한꺼번에 미리 준비해 놀다가 끊기지 않게
  introPreviews();
  S.state = 'intro'; cam.mode = 'intro'; cam.snap = true;
  $('#loading').remove();
  requestAnimationFrame(loop);
  const rest = CHAR_KEYS.filter((k) => !ROLES[k]); // 나머지 인물은 고르는 동안 하나씩 미리 짓는다
  const warm = () => { const k = rest.shift(); if (k) { sculpt(k); setTimeout(warm, 70); } }; setTimeout(warm, 400);
  window.__game = { S, tasks, agents, cam, camera, scene, input, playerTo, recommended, start: startGame, renderer, get player() { return player; } };
})();
