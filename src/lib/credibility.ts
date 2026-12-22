// 신인도(Track Record) 데이터 — 금액 미포함, 건수/거래처수/비율만.
// 출처: 경영본부 매출대시보드 build_aggregates.py → credibility.json (사람 검토 후 반영).
// ⚠️ 이 파일에는 매출 금액·단가를 절대 넣지 않는다(저장소 공개). 수치는 매출장 실거래 기준.

export const credibility = {
  period: "2019–2025",
  yearsActive: 7,
  totalProjects: 961,
  totalClients: 278,
  publicOrgs: 129,
  repeatRatePct: 24.8,
  // 연도별 누적(성장 곡선용) — 금액 아님, 건수/거래처 수
  years: [2019, 2020, 2021, 2022, 2023, 2024, 2025],
  cumulativeProjects: [104, 250, 403, 600, 754, 908, 961],
  cumulativeClients: [42, 90, 138, 184, 214, 263, 278],
  // 사업영역 구성(건수 비중 %) — 공개 표시명(BRAND_CONSTANTS 정본)
  lineDistribution: [
    { label: "친환경 현수막·배너 / 직물시트", pct: 30.3 },
    { label: "친환경 그래픽 노면표시재", pct: 23.5 },
    { label: "사인·웨이파인딩·표지 시스템", pct: 20.1 },
    { label: "홍보판촉물 · 도서", pct: 6.8 },
    { label: "디자인 용역·구독", pct: 2.8 },
    { label: "기타 맞춤 제작", pct: 16.5 },
  ],
  // 고객 구성(건수 비중 %)
  segmentMix: [
    { label: "공공기관·지자체 (B2G)", pct: 63.3 },
    { label: "기업 (B2B)", pct: 24.7 },
    { label: "비영리·기타", pct: 12.1 },
  ],
} as const;

export const clients = [
  { label: "관공서·지자체", names: "세종특별자치시 · 서울특별시 · 서초구청 · 경기도청 · 경기남부경찰청 · 국립세종수목원 등 다수" },
  { label: "NGO 단체", names: "유니세프 한국위원회 · 세이브더칠드런 등 다수" },
  { label: "기업", names: "스타벅스 · 현대자동차 · 유한양행 · 에버랜드 등 다수" },
];

// 인증·특허(#credentials) — 2026-11-17 옛 /credentials 쪽을 실적 안으로 합쳤다(대표 "페이지가 너무 많은 느낌", /credentials → /credibility#credentials 301).
// 실적을 본 사람이 곧바로 "그 근거"를 확인한다. 사실 정본 = BRAND_CONSTANTS(문구는 옛 쪽 그대로).
export const credentialGroups = [
  {
    label: "특허 · 지식재산",
    items: [
      { t: "특허 제10-1974029호", d: "도로 노면 표시용 조성물 및 시공방법 (2019)" },
      { t: "노란발자국 상표등록", d: "제40-1257164호" },
      { t: "국제특허 보유", d: "유럽특허 EP 1 677 974 · 유럽특허청(EPO) 등록" },
    ],
  },
  {
    label: "친환경 · 품질 인증",
    items: [
      { t: "GREENGUARD GOLD", d: "UL 2818 — 인쇄에 쓰는 친환경 라텍스 잉크 인증" },
      { t: "KCL · SGS · KTR · KFI", d: "미끄럼저항 · 유해물질 불검출 · 방염성능 시험성적" },
    ],
  },
  {
    label: "기업 인증 · 수상",
    items: [
      { t: "인증 사회적기업", d: "고용노동부 인증 (2020)" },
      { t: "가치장터 · e-스토어36.5 입점", d: "사회적기업 우선구매 판로 (공공기관·일반 구매)" },
      { t: "KIDP 종합산업디자인전문회사", d: "한국디자인진흥원 (시각 · 제품 · 환경)" },
      { t: "우수디자인(GD) · 우수특허대상", d: "디자인 · 특허 수상" },
    ],
  },
];
