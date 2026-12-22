// 거래명세서·견적서 만들기(/tools/*) — 종이 한 장을 '그릴 것 목록'으로 만드는 순수 함수(2026-12-23).
// 화면(SVG)·PDF·그림이 모두 이 목록 하나를 그린다 — 화면에서 본 그대로가 PDF다. 단위는 전부 mm.
// 글자 폭은 PDF에 넣는 글꼴(public/fonts/pretendard-doc-*.ttf)에서 뽑은 표로 잰다 — 서버·브라우저·PDF가 같은 자리에서 줄을 바꾼다.
import FONT from "./doc-font-widths.json" with { type: "json" };

export type DocKind = "statement" | "quote";
export type Vat = "ex" | "in" | "free";
export type Party = { name: string; bizNo: string; ceo: string; addr: string; biz: string; item: string; tel: string };
export type Row = { date: string; name: string; spec: string; qty: string; unit: string; price: string };
export type Doc = {
  kind: DocKind;
  no: string;
  date: string; // yyyy-mm-dd
  seller: Party;
  stamp: string; // data URL
  bank: string;
  buyer: Party;
  rows: Row[];
  vat: Vat;
  memo: string;
  until: string;
  delivery: string;
  pay: string;
  twoUp: boolean; // 거래명세서 — A4 한 장에 공급받는자·공급자 보관용 두 벌
};

type TextPrim = { t: "text"; x: number; y: number; s: string; size: number; b?: boolean; a?: "start" | "middle" | "end"; c?: string; ph?: boolean };
export type Prim =
  | TextPrim
  | { t: "line"; x1: number; y1: number; x2: number; y2: number; w: number; c: string; dash?: boolean }
  | { t: "rect"; x: number; y: number; w: number; h: number; c: string }
  | { t: "img"; x: number; y: number; w: number; h: number; src: string };

export const PAGE_W = 210;
export const PAGE_H = 297;
const INK = "#111a20";
const SOFT = "#55616a";
const RULE = "#c9d0d3";
const TINT = "#f2f4f5";
const GHOST = "#a9b4ba"; // 아직 안 적은 자리(화면에만)

export const emptyParty = (): Party => ({ name: "", bizNo: "", ceo: "", addr: "", biz: "", item: "", tel: "" });
export const emptyRow = (): Row => ({ date: "", name: "", spec: "", qty: "", unit: "", price: "" });
export const emptyDoc = (kind: DocKind): Doc => ({
  kind, no: "", date: "", seller: emptyParty(), stamp: "", bank: "", buyer: emptyParty(), rows: [emptyRow()], vat: "ex", memo: "",
  until: kind === "quote" ? "견적일부터 14일" : "", delivery: "", pay: "", twoUp: false,
});

// ── 숫자 ────────────────────────────────────────────────────────────────
export const num = (s: string): number => {
  const n = Number(s.replace(/[^\d.-]/g, ""));
  return Number.isFinite(n) ? n : 0;
};
export const comma = (n: number) => n.toLocaleString("ko-KR");
const digitsOf = (s: string) => (s.trim() === "" ? "" : comma(num(s)));
export const rowUsed = (r: Row) => [r.name, r.spec, r.qty, r.price].some((v) => v.trim() !== "");

/** 줄 하나의 공급가액·세액. 부가세 포함 단가는 합계를 지키고 공급가액을 거꾸로 낸다(원 단위 반올림). */
export function calcRow(r: Row, vat: Vat): { supply: number; tax: number } {
  if (r.price.trim() === "") return { supply: 0, tax: 0 };
  const amount = Math.round(num(r.price) * (r.qty.trim() === "" ? 1 : num(r.qty)));
  if (vat === "free") return { supply: amount, tax: 0 };
  if (vat === "ex") return { supply: amount, tax: Math.round(amount * 0.1) };
  const supply = Math.round(amount / 1.1);
  return { supply, tax: amount - supply };
}

export function calcTotals(doc: Pick<Doc, "rows" | "vat">): { supply: number; tax: number; total: number } {
  let supply = 0;
  let tax = 0;
  for (const r of doc.rows) {
    const c = calcRow(r, doc.vat);
    supply += c.supply;
    tax += c.tax;
  }
  return { supply, tax, total: supply + tax };
}

