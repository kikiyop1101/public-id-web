// 거래명세서·견적서 만들기(/tools/*)의 계산과 붙여 넣기 읽기 시험 — node --test scripts/doc-tools.test.mts
import test from "node:test";
import assert from "node:assert/strict";
import { calcRow, calcTotals, emptyDoc, emptyRow, koreanAmount, layoutDoc, PAGE_H, textW, wrap } from "../src/lib/doc-sheet.ts";
import { parseOrder } from "../src/lib/doc-parse.ts";

const one = (s: string) => {
  const r = parseOrder(s).rows[0];
  return r ? [r.date, r.name, r.spec, r.qty, r.unit, r.price].join("|") : "없음";
};

test("붙여 넣은 줄 읽기", () => {
  const cases: [string, string][] = [
    ["A4용지 5박스 23,000원", "|A4용지||5|박스|23000"],
    ["A4용지 5박스 23000", "|A4용지||5|박스|23000"],
    ["토너 2개 5만5천원", "|토너||2|개|55000"],
    ["배송비 3,000원", "|배송비||1||3000"],
    ["배송비 3천원", "|배송비||1||3000"],
    ["복사용지 10권 x 3,200원", "|복사용지||10|권|3200"],
    ["현수막(5m×0.9m) 2장 44,000원", "|현수막|5m×0.9m|2|장|44000"],
    ["생수 2L 20병 900원", "|생수 2L||20|병|900"],
    ["토너 2개에 11만원", "|토너||2|개|55000"],
    ["간판 철거 3시간에 10만원", "|간판 철거 3시간||1|식|100000"],
    ["- 의자 4개 @35,000", "|의자||4|개|35000"],
    ["1. 책상 3대 120000원", "|책상||3|대|120000"],
    ["12/3 식빵 30개 2,500원", "12/3|식빵||30|개|2500"],
    ["12월 3일 식빵 30개 2,500원", "12/3|식빵||30|개|2500"],
    ["사과 두 박스 3.5만원", "|사과||2|박스|35000"],
    ["돼지고기 앞다리 12.5kg 9,800원", "|돼지고기 앞다리||12.5|kg|9800"],
    ["양파 3망 12000", "|양파||3|망|12000"],
    ["스티커 인쇄 1000장 50원", "|스티커 인쇄||1000|장|50"],
    ["[김부장] [오후 3:12] A4용지 5박스 23,000원", "|A4용지||5|박스|23000"],
    ["LED전구 E26 10W 20개 4,500", "|LED전구 E26 10W||20|개|4500"],
    ["A4용지 5박스 23,000 115,000", "|A4용지||5|박스|23000"],
    ["청소 용역 1식 1만2500원", "|청소 용역||1|식|12500"],
    ["토너 2개", "|토너||2|개|"],
    ["볼트 M8x30 200개 120원", "|볼트 M8x30||200|개|120"],
    ["할인 -10,000원", "|할인||1||-10000"],
    ["단골 할인 5천원", "|단골 할인||1||-5000"],
    ["볼펜 - 10,000원", "|볼펜||1||10000"],
    ["12/3(목) 김치찌개 15인분 9,000원", "12/3|김치찌개||15|인분|9000"],
    ["11월 관리비 330,000원", "|11월 관리비||1||330000"],
    ["- 상품권 10만원권 5장", "|상품권 10만원권||5|장|"],
    ["견적 부탁드려요 벽지 32평", "|벽지||32|평|"],
    ["콜라 355ml 24캔 x 2박스 18,000원", "|콜라 355ml 24캔||2|박스|18000"],
    ["욕실 리모델링 1,200만원", "|욕실 리모델링||1||12000000"],
    ["욕실 리모델링 1천2백만원", "|욕실 리모델링||1||12000000"],
    ["싱크대 교체 1식 3백50만원", "|싱크대 교체||1|식|3500000"],
    ["전체 공사 1억 2천만원", "|전체 공사||1||120000000"],
    ["전체 공사 1억2,500만원", "|전체 공사||1||125000000"],
    ["전체 공사 1억2천", "|전체 공사||1||120000000"],
    ["배송비 만원", "|배송비||1||10000"],
    ["도어 3만5 2개", "|도어||2|개|35000"],
    ["배추 3만 2포기", "|배추||2|포기|30000"],
    ["전단지 3천장 40원", "|전단지||3000|장|40"],
    ["스티커 5만장 12원", "|스티커||50000|장|12"],
    ["린넨 천 3마 8천원", "|린넨 천||3|마|8000"],
    ["상품권 만원권 5장", "|상품권 만원권||5|장|"],
    ["만원의행복 세트 3개 1만원", "|만원의행복 세트||3|개|10000"],
    ["전면 간판 5m x 0.9m 1개 120만원", "|전면 간판 5m×0.9m||1|개|1200000"],
    ["유리 600 x 900 1개 35000원", "|유리 600×900||1|개|35000"],
    ["볼펜 100 x 300", "|볼펜||100||300"],
    ["도어 5짝 18만원", "|도어||5|짝|180000"],
    ["조명 20개소 35,000원", "|조명||20|개소|35000"],
    ["화분 2개 ₩35,000", "|화분||2|개|35000"],
    ["화분 2개 35000원정", "|화분||2|개|35000"],
    ["의자 10개 120,000원 (개당 12,000)", "|의자||10|개|12000"],
    ["볼펜: 10개 / 단가 500원", "|볼펜||10|개|500"],
    ["반품 식빵 -2개 2,500원", "|반품 식빵||-2|개|2500"],
    ["반품 식빵 3개 2,500원", "|반품 식빵||3|개|-2500"],
    ["2026-12-20 케이크 1개 35,000원", "12/20|케이크||1|개|35000"],
    ["자동 세로 90 배너 1개 3만원", "|자동 세로 90 배너||1|개|30000"],
    ["전동 회로 2개 5만원", "|전동 회로||2|개|50000"],
    ["2026년 12월 23일", "없음"],
    ["세종시 가상대로 100 3층", "없음"],
    ["선금 300만원 입금했습니다", "없음"],
    ["010-1234-5678로 연락주세요", "없음"],
    ["내일 오후 3시까지요", "없음"],
  ];
  for (const [input, want] of cases) assert.equal(one(input), want, input);
});

