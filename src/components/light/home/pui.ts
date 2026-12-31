import { cross, type Ink, KIND, norm, RIG, TAU, TONE, type V } from "../kit";

type Pui = { d: Int16Array; v: Int16Array; i: Uint16Array; dn: Int8Array; vn: Int8Array; dq: Uint8Array; vq: Uint8Array };
let pui: Promise<Pui> | null = null;
/** 우리 마스코트 퍼이. 3D 모형에서 뽑아 둔 점과 면(public/light/pui.bin)을 한 번만 받는다 */
const load = () => (pui ??= fetch("/light/pui.bin").then((r) => { if (!r.ok) throw new Error("pui " + r.status); return r.arrayBuffer(); }).then((b) => {
  const [D, V, I] = new Uint32Array(b, 0, 3); let at = 12; const i2 = (n: number) => { const a = new Int16Array(b, at, n); at += n * 2; return a; };
  const d = i2(D * 3), v = i2(V * 3), i = new Uint16Array(b, at, I * 3); at += I * 6; const i1 = (n: number) => { const a = new Int8Array(b, at, n); at += n; return a; }, dn = i1(D * 3), vn = i1(V * 3);
  const dq = new Uint8Array(b, at, D); at += D; return { d, v, i, dn, vn, dq, vq: new Uint8Array(b, at, V) };
}).catch((e) => { pui = null; throw e; }));

/** 색 번호마다의 빛: 흰 배, 청록 몸, 노란 부리와 발, 눈, 빨강, 연두 */
const COAT = [[TONE.pale, 0.62], [TONE.teal, 1.5], [TONE.yellow, 1.35], [TONE.deep, 0], [TONE.coral, 1.5], [TONE.lime, 1.3]] as const, SKIN = [[TONE.pale, 0.44], [TONE.teal, 0.42], [TONE.yellow, 0.62]] as const;
export async function penguin(ink: Ink, c: V, size: number, yaw: number) {
  const { d, v, i, dn, vn, dq, vq } = await load(), k = size / 30000, C = Math.cos(yaw), S = Math.sin(yaw), r = ink.r;
  const put = (a: Int16Array, q: number): V => { const x = a[q * 3] * k, y = a[q * 3 + 1] * k, z = a[q * 3 + 2] * k; return [c[0] + x * C + z * S, c[1] + y, c[2] - x * S + z * C]; }, dir = (a: Int8Array, q: number): V => { const x = a[q * 3] / 127, y = a[q * 3 + 1] / 127, z = a[q * 3 + 2] / 127; return [x * C + z * S, y, -x * S + z * C]; };
  ink.move(RIG.breathe, 0, () => {
    for (let t = 0; t < i.length; t += 3) { const q = vq[i[t]]; ink.tri(put(v, i[t]), put(v, i[t + 1]), put(v, i[t + 2]), { n: [dir(vn, i[t]), dir(vn, i[t + 1]), dir(vn, i[t + 2])], glow: SKIN[q][1] * 0.62, tone: SKIN[q][0] }); }
    for (let t = 0; t < dq.length; t++) { const [tone, b] = COAT[dq[t]]; if (b) ink.dot(put(d, t), { s: 0.85 + r() ** 5 * 1.5, b: b * (0.55 + r() * 0.5), tone, n: dir(dn, t) }); }
    // 눈: 까만 눈동자와 두 점의 반짝임(모형의 눈 자리에서 재었다)
    for (const s of [-1, 1]) {
      const spin = ([x, y, z]: V): V => [x * C + z * S, y, -x * S + z * C], n = spin(norm([s * 0.43, 0.13, 0.89])), q = spin([s * 0.0835, 0.616, 0.2335]), o: V = [c[0] + q[0] * size + n[0] * 0.045, c[1] + q[1] * size + n[1] * 0.045, c[2] + q[2] * size + n[2] * 0.045], u = norm(cross([0, 1, 0], n)), w = cross(n, u);
      const at = (a: number, k: number, d = 0): V => [0, 1, 2].map((j) => o[j] + (u[j] * Math.cos(a) * 0.036 * k + w[j] * Math.sin(a) * 0.05 * k) * size + n[j] * d) as V;
      for (let i = 0; i < 28; i++) { const a = (i / 28) * TAU, b = ((i + 1) / 28) * TAU; ink.tri(at(0, 0), at(a, 1), at(b, 1), { glow: 0.0, tone: TONE.deep }); }
      ink.line(Array.from({ length: 28 }, (_, i) => at((i / 28) * TAU, 1.05, 0.004)), { closed: true, b: 1.1, w: 1.2, tone: TONE.pale });
      ink.dot([o[0] + (u[0] * 0.012 + w[0] * 0.022) * size + n[0] * 0.02, o[1] + (u[1] * 0.012 + w[1] * 0.022) * size + n[1] * 0.02, o[2] + (u[2] * 0.012 + w[2] * 0.022) * size + n[2] * 0.02], { s: 5, b: 2.6 }); ink.dot(at(4.1, 0.5, 0.02), { s: 2.4, b: 1.6 });
    }
  });
  for (let t = 0; t < 500; t++) { const q = Math.floor(r() * dq.length), p = put(d, q), n = dir(dn, q), e = r() ** 2 * 0.8; ink.dot([p[0] + n[0] * e, p[1] + n[1] * e, p[2] + n[2] * e], { s: 0.7 + r(), b: 0.6, tone: r() < 0.5 ? TONE.teal : TONE.pale, kind: KIND.twinkle, phase: r() }); }
}