/** 345000 → "일금 삼십사만오천원정" */
export function koreanAmount(value: number): string {
  const neg = value < 0;
  let n = Math.abs(Math.round(value));
  if (n === 0) return "일금 영원정";
  const D = ["", "일", "이", "삼", "사", "오", "육", "칠", "팔", "구"];
  const S = ["", "십", "백", "천"];
  const B = ["", "만", "억", "조", "경", "해"];
  let out = "";
  for (let g = 0; n > 0; g++, n = Math.floor(n / 10000)) {
    const part = n % 10000;
    if (!part) continue;
    let s = "";
    for (let i = 3; i >= 0; i--) {
      const d = Math.floor(part / 10 ** i) % 10;
      if (d) s += D[d] + S[i];
    }
    out = s + B[g] + out;
  }
  return `일금 ${neg ? "마이너스 " : ""}${out}원정`;
}

export const dateKo = (ymd: string) => {
  const m = ymd.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  return m ? `${m[1]}년 ${Number(m[2])}월 ${Number(m[3])}일` : ymd;
};

// ── 글자 폭과 줄바꿈 ─────────────────────────────────────────────────────
type Metric = { ascii: number[]; hangul: number; base: number; other: Record<string, number> };
const METRICS = FONT as unknown as Record<"400" | "700", Metric>;

export function textW(s: string, size: number, bold = false): number {
  const m = METRICS[bold ? "700" : "400"];
  let w = 0;
  for (const ch of s) {
    const c = ch.codePointAt(0)!;
    w += c >= 0x20 && c < 0x7f ? m.ascii[c - 0x20] : c >= 0xac00 && c <= 0xd7a3 ? m.hangul : (m.other[ch] ?? m.base);
  }
  return (w / 2048) * size;
}

/** 어절에서 줄을 바꾸고, 한 어절이 칸보다 길면 글자에서 바꾼다. */
export function wrap(s: string, maxW: number, size: number, bold = false): string[] {
  const lines: string[] = [];
  for (const para of s.split("\n")) {
    let cur = "";
    for (const word of para.split(/(\s+)/)) {
      if (textW(cur + word, size, bold) <= maxW) {
        cur += word;
        continue;
      }
      if (cur.trim()) lines.push(cur.trimEnd());
      cur = "";
      for (const ch of word.trimStart()) {
        if (cur && textW(cur + ch, size, bold) > maxW) {
          lines.push(cur);
          cur = "";
        }
        cur += ch;
      }
    }
    lines.push(cur.trimEnd());
  }
  return lines;
}

/** 한 줄 칸에 들어가게 글자를 줄인다. */
const fit = (s: string, maxW: number, size: number, bold = false) => Math.min(size, (size * maxW) / (textW(s, size, bold) || 1));
/** 조금 줄여서 되면 한 줄, 아니면 작은 글자로 여러 줄 — 긴 상호·주소가 옆 칸을 덮거나 잘리지 않게 */
function fitLines(s: string, maxW: number, size: number, small: number, bold = false): { lines: string[]; size: number } {
  const one = fit(s, maxW, size, bold);
  return one >= size * 0.8 ? { lines: [s], size: one } : { lines: wrap(s, maxW, small, bold), size: small };
}

// ── 그리기 ──────────────────────────────────────────────────────────────
class Pen {
  prims: Prim[] = [];
  dy: number; // 두 벌일 때 아래쪽 벌을 내려 그린다
  constructor(dy: number) {
    this.dy = dy;
  }
  /** cy = 글자 줄의 세로 가운데 */
  text(s: string, x: number, cy: number, size: number, o: Partial<Omit<TextPrim, "t" | "s" | "x" | "y" | "size">> = {}) {
    if (s) this.prims.push({ t: "text", s, x, y: this.dy + cy + size * 0.355, size, ...o });
  }
  h(x1: number, x2: number, y: number, w = 0.15, c = RULE) {
    this.prims.push({ t: "line", x1, x2, y1: this.dy + y, y2: this.dy + y, w, c });
  }
  v(x: number, y1: number, y2: number, w = 0.15, c = RULE) {
    this.prims.push({ t: "line", x1: x, x2: x, y1: this.dy + y1, y2: this.dy + y2, w, c });
  }
  rect(x: number, y: number, w: number, h: number, c = TINT) {
    this.prims.push({ t: "rect", x, y: this.dy + y, w, h, c });
  }
  img(src: string, x: number, y: number, w: number, h: number) {
    this.prims.push({ t: "img", src, x, y: this.dy + y, w, h });
  }
}

const L = 15;
const R = PAGE_W - 15;
const W = R - L;

