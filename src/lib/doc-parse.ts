// 카톡·메모·엑셀에서 붙여 넣은 글 → 품목 줄(2026-12-23). 인터넷도 AI도 쓰지 않는 정해진 규칙이라 같은 글이면 늘 같은 결과다.
// 시험 = scripts/doc-tools.test.mts
import { comma, emptyRow, num, type Row } from "./doc-sheet.ts";

export type Parsed = { rows: Row[]; buyer: string; unread: string[] };

// 세는 말(수량) — 앞에 있는 것일수록 수량일 가능성이 크다. 무게·길이는 세는 말이 따로 없을 때만 수량으로 본다.
const COUNT = "개소|짝|품|다스|다발|쌍|컵|접시|송이|그루|모|박스|box|상자|세트|set|묶음|봉지|포대|자루|마리|포기|그릇|켤레|시간|개월|인분|페이지|개|권|장|망|매|부|대|병|봉|포|팩|통|캔|롤|단|벌|판|줄|회|건|식|명|인|곳|조|본|마|말|근|잔|일|박|ea|pcs|pc";
const MEASURE = "kg|킬로|톤|t|리터|l|미터|m2|㎡|m²|헤베|평|m";
const NATIVE: Record<string, string> = { 한: "1", 두: "2", 세: "3", 네: "4", 다섯: "5", 여섯: "6", 일곱: "7", 여덟: "8", 아홉: "9", 열: "10", 스무: "20" };
const END = "(?![가-힣A-Za-z0-9²])";
const JOSA = "(?:에|씩|이|은|는|을|를|만|요|이요|으로|로)?"; // 5박스에 · 2개씩 · 3장이요
const RE_COUNT = new RegExp(`(\\d[\\d,]*(?:\\.\\d+)?)\\s?(${COUNT})(${JOSA})${END}`, "gi");
const RE_MEASURE = new RegExp(`(\\d[\\d,]*(?:\\.\\d+)?)\\s?(${MEASURE})(${JOSA})${END}`, "gi");
const RE_UNIT = new RegExp(`^(?:${COUNT}|${MEASURE})$`, "i"); // 표의 단위 칸
const RE_COUNTED = new RegExp(`^(-?\\d[\\d,]*(?:\\.\\d+)?)\\s?(${COUNT})$`, "i"); // 표의 "2개" 칸
const RE_NATIVE = new RegExp(`(^|\\s)(${Object.keys(NATIVE).join("|")})\\s?(${COUNT})(${JOSA})${END}`, "i");

// 우리말로 적은 수 — 1천2백만원 · 1억 2천만원 · 1,200만원 · 3만5 · 만원 · 3천장. 다른 규칙이 보기 전에 숫자로 바꿔 둔다.
const DIGITS = "일이삼사오육칠팔구";
const N = `(?:\\d[\\d,]*(?:\\.\\d+)?|[${DIGITS}])`;
const SMALL = `(?:${N}?\\s?천\\s?)?(?:${N}?\\s?백\\s?)?(?:${N}?\\s?십\\s?)?${N}?`;
const IS_COUNT = `\\s?(?:${COUNT})${JOSA}${END}`;
const RE_KNUM = new RegExp(`(?<![\\d.,A-Za-z가-힣])(?:(${SMALL})\\s?억\\s?)?(?:(${SMALL})\\s?만\\s?)?(${SMALL})(?:(\\s?원)(?!권)정?|(?=${IS_COUNT}|(?:에|씩|짜리)(?:\\s|$))|(?![\\d.,A-Za-z가-힣]))`, "gi");
const RE_IS_COUNT = new RegExp(`^${IS_COUNT}`, "i");

/** "1천2백" → 1200, "3.5" → 3.5 */
function small(s: string): number {
  let sum = 0;
  let left = s.replace(/[\s,]/g, "");
  for (const [unit, size] of [["천", 1000], ["백", 100], ["십", 10], ["", 1]] as const) {
    const at = unit ? left.indexOf(unit) : left.length;
    if (at < 0) continue;
    const n = left.slice(0, at);
    sum += (n ? (/\d/.test(n) ? Number(n) : DIGITS.indexOf(n) + 1) : unit ? 1 : 0) * size;
    left = left.slice(at + unit.length);
  }
  return sum;
}

