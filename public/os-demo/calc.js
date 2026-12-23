/* 견적 계산 순수 함수 — 브라우저(window.OSQ_CALC)와 node(module.exports) 겸용 */
(function (root) {
  'use strict';

  // 면적(㎡): 가로·세로(mm) → ㎡, 소수 둘째 자리 올림, 최소 면적 적용
  function areaM2(wmm, hmm, minArea) {
    var w = Number(wmm) || 0, h = Number(hmm) || 0;
    if (w <= 0 || h <= 0) return 0;
    var raw = (w * h) / 1e6;
    var up = Math.ceil(Math.round(raw * 1e6) / 1e4) / 100; // 부동소수 오차 방지 후 올림
    return Math.max(up, Number(minArea) || 0);
  }

  // 줄 계산. item: {rule:'qty'|'area'|'length', price, minArea}, input: {qty, w, h}, opts: [{type:'pct'|'fix', value}]
  function lineCalc(item, input, opts) {
    var qty = Number(input.qty) || 0;
    var area = 0, base = 0;
    if (item.rule === 'area') {
      area = areaM2(input.w, input.h, item.minArea);
      base = area * item.price * qty;
    } else if (item.rule === 'length') { // 가로(mm) → m, 소수 둘째 자리 올림, 최소 길이 적용
      var w = Number(input.w) || 0;
      area = w > 0 ? Math.max(Math.ceil(Math.round(w * 100) / 1000) / 100, Number(item.minArea) || 0) : 0;
      base = area * item.price * qty;
    } else {
      base = qty * item.price;
    }
    base = Math.round(base);
    var pct = 0, fix = 0;
    (opts || []).forEach(function (o) {
      if (o.type === 'pct') pct += Number(o.value) || 0;
      else fix += Number(o.value) || 0;
    });
    var pctAmt = Math.round(base * pct / 100);
    return { area: area, base: base, pctAmt: pctAmt, fixAmt: fix, amount: base + pctAmt + fix };
  }

  // 합계: 줄 금액 합 - 할인 = 공급가액, 부가세 10% 원 단위 반올림
  function totals(amounts, discount) {
    var sum = amounts.reduce(function (a, b) { return a + b; }, 0);
    var d = Math.min(Math.max(Number(discount) || 0, 0), sum);
    var supply = sum - d;
    var vat = Math.round(supply * 0.1); // 우리 PI-System·견적청구와 같게 반올림(12-04)
    return { sum: sum, discount: d, supply: supply, vat: vat, total: supply + vat };
  }

  // 한글 금액: 1291180 -> 일금 일백이십구만일천일백팔십원정
  function koreanAmount(n) {
    n = Math.floor(Number(n) || 0);
    if (n === 0) return '일금 영원정';
    var digit = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    var small = ['', '십', '백', '천'];
    var big = ['', '만', '억', '조'];
    function four(x) {
      var s = '';
      for (var i = 3; i >= 0; i--) {
        var d = Math.floor(x / Math.pow(10, i)) % 10;
        if (d) s += digit[d] + small[i];
      }
      return s;
    }
    var out = '', g = 0;
    while (n > 0) {
      var part = n % 10000;
      if (part) out = four(part) + big[g] + out;
      n = Math.floor(n / 10000); g++;
    }
    return '일금 ' + out + '원정';
  }

  // 경과일 -> 수금 문자 단계 (0일 이하 = 0, 1~15 = 1, 16~45 = 2, 46 이상 = 3)
  function overdueStage(days) {
    if (days <= 0) return 0;
    if (days <= 15) return 1;
    if (days <= 45) return 2;
    return 3;
  }

  // yyyy-mm-dd 두 날짜 사이 일수
  function daysBetween(from, to) {
    var a = Date.parse(from + 'T00:00:00Z'), b = Date.parse(to + 'T00:00:00Z');
    return Math.round((b - a) / 86400000);
  }

  function addDays(ymd, n) {
    var t = Date.parse(ymd + 'T00:00:00Z') + n * 86400000;
    return new Date(t).toISOString().slice(0, 10);
  }

  // 입금 대조: 합계와 입금액 합
  function payStatus(total, paid) {
    if (paid <= 0) return { key: 'none', label: '입금 전', diff: total };
    if (paid === total) return { key: 'full', label: '완납', diff: 0 };
    if (paid < total) return { key: 'part', label: '부분입금', diff: total - paid };
    return { key: 'over', label: '초과입금', diff: paid - total };
  }

  var api = { areaM2: areaM2, lineCalc: lineCalc, totals: totals, koreanAmount: koreanAmount,
    overdueStage: overdueStage, daysBetween: daysBetween, addDays: addDays, payStatus: payStatus };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.OSQ_CALC = api;
})(typeof window !== 'undefined' ? window : globalThis);
