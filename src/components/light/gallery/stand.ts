import { BufferAttribute, BufferGeometry, DoubleSide, Group, ImageBitmapLoader, LinearFilter, LinearMipmapLinearFilter, Mesh, Raycaster, RepeatWrapping, ShaderMaterial, Texture, Vector2 } from "three";
import type { V } from "../kit";
import { HEAD } from "../shaders";
import { board } from "../shapes";
import type { Extra, Stage } from "../stage";
import type { HallId } from "./plans";
import { hang, LONG, REEL, reel, ROLL, roll } from "./size";

export type Art = { title: string; kind: string; url: string; img: string; w: number; h: number };
/** film의 그림은 한 장에 cols칸씩 모아 둔 것(sheet) */
export type Show = { draft: Art[]; film: { sheet: string; cols: number; rows: number; list: Art[] } | null; toon: Art[] };

const PIC_V = HEAD + /* glsl */ `
uniform float uRig, uPhase, uFlow; attribute vec2 uv2; varying vec2 vUv, vAt; varying vec3 vP;
void main() { vec3 p = rigMove(position, uRig, uPhase); vec4 w = modelMatrix * vec4(p, 1.); vP = w.xyz; vUv = uv + vec2(0., -uFlow); vAt = uv2; gl_Position = projectionMatrix * viewMatrix * w; }`;
const PIC_F = HEAD + /* glsl */ `
uniform sampler2D tMap; uniform float uOn, uHot, uBack, uGrid; varying vec2 vUv, vAt; varying vec3 vP;
void main() {
  /* 빛 알갱이가 아래부터 모여 그림이 된다 */
  float n = hash(floor(vAt * vec2(uGrid, 44.))), k = uOn * 1.5 - vAt.y - n * .42; if (k <= 0.) discard;
  vec3 c = texture2D(tMap, vUv).rgb; c = min(pow(c, vec3(2.2)), .86); c = -log(1. - c) / 1.5;
  float z = length(cameraPosition - vP), back = gl_FrontFacing ? 1. : uBack;
  gl_FragColor = vec4((c * (.80 + uHot * .34) * back + uPale * exp(-k * 13.) * 1.6 * step(uOn, .999)) * haze(z) * uGain, 1.);
}`;

/** 네모 판 하나. put(가로 0~1, 세로 0~1) = 세상 자리, cut = 그림에서 쓸 자리(왼쪽, 아래, 폭, 높이) */
function patch(put: (u: number, v: number) => V, nx: number, ny: number, cut = [0, 0, 1, 1]) {
  const p: number[] = [], t: number[] = [], a: number[] = [], ix: number[] = [];
  for (let j = 0; j <= ny; j++) for (let i = 0; i <= nx; i++) { const u = i / nx, v = j / ny; p.push(...put(u, v)); a.push(u, v); t.push(cut[0] + u * cut[2], cut[1] + v * cut[3]); if (i < nx && j < ny) { const k = j * (nx + 1) + i; ix.push(k, k + 1, k + nx + 2, k, k + nx + 2, k + nx + 1); } }
  const g = new BufferGeometry(); g.setAttribute("position", new BufferAttribute(new Float32Array(p), 3)); g.setAttribute("uv", new BufferAttribute(new Float32Array(t), 2)); g.setAttribute("uv2", new BufferAttribute(new Float32Array(a), 2)); g.setIndex(ix); return g;
}

