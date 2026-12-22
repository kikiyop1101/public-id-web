// 카톡·메모·엑셀에서 붙여 넣은 글 → 품목 줄(2026-12-23). 인터넷도 AI도 쓰지 않는 정해진 규칙이라 같은 글이면 늘 같은 결과다.
// 시험 = scripts/doc-tools.test.mts
import { emptyRow, num, type Row } from "./doc-sheet.ts";

export type Parsed = { rows: Row[]; buyer: string; unread: string[] };

// 세는 말(수량) — 앞에 있는 것일수록 수량일 가능성이 크다. 무게·길이는 세는 말이 따로 없을 때만 수량으로 본다.
const COUNT = "박스|box|상자|세트|set|묶음|봉지|포대|자루|마리|포기|그릇|켤레|시간|개월|인분|페이지|개|권|장|망|매|부|대|병|봉|포|팩|통|캔|롤|단|벌|판|줄|회|건|식|명|인|곳|조|본|마|말|근|잔|일|박|ea|pcs|pc";
const MEASURE = "kg|킬로|톤|t|리터|l|미터|m2|㎡|m²|헤베|평|m";
const NATIVE: Record<string, string> = { 한: "1", 두: "2", 세: "3", 네: "4", 다섯: "5", 여섯: "6", 일곱: "7", 여덟: "8", 아홉: "9", 열: "10", 스무: "20" };
const END = "(?![가-힣A-Za-z0-9²])";
const JOSA = "(?:에|씩|이|은|는|을|를|만|요|이요|으로|로)?"; // 5박스에 · 2개씩 · 3장이요
const RE_COUNT = new RegExp(`(\\d[\\d,]*(?:\\.\\d+)?)\\s?(${COUNT})(${JOSA})${END}`, "gi");
const RE_MEASURE = new RegExp(`(\\d[\\d,]*(?:\\.\\d+)?)\\s?(${MEASURE})(${JOSA})${END}`, "gi");
const RE_NATIVE = new RegExp(`(^|\\s)(${Object.keys(NATIVE).join("|")})\\s?(${COUNT})(${JOSA})${END}`, "i");

// 돈 — 5만5천원 · 3.5만원 · 1만2500원 · 23,000 · 23000원
const RE_MONEY = /(?<![\d.,A-Za-z가-힣])(?:(\d+(?:\.\d+)?)\s?만(?:\s?(\d)\s?천)?(?:\s?(\d)\s?백)?(?:\s?(\d{1,4}))?|(\d+(?:\.\d+)?)\s?천(?:\s?(\d)\s?백)?|(\d{1,3}(?:,\d{3})+|\d+)(?=\s?원))\s?원?(?![\d,]|원?권)|(?<![\d.,A-Za-z가-힣])(\d{1,3}(?:,\d{3})+)(?![\d,A-Za-z가-힣])/g;

type Money = { at: number; len: number; won: number };

function moneys(s: string): Money[] {
  return [...s.matchAll(RE_MONEY)].map((m) => {
    const won = m[1]
      ? Math.round(Number(m[1]) * 10000) + Number(m[2] ?? 0) * 1000 + Number(m[3] ?? 0) * 100 + Number(m[4] ?? 0)
      : m[5]
        ? Math.round(Number(m[5]) * 1000) + Number(m[6] ?? 0) * 100
        : num(m[7] ?? m[8]);
    return { at: m.index, len: m[0].length, won };
  });
}

// 주문 앞뒤에 붙는 말 — 품목 이름이 아니다
const TALK = /(^|\s)(안녕하세요|사장님|대표님|(?:견적|주문)?\s?부탁\S*|(?:보내|챙겨|갖다|준비해)\s?주세요\S*|주세요\S*|주문(?:합니다|드립니다|할게요|이요)\S*)(?=\s|$|,)/g;

const cut = (s: string, at: number, len: number) => `${s.slice(0, at)} ${s.slice(at + len)}`;