function plainNumbers(line: string): string {
  const s = line
    .replace(/[₩￦]\s?(-?\d[\d,]*)(?:\s?원)?/g, "$1원")
    .replace(/(?<![\d.])\d{1,3}(?:\.\d{3})+(?=\s?원)/g, (m) => m.replace(/\./g, "")) // 35.000원
    .replace(/(\d\s?(?:mm|cm|m)?)\s[x×X*]\s?(?=\d+(?:\.\d+)?\s?(?:mm|cm|m)(?![A-Za-z가-힣0-9²]))/g, "$1×") // 5m x 0.9m
    .replace(RE_KNUM, (m: string, eok: string | undefined, man: string | undefined, rest: string, won: string | undefined, at: number, all: string) => {
      if (!/[억만천백십]/.test(m)) return m;
      const next = all.slice(at + m.length);
      if (won) {
        if (!/^\d/.test(m) && !/^(?:에|씩|짜리|이|입|[\s),./(]|$)/.test(next)) return m; // '만원의행복'
      } else {
        if (!/^\d/.test(m) || /\d\s천/.test(m) || !/[억만천]/.test(m)) return m; // '천 가방', '3백'
        const gap = m.search(/\s+\d[\d,.]*\s*$/); // '3만 2개' — 돈 뒤의 수량
        if (gap > 0) return plainNumbers(m.slice(0, gap)) + m.slice(gap);
      }
      let tail = small(rest);
      if (!won && man !== undefined && /만[1-9]$/.test(m)) tail *= 1000; // 3만5 = 35,000
      if (eok !== undefined && man === undefined && /[천백]/.test(rest)) tail *= 10000; // 1억2천 = 1억 2천만
      const n = (eok === undefined ? 0 : small(eok) || 1) * 1e8 + (man === undefined ? 0 : small(man) || 1) * 1e4 + tail;
      return `${comma(Math.round(n))}${!won && RE_IS_COUNT.test(next) ? "" : "원"}${/\s$/.test(m) ? " " : ""}`;
    });
  // 600 x 900 — 다른 데에 값이 적혀 있을 때만 크기로 본다(아니면 수량 x 단가)
  return /\d\s?원/.test(s) ? s.replace(/(\d{3})\s[x×X*]\s?(?=\d{3,}(?:\s|\)|$))/g, "$1×") : s;
}

// 돈 — 23,000 · 23000원
const RE_MONEY = /(?<![\d.,A-Za-z가-힣])(?:(\d{1,3}(?:,\d{3})+|\d+)\s?원(?!권)(?:정(?=\s|$))?|(\d{1,3}(?:,\d{3})+)(?![\d,A-Za-z가-힣]))/g;

type Money = { at: number; len: number; won: number };

function moneys(s: string): Money[] {
  return [...s.matchAll(RE_MONEY)].map((m) => ({ at: m.index, len: m[0].length, won: num(m[1] ?? m[2]) }));
}

// 주문 앞뒤에 붙는 말 — 품목 이름이 아니다
const TALK = /(^|\s)(안녕하세요|사장님|대표님|(?:견적|주문)?\s?부탁\S*|(?:보내|챙겨|갖다|준비해)\s?주세요\S*|주세요\S*|주문(?:합니다|드립니다|할게요|이요)\S*)(?=\s|$|,)/g;

const cut = (s: string, at: number, len: number) => `${s.slice(0, at)} ${s.slice(at + len)}`;

const PRICE_WORD = /(^|\s)(단가|개당|장당|박스당|각각|각|수량|금액|총|합계|합|전부|해서|에|씩|원|짜리|이에요|예요|입니다)(?=\s|$|[:：])/g;

function cleanName(s: string): { name: string; spec: string } {
  let spec = "";
  const name = s
    .replace(/\(([^)]*)\)|\[([^\]]*)\]/g, (_, a, b) => {
      const v = (a ?? b).replace(PRICE_WORD, " ").trim();
      if (v && !/^(부가세|vat|세금|면세|별도|포함)/i.test(v)) spec = spec ? `${spec} ${v}` : v;
      return " ";
    })
    .replace(PRICE_WORD, " ")
    .replace(/(^|\s)[x×X*@=:：/,·~\-–—|]+(?=\s|$)/g, " ")
    .replace(/[\s,:：/=@×*−-]+$/g, "")
    .replace(/^[\s,:：/=@×*−-]+/g, "")
    .replace(/\s+/g, " ")
    .trim();
  return { name, spec };
}