test("인사말은 품목이 되지 않고 읽지 못한 줄로 남는다", () => {
  const p = parseOrder("안녕하세요 사장님\n거래처: 한빛상사\nA4용지 5박스 23,000원\n토너 2개 55,000원\n합계 225,000원\n내일까지 부탁드려요");
  assert.equal(p.rows.length, 2);
  assert.equal(p.buyer, "한빛상사");
  assert.deepEqual(p.unread, ["안녕하세요 사장님", "내일까지 부탁드려요"]);
});

test("한 줄에 여러 품목", () => {
  const names = (s: string) => parseOrder(s).rows.map((r) => `${r.name} ${r.qty}${r.unit}`);
  assert.deepEqual(names("사장님 A4 3박스랑 토너 1개 부탁드립니다"), ["A4 3박스", "토너 1개"]);
  assert.deepEqual(names("대파 10단 / 양파 3망 / 마늘 2kg"), ["대파 10단", "양파 3망", "마늘 2kg"]);
});

test("한 줄에서 읽지 못한 토막도 남겨 보여 준다", () => {
  const p = parseOrder("홍길동 / 토너 2개 5만원 / 용지 3박스 2만원");
  assert.equal(p.rows.length, 2);
  assert.deepEqual(p.unread, ["홍길동"]);
});

test("엑셀에서 복사한 표", () => {
  const a = parseOrder("품명\t규격\t수량\t단위\t단가\t금액\nA4용지\t80g\t5\t박스\t23,000\t115,000\n토너\t\t2\t개\t55,000\t110,000\n합계\t\t\t\t\t225,000");
  assert.deepEqual(a.rows.map((r) => [r.name, r.spec, r.qty, r.unit, r.price]), [["A4용지", "80g", "5", "박스", "23000"], ["토너", "", "2", "개", "55000"]]);
  const b = parseOrder("A4용지\t5\t23,000\t115,000");
  assert.deepEqual([b.rows[0].name, b.rows[0].qty, b.rows[0].price], ["A4용지", "5", "23000"]);
});

test("제목 줄 없는 엑셀 — 첫 칸의 날짜와 숫자가 하나뿐인 줄", () => {
  const cases: [string, string][] = [
    ["12/23\tA4용지\t5\t23,000", "12/23|A4용지||5||23000"],
    ["2026-12-23\tA4용지\t80g\t5\t23,000\t115,000", "12/23|A4용지|80g|5||23000"],
    ["1\t12월 3일\t토너\t2\t55,000", "12/3|토너||2||55000"],
    ["배송비\t3,000", "|배송비||1||3000"],
    ["품목\t금액\n배송비\t3,000", "|배송비||1||3000"],
    ["배송비\t3000원", "|배송비||1||3000"],
    ["할인\t-10,000", "|할인||1||-10000"],
    ["토너\t검정\t2개\t55,000", "|토너|검정|2|개|55000"],
    ["생수\t2L\t900", "|생수|2L|1||900"],
    ["토너\t2", "|토너||2||"],
    ["스티커\t1000\t장", "|스티커||1000||"],
  ];
  for (const [input, want] of cases) assert.equal(one(input), want, input);
});

test("부가세 별도·포함·면세", () => {
  const r = { ...emptyRow(), name: "a", qty: "3", price: "10000" };
  assert.deepEqual(calcRow(r, "ex"), { supply: 30000, tax: 3000 });
  assert.deepEqual(calcRow(r, "free"), { supply: 30000, tax: 0 });
  const inc = calcRow({ ...r, qty: "1", price: "10000" }, "in");
  assert.deepEqual(inc, { supply: 9091, tax: 909 }); // 포함 단가는 합계가 지켜진다
  const t = calcTotals({ rows: Array(7).fill({ ...r, qty: "1", price: "3333" }), vat: "in" });
  assert.equal(t.total, 3333 * 7);
});