function cleanName(s: string): { name: string; spec: string } {
  let spec = "";
  const name = s
    .replace(/\(([^)]*)\)|\[([^\]]*)\]/g, (_, a, b) => {
      const v = (a ?? b).trim();
      if (v && !/^(부가세|vat|세금|면세|별도|포함)/i.test(v)) spec = spec ? `${spec} ${v}` : v;
      return " ";
    })
    .replace(/(^|\s)(단가|개당|장당|박스당|각각|각|수량|금액|총|합계|합|전부|해서|에|씩|원)(?=\s|$|[:：])/g, " ")
    .replace(/(^|\s)[x×X*@=:：/,·~\-–—|]+(?=\s|$)/g, " ")
    .replace(/[\s,:：/=@×*-]+$/g, "")
    .replace(/^[\s,:：/=@×*-]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return { name, spec };
}

function parseLine(input: string): Row | null {
  const row = emptyRow();
  let s = ` ${input} `;

  const d = s.match(/^\s(\d{1,2})(?:\/|월\s?)(\d{1,2})일?(?:\s?\([월화수목금토일]\))?\s/);
  if (d && Number(d[1]) <= 12 && Number(d[2]) <= 31 && Number(d[1]) > 0 && Number(d[2]) > 0) {
    row.date = `${Number(d[1])}/${Number(d[2])}`;
    s = s.slice(d[0].length - 1);
  }
  s = s.replace(TALK, " ").replace(TALK, " ");

  // 수량 먼저 뺀다 — "2개 5만5천원"에서 2개
  let josa = "";
  const counts = [...s.matchAll(RE_COUNT)];
  const pick = counts.at(-1) ?? null;
  if (pick) {
    row.qty = pick[1].replace(/,/g, "");
    row.unit = pick[2];
    josa = pick[3];
    s = cut(s, pick.index, pick[0].length);
  } else {
    const nat = s.match(RE_NATIVE);
    if (nat) {
      row.qty = NATIVE[nat[2]];
      row.unit = nat[3];
      josa = nat[4];
      s = cut(s, nat.index!, nat[0].length);
    }
  }

  // 돈
  let won: number | null = null;
  const ms = moneys(s);
  if (ms.length) {
    const q = num(row.qty) || 1;
    // 단가와 금액을 둘 다 적었으면 곱이 맞는 쪽이 단가
    const unitPrice = ms.length > 1 ? ms.find((a) => ms.some((b) => b !== a && Math.round(a.won * q) === b.won)) : undefined;
    const chosen = unitPrice ?? ms[0];
    won = chosen.won;
    // "할인 -10,000원" — 빼는 줄은 음수로
    if (/\s[-−]$/.test(s.slice(0, chosen.at)) || /(^|\s)(할인|에누리|차감|네고|dc)(?=\s)/i.test(s)) won = -won;
    const isTotal = !unitPrice && ms.length === 1 && (josa === "에" || /(?:총|합계|합|전부|해서|도합|=)\s*$/.test(s.slice(0, chosen.at)));
    for (const m of [...ms].reverse()) s = cut(s, m.at, m.len);
    if (isTotal && row.qty && num(row.qty) !== 1) {
      const each = won / num(row.qty);
      if (Number.isInteger(each)) won = each;
      else {
        // 나눠떨어지지 않으면 '한 식'으로 — 금액을 지킨다
        s = `${s} ${row.qty}${row.unit}`;
        row.qty = "1";
        row.unit = "식";
      }
    }
  } else {
    // 단위도 '원'도 없는 숫자 — 마지막 100 이상이 단가, 남은 작은 수가 수량
    const bare = [...s.matchAll(/(?<=[\s@xX×*/])(\d+)(?=\s)/g)];
    const price = bare.filter((m) => Number(m[1]) >= 100).at(-1);
    if (price) {
      won = Number(price[1]);
      s = cut(s, price.index, price[0].length);
    }
  }
  if (won !== null) row.price = String(won);

  if (!row.qty) {
    const measure = [...s.matchAll(RE_MEASURE)].at(-1);
    const bare = [...s.matchAll(/(?<=[\s@xX×*/])(\d{1,4})(?=\s)/g)].at(-1);
    if (bare && won !== null) {
      row.qty = bare[1];
      s = cut(s, bare.index, bare[0].length);
    } else if (measure && s.slice(0, measure.index).trim()) {
      row.qty = measure[1].replace(/,/g, "");
      row.unit = measure[2];
      s = cut(s, measure.index, measure[0].length);
    }
  }

  const { name, spec } = cleanName(s);
  if (!name || !/[가-힣A-Za-z]/.test(name)) return null;
  if (!row.qty && !row.price) return null;
  row.name = name;
  row.spec = spec;
  if (!row.qty) row.qty = "1";
  return row;
}