/** 맨 앞의 날짜(앞뒤로 빈칸이 있는 글에서) — 2026-12-03 · 12.03 · 12/3 · 12월 3일(목) */
function leadDate(s: string): { date: string; len: number } | null {
  const d = s.match(/^\s20\d{2}\s?[.\-/년]\s?(\d{1,2})\s?[.\-/월]\s?(\d{1,2})[일.]?(?:\s?\([월화수목금토일]\))?\s/) ?? s.match(/^\s(\d{1,2})\.(\d{2})\s/) ?? s.match(/^\s(\d{1,2})(?:\/|월\s?)(\d{1,2})일?(?:\s?\([월화수목금토일]\))?\s/);
  return d && Number(d[1]) <= 12 && Number(d[2]) <= 31 && Number(d[1]) > 0 && Number(d[2]) > 0 ? { date: `${Number(d[1])}/${Number(d[2])}`, len: d[0].length } : null;
}

function parseLine(input: string): Row | null {
  const row = emptyRow();
  let s = plainNumbers(` ${input} `);

  const d = leadDate(s);
  if (d) {
    row.date = d.date;
    s = s.slice(d.len - 1);
  }
  s = s.replace(TALK, " ").replace(TALK, " ");

  // 수량 먼저 뺀다 — "2개 5만5천원"에서 2개
  let josa = "";
  const counts = [...s.matchAll(RE_COUNT)];
  const pick = counts.at(-1) ?? null;
  if (pick) {
    // "반품 -2개"의 빼기는 살린다. "볼펜 - 2개"는 이음표
    row.qty = (/\s[-−]$/.test(s.slice(0, pick.index)) ? "-" : "") + pick[1].replace(/,/g, "");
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
    else if (/^\s*\(?(반품|환불)\)?(?=\s)(?!\s*(택배|배송|비용))/.test(s) && num(row.qty) >= 0) won = -won;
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
      const day = texts.length > 1 ? leadDate(` ${texts[0]} `) : null;
      if (day && day.len === texts[0].length + 2) {
        row.date = day.date;
        texts.shift();
      }
      // 숫자가 하나뿐이고 돈처럼 보이면(100 이상·쉼표·원) 글줄과 같이 단가다 — "배송비 | 3,000". 뒤 칸이 단위면 수량이다
      if (nums.length === 1 && (Math.abs(num(nums[0])) >= 100 || /[,원₩\\]/.test(nums[0])) && !RE_UNIT.test(cells[firstNum + 1] ?? "")) {
        const counted = texts.slice(1).find((c) => RE_COUNTED.test(c)); // "토너 | 2개 | 55,000"
        [, row.qty, row.unit] = counted?.match(RE_COUNTED) ?? ["", "1", ""];
        [row.name = "", row.spec = ""] = texts.filter((c) => c !== counted);
        row.price = nums[0];
      } else {
        [row.name = "", row.spec = ""] = texts;
        [row.qty = "", row.price = ""] = nums;
      }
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
    // 주소와 입금 이야기의 숫자는 품목이 아니다
    if (/[가-힣](?:시|군|구|읍|면|동|도)\s+(?!가로|세로)\S*(?:로|길)\s?\d+(?=번|[-,\s]|$)/.test(raw) || /(입금|이체|송금)\s?(했|하|완료|드|바랍|부탁|계좌)|계좌\s?번호/.test(raw)) {
      out.unread.push(raw.trim());
      continue;
    }
    // "A4용지 5박스 23,000 / 토너 2개 55,000"처럼 한 줄에 여러 품목
    const parts = raw.split(/\s\/\s|(?<=\d\s?[가-힣A-Za-z]{1,3})(?:이?랑|하고)\s+(?=[가-힣A-Za-z])|(?<=[원개장권대박스병팩])\s*,\s+(?=[가-힣A-Za-z])/).map((x) => x.replace(/^\s*(?:[-•·*▪∙]|\d{1,2}[.)])\s*(?=\D)/, "").trim()).filter(Boolean);
    let rows = parts.map(parseLine);
    // "볼펜 10개 / 단가 500원"처럼 빗금이 한 품목의 칸을 나눈 줄은 통째로 읽는다
    if (rows.filter(Boolean).length < 2 && rows.some((r, i) => !r && /\d/.test(parts[i]))) {
      const whole = parseLine(parts.join(" "));
      if (whole) rows = [whole];
    }
    if (rows.some(Boolean)) rows.forEach((r, i) => (r ? out.rows.push(r) : out.unread.push(parts[i])));
    else out.unread.push(raw.trim());
  }
  return out;
}