type Cell = { label: string; value: string; ghost?: string; bold?: boolean; stamp?: string; suffix?: string };

/** 두 칸 줄은 이름 칸을 넓게 — 칸의 왼쪽 끝·폭·값이 시작하는 자리·값이 들어갈 폭 */
function cellBox(w: number, k: number, n: number, i: number, suffix: boolean) {
  const cw = (w - 7 * k) / n;
  const x = n === 2 && i === 1 ? cw * 1.12 : 0;
  const width = n === 2 ? (i === 0 ? cw * 1.12 : cw * 0.88) : cw;
  const lead = (n === 2 && i === 1 ? 11 : 14.5) * k;
  return { x: 7 * k + x, width, lead, room: width - lead - 1.5 * k - (suffix ? 6 * k : 0) };
}
const cellText = (c: Cell, room: number, k: number) => fitLines(c.value || c.ghost || "", room, (c.bold ? 3.9 : 3.35) * k, 3.05 * k, c.bold);

/** 공급자·공급받는자 칸 — 왼쪽 세로 이름표 + 줄마다 한두 칸. 그린 높이를 돌려준다. */
function partyBox(p: Pen, x: number, y: number, w: number, k: number, title: string, lines: { h: number; cells: Cell[] }[]): number {
  const tab = 7 * k;
  const height = lines.reduce((s, l) => s + l.h, 0);
  p.rect(x, y, tab, height);
  const step = Math.min(4.1 * k, (height - 2 * k) / title.length);
  [...title].forEach((ch, i) => p.text(ch, x + tab / 2, y + height / 2 + (i - (title.length - 1) / 2) * step, 3.3 * k, { b: true, a: "middle", c: INK }));
  p.v(x + tab, y, y + height);
  let cy = y;
  lines.forEach((line, li) => {
    line.cells.forEach((c, i) => {
      const box = cellBox(w, k, line.cells.length, i, !!c.suffix);
      const cx = x + box.x;
      const cellW = box.width;
      if (i > 0) p.v(cx, cy, cy + line.h);
      p.text(c.label, cx + 2.2 * k, cy + line.h / 2, 2.75 * k, { c: SOFT });
      const look = { b: c.bold, ...(c.value ? { c: INK } : { c: GHOST, ph: true }) };
      const { lines: vs, size } = cellText(c, box.room, k);
      vs.forEach((t, n) => p.text(t, cx + box.lead, cy + line.h / 2 + (n - (vs.length - 1) / 2) * 3.9 * k, size, look));
      if (c.suffix) p.text(c.suffix, cx + cellW - 1.8 * k, cy + line.h / 2, 2.6 * k, { a: "end", c: SOFT });
      if (c.stamp) p.img(c.stamp, cx + cellW - 12.4 * k, cy + line.h / 2 - 7 * k, 14 * k, 14 * k);
    });
    cy += line.h;
    if (li < lines.length - 1) p.h(x + tab, x + w, cy);
  });
  p.h(x, x + w, y, 0.3, INK);
  p.h(x, x + w, y + height, 0.3, INK);
  return height;
}

function partyLines(a: Party, k: number, w: number, on: { addr: boolean; biz: boolean; tel: boolean }, ghost: Partial<Party>, stamp: string, seller: boolean) {
  const h = 7.6 * k;
  const lines: { h: number; cells: Cell[] }[] = [
    { h, cells: [{ label: "등록번호", value: a.bizNo, ghost: ghost.bizNo, bold: true }] },
    {
      h,
      cells: [
        { label: "상호", value: a.name, ghost: ghost.name, bold: true },
        { label: "성명", value: a.ceo, ghost: ghost.ceo, ...(seller ? { suffix: "(인)", stamp } : {}) },
      ],
    },
  ];
  if (on.addr) lines.push({ h, cells: [{ label: "주소", value: a.addr }] });
  if (on.biz) lines.push({ h, cells: [{ label: "업태", value: a.biz }, { label: "종목", value: a.item }] });
  if (on.tel) lines.push({ h, cells: [{ label: "전화", value: a.tel }] });
  for (const l of lines) l.h += Math.max(...l.cells.map((c, i) => cellText(c, cellBox(w, k, l.cells.length, i, !!c.suffix).room, k).lines.length - 1), 0) * 3.9 * k;
  return lines;
}

