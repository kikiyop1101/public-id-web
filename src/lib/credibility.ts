import type { Product } from "@/lib/products";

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
    { label: "공공기관·지자체", pct: 63.3 },
    { label: "기업", pct: 24.7 },
    { label: "비영리·기타", pct: 12.1 },
  ],
} as const;

// 실제 시공 사진(2026-12-23) — public/work/cases/. 우리가 만들어 붙인 현장만, 얼굴·전화번호는 잘라 냈다.
// 촬영 연도·발주처 이름은 쓰지 않고 장소의 종류만 적는다. '전' 사진은 '후'에 맞춰 각도를 펴 두어 같은 자리가 겹친다.
const shot = (name: string) => `/work/cases/${name}.webp`;

// made = 그 현장에 쓴 제품(lib/products.ts id). 제품 폴더(public/products)나 제품 갤러리에 같은 현장·같은 종류의 표지가 있는 것에만 단다 — 금연구역은 근거를 못 찾아 비워 두었다(2026-12-29).
type Made = Product["id"];

const pairs: { name: string; made: Made; title: string; desc: string }[] = [
  {
    name: "ba-crossing",
    made: "footprint",
    title: "노란 횡단보도 앞 보도",
    desc: "'멈추고 주위를 둘러보고 건너요' 띠와 노란발자국을 붙여, 차도에서 한 걸음 물러선 자리에 기다리는 곳을 만들었습니다.",
  },
  {
    name: "ba-bollard",
    made: "bollard",
    title: "초등학교 정문 앞 볼라드",
    desc: "서 있던 볼라드를 뽑지 않고 노란 직물시트를 감싸 붙였습니다.",
  },
  {
    name: "ba-footprint",
    made: "footprint",
    title: "학교 앞 건널목에 서는 자리",
    desc: "보도 끝에 아무 표시가 없던 곳에 노란 띠와 노란발자국을 붙였습니다.",
  },
];
export const beforeAfter = pairs.map((x) => ({ ...x, before: shot(`${x.name}-before`), after: shot(`${x.name}-after`) }));

export const crewShots = [
  { src: shot("crew-highsign"), w: 1600, h: 1056, alt: "크레인을 타고 청사 건물 높은 곳의 간판을 붙이는 모습", cap: "건물 높은 곳은 크레인을 타고" },
  { src: shot("crew-bollardback"), w: 1600, h: 1179, alt: "퍼블릭아이디 조끼를 입은 작업자가 교차로 볼라드에 노란 직물시트를 붙이는 뒷모습", cap: "볼라드는 하나씩 감싸 붙이고" },
  { src: shot("crew-handdeck"), w: 1160, h: 656, alt: "보행교 바닥에 놀이 그래픽과 흰 선을 손으로 눌러 붙이는 모습", cap: "보행교 바닥은 줄을 맞춰 한 칸씩" },
  { src: shot("crew-band"), w: 1040, h: 780, alt: "작업자가 노란발자국 앞 보도에 노란 띠를 손으로 눌러 붙이는 모습", cap: "노란 띠는 손으로 눌러 붙입니다" },
];