test("한글 금액", () => {
  assert.equal(koreanAmount(345000), "일금 삼십사만오천원정");
  assert.equal(koreanAmount(1291180), "일금 일백이십구만일천일백팔십원정");
  assert.equal(koreanAmount(100000000), "일금 일억원정");
  assert.equal(koreanAmount(12000000000000000), "일금 일경이천조원정");
  assert.equal(koreanAmount(0), "일금 영원정");
});

test("줄바꿈은 칸을 넘지 않는다", () => {
  for (const l of wrap("세종특별자치시 한누리대로 이천백삼십오 에이동사백일호보람동스타힐타워원층까지", 40, 3.35)) assert.ok(textW(l, 3.35) <= 40, l);
});

test("긴 상호·주소·유효기간이 옆 칸 글자와 겹치거나 잘리지 않는다", () => {
  const long = "농업회사법인 주식회사 가상특별자치시친환경로컬푸드협동사업단 물류센터";
  for (const kind of ["statement", "quote"] as const)
    for (const name of ["주식회사 가상디자인연구소", "농업회사법인 주식회사 든든한농부들", long]) {
      const doc = { ...emptyDoc(kind), date: "2026-12-23", no: "20261223-1", until: long, delivery: "발주 뒤 5일" };
      doc.seller = { name, bizNo: "000-00-00000", ceo: "남궁가나다라 외 1명", addr: `${long} ${long}`, biz: long, item: long, tel: "000-0000-0000" };
      doc.buyer = { ...doc.seller };
      doc.rows = [{ ...emptyRow(), name: "품목", qty: "9999", unit: "개", price: "999999999999" }];
      const boxes = layoutDoc(doc)[0].flatMap((p) => {
        if (p.t !== "text") return [];
        const w = textW(p.s, p.size, p.b);
        const x = p.a === "end" ? p.x - w : p.a === "middle" ? p.x - w / 2 : p.x;
        return [{ s: p.s, x, x2: x + w, y: p.y - p.size * 0.75, y2: p.y + p.size * 0.1 }];
      });
      const text = boxes.map((b) => b.s).join("").replace(/\s/g, "");
      assert.ok(text.includes(`${long}${long}`.replace(/\s/g, "")), `${kind} 주소가 잘림`);
      boxes.forEach((a, i) => {
        assert.ok(a.x >= 14 && a.x2 <= 196.1, `${kind} 종이 밖: ${a.s}`);
        for (const b of boxes.slice(i + 1)) assert.ok(a.x2 - 0.2 <= b.x || b.x2 - 0.2 <= a.x || a.y2 <= b.y || b.y2 <= a.y, `${kind} 겹침: ${a.s} ~ ${b.s}`);
      });
    }
});

test("품목이 많으면 쪽을 넘기고, 그린 것이 종이를 벗어나지 않는다", () => {
  for (const kind of ["statement", "quote"] as const)
    for (const twoUp of [false, true])
      for (const n of [0, 1, 6, 12, 45]) {
        const doc = { ...emptyDoc(kind), date: "2026-12-23", no: "20261223-1", twoUp, bank: "국민은행 000 예금주", memo: "비고 첫 줄\n둘째 줄" };
        doc.seller = { name: "든든상사", bizNo: "000-00-00000", ceo: "홍길동", addr: "세종특별자치시 가상로 12, 3층 301호(가상동, 가상타워)", biz: "도매 및 소매업", item: "사무용품", tel: "000-0000-0000" };
        doc.rows = Array.from({ length: n }, (_, i) => ({ ...emptyRow(), name: `긴 이름의 품목 ${i} 여러 어절로 적은 이름`, spec: "규격 표시", qty: "2", unit: "개", price: "12345678" }));
        const pages = layoutDoc(doc);
        assert.ok(pages.length >= 1 && (n < 45 || pages.length > 1), `${kind} ${n} ${pages.length}쪽`);
        const drawn = pages.flat().filter((p) => p.t === "text" && /^긴 이름의 품목 \d+/.test(p.s) && !p.ph).length;
        assert.equal(drawn, n * (kind === "statement" && twoUp ? 2 : 1));
        for (const p of pages.flat()) {
          if (p.t !== "text") continue;
          const w = textW(p.s, p.size, p.b);
          const x0 = p.a === "end" ? p.x - w : p.a === "middle" ? p.x - w / 2 : p.x;
          assert.ok(x0 >= 14 && x0 + w <= 196 && p.y > 4 && p.y < PAGE_H - 4, `${kind} ${twoUp} ${n}: ${p.s} (${x0.toFixed(1)}~${(x0 + w).toFixed(1)}, ${p.y.toFixed(1)})`);
        }
      }
});