const EXAMPLE_ROWS: Row[] = [
  { date: "", name: "A4용지", spec: "80g", qty: "5", unit: "박스", price: "23000" },
  { date: "", name: "토너", spec: "검정", qty: "2", unit: "개", price: "55000" },
  { date: "", name: "배송비", spec: "", qty: "1", unit: "", price: "3000" },
];

type Col = { label: string; w: number; a: "start" | "middle" | "end"; get: (r: Row, c: { supply: number; tax: number }) => string; bold?: boolean };

/** 문서 → 쪽마다 그릴 것 목록. 빈 문서는 흐린 예시(ph)로 채워 무엇이 들어갈 자리인지 보인다. */
export function layoutDoc(doc: Doc): Prim[][] {
  const twoUp = doc.kind === "statement" && doc.twoUp;
  const k = twoUp ? 0.84 : 1;
  const frameH = twoUp ? PAGE_H / 2 : PAGE_H;
  const used = doc.rows.filter(rowUsed);
  const ghostRows = used.length === 0;
  const rows = ghostRows ? EXAMPLE_ROWS : used;
  const total = calcTotals({ rows, vat: doc.vat });
  const g = ghostRows ? { c: GHOST, ph: true } : {};

  // 칸 — 쓰는 칸만 놓는다
  const has = (key: keyof Row) => rows.some((r) => r[key].trim() !== "");
  const cols: Col[] = [];
  if (has("date")) cols.push({ label: "월/일", w: 12, a: "middle", get: (r) => r.date });
  cols.push({ label: "품목", w: 0, a: "start", get: (r) => r.name });
  if (has("spec")) cols.push({ label: "규격", w: 30, a: "start", get: (r) => r.spec });
  cols.push({ label: "수량", w: 19, a: "end", get: (r) => (r.qty.trim() === "" ? (r.price.trim() ? "1" : "") : digitsOf(r.qty)) + r.unit });
  cols.push({ label: doc.vat === "in" ? "단가(세 포함)" : "단가", w: 24, a: "end", get: (r) => digitsOf(r.price) });
  cols.push({ label: doc.vat === "free" ? "금액" : "공급가액", w: 27, a: "end", get: (r, c) => (r.price.trim() ? comma(c.supply) : "") });
  if (doc.vat !== "free") cols.push({ label: "세액", w: 22, a: "end", get: (r, c) => (r.price.trim() ? comma(c.tax) : "") });
  const nameCol = cols.find((c) => c.label === "품목")!;
  nameCol.w = W - cols.reduce((s, c) => s + c.w, 0);

  const pad = 2;
  const size = 3.35 * k;
  const lead = 4.3 * k;
  const rowH = 7.5 * k;
  const cells = rows.map((r) => {
    const c = calcRow(r, doc.vat);
    const lines = cols.map((col) => {
      const v = col.get(r, c);
      return col.a === "start" ? wrap(v, col.w - pad * 2, size) : [v];
    });
    const most = Math.max(...lines.map((l) => l.length));
    return { lines, h: rowH + (most - 1) * lead };
  });

  // 머리 높이는 쪽마다 같다 — 한 번 그려 재고, 남는 자리에 줄을 나눠 담는다
  const memoLines = [doc.bank ? `입금계좌  ${doc.bank}` : "", doc.memo].filter(Boolean).join("\n");
  const memoH = memoLines ? wrap(memoLines, W * 0.62, 3.2 * k).length * 4.5 * k + 4 * k : 0;
  const footH = 10 * k + memoH + (doc.kind === "statement" ? (memoLines ? 6 : 13) * k : 0) + 8;
  const headH = drawHead(new Pen(0), doc, k, "", total, g, ghostRows) + 8 * k;
  const room = frameH - headH - footH;
  const chunks: (typeof cells)[] = [[]];
  let usedH = 0;
  for (const c of cells) {
    if (usedH + c.h > room && chunks[chunks.length - 1].length) {
      chunks.push([]);
      usedH = 0;
    }
    chunks[chunks.length - 1].push(c);
    usedH += c.h;
  }

  return chunks.map((chunk, pi) => {
    const prims: Prim[] = [];
    const copies = twoUp ? ["공급받는자 보관용", "공급자 보관용"] : [""];
    copies.forEach((copy, ci) => {
      const p = new Pen(ci * frameH);
      const last = pi === chunks.length - 1;
      let y = drawHead(p, doc, k, copy, total, g, ghostRows);

      // 표 머리
      p.rect(L, y, W, 8 * k);
      p.h(L, R, y, 0.3, INK);
      let x = L;
      const top = y;
      for (const c of cols) {
        const tx = c.a === "start" ? x + pad : c.a === "middle" ? x + c.w / 2 : x + c.w - pad;
        p.text(c.label, tx, y + 4 * k, 2.95 * k, { b: true, a: c.a, c: SOFT });
        x += c.w;
      }
      y += 8 * k;
      p.h(L, R, y, 0.2, INK);
      // 품목 줄
      for (const row of chunk) {
        x = L;
        row.lines.forEach((lines, i) => {
          const c = cols[i];
          const tx = c.a === "start" ? x + pad : c.a === "middle" ? x + c.w / 2 : x + c.w - pad;
          lines.forEach((s, n) => p.text(s, tx, y + row.h / 2 + (n - (lines.length - 1) / 2) * lead, c.a === "start" ? size : fit(s, c.w - pad * 1.5, size), { a: c.a, c: INK, ...g }));
          x += c.w;
        });
        y += row.h;
        p.h(L, R, y);
      }
      // 짧은 문서도 표가 서 보이게 빈 줄을 조금 두고 '이하 여백'
      const minH = (twoUp ? 7 : 12) * rowH;
      const chunkH = chunk.reduce((s, c) => s + c.h, 0);
      const blanks = Math.max(0, Math.floor((Math.min(minH, room) - chunkH) / rowH));
      for (let i = 0; i < blanks; i++) {
        if (i === 0 && !ghostRows) p.text("이하 여백", L + (has("date") ? 12 : 0) + nameCol.w / 2, y + rowH / 2, 2.7 * k, { a: "middle", c: "#8a969c" });
        y += rowH;
        p.h(L, R, y);
      }
      // 세로선 — 표 머리부터 마지막 줄까지
      x = L;
      cols.slice(0, -1).forEach((c) => {
        x += c.w;
        p.v(x, top, y);
      });
      // 합계 줄
      p.h(L, R, y, 0.3, INK);
      if (last) {
        const supplyX = R - (doc.vat === "free" ? 0 : 22) - pad;
        p.text("합계", L + pad, y + 5 * k, 3.4 * k, { b: true, c: INK });
        p.text(comma(total.supply), supplyX, y + 5 * k, 3.6 * k, { b: true, a: "end", c: INK, ...g });
        if (doc.vat !== "free") p.text(comma(total.tax), R - pad, y + 5 * k, fit(comma(total.tax), 22 - pad * 1.5, 3.6 * k, true), { b: true, a: "end", c: INK, ...g });
        y += 10 * k;
        p.h(L, R, y, 0.3, INK);
      } else {
        p.text("다음 장에 이어집니다", R - pad, y + 5 * k, 3 * k, { a: "end", c: SOFT });
      }
      if (last && memoLines) {
        y += 6 * k;
        wrap(memoLines, W * 0.62, 3.2 * k).forEach((s, i) => p.text(s, L + pad, y + i * 4.5 * k, 3.2 * k, { c: INK }));
      }
      if (last && doc.kind === "statement") {
        // 받은 사람이 서명하는 자리
        const sy = memoLines ? y : y + 9 * k;
        p.text("인수자", R - 58 * k, sy, 3.1 * k, { c: SOFT });
        p.h(R - 46 * k, R - 9 * k, sy + 3 * k, 0.2, SOFT);
        p.text("(인)", R - pad, sy, 3 * k, { a: "end", c: SOFT });
      }
      if (chunks.length > 1) p.text(`${pi + 1} / ${chunks.length}`, PAGE_W / 2, frameH - 8, 2.9 * k, { a: "middle", c: SOFT });
      prims.push(...p.prims);
    });
    if (twoUp) prims.push({ t: "line", x1: 6, x2: PAGE_W - 6, y1: frameH, y2: frameH, w: 0.2, c: "#8a969c", dash: true });
    return prims;
  });
}

