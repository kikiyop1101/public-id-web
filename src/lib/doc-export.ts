// 종이 → PDF·그림 (브라우저 안에서만 — 서버로 보내지 않는다). jsPDF와 글꼴은 저장할 때 처음 받는다.
import { PAGE_H, PAGE_W, type Prim } from "./doc-sheet";

const PT = 72 / 25.4; // mm → pt
const FONT = (w: 400 | 700, all: boolean) => `/fonts/pretendard-doc-${w}${all ? "-all" : ""}.ttf`;

async function fontBinary(path: string): Promise<string> {
  const buf = new Uint8Array(await (await fetch(path)).arrayBuffer());
  let s = "";
  for (let i = 0; i < buf.length; i += 0x8000) s += String.fromCharCode(...buf.subarray(i, i + 0x8000));
  return s;
}

/** 글꼴 파일에 들어 있는 글자 — 없는 글자가 섞인 줄은 jsPDF가 통째로 빼먹으므로 그리기 전에 반드시 가린다 */
const covers = new Map<string, Promise<Set<number>>>();
function coverage(path: string): Promise<Set<number>> {
  const known = covers.get(path);
  if (known) return known;
  const reading = fetch(path)
    .then((r) => r.arrayBuffer())
    .then((b) => {
      const v = new DataView(b);
      const set = new Set<number>();
      for (let i = 0; i < v.getUint16(4); i++) {
        const e = 12 + i * 16;
        if (v.getUint32(e) !== 0x636d6170) continue; // 'cmap'
        const at = v.getUint32(e + 8);
        for (let t = 0; t < v.getUint16(at + 2); t++) {
          const sub = at + v.getUint32(at + 4 + t * 8 + 4);
          if (v.getUint16(sub) !== 4) continue;
          const n = v.getUint16(sub + 6) / 2;
          for (let g = 0; g < n; g++) {
            const end = v.getUint16(sub + 14 + g * 2);
            const start = v.getUint16(sub + 16 + n * 2 + g * 2);
            for (let c = start; c <= end && c !== 0xffff; c++) set.add(c);
          }
        }
      }
      return set;
    });
  covers.set(path, reading);
  reading.catch(() => covers.delete(path));
  return reading;
}

/** 우리 글꼴에 없는 글자(한자·이모지)가 든 줄 — 브라우저가 가진 글꼴로 그려 그림으로 넣는다 */
function textImage(p: Extract<Prim, { t: "text" }>) {
  const k = 14; // 1mm = 14px(약 355dpi)
  const g = document.createElement("canvas").getContext("2d")!;
  const font = `${p.b ? 700 : 400} ${p.size * k}px ${getComputedStyle(document.body).fontFamily}`;
  g.font = font;
  const w = Math.ceil(g.measureText(p.s).width) + 2;
  g.canvas.width = w;
  g.canvas.height = Math.ceil(p.size * k * 1.5);
  g.font = font;
  g.fillStyle = p.c ?? "#111a20";
  g.fillText(p.s, 0, p.size * k * 1.1);
  const x = p.a === "end" ? p.x - w / k : p.a === "middle" ? p.x - w / k / 2 : p.x;
  return { src: g.canvas.toDataURL("image/png"), x, y: p.y - p.size * 1.1, w: w / k, h: g.canvas.height / k };
}

/** 저장을 누르기 전에 미리 받아 두기 */
export function warmExport(): void {
  void import("jspdf");
  void coverage(FONT(400, false)).catch(() => undefined);
  void fetch(FONT(700, false)).catch(() => undefined);
}

