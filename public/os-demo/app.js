/* 우리회사OS 견적시스템 데모 — 브라우저 전용. 모든 데이터는 localStorage(osq-demo-v1)에만 저장한다. */
(function () {
  'use strict';
  var C = window.OSQ_CALC;
  var KEY = 'osq-demo-v1';
  var MAX_IMG = 300 * 1024;
  // /os 가격 칸의 '견적시스템 상담'과 같게 문의 내용을 미리 채운다(2026-12-04 정리 — 데모를 본 손님은 견적시스템 손님이다)
  var CONTACT_URL = 'https://www.public-id.co.kr/contact?msg=' + encodeURIComponent('[우리회사OS 견적시스템 상담] ');
  var S; // 상태

  /* ---------- 유틸 ---------- */
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function esc(v) { return String(v == null ? '' : v).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }
  function won(n) { return Math.round(n || 0).toLocaleString('ko-KR'); }
  function uid(p) { return p + Math.random().toString(36).slice(2, 8); }
  function today() { var d = new Date(); return d.getFullYear() + '-' + ('0' + (d.getMonth() + 1)).slice(-2) + '-' + ('0' + d.getDate()).slice(-2); }
  function kdate(ymd) { if (!ymd) return ''; var p = ymd.split('-'); return p[0] + '년 ' + Number(p[1]) + '월 ' + Number(p[2]) + '일'; }
  function m2(n) { return (Math.round(n * 100) / 100).toFixed(2); }
  function toast(msg) { var t = $('#toast'); t.textContent = msg; t.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(function () { t.classList.remove('on'); }, 2200); }

  /* ---------- 초기 데이터(전부 가상) ----------
   * 옵션·품목·거래처·견적 다섯 건은 손님이 받는 견본(os-quote-standard/tenant.config.json)과 같다 — 한쪽을 고치면 다른 쪽도 고친다 */
  var SEED_DAY = '2026-12-23';
  var SEED_QUOTES = [
    {id: 'q1', no: 'Q-2026-0005', clientId: 'c1', site: '본관 1층 로비 바닥 시공', date: '2026-12-21', status: 'draft', lines: [{item: 'i1', qty: 1, w: 4200, h: 3100, opts: ['o4']}, {item: 'i11', qty: 2, w: 4200, h: 0, opts: []}, {item: 'i7', qty: 1, opts: []}]},
    {id: 'q2', no: 'Q-2026-0004', clientId: 'c3', site: '매장 내부 유리 시트지 시공', date: '2026-12-16', status: 'sent', sentDate: '2026-12-16', lines: [{item: 'i4', qty: 2, w: 1800, h: 1200, opts: ['o1']}, {item: 'i10', qty: 1, opts: []}]},
    {id: 'q3', no: 'Q-2026-0001', clientId: 'c2', site: '지하주차장 안내 표지 정비', date: '2026-11-18', status: 'won', sentDate: '2026-11-19', wonDate: '2026-11-25', lines: [{item: 'i3', qty: 3, w: 2400, h: 600, opts: []}, {item: 'i9', qty: 6, opts: []}, {item: 'i8', qty: 4, opts: ['o5']}], payments: [{amt: 642000, date: '2026-12-08'}]},
    {id: 'q4', no: 'Q-2026-0002', clientId: 'c4', site: '복도 직물 시트 부착', date: '2026-12-02', status: 'won', sentDate: '2026-12-03', wonDate: '2026-12-07', lines: [{item: 'i2', qty: 1, w: 3600, h: 1500, opts: ['o2', 'o4']}, {item: 'i5', qty: 1, w: 3600, h: 1500, opts: []}], payments: [{amt: 390016, date: '2026-12-14'}]},
    {id: 'q5', no: 'Q-2026-0003', clientId: 'c1', site: '2층 회의실 안내 표지', date: '2026-12-10', status: 'lost', sentDate: '2026-12-10', lostDate: '2026-12-15', lines: [{item: 'i9', qty: 3, opts: []}, {item: 'i10', qty: 1, opts: []}]}
  ];
  function seed() {
    var t = today(), gap = C.daysBetween(SEED_DAY, t);
    // 견본 견적의 날짜는 여는 날에 맞춰 옮기고, 이번 달 견적은 월초에 열어도 이번 달에 남긴다
    function day(x) {
      if (!x) return '';
      var d = C.addDays(x, gap), first = t.slice(0, 8) + '01';
      return x.slice(0, 7) === SEED_DAY.slice(0, 7) && d < first ? first : d;
    }
    var options = [
      {id: 'o1', name: '야간 시공', type: 'pct', value: 20},
      {id: 'o2', name: '방염 처리', type: 'pct', value: 10},
      {id: 'o3', name: '표면 코팅', type: 'pct', value: 8},
      {id: 'o4', name: '기존 시트 철거', type: 'fix', value: 50000},
      {id: 'o5', name: '고소 작업', type: 'fix', value: 30000}
    ];
    var items = [
      {id: 'i1', name: '친환경 바닥 필름 시공', spec: '두께 0.5mm', unit: '매', rule: 'area', price: 66000, minArea: 1, rec: 'o3'},
      {id: 'i2', name: '직물 시트 부착', spec: '롤 1,200mm 폭', unit: '매', rule: 'area', price: 44000, minArea: 1, rec: 'o2'},
      {id: 'i3', name: '간판 출력(현수막형)', spec: '고해상도 출력', unit: '매', rule: 'area', price: 18000, minArea: 0.5, rec: 'o3'},
      {id: 'i4', name: '유리 시트지 컷팅 시공', spec: '시트지 컷팅', unit: '매', rule: 'area', price: 35000, minArea: 1, rec: 'o3'},
      {id: 'i5', name: '기존 마감재 철거', spec: '바닥·벽면', unit: '매', rule: 'area', price: 8000, minArea: 2, rec: ''},
      {id: 'i6', name: '부자재 및 하드웨어', spec: '고정구·마감 부자재', unit: '식', rule: 'qty', price: 5500, minArea: 0, rec: ''},
      {id: 'i7', name: '현장 실측', spec: '방문 1회', unit: '회', rule: 'qty', price: 60000, minArea: 0, rec: ''},
      {id: 'i8', name: '로고 부착 작업', spec: '개소당', unit: '개소', rule: 'qty', price: 85000, minArea: 0, rec: 'o5'},
      {id: 'i9', name: '안내 표지판 제작', spec: '400×300mm', unit: '개', rule: 'qty', price: 120000, minArea: 0, rec: ''},
      {id: 'i10', name: '디자인·시안 작업', spec: '수정 2회 포함', unit: '건', rule: 'qty', price: 300000, minArea: 0, rec: ''},
      {id: 'i11', name: '테두리 몰딩 시공', spec: '알루미늄 몰딩', unit: '줄', rule: 'length', price: 15000, minArea: 1, rec: ''}
    ];
    var clients = [
      {id: 'c1', name: '하늘상사(가상)', contact: '담당자 A(가상)', tel: '000-0000-0001', addr: '가상시 가상구 예시로 11'},
      {id: 'c2', name: '푸른마을 관리사무소(가상)', contact: '담당자 B(가상)', tel: '000-0000-0002', addr: '가상시 샘플구 연습길 22'},
      {id: 'c3', name: '모아카페(가상)', contact: '담당자 C(가상)', tel: '000-0000-0003', addr: '가상시 예시구 시험로 33'},
      {id: 'c4', name: '새봄학원(가상)', contact: '담당자 D(가상)', tel: '000-0000-0004', addr: '가상시 샘플구 가나길 44'}
    ];
    S = {
      v: 1, seq: SEED_QUOTES.length,
      company: { name: '가나다인테리어(가상)', bizno: '000-00-00000', ceo: '김대표(가상)', addr: '가상시 가상구 샘플로 1, 101호', tel: '000-0000-0000', email: 'sample@example.com', bank: '가상은행 000-000-000000', logo: '', seal: '' },
      options: options, items: items, clients: clients, quotes: []
    };
    SEED_QUOTES.forEach(function (sq) {
      var lines = sq.lines.map(function (x) {
        var l = lineFromItem(items.filter(function (i) { return i.id === x.item; })[0]);
        l.qty = x.qty; l.w = x.w || 0; l.h = x.h || 0; l.opts = (x.opts || []).map(optSnap).filter(Boolean);
        return l;
      });
      S.quotes.push({ id: sq.id, no: sq.no.replace(/^Q-\d{4}/, 'Q-' + day(sq.date).slice(0, 4)), clientId: sq.clientId, site: sq.site, date: day(sq.date), validDays: 30, lines: lines, discount: 0, note: '', plan: '', status: sq.status,
        sentDate: day(sq.sentDate), wonDate: day(sq.wonDate), lostDate: day(sq.lostDate), payments: (sq.payments || []).map(function (p) { return { id: uid('p'), amt: p.amt, date: day(p.date) }; }) });
    });
  }

  function optSnap(id) { var o = S.options.filter(function (x) { return x.id === id; })[0]; return o ? { id: o.id, name: o.name, type: o.type, value: o.value } : null; }
  function lineFromItem(it) {
    return { itemId: it.id, name: it.name, spec: it.spec, unit: it.unit, rule: it.rule, price: it.price, minArea: it.minArea, qty: 1, w: 0, h: 0, opts: [], rec: it.rec ? optSnap(it.rec) : null };
  }

  /* ---------- 저장 ---------- */
  function load() {
    try { var r = localStorage.getItem(KEY); if (r) { var d = JSON.parse(r); if (d && d.v === 1) { S = d; return; } } } catch (e) { /* 저장소 사용 불가 */ }
    seed();
  }
  function save() {
    try { localStorage.setItem(KEY, JSON.stringify(S)); }
    catch (e) { toast('이 브라우저에 저장하지 못했습니다. 이미지를 줄이거나 저장 공간을 확인해 주세요.'); }
  }

  /* ---------- 계산 ---------- */
  function lineOpts(l, plan) {
    if (plan === 'A') return [];
    var o = (l.opts || []).filter(Boolean);
    if (plan === 'C' && l.rec && !o.some(function (x) { return x.id === l.rec.id; })) o = o.concat([l.rec]);
    return o;
  }
  function qcalc(q, plan) {
    var rows = q.lines.map(function (l) { var r = C.lineCalc(l, l, lineOpts(l, plan || 'B')); return { l: l, r: r }; });
    return { rows: rows, t: C.totals(rows.map(function (x) { return x.r.amount; }), q.discount) };
  }
  function paidOf(q) { return q.payments.reduce(function (a, p) { return a + (Number(p.amt) || 0); }, 0); }
  function baseDate(q) { return q.wonDate || q.sentDate || q.date; }
  function client(id) { return S.clients.filter(function (c) { return c.id === id; })[0]; }
  function clientName(q) { var c = client(q.clientId); return c ? c.name : '(거래처 없음)'; }
  function optText(o) { return o.name + (o.type === 'pct' ? ' +' + o.value + '%' : ' +' + won(o.value) + '원'); }
  function ru(l) { return l.rule === 'area' ? '㎡' : l.rule === 'length' ? 'm' : ''; } // 재는 품목의 단위
  function minNote(l, r) { return r.area === Number(l.minArea) && l.minArea ? (l.rule === 'area' ? '(최소 면적)' : '(최소)') : ''; }
  var STATUS = { draft: '작성 중', sent: '발송', won: '수주', lost: '실주' };
  function chip(q) { return '<span class="chip ' + q.status + '">' + STATUS[q.status] + '</span>'; }
  function getQuote(id) { return S.quotes.filter(function (q) { return q.id === id; })[0]; }
  function nextNo() { S.seq += 1; return 'Q-' + new Date().getFullYear() + '-' + ('000' + S.seq).slice(-4); }

  /* ---------- 라우터 ---------- */
  var cur = { view: 'home', id: '' };
  function route() {
    var h = (location.hash || '#home').slice(1).split('/');
    cur = { view: h[0] || 'home', id: h[1] || '' };
    render();
    window.scrollTo(0, 0);
  }
  function go(hash) { if (location.hash === hash) route(); else location.hash = hash; }

  function render() {
    var main = $('#main'), v = cur.view, html = '';
    var navKey = { home: 'home', quotes: 'quotes', quote: 'quotes', view: 'quotes', stmt: 'quotes', items: 'items', clients: 'clients', company: 'company' }[v] || 'home';
    $$('#nav a').forEach(function (a) { if (a.dataset.nav === navKey) a.setAttribute('aria-current', 'page'); else a.removeAttribute('aria-current'); });
    if (v === 'quotes') html = vQuotes();
    else if (v === 'quote') html = vQuote();
    else if (v === 'view' || v === 'stmt') html = vSheet(v);
    else if (v === 'items') html = vItems();
    else if (v === 'clients') html = vClients();
    else if (v === 'company') html = vCompany();
    else html = vHome();
    main.innerHTML = html;
    if (v !== 'view' && v !== 'stmt') main.insertAdjacentHTML('beforeend', foot());
    refreshBrand();
    fitSheet();
    if (v === 'quote') refreshCalc();
  }
  function foot() {
    // 데모 안에서 홈페이지로 돌아가는 길이 없었다(12-04 검수) — 같은 창으로 /os
    return ask() + '<p class="foot"><a href="/os">우리회사OS 안내로 돌아가기</a><button class="btn text sm" data-act="reset">처음 상태로 되돌리기</button></p>';
  }
  // 써 본 사람이 다음으로 갈 큰 버튼 — 화면마다 맨 아래, 견적서 화면은 종이 아래(2026-12-23 전에는 작은 글자 링크뿐)
  function ask() {
    return '<aside class="ask"><div><b>우리 회사 양식과 단가로 맞춰 드립니다</b><span>견적시스템 1,980,000원(부가세 포함). 견적·청구와 돈관리 AI 기능, 교육, 1년 이용이 들어 있습니다.</span></div><a class="ask-btn" href="' + CONTACT_URL + '" target="_blank" rel="noopener">우리 회사 양식으로 받기</a></aside>';
  }
  function refreshBrand() { $('#brandName').textContent = S.company.name || '우리 회사'; document.title = (S.company.name || '우리 회사') + ' 견적시스템 써 보기(데모)'; }

  /* ---------- 처음 화면 ---------- */
  function vHome() {
    var t = today(), ym = t.slice(0, 7);
    var month = S.quotes.filter(function (q) { return q.date.slice(0, 7) === ym; }).length;
    var won_ = S.quotes.filter(function (q) { return q.status === 'won'; }).length, lost = S.quotes.filter(function (q) { return q.status === 'lost'; }).length;
    var rate = won_ + lost ? Math.round(won_ / (won_ + lost) * 100) + '%' : '-';
    var due = S.quotes.filter(function (q) { return q.status === 'won'; }).reduce(function (a, q) { return a + Math.max(0, qcalc(q, 'B').t.total - paidOf(q)); }, 0);
    var recent = S.quotes.slice().sort(function (a, b) { return a.date < b.date ? 1 : -1; }).slice(0, 5);
    var done = S.quotes.filter(function (q) { return q.status === 'sent' || q.status === 'won'; })[0];
    return '<section class="intro"><h1>우리회사OS 견적시스템 써 보기</h1>' +
      '<p class="muted">가상의 회사로 견적 작성, 견적서 인쇄, 입금 확인, 수금 문자까지 직접 만져 보세요. 입력한 내용은 이 브라우저에만 저장됩니다.</p>' +
      '<div class="brandfield"><div class="field"><label for="brandIn">우리 회사 이름 넣어 보기</label>' +
      '<input type="text" id="brandIn" data-path="company.name" value="' + esc(S.company.name) + '" autocomplete="organization">' +
      '<span class="hint">화면과 견적서의 회사 이름이 바로 바뀝니다.</span></div></div>' +
      '<div class="go"><button class="btn primary" data-act="tryQuote">견적 하나 만들어 보기</button>' + (done ? '<a class="btn" href="#view/' + done.id + '">완성된 견적서 보기</a>' : '') + '</div></section>' +
      '<div class="stats"><div><b>' + month + '건</b><span>이번 달 견적 수</span></div><div><b>' + rate + '</b><span>수주율(수주 건 ÷ 수주·실주 결정 건)</span></div><div><b>' + won(due) + '원</b><span>미수금 합계(부가세 포함)</span></div></div>' +
      '<section class="sec"><h2>이렇게 써 보세요</h2><ol class="steps">' +
      '<li>「견적 하나 만들어 보기」를 누르고 가로·세로(mm)를 바꿔 보세요. 금액과 옵션을 달리한 세 가지 안이 바로 따라 바뀝니다.</li>' +
      '<li>「견적서 보기」에서 도장이 찍힌 A4 견적서를 보고 「PDF로 저장」을 눌러 보세요.</li>' +
      '<li>같은 견적 맨 아래에서 발송, 수주로 상태를 바꾸고 입금을 적으면 남은 금액이 나옵니다. 돈이 늦어지면 보낼 수금 문자도 여기에 나옵니다.</li>' +
      '<li><a href="#company">회사 정보</a>에서 로고·도장 이미지를 올리면 견적서에 그대로 반영됩니다.</li></ol></section>' +
      '<section class="sec"><h2>최근 견적</h2>' + quoteTable(recent) + '</section>';
  }

  /* ---------- 견적 목록 ---------- */
  function quoteTable(list) {
    if (!list.length) return '<p class="empty">견적이 없습니다.</p>';
    var h = '<table class="tbl stack"><thead><tr><th>견적번호</th><th>거래처</th><th>현장명</th><th>견적일</th><th class="r">합계</th><th>상태</th><th class="r">남은 입금</th></tr></thead><tbody>';
    list.forEach(function (q) {
      var tt = qcalc(q, 'B').t.total, left = q.status === 'won' ? tt - paidOf(q) : null;
      h += '<tr><td data-label="견적번호"><a class="rowlink" href="#quote/' + q.id + '">' + esc(q.no) + '</a></td><td data-label="거래처">' + esc(clientName(q)) + '</td><td data-label="현장명">' + esc(q.site) + '</td><td data-label="견적일">' + esc(q.date) + '</td><td class="r num" data-label="합계">' + won(tt) + '원</td><td data-label="상태">' + chip(q) + '</td><td class="r num" data-label="남은 입금">' + (left === null ? '-' : (left > 0 ? won(left) + '원' : left < 0 ? '초과 ' + won(-left) + '원' : '완납')) + '</td></tr>';
    });
    return h + '</tbody></table>';
  }
  function vQuotes() {
    var f = cur.id || 'all';
    var list = S.quotes.filter(function (q) { return f === 'all' || q.status === f; }).sort(function (a, b) { return a.date < b.date ? 1 : -1; });
    return '<div class="page-head"><div><h1>견적</h1><p>견적을 만들고 상태를 이어서 관리합니다.</p></div><button class="btn primary" data-act="newQuote">새 견적</button></div>' +
      '<section class="sec"><div class="row" style="margin-bottom:12px"><div class="field" style="width:200px"><label for="stf">상태로 거르기</label><select id="stf" data-act-change="filter"><option value="all">전체</option>' +
      Object.keys(STATUS).map(function (k) { return '<option value="' + k + '"' + (f === k ? ' selected' : '') + '>' + STATUS[k] + '</option>'; }).join('') + '</select></div></div>' + quoteTable(list) + '</section>';
  }

  /* ---------- 견적 작성 ---------- */
  function fld(label, name, path, val, type, extra) {
    return '<div class="field"><label for="' + name + '">' + label + '</label><input id="' + name + '" type="' + (type || 'text') + '" data-path="' + path + '" value="' + esc(val) + '" ' + (extra || '') + '></div>';
  }
  function vQuote() {
    var q = getQuote(cur.id); if (!q) return '<p class="empty">견적을 찾을 수 없습니다. <a href="#quotes">견적 목록으로</a></p>';
    var qi = S.quotes.indexOf(q), p = 'quotes.' + qi;
    var h = '<div class="page-head"><div><h1>' + esc(q.no) + ' ' + chip(q) + '</h1><p><a href="#quotes">견적 목록</a>으로 돌아가기' + (q.plan ? ' · 확정안: ' + q.plan + '안' : '') + '</p></div><div class="row">' +
      '<a class="btn primary" href="#view/' + q.id + '">견적서 보기</a>' +
      (q.status === 'won' ? '<a class="btn" href="#stmt/' + q.id + '">거래명세서 보기</a>' : '') +
      '<button class="btn danger" data-act="delQuote" data-id="' + q.id + '">삭제</button></div></div>';
    h += '<section class="sec"><h2>기본 정보</h2><div class="grid">' +
      '<div class="field"><label for="qc">거래처</label><select id="qc" data-path="' + p + '.clientId">' + S.clients.map(function (c) { return '<option value="' + c.id + '"' + (c.id === q.clientId ? ' selected' : '') + '>' + esc(c.name) + '</option>'; }).join('') + '</select><span class="hint"><a href="#clients">거래처 관리</a></span></div>' +
      fld('현장명', 'qs', p + '.site', q.site) + fld('견적일', 'qd', p + '.date', q.date, 'date') + fld('유효기간(일)', 'qv', p + '.validDays', q.validDays, 'number', 'min="1" inputmode="numeric"') + '</div></section>';
    h += '<section class="sec"><h2>품목</h2><p class="lead">가로·세로나 옵션을 바꾸면 금액과 아래 세 가지 안이 바로 따라 바뀝니다.</p>';
    if (!q.lines.length) h += '<p class="empty">아래에서 품목을 골라 줄을 추가해 주세요.</p>';
    q.lines.forEach(function (l, i) { h += lineHtml(q, l, i, p + '.lines.' + i); });
    h += '<div class="row" style="margin-top:12px"><div class="field" style="min-width:240px;flex:1;max-width:360px"><label for="addItem">추가할 품목</label><select id="addItem">' + S.items.map(function (it) { return '<option value="' + it.id + '">' + esc(it.name) + '</option>'; }).join('') + '</select></div><button class="btn" data-act="addLine" data-id="' + q.id + '">품목 줄 추가</button></div></section>';
    h += '<section class="sec"><h2>금액</h2><div class="grid two"><div class="field"><label for="qdisc">할인(정액, 원)</label><input id="qdisc" type="number" min="0" inputmode="numeric" data-path="' + p + '.discount" value="' + esc(q.discount || 0) + '"></div>' +
      '<div class="field"><label for="qnote">비고</label><textarea id="qnote" data-path="' + p + '.note" rows="2">' + esc(q.note) + '</textarea></div></div>' +
      '<div id="calc" style="margin-top:16px"></div></section>';
    h += '<section class="sec"><h2>진행 상태와 입금</h2><div id="flow">' + flowHtml(q) + '</div></section>';
    return h;
  }
  function lineHtml(q, l, i, p) {
    var h = '<div class="line"><div class="line-head"><div class="field"><label for="li' + i + '">품목 ' + (i + 1) + '</label><select id="li' + i + '" data-act-change="lineItem" data-i="' + i + '">' +
      S.items.map(function (it) { return '<option value="' + it.id + '"' + (it.id === l.itemId ? ' selected' : '') + '>' + esc(it.name) + '</option>'; }).join('') +
      (S.items.some(function (it) { return it.id === l.itemId; }) ? '' : '<option value="' + esc(l.itemId) + '" selected>' + esc(l.name) + ' (삭제된 품목)</option>') + '</select></div>' +
      '<button class="btn text danger" data-act="delLine" data-i="' + i + '" aria-label="품목 ' + (i + 1) + ' 줄 삭제">줄 삭제</button></div>';
    h += '<div class="line-in">';
    if (ru(l)) {
      h += '<div class="field"><label for="lw' + i + '">가로(mm)</label><input id="lw' + i + '" type="number" min="0" inputmode="numeric" data-path="' + p + '.w" value="' + esc(l.w) + '"></div>' +
        (l.rule === 'length' ? '' : '<div class="field"><label for="lh' + i + '">세로(mm)</label><input id="lh' + i + '" type="number" min="0" inputmode="numeric" data-path="' + p + '.h" value="' + esc(l.h) + '"></div>') +
        '<div class="field"><label for="lq' + i + '">수량(' + esc(l.unit) + ')</label><input id="lq' + i + '" type="number" min="1" inputmode="numeric" data-path="' + p + '.qty" value="' + esc(l.qty) + '"></div>';
    } else {
      h += '<div class="field"><label for="lq' + i + '">수량(' + esc(l.unit) + ')</label><input id="lq' + i + '" type="number" min="0" inputmode="numeric" data-path="' + p + '.qty" value="' + esc(l.qty) + '"></div>';
    }
    h += '<div class="field amt"><span class="small muted">줄 금액</span><b data-line-amt="' + i + '">0</b><span class="small muted" data-line-formula="' + i + '"></span></div></div>';
    if (S.options.length) {
      h += '<div class="opts" role="group" aria-label="품목 ' + (i + 1) + ' 옵션">' + S.options.map(function (o) {
        var on = (l.opts || []).some(function (x) { return x && x.id === o.id; });
        return '<label class="chk"><input type="checkbox" data-act-change="lineOpt" data-i="' + i + '" data-o="' + o.id + '"' + (on ? ' checked' : '') + '> ' + esc(optText(o)) + '</label>';
      }).join('') + '</div>';
    }
    return h + '</div>';
  }

  var PLAN_INFO = {
    A: ['A안 실속', '옵션을 모두 뺀 기본 가격입니다. 가장 저렴한 안입니다.'],
    B: ['B안 기본', '지금 입력하신 옵션 그대로의 견적입니다.'],
    C: ['C안 추천', 'B안에 품목마다 추천 옵션(표면 코팅·방염 등) 하나를 더한 안입니다.']
  };
  function refreshCalc() {
    var q = getQuote(cur.id); if (!q || cur.view !== 'quote') return;
    var c = qcalc(q, 'B');
    c.rows.forEach(function (x, i) {
      var a = $('[data-line-amt="' + i + '"]'), f = $('[data-line-formula="' + i + '"]');
      if (a) a.textContent = won(x.r.amount) + '원';
      if (f) {
        var parts = [];
        if (ru(x.l)) parts.push(x.r.area ? (x.l.rule === 'area' ? '면적 ' : '') + m2(x.r.area) + ru(x.l) + minNote(x.l, x.r) + ' × ' + won(x.l.price) + '원/' + ru(x.l) : x.l.rule === 'area' ? '가로·세로를 넣어 주세요' : '가로를 넣어 주세요');
        else parts.push(won(x.l.price) + '원 × ' + (Number(x.l.qty) || 0));
        if (x.r.pctAmt) parts.push('비율 옵션 +' + won(x.r.pctAmt) + '원');
        if (x.r.fixAmt) parts.push('정액 옵션 +' + won(x.r.fixAmt) + '원');
        f.textContent = parts.join(' · ');
      }
    });
    var t = c.t;
    var h = '<div class="totals"><dl><dt>품목 합계</dt><dd>' + won(t.sum) + '원</dd>' + (t.discount ? '<dt>할인</dt><dd>-' + won(t.discount) + '원</dd>' : '') +
      '<dt>공급가액</dt><dd>' + won(t.supply) + '원</dd><dt>부가세(10%)</dt><dd>' + won(t.vat) + '원</dd><dt class="grand">합계</dt><dd class="grand">' + won(t.total) + '원</dd></dl></div>' +
      '<p class="krw">' + esc(C.koreanAmount(t.total)) + '</p>';
    h += '<h3 style="margin:24px 0 8px">3안 만들기</h3><p class="muted small" style="margin-bottom:10px">같은 견적을 옵션만 달리해 세 가지로 비교합니다. 마음에 드는 안을 고르면 그 안으로 품목 옵션이 바뀝니다.</p><div class="plans">';
    ['A', 'B', 'C'].forEach(function (k) {
      var pc = qcalc(q, k), n = pc.rows.reduce(function (a, x) { return a + lineOpts(x.l, k).length; }, 0);
      h += '<div class="plan' + (q.plan === k ? ' picked' : '') + '"><h3>' + PLAN_INFO[k][0] + '</h3><p>' + PLAN_INFO[k][1] + '</p><dl><dt>옵션</dt><dd>' + n + '개</dd><dt>공급가액</dt><dd>' + won(pc.t.supply) + '원</dd><dt>부가세</dt><dd>' + won(pc.t.vat) + '원</dd></dl><div class="tot">' + won(pc.t.total) + '원</div>' +
        '<button class="btn' + (k === 'C' ? ' primary' : '') + ' sm" data-act="pickPlan" data-plan="' + k + '">' + (q.plan === k ? '확정한 안' : '이 안으로 확정') + '</button></div>';
    });
    $('#calc').innerHTML = h + '</div>';
  }

  /* ---------- 진행 상태·입금·수금 문자 ---------- */
  function flowHtml(q) {
    var t = qcalc(q, 'B').t, paid = paidOf(q), h = '';
    var dateField = '<div class="field" style="width:170px"><label for="fdate">처리 일자</label><input id="fdate" type="date" value="' + today() + '"></div>';
    h += '<p>현재 상태: ' + chip(q) + (q.sentDate ? ' · 발송일 ' + esc(q.sentDate) : '') + (q.wonDate ? ' · 수주일 ' + esc(q.wonDate) : '') + (q.lostDate ? ' · 실주일 ' + esc(q.lostDate) : '') + '</p><div class="flow" style="margin-top:12px">';
    if (q.status === 'draft') h += dateField + '<button class="btn primary" data-act="status" data-to="sent">발송 처리</button>';
    if (q.status === 'sent') h += dateField + '<button class="btn primary" data-act="status" data-to="won">수주로 표시</button><button class="btn" data-act="status" data-to="lost">실주로 표시</button><button class="btn text" data-act="status" data-to="draft">작성 중으로 되돌리기</button>';
    if (q.status === 'lost') h += '<button class="btn" data-act="status" data-to="sent">발송 상태로 되돌리기</button>';
    if (q.status === 'won') h += '<a class="btn primary" href="#stmt/' + q.id + '">거래명세서 보기</a><button class="btn text" data-act="status" data-to="sent">발송 상태로 되돌리기</button>';
    h += '</div>';
    if (q.status !== 'won') return h;
    var ps = C.payStatus(t.total, paid);
    h += '<h3 style="margin-top:20px">입금 기록</h3>';
    if (q.payments.length) {
      h += '<ul class="paylist">' + q.payments.map(function (p, i) { return '<li><span>' + esc(p.date) + '</span><span class="num">' + won(p.amt) + '원</span><button class="btn text danger sm" data-act="delPay" data-i="' + i + '" aria-label="' + esc(p.date) + ' 입금 기록 삭제">삭제</button></li>'; }).join('') + '</ul>';
    } else h += '<p class="muted" style="margin:6px 0 10px">아직 입금 기록이 없습니다.</p>';
    h += '<div class="row"><div class="field" style="width:170px"><label for="pamt">입금액(원)</label><input id="pamt" type="number" min="0" inputmode="numeric" value=""></div><div class="field" style="width:170px"><label for="pdate">입금일</label><input id="pdate" type="date" value="' + today() + '"></div><button class="btn" data-act="addPay">입금 기록</button></div>';
    var cls = ps.key === 'full' ? 'won' : ps.key === 'over' ? 'warn' : ps.key === 'part' ? 'sent' : 'draft';
    h += '<p style="margin-top:14px">합계 <b class="num">' + won(t.total) + '원</b> · 입금 <b class="num">' + won(paid) + '원</b> · <span class="chip ' + cls + '">' + ps.label + '</span>' + (ps.key === 'part' || ps.key === 'none' ? ' 남은 금액 <b class="num">' + won(ps.diff) + '원</b>' : '') + (ps.key === 'over' ? ' 초과 <b class="num">' + won(ps.diff) + '원</b>' : '') + '</p>';
    if (ps.diff > 0 && (ps.key === 'part' || ps.key === 'none')) {
      var days = C.daysBetween(baseDate(q), today()), stage = C.overdueStage(days);
      h += '<h3 style="margin-top:20px">수금 문자</h3>' + (stage ? '<p class="muted small">기준일(' + esc(baseDate(q)) + ')부터 ' + days + '일 지났습니다.</p>' : '');
      if (!stage) {
        var old = S.quotes.filter(function (x) { return x.status === 'won' && C.overdueStage(C.daysBetween(baseDate(x), today())) && qcalc(x, 'B').t.total > paidOf(x); })[0];
        h += '<p class="muted" style="margin-top:6px">수주한 다음 날부터 보낼 문자가 여기에 나옵니다.' + (old ? ' 날이 지난 예시는 <a href="#quote/' + old.id + '">' + esc(old.no) + ' 견적</a> 맨 아래에 있습니다.' : '') + '</p>';
      } else {
        var m = dunning(q, stage, days, ps.diff);
        h += '<p style="margin-top:6px"><span class="chip ' + (stage === 3 ? 'lost' : stage === 2 ? 'warn' : 'sent') + '">' + stage + '단계 ' + ['', '정중한 안내', '명확한 요청', '최후 안내'][stage] + '</span></p><div class="msg" id="dun">' + esc(m) + '</div><button class="btn" data-act="copy">복사</button>';
      }
    }
    return h;
  }
  function dunning(q, stage, days, left) {
    var me = S.company.name || '저희 회사', cn = clientName(q), amt = won(left) + '원', due = C.addDays(today(), stage === 3 ? 5 : 7), bank = S.company.bank ? '입금 계좌는 ' + S.company.bank + '입니다.' : '';
    var site = q.site ? ' (' + q.site + ')' : '', base = kdate(baseDate(q));
    if (stage === 1) return cn + ' 담당자님, 안녕하세요. ' + me + '입니다.\n' + base + ' 확정된 거래' + site + ' 대금 ' + amt + '(부가세 포함)이 아직 확인되지 않아 안내드립니다. 바쁘신 중에 놓치셨을 수 있어 편하게 말씀드립니다. ' + kdate(due) + '까지 입금해 주시면 감사하겠습니다. ' + bank + ' 이미 입금하셨다면 이 안내는 지나쳐 주세요. 감사합니다.';
    if (stage === 2) return cn + ' 담당자님, ' + me + '입니다.\n' + base + ' 확정된 거래' + site + ' 대금 ' + amt + '(부가세 포함)이 확정일로부터 ' + days + '일이 지났지만 아직 입금되지 않았습니다. ' + kdate(due) + '까지 입금해 주시기 바랍니다. ' + bank + ' 그 날짜까지 어려우시면 입금 가능한 날짜를 알려 주세요. 이미 입금하셨다면 이 안내는 지나쳐 주세요.';
    return cn + ' 담당자님, ' + me + '입니다.\n' + base + ' 확정된 거래' + site + ' 대금 ' + amt + '(부가세 포함)이 ' + days + '일이 지나도록 확인되지 않아 마지막으로 안내드립니다. ' + kdate(due) + '까지 입금되지 않으면 부득이 내용증명 발송을 검토해야 합니다. ' + bank + ' 사정이 있으시면 그 전에 연락 부탁드립니다. 이미 입금하셨다면 이 안내는 지나쳐 주세요.';
  }
  function copyText(text, btn) {
    function done() { if (btn) { var o = btn.textContent; btn.textContent = '복사했습니다'; setTimeout(function () { btn.textContent = o; }, 1600); } }
    function fb() { var ta = document.createElement('textarea'); ta.value = text; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); done(); } catch (e) { toast('복사하지 못했습니다. 글을 직접 선택해 복사해 주세요.'); } ta.remove(); }
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(text).then(done, fb); else fb();
  }

  /* ---------- 견적서·거래명세서(A4) ---------- */
  function sealSvg(name) {
    var t = (name || '인').replace(/\(.*?\)/g, '').slice(0, 3);
    var svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><circle cx="50" cy="50" r="45" fill="none" stroke="#C9403C" stroke-width="5"/><text x="50" y="47" font-family="sans-serif" font-size="24" font-weight="700" fill="#C9403C" text-anchor="middle">' + esc(t) + '</text><text x="50" y="74" font-family="sans-serif" font-size="20" font-weight="700" fill="#C9403C" text-anchor="middle">인</text></svg>';
    return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
  }
  function vSheet(kind) {
    var q = getQuote(cur.id); if (!q) return '<p class="empty">견적을 찾을 수 없습니다. <a href="#quotes">견적 목록으로</a></p>';
    var co = S.company, cl = client(q.clientId) || { name: '(거래처 없음)', contact: '', tel: '', addr: '' }, c = qcalc(q, 'B'), t = c.t, stmt = kind === 'stmt';
    var title = stmt ? '거 래 명 세 서' : '견 적 서';
    var date = stmt ? (q.wonDate || q.date) : q.date;
    var h = '<div class="sheet-bar"><a class="btn" href="#quote/' + q.id + '">견적 화면으로</a><button class="btn primary" data-act="print">PDF로 저장</button><span class="muted small">인쇄 창에서 대상을 「PDF로 저장」으로 고르면 파일이 됩니다.</span></div>';
    h += '<div class="sheet-area"><div class="sheet-wrap" id="sheetWrap"><div class="sheet" id="sheet">';
    h += '<div class="sh-top"><div>' + (co.logo ? '<img class="sh-logo" src="' + esc(co.logo) + '" alt="' + esc(co.name) + ' 로고">' : '<span class="sh-word">' + esc(co.name) + '</span>') + '</div><div class="sh-meta">' + (stmt ? '견적번호 ' : '견적번호 ') + esc(q.no) + '<br>' + (stmt ? '거래일 ' : '견적일 ') + kdate(date) + '</div></div>';
    h += '<h1 class="title">' + title + '</h1><div class="pair">';
    h += '<table><caption>공급받는자</caption><tr><th>상호</th><td>' + esc(cl.name) + ' 귀하</td></tr><tr><th>담당자</th><td>' + esc(cl.contact) + '</td></tr><tr><th>연락처</th><td>' + esc(cl.tel) + '</td></tr><tr><th>현장명</th><td>' + esc(q.site) + '</td></tr></table>';
    h += '<table><caption>공급자</caption><tr><th>상호</th><td>' + esc(co.name) + '</td></tr><tr><th>사업자번호</th><td>' + esc(co.bizno) + '</td></tr><tr><th>대표자</th><td><span class="ceo">' + esc(co.ceo) + '<img class="seal" src="' + esc(co.seal || sealSvg(co.ceo)) + '" alt="' + esc(co.name) + ' 도장"></span></td></tr><tr><th>주소</th><td>' + esc(co.addr) + '</td></tr><tr><th>연락처</th><td>' + esc(co.tel) + (co.email ? ' · ' + esc(co.email) : '') + '</td></tr></table></div>';
    h += '<div class="sum-line"><span>합계금액 ' + esc(C.koreanAmount(t.total)) + '</span><span class="num">(' + won(t.total) + '원, 부가세 포함)</span></div>';
    h += '<table class="items"><thead><tr><th>품목</th><th>규격</th><th>수량</th><th>단가</th><th>금액</th></tr></thead><tbody>';
    c.rows.forEach(function (x) {
      var l = x.l, os = lineOpts(l, 'B'), spec = esc(l.spec);
      if (ru(l)) spec += '<span class="sub">' + won(l.w) + (l.rule === 'area' ? '×' + won(l.h) : '') + 'mm · ' + m2(x.r.area) + ru(l) + minNote(l, x.r) + '</span>';
      var opt = os.length ? '<span class="sub">옵션: ' + os.map(function (o) { return esc(optText(o)); }).join(', ') + '</span>' : '';
      h += '<tr><td>' + esc(l.name) + opt + '</td><td>' + spec + '</td><td class="c">' + (Number(l.qty) || 0) + ' ' + esc(l.unit) + '</td><td class="r">' + won(l.price) + (ru(l) ? '/' + ru(l) : '') + '</td><td class="r">' + won(x.r.amount) + '</td></tr>';
    });
    if (!c.rows.length) h += '<tr><td colspan="5" class="c">품목이 없습니다.</td></tr>';
    h += '</tbody><tfoot class="tot"><tr><th colspan="4">품목 합계</th><td class="r">' + won(t.sum) + '</td></tr>' + (t.discount ? '<tr><th colspan="4">할인</th><td class="r">-' + won(t.discount) + '</td></tr>' : '') +
      '<tr><th colspan="4">공급가액</th><td class="r">' + won(t.supply) + '</td></tr><tr><th colspan="4">부가세(10%)</th><td class="r">' + won(t.vat) + '</td></tr><tr><th colspan="4">합계</th><td class="r"><b>' + won(t.total) + '</b></td></tr>' +
      (stmt ? '<tr><th colspan="4">입금액</th><td class="r">' + won(paidOf(q)) + '</td></tr><tr><th colspan="4">남은 금액</th><td class="r">' + won(Math.max(0, t.total - paidOf(q))) + '</td></tr>' : '') + '</tfoot></table>';
    h += '<div class="note-box"><b>비고</b><br>' + esc(q.note).replace(/\n/g, '<br>') + '</div>';
    h += '<table style="margin-top:5mm"><tr>' + (stmt ? '' : '<th>유효기간</th><td>견적일부터 ' + esc(q.validDays) + '일 (' + kdate(C.addDays(q.date, Number(q.validDays) || 0)) + '까지)</td>') + '<th>입금 계좌</th><td>' + esc(co.bank) + '</td></tr></table>';
    h += '<p class="sheet-foot">이 문서는 우리회사OS 견적시스템 데모에서 만든 예시입니다.</p>';
    return h + '</div></div></div>' + ask();
  }
  function fitSheet() {
    var w = $('#sheetWrap'), s = $('#sheet'); if (!w || !s) return;
    s.style.zoom = ''; var full = s.offsetWidth, avail = w.clientWidth;
    if (avail && full > avail) s.style.zoom = (avail / full).toFixed(3);
  }

  /* ---------- 품목·단가 ---------- */
  function vItems() {
    var h = '<div class="page-head"><div><h1>품목·단가</h1><p>수량형은 수량 × 단가, 면적형은 가로·세로(mm)로 구한 ㎡ × ㎡ 단가, 길이형은 가로(mm)로 구한 m × m 단가로 계산합니다. 소수 둘째 자리에서 올림하고 최소 양을 적용합니다.</p></div><button class="btn primary" data-act="addItem">품목 추가</button></div>';
    h += '<section class="sec"><h2>품목</h2><table class="tbl stack"><thead><tr><th>품목명</th><th>규격</th><th>단위</th><th>계산 방식</th><th class="r">단가(원)</th><th class="r">최소 양(㎡·m)</th><th>추천 옵션</th><th></th></tr></thead><tbody>';
    S.items.forEach(function (it, i) {
      var p = 'items.' + i, ar = ru(it);
      h += '<tr><td data-label="품목명"><input type="text" aria-label="품목명" data-path="' + p + '.name" value="' + esc(it.name) + '"></td><td data-label="규격"><input type="text" aria-label="규격" data-path="' + p + '.spec" value="' + esc(it.spec) + '"></td>' +
        '<td data-label="단위"><input class="w-s" type="text" aria-label="단위" data-path="' + p + '.unit" value="' + esc(it.unit) + '"></td>' +
        '<td data-label="계산 방식"><select aria-label="계산 방식" data-path="' + p + '.rule" data-rerender="1"><option value="qty"' + (ar ? '' : ' selected') + '>수량형(수량 × 단가)</option><option value="area"' + (it.rule === 'area' ? ' selected' : '') + '>면적형(㎡ × ㎡ 단가)</option><option value="length"' + (it.rule === 'length' ? ' selected' : '') + '>길이형(m × m 단가)</option></select></td>' +
        '<td class="r" data-label="' + (ar ? ar + ' 단가(원)' : '단가(원)') + '"><input class="w-m" type="number" min="0" inputmode="numeric" aria-label="단가" data-path="' + p + '.price" value="' + esc(it.price) + '"></td>' +
        '<td class="r" data-label="최소 양(' + (ar || '㎡') + ')"><input class="w-s" type="number" min="0" step="0.1" aria-label="최소 양" data-path="' + p + '.minArea" value="' + esc(it.minArea) + '"' + (ar ? '' : ' disabled') + '></td>' +
        '<td data-label="추천 옵션"><select aria-label="추천 옵션" data-path="' + p + '.rec"><option value="">없음</option>' + S.options.map(function (o) { return '<option value="' + o.id + '"' + (o.id === it.rec ? ' selected' : '') + '>' + esc(o.name) + '</option>'; }).join('') + '</select></td>' +
        '<td data-label=""><button class="btn text danger sm" data-act="delItem" data-i="' + i + '" aria-label="' + esc(it.name) + ' 삭제">삭제</button></td></tr>';
    });
    h += '</tbody></table><p class="muted small" style="margin-top:10px">품목을 고치면 앞으로 만드는 견적 줄에 반영됩니다. 이미 만든 견적 줄의 단가는 바뀌지 않습니다.</p></section>';
    h += '<section class="sec"><h2>옵션</h2><p class="lead">견적 줄마다 켜고 끌 수 있는 가산 항목입니다. 비율은 줄 금액의 %, 정액은 줄마다 한 번 더해집니다.</p><table class="tbl stack"><thead><tr><th>옵션명</th><th>방식</th><th class="r">값</th><th></th></tr></thead><tbody>';
    S.options.forEach(function (o, i) {
      var p = 'options.' + i;
      h += '<tr><td data-label="옵션명"><input type="text" aria-label="옵션명" data-path="' + p + '.name" value="' + esc(o.name) + '"></td><td data-label="방식"><select aria-label="방식" data-path="' + p + '.type"><option value="pct"' + (o.type === 'pct' ? ' selected' : '') + '>비율(%)</option><option value="fix"' + (o.type === 'fix' ? ' selected' : '') + '>정액(원)</option></select></td>' +
        '<td class="r" data-label="값"><input class="w-m" type="number" min="0" inputmode="numeric" aria-label="값" data-path="' + p + '.value" value="' + esc(o.value) + '"></td><td data-label=""><button class="btn text danger sm" data-act="delOpt" data-i="' + i + '" aria-label="' + esc(o.name) + ' 삭제">삭제</button></td></tr>';
    });
    return h + '</tbody></table><button class="btn" style="margin-top:12px" data-act="addOpt">옵션 추가</button></section>';
  }

  /* ---------- 거래처 ---------- */
  function vClients() {
    var h = '<div class="page-head"><div><h1>거래처</h1><p>견적서의 공급받는자 칸에 들어가는 정보입니다.</p></div><button class="btn primary" data-act="addClient">거래처 추가</button></div>';
    h += '<section class="sec"><table class="tbl stack"><thead><tr><th>거래처명</th><th>담당자</th><th>연락처</th><th>주소</th><th></th></tr></thead><tbody>';
    S.clients.forEach(function (c, i) {
      var p = 'clients.' + i;
      h += '<tr><td data-label="거래처명"><input type="text" aria-label="거래처명" data-path="' + p + '.name" value="' + esc(c.name) + '"></td><td data-label="담당자"><input type="text" aria-label="담당자" data-path="' + p + '.contact" value="' + esc(c.contact) + '"></td><td data-label="연락처"><input type="tel" aria-label="연락처" data-path="' + p + '.tel" value="' + esc(c.tel) + '"></td><td data-label="주소"><input type="text" aria-label="주소" data-path="' + p + '.addr" value="' + esc(c.addr) + '"></td><td data-label=""><button class="btn text danger sm" data-act="delClient" data-i="' + i + '" aria-label="' + esc(c.name) + ' 삭제">삭제</button></td></tr>';
    });
    return h + '</tbody></table></section>';
  }

  /* ---------- 회사 정보 ---------- */
  function vCompany() {
    var c = S.company;
    var h = '<div class="page-head"><div><h1>회사 정보</h1><p>견적서의 공급자 칸과 로고, 도장에 들어갑니다.</p></div><a class="btn" href="#quotes">견적 보기</a></div>';
    h += '<section class="sec"><h2>기본 정보</h2><div class="grid">' + fld('회사명', 'cn', 'company.name', c.name) + fld('사업자등록번호', 'cb', 'company.bizno', c.bizno) + fld('대표자', 'cc', 'company.ceo', c.ceo) + fld('주소', 'ca', 'company.addr', c.addr) + fld('전화', 'ct', 'company.tel', c.tel, 'tel') + fld('이메일', 'ce', 'company.email', c.email, 'email') + fld('입금 계좌', 'ck', 'company.bank', c.bank) + '</div></section>';
    h += '<section class="sec"><h2>로고와 도장</h2><p class="lead">이미지 파일은 한 장당 300KB 이하로 올려 주세요. 올린 이미지는 이 브라우저에만 저장됩니다.</p><div class="grid two">' +
      '<div class="field"><span class="lbl">로고 이미지</span><div class="upl"><div class="preview">' + (c.logo ? '<img src="' + esc(c.logo) + '" alt="로고 미리보기">' : '올리지 않으면 회사명 글자로 표시됩니다') + '</div><div class="row"><label class="btn sm" for="upLogo" tabindex="0">파일 고르기</label><input id="upLogo" type="file" accept="image/*" data-up="logo" style="position:absolute;opacity:0;width:1px;height:1px">' + (c.logo ? '<button class="btn text sm" data-act="clearImg" data-k="logo">지우기</button>' : '') + '</div></div></div>' +
      '<div class="field"><span class="lbl">도장 이미지</span><div class="upl"><div class="preview"><img src="' + esc(c.seal || sealSvg(c.ceo)) + '" alt="도장 미리보기">' + '</div><div class="row"><label class="btn sm" for="upSeal" tabindex="0">파일 고르기</label><input id="upSeal" type="file" accept="image/*" data-up="seal" style="position:absolute;opacity:0;width:1px;height:1px">' + (c.seal ? '<button class="btn text sm" data-act="clearImg" data-k="seal">지우기</button>' : '') + '</div></div>' + (c.seal ? '' : '<span class="hint">올리지 않으면 대표자 이름으로 만든 가상 도장이 찍힙니다.</span>') + '</div></div></section>';
    return h;
  }

  /* ---------- 이벤트 ---------- */
  function setPath(path, val) {
    var parts = path.split('.'), o = S;
    for (var i = 0; i < parts.length - 1; i++) o = o[parts[i]];
    o[parts[parts.length - 1]] = val;
  }
  function onField(e) {
    var el = e.target, path = el.getAttribute && el.getAttribute('data-path'); if (!path) return;
    var val = el.type === 'number' ? Math.max(0, Number(el.value) || 0) : el.value;
    setPath(path, val); save();
    if (path === 'company.name') refreshBrand();
    if (path.indexOf('quotes.') === 0) refreshCalc();
    if (path === 'company.ceo' && cur.view === 'company') { /* 미리보기는 다음 렌더에 반영 */ }
  }
  document.addEventListener('input', onField);
  document.addEventListener('change', function (e) {
    var el = e.target;
    if (el.getAttribute && el.getAttribute('data-path') && el.tagName === 'SELECT') { /* 글상자는 input에서 이미 저장 — 여기서 또 그리면 비고를 쓴 뒤 첫 클릭(이 안으로 확정)이 사라진다 */ onField(e); if (el.getAttribute('data-rerender')) render(); }
    if (el.type === 'number' && Number(el.value) < 0) el.value = 0; // 음수는 0으로 저장되니 칸에 보이는 값도 0으로
    var a = el.getAttribute && el.getAttribute('data-act-change'); if (a) changeAct(a, el);
    if (el.getAttribute && el.getAttribute('data-up')) upload(el);
  });
  function changeAct(a, el) {
    var q = getQuote(cur.id);
    if (a === 'filter') { go('#quotes' + (el.value === 'all' ? '' : '/' + el.value)); return; }
    if (!q) return;
    var i = Number(el.dataset.i);
    if (a === 'lineItem') {
      var it = S.items.filter(function (x) { return x.id === el.value; })[0]; if (!it) return;
      var old = q.lines[i], nl = lineFromItem(it); nl.qty = old.qty; nl.w = old.w; nl.h = old.h; q.lines[i] = nl; save(); render();
    } else if (a === 'lineOpt') {
      var l = q.lines[i], o = optSnap(el.dataset.o); l.opts = (l.opts || []).filter(function (x) { return x && x.id !== el.dataset.o; });
      if (el.checked && o) l.opts.push(o); save(); refreshCalc();
    }
  }
  function upload(el) {
    var f = el.files && el.files[0]; if (!f) return;
    if (!/^image\//.test(f.type)) { toast('이미지 파일만 올릴 수 있습니다.'); return; }
    if (f.size > MAX_IMG) { toast('300KB 이하 이미지만 올릴 수 있습니다. 이미지 크기를 줄여 다시 올려 주세요.'); el.value = ''; return; }
    var r = new FileReader();
    r.onload = function () { S.company[el.dataset.up] = r.result; save(); render(); };
    r.onerror = function () { toast('이미지를 읽지 못했습니다.'); };
    r.readAsDataURL(f);
  }
  document.addEventListener('keydown', function (e) {
    if ((e.key === 'Enter' || e.key === ' ') && e.target.tagName === 'LABEL' && e.target.htmlFor) { e.preventDefault(); $('#' + e.target.htmlFor).click(); }
  });

  document.addEventListener('click', function (e) {
    var b = e.target.closest('[data-act]'); if (!b) return;
    var a = b.dataset.act, q = getQuote(cur.id), i = Number(b.dataset.i);
    if (a === 'reset') { if (confirm('입력한 내용을 모두 지우고 처음 상태로 되돌릴까요?')) { try { localStorage.removeItem(KEY); } catch (er) { /* 무시 */ } seed(); save(); go('#home'); render(); toast('처음 상태로 되돌렸습니다.'); } }
    else if (a === 'newQuote' || a === 'tryQuote') {
      var nq = { id: uid('q'), no: nextNo(), clientId: S.clients[0] ? S.clients[0].id : '', site: '', date: today(), validDays: 30, lines: [], discount: 0, note: '', plan: '', status: 'draft', sentDate: '', wonDate: '', lostDate: '', payments: [] };
      if (S.items[0]) nq.lines.push(lineFromItem(S.items[0]));
      if (a === 'tryQuote' && nq.lines[0]) { // 처음 화면의 단추 — 0원이 아니라 고쳐 볼 숫자가 든 견적으로 연다
        nq.site = '3층 상담실 바닥 시공'; nq.lines[0].w = 3000; nq.lines[0].h = 2000; nq.lines[0].opts = [optSnap('o1')].filter(Boolean);
      }
      S.quotes.push(nq); save(); go('#quote/' + nq.id);
    }
    else if (a === 'delQuote') { if (confirm('이 견적을 삭제할까요?')) { S.quotes = S.quotes.filter(function (x) { return x.id !== b.dataset.id; }); save(); go('#quotes'); } }
    else if (a === 'addLine' && q) { var it = S.items.filter(function (x) { return x.id === $('#addItem').value; })[0]; if (it) { q.lines.push(lineFromItem(it)); save(); render(); } }
    else if (a === 'delLine' && q) { q.lines.splice(i, 1); save(); render(); }
    else if (a === 'pickPlan' && q) {
      var k = b.dataset.plan;
      q.lines.forEach(function (l) { var o = lineOpts(l, k); l.opts = o.map(function (x) { return { id: x.id, name: x.name, type: x.type, value: x.value }; }); });
      q.plan = k; save(); render(); toast(k + '안으로 확정했습니다. 품목 옵션이 이 안에 맞게 바뀌었습니다.');
    }
    else if (a === 'status' && q) {
      var to = b.dataset.to, d = ($('#fdate') && $('#fdate').value) || today();
      var prev = q.status; q.status = to;
      if (to === 'sent') { if (prev === 'draft' || !q.sentDate) q.sentDate = d; q.wonDate = ''; q.lostDate = ''; }
      if (to === 'won') q.wonDate = d;
      if (to === 'lost') q.lostDate = d;
      if (to === 'draft') { q.sentDate = ''; q.wonDate = ''; q.lostDate = ''; }
      save(); render();
    }
    else if (a === 'addPay' && q) {
      var amt = Number($('#pamt').value), dt = $('#pdate').value || today();
      if (!amt || amt <= 0) { toast('입금액을 넣어 주세요.'); return; }
      q.payments.push({ id: uid('p'), amt: amt, date: dt }); save(); render();
    }
    else if (a === 'delPay' && q) { q.payments.splice(i, 1); save(); render(); }
    else if (a === 'copy') copyText($('#dun').textContent, b);
    else if (a === 'print') window.print();
    else if (a === 'addItem') { S.items.push({ id: uid('i'), name: '새 품목', spec: '', unit: '식', rule: 'qty', price: 0, minArea: 0, rec: '' }); save(); render(); }
    else if (a === 'delItem') { if (confirm('이 품목을 삭제할까요? 이미 만든 견적 줄은 그대로 남습니다.')) { S.items.splice(i, 1); save(); render(); } }
    else if (a === 'addOpt') { S.options.push({ id: uid('o'), name: '새 옵션', type: 'pct', value: 10 }); save(); render(); }
    else if (a === 'delOpt') { var oid = S.options[i].id; S.options.splice(i, 1); S.items.forEach(function (x) { if (x.rec === oid) x.rec = ''; }); save(); render(); }
    else if (a === 'addClient') { S.clients.push({ id: uid('c'), name: '새 거래처', contact: '', tel: '', addr: '' }); save(); render(); }
    else if (a === 'delClient') { var used = S.quotes.filter(function (x) { return x.clientId === S.clients[i].id; }).length; if (used) toast('이 거래처로 만든 견적이 ' + used + '건 있어 삭제할 수 없습니다.'); else if (confirm('이 거래처를 삭제할까요?')) { S.clients.splice(i, 1); save(); render(); } }
    else if (a === 'clearImg') { S.company[b.dataset.k] = ''; save(); render(); }
  });
  window.addEventListener('hashchange', route);
  window.addEventListener('resize', fitSheet);
  window.addEventListener('beforeprint', function () { var s = $('#sheet'); if (s) s.style.zoom = ''; });
  window.addEventListener('afterprint', fitSheet);

  load();
  route();
})();