/** 제목·공급자·합계 — 그린 아래 끝(y)을 돌려준다. */
function drawHead(p: Pen, doc: Doc, k: number, copy: string, total: { total: number }, g: object, ghostRows: boolean): number {
  const statement = doc.kind === "statement";
  let y = (statement && doc.twoUp ? 13 : 23) * (doc.twoUp ? 1 : k);
  const title = statement ? "거래명세서" : "견적서";
  p.text(title, L, y, 8.6 * k, { b: true, c: INK });
  const tw = textW(title, 8.6 * k, true);
  if (copy) p.text(`(${copy})`, L + tw + 3 * k, y + 1.3 * k, 3.2 * k, { c: SOFT });
  const right = [
    [statement ? "거래일" : "견적일", dateKo(doc.date)],
    [statement ? "문서번호" : "견적번호", doc.no],
  ].filter(([, v]) => v);
  right.forEach(([label, v], i) => {
    const ry = y + (i - (right.length - 1) / 2) * 5 * k + 0.6 * k;
    p.text(v, R, ry, 3.35 * k, { a: "end", c: INK });
    p.text(label, R - 32 * k, ry, 2.9 * k, { a: "end", c: SOFT });
  });
  y += 7.5 * k;

  const S = doc.seller;
  const sellerGhost = { bizNo: "000-00-00000", name: "우리 회사 이름", ceo: "대표 이름" };
  if (statement) {
    const B = doc.buyer;
    const on = { addr: true, biz: !!(S.biz || S.item || B.biz || B.item), tel: !!(S.tel || B.tel) };
    const gap = 4;
    const bw = (W - gap) / 2;
    const left = partyLines(B, k, bw, on, { name: "받는 곳 이름" }, "", false);
    const rightLines = partyLines(S, k, bw, on, sellerGhost, doc.stamp, true);
    // 두 칸의 줄 높이를 맞춘다
    left.forEach((l, i) => {
      l.h = rightLines[i].h = Math.max(l.h, rightLines[i].h);
    });
    partyBox(p, L, y, bw, k, "공급받는자", left);
    y += partyBox(p, L + bw + gap, y, bw, k, "공급자", rightLines);
  } else {
    // 견적서 — 왼쪽에 받는 곳과 조건, 오른쪽에 우리 회사
    const bw = 98;
    const on = { addr: !!S.addr, biz: !!(S.biz || S.item), tel: !!S.tel };
    const h = partyBox(p, R - bw, y, bw, k, "공급자", partyLines(S, k, bw, on, sellerGhost, doc.stamp, true));
    const lw = W - bw - 8;
    const name = doc.buyer.name || "받는 곳 이름";
    const { lines: ns, size: nsize } = fitLines(name, lw - 10, 5.4, 4.2, true);
    ns.forEach((s, i) => p.text(s, L, y + 4.5 + i * 5.4, nsize, { b: true, c: doc.buyer.name ? INK : GHOST, ph: !doc.buyer.name }));
    let ty = y + 9.6 + (ns.length - 1) * 5.4;
    p.text("귀중", L + textW(ns[ns.length - 1], nsize, true) + 2.2, ty - 4.7, 3.5, { c: SOFT });
    p.h(L, L + lw, ty, 0.3, INK);
    ty += 5;
    const terms = [["담당", doc.buyer.ceo], ["유효기간", doc.until], ["납품 기한", doc.delivery], ["결제 조건", doc.pay]].filter(([, v]) => v);
    for (const [label, v] of terms) {
      p.text(label, L, ty, 2.95, { c: SOFT });
      const { lines: vs, size } = fitLines(v, lw - 17, 3.35, 3.05);
      vs.forEach((s, i) => p.text(s, L + 17, ty + i * 4.1, size, { c: INK }));
      ty += 5.6 + (vs.length - 1) * 4.1;
    }
    y = Math.max(y + h, ty - 2.6);
    y += 7;
    p.text("아래와 같이 견적합니다.", L, y, 3.35, { c: INK });
  }
  y += 5 * k;

  // 합계금액 띠
  const sh = 13.5 * k;
  p.rect(L, y, W, sh);
  p.text("합계금액", L + 4 * k, y + sh / 2, 3.4 * k, { b: true, c: INK });
  const labelW = textW("합계금액", 3.4 * k, true);
  p.text(doc.vat === "free" ? "(면세)" : "(부가세 포함)", L + 5.5 * k + labelW, y + sh / 2, 2.8 * k, { c: SOFT });
  const money = `₩ ${comma(total.total)}`;
  p.text(money, R - 4 * k, y + sh / 2, 6.2 * k, { b: true, a: "end", c: INK, ...g });
  const han = koreanAmount(total.total);
  const hx = R - 4 * k - textW(money, 6.2 * k, true) - 6 * k;
  p.text(han, hx, y + sh / 2 + 0.3 * k, fit(han, hx - (L + 32 * k + labelW), 3.35 * k), { a: "end", c: INK, ...(ghostRows ? g : {}) });
  y += sh + 5 * k;
  return y;
}