const HEADS: [RegExp, keyof Row][] = [
  [/^(월일|월\/일|일자|날짜|거래일|납품일)/, "date"],
  [/^(품목|품명|상품|제품|내역|내용|항목|item)/i, "name"],
  [/^(규격|사양|옵션|spec)/i, "spec"],
  [/^(수량|qty)/i, "qty"],
  [/^단위/, "unit"],
  [/^(단가|price)/i, "price"],
];

/** 엑셀에서 복사한 표(탭으로 나뉜 줄) */
function parseTable(lines: string[]): Row[] {
  const table = lines.map((l) => l.split("\t").map((c) => c.trim()));
  const headAt = table.findIndex((cells) => cells.filter((c) => HEADS.some(([re]) => re.test(c))).length >= 2 && !cells.some((c) => /^[\d,.]+$/.test(c)));
  const map = headAt >= 0 ? table[headAt].map((c) => HEADS.find(([re]) => re.test(c))?.[1] ?? null) : null;
  const isNum = (c: string) => /^[₩\\]?-?[\d,]+(\.\d+)?원?$/.test(c);
  const out: Row[] = [];
  table.forEach((cells, i) => {
    if (i <= headAt) return;
    const row = emptyRow();
    if (map) {
      map.forEach((key, c) => {
        if (key) row[key] = cells[c] ?? "";
      });
    } else {
      const firstNum = cells.findIndex((c, n) => n > 0 && isNum(c));
      const texts = cells.slice(0, firstNum < 0 ? cells.length : firstNum).filter((c) => c && !/^\d{1,2}$/.test(c));
      const nums = cells.slice(Math.max(firstNum, 0)).filter(isNum);
      [row.name = "", row.spec = ""] = texts;
      [row.qty = "", row.price = ""] = nums;
    }
    row.qty = row.qty.replace(/[^\d.-]/g, "");
    row.price = row.price.replace(/[^\d.-]/g, "");
    if (/^(합계|총계|소계|계|부가세|세액)$/.test(row.name.replace(/\s/g, ""))) return;
    if (row.name && (row.qty || row.price)) out.push(row);
  });
  return out;
}

export function parseOrder(text: string): Parsed {
  const lines = text
    .replace(/\r/g, "")
    .split("\n")
    // 카톡에서 여러 줄을 복사하면 "[이름] [오후 3:12] 내용"으로 나온다
    .map((l) => l.replace(/^\s*\[[^\]]{1,20}\]\s*\[[^\]]*\d{1,2}:\d{2}\]\s*/, ""))
    .filter((l) => l.trim());
  const tabbed = lines.filter((l) => l.includes("\t"));
  const out: Parsed = { rows: parseTable(tabbed), buyer: "", unread: [] };

  for (const raw of lines) {
    if (raw.includes("\t")) continue;
    const buyer = raw.match(/^\s*(?:받는\s?곳|받는\s?분|거래처|업체명?|상호명?|수신|공급받는\s?자)\s*[:：]\s*(.+)$/);
    if (buyer) {
      out.buyer = buyer[1].trim();
      continue;
    }
    if (/^\s*(총\s?액|총\s?합|총\s?계|합\s?계|소\s?계|부가세|세액|공급가액?|vat)/i.test(raw)) continue;
    // "A4용지 5박스 23,000 / 토너 2개 55,000"처럼 한 줄에 여러 품목
    const parts = raw.split(/\s\/\s|(?<=\d\s?[가-힣A-Za-z]{1,3})(?:이?랑|하고)\s+(?=[가-힣A-Za-z])|(?<=[원개장권대박스병팩])\s*,\s+(?=[가-힣A-Za-z])/).map((x) => x.replace(/^\s*(?:[-•·*▪∙]|\d{1,2}[.)])\s*(?=\D)/, "").trim()).filter(Boolean);
    const rows = parts.map(parseLine);
    if (rows.some(Boolean)) out.rows.push(...rows.filter((r): r is Row => r !== null));
    else out.unread.push(raw.trim());
  }
  return out;
}