// 견적 신청서로 넘길 때 장소가 적힌 채로 열린다(제품 이름은 lib/products.ts 와 같아야 선택지가 채워진다)
const ROADMARK = "친환경 그래픽 노면표시재";
const places: { img: string; made?: Made; place: string; what: string; product: string }[] = [
  { img: "place-footprint", made: "footprint", place: "학교 앞 건널목", what: "노란발자국과 '주위를 보고 건너요' 띠", product: `${ROADMARK} · 노란발자국` },
  { img: "place-curb", made: "roadmark", place: "어린이보호구역 연석", what: "주정차 금지 구간을 알리는 노면표시", product: ROADMARK },
  { img: "place-office", made: "fabric", place: "청사 로비와 기둥", what: "민원실까지 이어지는 방향 안내", product: "친환경 그래픽 직물시트" },
  { img: "place-station", made: "roadmark", place: "역 대합실 바닥", what: "승강기까지 따라가는 안내선", product: ROADMARK },
  { img: "place-smoke", place: "버스정류장 금연구역", what: "보도 위 금연구역 바닥 안내", product: ROADMARK },
  { img: "place-trail", made: "roadmark", place: "산책길과 하천길", what: "신고할 때 불러 줄 위치 번호 표시", product: ROADMARK },
  { img: "place-playfloor", made: "roadmark", place: "상가 광장", what: "사방치기·멀리뛰기 바닥 그래픽", product: ROADMARK },
  { img: "place-garden", made: "roadmark", place: "공원·수목원 입구", what: "전기버스 타는 곳 바닥 안내", product: ROADMARK },
  { img: "place-police", made: "bollard", place: "교차로 볼라드", what: "우회전 차에게 보행자를 알리는 노란볼라드", product: "친환경 그래픽 직물시트 · 노란볼라드" },
  { img: "place-alley", made: "roadmark", place: "축제 골목", what: "공연 자리를 알려 주는 바닥 포스터", product: ROADMARK },
];
export const placeShots = places.map((x) => ({
  ...x,
  src: shot(x.img),
  quote: `/quote?items=${encodeURIComponent(`[${x.place} 시공]\n설치 장소: \n크기·수량: `)}&product=${encodeURIComponent(x.product)}#apply`,
}));

/** 그 제품을 붙인 현장 — 제품 쪽에서 실적 쪽의 그 사진(#이름)으로 보낸다. 같은 이름의 장소는 한 번만 */
export const placesOf = (id: Made) => [
  ...placeShots.filter((x) => x.made === id).map((x) => ({ id: x.img, label: x.place })),
  ...beforeAfter.filter((x) => x.made === id).map((x) => ({ id: x.name, label: `${x.title} 전후` })),
];

// 결재에 붙일 서류(#documents, 2026-12-29) — 받을 수 있는 파일은 public/ 에 이미 공개된 것 가운데 지금 표기와 맞는 것만 둔다.
// 증서·성적서 원본은 올리지 않고 문의 양식으로 요청받는다(/contact?doc=이름).
export const documents = [
  {
    code: "FESTIVAL",
    title: "축제·행사 공간 제안서",
    desc: "행사장 바닥·벽·현수막·판촉물의 쓰임새와 기준가, 진행 순서, 함께한 기관, 우선구매 근거를 담았습니다.",
    file: "/proposals/festival.pdf",
    name: "축제행사공간_제안서(2026.12).pdf",
    pages: 10,
    mb: 1.7,
  },
  {
    code: "C05",
    title: "행사·문화 공간 콘텐츠 제안서",
    desc: "바닥 포토존 10종의 크기별 가격표와 예산별 구성 세 가지를 담았습니다.",
    file: "/proposals/contents/c05-event-space.pdf",
    name: "C05_행사문화공간_콘텐츠제안서(2026.12).pdf",
    pages: 10,
    mb: 1.7,
  },
];
export const requestDocs = [
  "사업자등록증", "통장 사본", "직접생산확인증명서", "시험성적서",
  "사회적기업 인증서", "산업디자인전문회사 신고확인증", "특허증", "우수디자인 선정증", "회사소개서",
];

// 인증 구역에 작게 놓는 증서 사본(특허증의 발명자 주소는 가렸다)
export const certShots = [
  { src: shot("cert-patent"), h: 791, alt: "특허 제10-1974029호 특허증", cap: "특허증" },
  { src: shot("cert-social"), h: 791, alt: "사회적기업 인증서", cap: "사회적기업 인증서" },
  { src: shot("cert-gd"), h: 794, alt: "노란볼라드 우수산업디자인상품 선정증", cap: "우수디자인 선정증" },
  { src: shot("cert-design"), h: 759, alt: "산업디자인전문회사 신고확인증", cap: "산업디자인전문회사" },
];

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
      { t: "산업디자인전문회사 제07691호", d: "한국디자인진흥원 신고" },
      { t: "우수디자인(GD) 선정", d: "노란볼라드 · 한국디자인진흥원" },
      { t: "대한민국 우수특허대상", d: "특허 제10-1974029호" },
    ],
  },
];
