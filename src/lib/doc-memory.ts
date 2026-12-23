// 거래명세서·견적서 만들기가 이 기기(브라우저 저장소)에만 남기는 것 — 우리 회사 정보·거래처·품목 단가·지난 문서(2026-12-23).
import { calcTotals, emptyDoc, emptyParty, num, rowUsed, type Doc, type DocKind, type Party, type Vat } from "./doc-sheet";

const KEY = "pi_docs";
export type Memory = {
  seller: Party;
  stamp: string;
  bank: string;
  buyers: Party[];
  items: Record<string, { spec: string; unit: string; price: string; vat?: Vat }>; // vat = 그 단가를 적은 문서의 부가세 기준
  docs: Doc[];
  drafts: Partial<Record<DocKind, Doc>>;
};

export const emptyMemory = (): Memory => ({ seller: emptyParty(), stamp: "", bank: "", buyers: [], items: {}, docs: [], drafts: {} });

/** blocked = 저장소가 막힌 브라우저에서 대신 쓸 것 */
export function loadMemory(blocked = emptyMemory()): Memory {
  try {
    return { ...emptyMemory(), ...JSON.parse(localStorage.getItem(KEY) ?? "{}") };
  } catch {
    return blocked; // 저장소가 막힌 브라우저 — 기억만 안 되고 쓰는 데는 지장 없다
  }
}

export function saveMemory(m: Memory): void {
  try {
    localStorage.setItem(KEY, JSON.stringify(m));
  } catch {
    // 위와 같음
  }
}

export function clearMemory(): void {
  try {
    localStorage.removeItem(KEY);
  } catch {
    // 위와 같음
  }
}

/** 저장·인쇄한 문서를 기억한다 — 다음에는 품목만 넣으면 되게(우리 회사 정보는 적는 대로 이미 남아 있다) */
export function remember(m: Memory, doc: Doc): Memory {
  const buyers = doc.buyer.name ? [doc.buyer, ...m.buyers.filter((b) => b.name !== doc.buyer.name)].slice(0, 30) : m.buyers;
  const items = { ...m.items };
  for (const r of doc.rows) if (r.name && r.price) items[r.name] = { spec: r.spec, unit: r.unit, price: r.price, vat: doc.vat };
  const docs = [{ ...doc, stamp: "" }, ...m.docs.filter((d) => !(d.kind === doc.kind && d.no === doc.no))].slice(0, 20);
  return { ...m, buyers, items, docs };
}

export const today = () => new Date(Date.now() - new Date().getTimezoneOffset() * 60000).toISOString().slice(0, 10);

/** 20261223-1 — 그날 만든 같은 문서 수 + 1 */
export const nextNo = (m: Memory, kind: DocKind, date: string) => {
  const day = date.replace(/-/g, "");
  const used = m.docs.filter((d) => d.kind === kind && d.no.startsWith(`${day}-`)).map((d) => num(d.no.slice(9)));
  return `${day}-${Math.max(0, ...used) + 1}`;
};

/** 새 문서 — 우리 회사 정보만 채워 둔다 */
export function freshDoc(m: Memory, kind: DocKind): Doc {
  const date = today();
  return { ...emptyDoc(kind), date, no: nextNo(m, kind, date), seller: { ...emptyParty(), ...m.seller }, stamp: m.stamp, bank: m.bank };
}

/** 지난 문서(또는 견적서)를 오늘 날짜의 새 문서로 */
export function copyDoc(m: Memory, src: Doc, kind: DocKind): Doc {
  const base = freshDoc(m, kind);
  return { ...base, buyer: src.buyer, rows: src.rows, vat: src.vat, memo: src.memo, ...(src.kind === kind ? { until: src.until, delivery: src.delivery, pay: src.pay, twoUp: src.twoUp } : {}) };
}

export const docLine = (d: Doc) => `${d.date.slice(5).replace("-", "/")} ${d.buyer.name || d.rows.find(rowUsed)?.name || "이름 없음"} · ${calcTotals(d).total.toLocaleString("ko-KR")}원`;