type Pic = { scene: HallId; mesh: Mesh; art: Art; on: number; wait: number; u: Record<string, { value: unknown }> };
/** 전시장에 그림을 건다. 그림은 뒤에서 풀어(ImageBitmap) 켜지는 순간 화면이 멈칫하지 않게 한다. pick(x, y) = 화면 자리(-1~1)에 있는 그림 */
export async function standHall(s: Stage, show: Show, still: boolean): Promise<Extra & { pick: (x: number, y: number) => Art | null }> {
  const group = new Group(), pics: Pic[] = [], texs: Texture[] = [], load = new ImageBitmapLoader().setOptions({ imageOrientation: "flipY", premultiplyAlpha: "none" }), ray = new Raycaster(), eye = new Vector2(), spin = new Group(); group.add(spin);
  const get = async (src: string, wrap = false) => { const t = new Texture(await load.loadAsync(src)); t.flipY = false; t.needsUpdate = true; t.minFilter = LinearMipmapLinearFilter; t.magFilter = LinearFilter; t.anisotropy = Math.min(8, s.gl.capabilities.getMaxAnisotropy()); if (wrap) t.wrapT = RepeatWrapping; texs.push(t); s.gl.initTexture(t); return t; };
  const hangUp = (scene: HallId, art: Art, g: BufferGeometry, map: Promise<Texture | null>, o: { rig?: number; phase?: number; back?: number; grid?: number; wait: number; into?: Group }) => {
    const u = { ...s.u, tMap: { value: null as Texture | null }, uOn: { value: 0 }, uHot: { value: 0 }, uFlow: { value: 0 }, uRig: { value: o.rig ?? 0 }, uPhase: { value: o.phase ?? 0 }, uBack: { value: o.back ?? 0.25 }, uGrid: { value: o.grid ?? 60 } };
    const mesh = new Mesh(g, new ShaderMaterial({ vertexShader: PIC_V, fragmentShader: PIC_F, uniforms: u, side: DoubleSide })); mesh.frustumCulled = false; mesh.renderOrder = 2; mesh.visible = false; (o.into ?? group).add(mesh);
    const pic: Pic = { scene, mesh, art, on: 0, wait: o.wait, u }; pics.push(pic); map.then((t) => { u.tMap.value = t; if (still && t) s.nudge(); }).catch(() => {});
  };
  // 걸린 시안. 첫 장면이라 바로 받고, 나머지 두 장면의 그림은 뒤이어 받는다
  hang(show.draft.map((a) => a.w / a.h)).forEach((f, i) => { const at = board(f.at, f.yaw, f.pitch), w = f.w - 0.1, h = f.h - 0.1; hangUp("draft", show.draft[i], patch((u, v) => at((u - 0.5) * w, (v - 0.5) * h, 0.01), 1, 1), get(show.draft[i].img), { rig: 1, phase: f.phase, back: 0.1, grid: 44 * (w / h), wait: i * 0.09 }); });
  const later = new Promise<void>((ok) => setTimeout(ok, 1600)), { sheet = "", cols = 1, rows = 1, list = [] } = show.film ?? {}, reelMap = list.length ? later.then(() => get(sheet)) : null;
  if (reelMap) for (let i = 0; i < REEL.n; i++) { const k = i < list.length ? i : (i - list.length + Math.round(list.length * 0.6)) % list.length, x = k % cols, y = Math.floor(k / cols), g = 0.03; hangUp("film", list[k], patch((u, v) => reel(i + g + u * (1 - g * 2), (v - 0.5) * REEL.pic), 8, 1, [x / cols, 1 - (y + 1) / rows, 1 / cols, 1 / rows]), reelMap, { back: 0.5, grid: 78, wait: i * 0.045, into: spin }); }
  ROLL.set.forEach((_, i) => { const a = show.toon[i]; if (!a) return; const len = LONG / ROLL.w / (a.h / a.w); hangUp("toon", a, patch((u, v) => roll(i, (u - 0.5) * (ROLL.w - 0.07), (1 - v) * LONG, 0.012), 1, 60, [0, 1 - len, 1, len]), later.then(() => get(a.img, true)), { back: 0.2, grid: 26, wait: i * 0.16 }); });
  let last = 0, hot: Pic | null = null;
  return {
    group,
    tick: ({ time, mirror, to, t }) => {
      if (mirror) return; const now = performance.now(), d = Math.min(0.1, (now - last) / 1000); last = now;
      spin.position.set(REEL.x, Math.sin(time * 0.8) * 0.08, REEL.z); spin.rotation.y = -time * 0.11; for (const c of spin.children) c.position.set(-REEL.x, 0, -REEL.z); spin.updateMatrixWorld(true);
      for (const p of pics) {
        const here = p.scene === to && t > 0.6 && !!p.u.tMap.value; if (!here) p.wait = Math.max(p.wait, p.scene === "film" ? 0.05 : 0.1);
        if (still || s.frozen !== null) p.on = here ? 1 : 0; else if (here) { if (p.wait > 0) p.wait -= d; else p.on = Math.min(1, p.on + d * 0.85); } else p.on = Math.max(0, p.on - d * 2.6);
        p.u.uOn.value = p.on; p.mesh.visible = p.on > 0; const h = p.u.uHot as { value: number }; h.value += ((p === hot ? 1 : 0) - h.value) * Math.min(1, d * 9);
        if (p.scene === "toon") (p.u.uFlow as { value: number }).value = time * 0.012 * (1 + (pics.indexOf(p) % 3) * 0.18);
      }
    },
    pick: (x, y) => { eye.set(x, y); ray.setFromCamera(eye, s.cam); const hit = ray.intersectObjects(pics.filter((p) => p.on > 0.6).map((p) => p.mesh), false)[0]; hot = hit ? pics.find((p) => p.mesh === hit.object)! : null; return hot?.art ?? null; },
    dispose: () => texs.forEach((t) => t.dispose()),
  };
}