export async function toPdf(pages: Prim[][], title: string): Promise<Blob> {
  const [{ jsPDF }, common] = await Promise.all([import("jspdf"), coverage(FONT(400, false))]);
  const inFont = (s: string, set: Set<number>) => [...s].every((ch) => set.has(ch.codePointAt(0)!));
  // 자주 쓰는 한글 2,350자에 없는 글자(뷁·샾)가 있으면 한글 전체 글꼴로 바꾼다
  const all = pages.flat().some((p) => p.t === "text" && !p.ph && !inFont(p.s, common));
  const have = all ? await coverage(FONT(400, true)) : common;
  const [regular, bold] = await Promise.all([fontBinary(FONT(400, all)), fontBinary(FONT(700, all))]);
  const doc = new jsPDF({ unit: "mm", format: "a4", compress: true, putOnlyUsedFonts: true });
  doc.addFileToVFS("r.ttf", regular);
  doc.addFont("r.ttf", "Pretendard", "normal");
  doc.addFileToVFS("b.ttf", bold);
  doc.addFont("b.ttf", "Pretendard", "bold");
  doc.setProperties({ title });
  pages.forEach((prims, i) => {
    if (i) doc.addPage();
    for (const p of prims) {
      if (p.t === "rect") {
        doc.setFillColor(p.c);
        doc.rect(p.x, p.y, p.w, p.h, "F");
      } else if (p.t === "line") {
        doc.setDrawColor(p.c);
        doc.setLineWidth(p.w);
        doc.setLineDashPattern(p.dash ? [1.6, 1.4] : [], 0);
        doc.line(p.x1, p.y1, p.x2, p.y2);
      } else if (p.t === "img") {
        doc.addImage(p.src, "PNG", p.x, p.y, p.w, p.h);
      } else if (!p.ph && !inFont(p.s, have)) {
        const im = textImage(p);
        doc.addImage(im.src, "PNG", im.x, im.y, im.w, im.h);
      } else if (!p.ph) {
        doc.setFont("Pretendard", p.b ? "bold" : "normal");
        doc.setFontSize(p.size * PT);
        doc.setTextColor(p.c ?? "#111a20");
        doc.text(p.s, p.x, p.y, { align: p.a === "end" ? "right" : p.a === "middle" ? "center" : "left" });
      }
    }
  });
  return doc.output("blob");
}

/** 인쇄 — 창에서 'PDF로 저장'을 고르면 쪽 제목이 파일 이름이 되므로 잠깐 바꿔 둔다 */
export function printAs(name: string): void {
  const title = document.title;
  document.title = name;
  window.print();
  document.title = title;
}

const loadImg = (src: string) =>
  new Promise<HTMLImageElement>((ok, no) => {
    const im = new Image();
    im.onload = () => ok(im);
    im.onerror = no;
    im.src = src;
  });

/** 그림 한 장(A4 가로 1,654px = 200dpi). 여러 쪽이면 세로로 잇고, 아이폰이 한 번에 그리는 한도(약 1,677만 화소)를 넘으면 그만큼 줄인다. */
export async function toPng(pages: Prim[][]): Promise<Blob> {
  const k = Math.min(1654 / PAGE_W, Math.sqrt(16_000_000 / (PAGE_W * PAGE_H * pages.length)));
  const cv = document.createElement("canvas");
  cv.width = Math.round(PAGE_W * k);
  cv.height = Math.round(PAGE_H * k) * pages.length;
  const g = cv.getContext("2d")!;
  g.fillStyle = "#fff";
  g.fillRect(0, 0, cv.width, cv.height);
  const family = getComputedStyle(document.body).fontFamily;
  const text = pages.flat().flatMap((p) => (p.t === "text" && !p.ph ? [p.s] : [])).join("");
  await Promise.all([400, 700].map((w) => document.fonts.load(`${w} 24px ${family}`, text)));
  g.fontKerning = "none";
  for (const [i, prims] of pages.entries()) {
    g.setTransform(k, 0, 0, k, 0, Math.round(PAGE_H * k) * i);
    for (const p of prims) {
      if (p.t === "rect") {
        g.fillStyle = p.c;
        g.fillRect(p.x, p.y, p.w, p.h);
      } else if (p.t === "line") {
        g.strokeStyle = p.c;
        g.lineWidth = p.w;
        g.setLineDash(p.dash ? [1.6, 1.4] : []);
        g.beginPath();
        g.moveTo(p.x1, p.y1);
        g.lineTo(p.x2, p.y2);
        g.stroke();
      } else if (p.t === "img") {
        g.drawImage(await loadImg(p.src), p.x, p.y, p.w, p.h);
      } else if (!p.ph) {
        g.fillStyle = p.c ?? "#111a20";
        g.textAlign = p.a === "end" ? "right" : p.a === "middle" ? "center" : "left";
        g.font = `${p.b ? 700 : 400} ${p.size}px ${family}`;
        g.fillText(p.s, p.x, p.y);
      }
    }
  }
  return new Promise((ok, no) => cv.toBlob((b) => (b ? ok(b) : no(new Error("그림을 만들지 못했습니다"))), "image/png"));
}

