import type { Mask } from "../kit";
import type { SceneId } from "./plans";

const FONT = '"Pretendard Variable", Pretendard, "Malgun Gothic", sans-serif';
/** 장면마다 쓰는 글자. 실제로 붙이고 만든 것에 있는 말만 쓴다 */
const WORDS: Record<SceneId, string[]> = {
  road: ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "+", "-", "×", "÷", "=", "7 × 8 = 56"],
  fabric: ["오", "송", "Osong"],
  studio: ["거리에", "붙이는", "디자인", "디자인실", "2층", "웹툰", "홈페이지"],
  goods: ["친환경"],
  safety: ["30", ..."어린이보호구역"],
  os: ["오늘 할 일", "견적서", "명세서", "계약서", "가격표", "회의록", "소개서", "견적", "진행", "완료", "우리회사OS", "합계"],
};

function draw(text: string, px: number, weight: number): Mask {
  const c = document.createElement("canvas"), g = c.getContext("2d", { willReadFrequently: true })!, font = `${weight} ${px}px ${FONT}`;
  g.font = font; g.letterSpacing = `${-0.02 * px}px`;
  const m = g.measureText(text), pad = 4, w = (c.width = Math.ceil(m.actualBoundingBoxRight + m.actualBoundingBoxLeft) + pad * 2), h = (c.height = Math.ceil(px * 1.16));
  g.font = font; g.letterSpacing = `${-0.02 * px}px`; g.fillStyle = "#fff"; g.textBaseline = "alphabetic"; g.fillText(text, pad + m.actualBoundingBoxLeft, px * 0.92);
  const d = g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (let i = 0; i < a.length; i++) a[i] = d[i * 4 + 3]; return { w, h, a };
}
/** 그림을 밝기 그림으로. pick이 화소 하나의 밝기를 정한다 */
async function image(src: string, w: number, pick: (r: number, g: number, b: number, a: number) => number, cut = [0, 0, 1, 1]): Promise<Mask> {
  const i = new Image(); i.src = src; await i.decode(); const [x0, y0, x1, y1] = cut, sw = i.width * (x1 - x0), sh = i.height * (y1 - y0), h = Math.round((sh / sw) * w), c = Object.assign(document.createElement("canvas"), { width: w, height: h }), g = c.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(i, i.width * x0, i.height * y0, sw, sh, 0, 0, w, h); const d = g.getImageData(0, 0, w, h).data, a = new Uint8Array(w * h); for (let q = 0; q < a.length; q++) a[q] = pick(d[q * 4], d[q * 4 + 1], d[q * 4 + 2], d[q * 4 + 3]); return { w, h, a };
}
const alpha = (_r: number, _g: number, _b: number, a: number) => a, dark = (r: number, g: number, b: number) => Math.max(0, Math.min(255, (205 - (r * 0.3 + g * 0.59 + b * 0.11)) * 2.2));

export async function masksOf() {
  // fonts.load()는 범위가 겹치는 조각까지 다 받아 와서(약 260KB) 한 번 그려 보고 실제로 쓰는 파일만 기다린다(2026-12-31)
  for (const t of Object.values(WORDS).flat()) draw(t, 8, 800);
  await new Promise((r) => setTimeout(r, 50)); await document.fonts.ready;
  return async (id: string): Promise<Record<string, Mask>> => {
    const out: Record<string, Mask> = {}; for (const t of WORDS[id as SceneId] ?? []) out[t] = draw(t, 110, 800);
    const more: [string, Promise<Mask>][] = [];
    // 노란발자국과 멈춤선은 정본 그림을 그대로 따서 쓴다(모양을 새로 그리지 않는다)
    if (id === "safety") more.push(["feet", image("/light/feet.webp", 1100, (r, _g, _b, a) => (r > 120 ? a : 0))], ["line", image("/light/stopline.webp", 1500, (r, _g, _b, a) => (r > 150 ? a : 0))]);
    if (id === "goods") more.push(["logo", image("/logo-white.png", 480, alpha)]);
    if (id === "studio") more.push(["cut1", image("/webtoon/umbrella/07.webp", 420, dark, [0.1, 0.24, 0.92, 0.683])], ["cut2", image("/webtoon/umbrella/06.webp", 420, dark, [0.3, 0.36, 0.82, 0.641])], ["logo", image("/logo-white.png", 480, alpha)]);
    for (const [k, p] of more) { const m = await p.catch(() => null); if (m) out[k] = m; }
    return out;
  };
}
