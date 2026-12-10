// 조달청 벤처나라제품 지정 상품(2026-12-10 대표 "A안으로 … 홈페이지에 게시").
// 사실 출처 = 조달청 공지 「2026년 11월 벤처나라제품 지정 결과」 붙임 12번 주식회사 퍼블릭아이디,
// 모델·규격 = 조달청 물품식별번호 등록값(볼트 판로-등록/벤처나라/홍보-지정결과/scripts/data.py와 같은 값).
// 가격은 싣지 않는다(벤처나라 등록단가 확정 전). 벤처나라 마크는 상품 등록 뒤에 권리가 생기므로 쓰지 않는다.

// 벤처나라 상품 등록이 끝나면 상품 주소를 넣는다 — 값이 생기면 '벤처나라에서 바로 주문' 버튼이 페이지에 나타난다.
export const VENTURE_NARA_URL: string | null = null;

export const FACTS = {
  round: "2026년 11월",
  total: "81개사 106개 상품",
  ours: "2개 상품 · 32개 모델",
  period: "2026. 12. ~ 2032. 11.",
  category: "기타 아이디어상품",
};

export type VnItem = { code: string; name: string; size: string; img: string; dark?: boolean; photo?: boolean };
export type VnGroup = {
  key: string;
  title: string;
  material: string;
  note: string;
  items: VnItem[];
  matrix?: { rows: [string, string][]; cols: [string, string][] };
};
export type VnProduct = { key: string; name: string; count: string; split: string; desc: string; groups: VnGroup[] };

const im = (code: string, extra: Partial<VnItem> = {}) => ({ img: `/venture-nara/${code}.jpg`, ...extra });

const PLAY: [string, string, string][] = [
  ["PI-PL01", "사방치기(네모)", "2,000×3,500mm"],
  ["PI-PL02", "사방치기(비행기)", "2,400×3,500mm"],
  ["PI-PL03", "사방치기(잠자리)", "1,260×3,500mm"],
  ["PI-PL04", "신발다트", "3,000×4,500mm"],
  ["PI-PL05", "멀리뛰기", "1,750×4,110mm"],
  ["PI-PL06", "연잎밟기", "2,400×4,900mm"],
  ["PI-PL07", "계산기놀이", "2,090×5,720mm"],
  ["PI-PL08", "징검다리 건너기", "1,840×5,020mm"],
  ["PI-PL09", "상어 피해 달아나기", "2,170×5,800mm"],
  ["PI-PL10", "발바닥 뜀뛰기", "1,820×5,120mm"],
  ["PI-PL11", "가나다 발걸음", "2,230×5,450mm"],
];
const LIFE_ROWS: [string, string][] = [["NS", "금연구역"], ["LT", "쓰레기투기금지"], ["SM", "스몸비 보행주의"]];
const LIFE_COLS: [string, string][] = [["0802", "800×200mm"], ["1203", "1,200×300mm"], ["0707", "700×700mm"]];

export const PRODUCTS: VnProduct[] = [
  {
    key: "sticker",
    name: "실사출력인쇄스티커",
    count: "30종",
    split: "노면표시재 23종 · 직물시트 7종",
    desc: "보도·통학로·학교 바닥과 건물 벽면에 붙이는 부착식 그래픽 표지입니다. 노면표시재는 미끄럼저항 72BPN이고, 직물시트는 벽면과 기둥에 붙입니다.",
    groups: [
      {
        key: "foot", title: "노란발자국", material: "노면표시재",
        note: "횡단보도 앞 보도의 대기 자리를 알려 주는 노란 정지선과 발자국 한 세트",
        items: [
          { code: "PI-YF24F", name: "노란발자국 전면형", size: "4,800×1,500mm", img: "/venture-nara/PI-YF24F-layout.jpg" },
          { code: "PI-YF24R", name: "노란발자국 우측면형", size: "2,400×1,500mm", img: "/venture-nara/PI-YF24R-layout.jpg" },
        ],
      },
      {
        key: "play", title: "안전놀이표지", material: "노면표시재",
        note: "학교·공원 바닥에 붙이는 놀이 도안 11종",
        items: PLAY.map(([code, name, size]) => ({ code, name, size, ...im(code, { dark: true }) })),
      },
      {
        key: "life", title: "생활안전 노면표지", material: "노면표시재",
        note: "도안 3종과 크기 3종을 골라 붙입니다",
        matrix: { rows: LIFE_ROWS, cols: LIFE_COLS },
        items: LIFE_ROWS.flatMap(([r, rn]) => LIFE_COLS.map(([c, cs]) => ({ code: `PI-${r}${c}`, name: rn, size: cs, ...im(`PI-${r}${c}`) }))),
      },
      {
        key: "walk", title: "학교 걷기운동 노면표지", material: "노면표시재",
        note: "학교 안 걷기를 이끄는 노면 안내",
        items: [{ code: "PI-CP1010S", name: "학교 걷기운동 노면표지", size: "1,000×1,000mm", ...im("PI-CP1010S") }],
      },
      {
        key: "wall", title: "이미지월", material: "직물시트",
        note: "기관 정책 홍보를 벽면에 크게 붙이는 그래픽",
        items: [
          { code: "PI-TX2424", name: "이미지월", size: "2,400×2,400mm", ...im("PI-TX2424", { photo: true }) },
          { code: "PI-TX3512", name: "이미지월", size: "3,500×1,200mm", ...im("PI-TX3512", { photo: true }) },
          { code: "PI-TX3624", name: "이미지월", size: "3,600×2,400mm", ...im("PI-TX3624", { photo: true }) },
        ],
      },
      {
        key: "fsign", title: "벽면 안내표지", material: "직물시트",
        note: "벽면·기둥에 붙이는 금연구역과 질식위험공간 표지",
        items: [
          { code: "PI-TX0303N", name: "금연구역표지", size: "300×300mm", ...im("PI-TX0303N") },
          { code: "PI-TX0603N", name: "금연구역표지", size: "600×300mm", ...im("PI-TX0603N") },
          { code: "PI-TX0303D", name: "질식위험공간표지", size: "300×300mm", ...im("PI-TX0303D") },
          { code: "PI-TX0404D", name: "질식위험공간표지", size: "400×400mm", ...im("PI-TX0404D") },
        ],
      },
    ],
  },
  {
    key: "banner",
    name: "현수막",
    count: "2종",
    split: "가로형 현수막 · 세로형 배너",
    desc: "PVC 현수막 대신 고밀도 폴리에틸렌 부직포(타이벡)에 라텍스 잉크로 출력한 현수막과 배너입니다.",
    groups: [
      {
        key: "tyvek", title: "타이벡 현수막·배너", material: "타이벡",
        note: "PVC 대신 타이벡에 라텍스 잉크로 출력합니다",
        items: [
          { code: "PI-TB5007", name: "가로형 현수막", size: "700×5,000mm", ...im("PI-TB5007", { photo: true }) },
          { code: "PI-TB0618", name: "세로형 배너", size: "600×1,800mm", ...im("PI-TB0618") },
        ],
      },
    ],
  },
];

export const ALL_ITEMS = PRODUCTS.flatMap((p) => p.groups.flatMap((g) => g.items));