/** 흰 종이에 찍은 도장 사진 → 바탕을 지운 PNG(긴 변 360px). 종이의 밝기를 재서 그보다 어둡거나 붉은 곳만 남긴다. */
export async function stampFromPhoto(file: File): Promise<string> {
  const url = URL.createObjectURL(file);
  const im = await loadImg(url).finally(() => URL.revokeObjectURL(url));
  const s = Math.min(1, 720 / Math.max(im.width, im.height));
  const cv = document.createElement("canvas");
  cv.width = Math.max(1, Math.round(im.width * s));
  cv.height = Math.max(1, Math.round(im.height * s));
  const g = cv.getContext("2d", { willReadFrequently: true })!;
  g.drawImage(im, 0, 0, cv.width, cv.height);
  const d = g.getImageData(0, 0, cv.width, cv.height);
  const px = d.data;
  // 이미 바탕이 투명한 도장 그림이면 그대로 쓴다
  let clear = 0;
  for (let i = 3; i < px.length; i += 4) if (px[i] < 20) clear++;
  if (clear < px.length / 4 / 10) {
    // 종이는 붉은기(빨강 − 초록·파랑 평균)가 거의 없다. 도장이 붉으면 붉은기로, 아니면 어두움으로 가린다.
    const red = (i: number) => px[i] - (px[i + 1] + px[i + 2]) / 2;
    const sample: number[] = [];
    for (let i = 0; i < px.length; i += 4 * 7) sample.push(red(i));
    sample.sort((a, b) => a - b);
    const paper = sample[Math.floor(sample.length * 0.5)];
    const peak = sample[Math.floor(sample.length * 0.985)];
    const isRed = peak - paper > 40;
    const lum = (i: number) => (px[i] + px[i + 1] + px[i + 2]) / 3;
    for (let i = 0; i < px.length; i += 4) {
      const t = isRed ? (red(i) - paper - 14) / (peak - paper - 14) : (150 - lum(i)) / 90;
      px[i + 3] = Math.round(255 * Math.min(1, Math.max(0, t * 1.4)));
      if (isRed) {
        px[i] = 200;
        px[i + 1] = 38;
        px[i + 2] = 30;
      }
    }
  }
  // 도장만 남게 여백을 자른다
  let x0 = cv.width, y0 = cv.height, x1 = 0, y1 = 0;
  for (let y = 0; y < cv.height; y++)
    for (let x = 0; x < cv.width; x++)
      if (px[(y * cv.width + x) * 4 + 3] > 90) {
        x0 = Math.min(x0, x);
        x1 = Math.max(x1, x);
        y0 = Math.min(y0, y);
        y1 = Math.max(y1, y);
      }
  if (x1 <= x0 || y1 <= y0) throw new Error("도장을 찾지 못했습니다");
  g.putImageData(d, 0, 0);
  const side = Math.max(x1 - x0, y1 - y0) + 1;
  const out = document.createElement("canvas");
  out.width = out.height = Math.min(360, side);
  const r = out.width / side;
  out.getContext("2d")!.drawImage(cv, x0, y0, x1 - x0 + 1, y1 - y0 + 1, ((side - (x1 - x0 + 1)) / 2) * r, ((side - (y1 - y0 + 1)) / 2) * r, (x1 - x0 + 1) * r, (y1 - y0 + 1) * r);
  return out.toDataURL("image/png");
}
