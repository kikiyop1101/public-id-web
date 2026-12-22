export type ProductPoint = {
  text: string
  /** true면 제품 섹션에서 눈에 띄게 강조(수상작 등) */
  strong?: boolean
}

export type Product = {
  id: 'roadmark' | 'footprint' | 'fabric' | 'bollard' | 'promo'
  /** public/products/<folder> — 폴더만 추가하면 갤러리가 자동 구성된다 */
  folder: string
  name: string
  /** 제품 탭에 쓰는 짧은 이름(휴대폰에서 탭이 한 줄에 보이도록) */
  short: string
  tagline: string
  summary: string
  points: ProductPoint[]
  anchor: string
  /** 공개 기준가 문구(정본=assistant-knowledge.ts) — 있는 제품만 본문·스키마에 노출 */
  basePrice?: string
  /** 대표 사진 = 우리 시공·제작 사진(public/work/cases). 구조 도식은 '단면 구조 보기'로 접어 둔다(2026-12-23) */
  hero: Shot
  /** 갤러리 맨 앞에 크게 놓는 고해상 사례 석 장 */
  cases: Shot[]
}

export type Shot = { src: string; place: string; alt: string }

const shot = (name: string, place: string, alt: string): Shot => ({ src: `/work/cases/${name}.webp`, place, alt })

export const PRODUCTS: Product[] = [
  {
    id: 'roadmark',
    folder: '친환경그래픽노면표시재',
    name: '친환경 그래픽 노면표시재',
    short: '노면표시재',
    basePrice: '기준가 132,000원/㎡(부가세 포함) — 정확한 견적은 규격·수량에 따라 문의',
    tagline: '바닥에 붙이는 안전과 브랜드',
    summary:
      '어린이보호구역 노면표시부터 주차장·역 바닥 안내, 축제 바닥 포스터까지. 인쇄한 알루미늄 박판을 이형지를 떼고 바닥에 붙이는 점착식 표시재입니다.',
    points: [
      { text: '미끄럼저항 72BPN(FITI)·R10(독일 MPI)' },
      { text: 'GREENGUARD GOLD 인증을 받은 라텍스 잉크로 인쇄' },
      { text: '떼어 낸 뒤 바닥에 끈적임이 남지 않음' },
      { text: '문구·모양·크기를 현장에 맞춰 디자인' },
    ],
    anchor: '/products#roadmark',
    hero: shot('place-alley', '축제 골목', '아스팔트 골목 바닥에 붙인 축제 공연 안내 포스터'),
    cases: [
      shot('place-curb', '어린이보호구역 연석', '어린이보호구역 연석을 따라 붙인 주정차 금지 노면표시'),
      shot('place-station', '역 대합실', '역 바닥에 붙인 승강기 방향 안내선'),
      shot('place-playfloor', '상가 광장', '광장 바닥에 붙인 사방치기와 멀리뛰기 그래픽'),
    ],
  },
  {
    id: 'footprint',
    folder: '친환경그래픽노면표시재-노란발자국',
    name: '친환경 그래픽 노면표시재 · 노란발자국',
    short: '노란발자국',
    basePrice: '기준가 전면형 600,000원부터 · 우측면형 400,000원부터(부가세 포함) — 규격별 견적 문의',
    tagline: '어린이 교통안전 시그니처',
    summary:
      '횡단보도 앞 대기 지점을 알려주는 노란발자국. 퍼블릭아이디의 시그니처 어린이 교통안전 노면표시재입니다.',
    points: [
      { text: '어린이 보행 안전 유도' },
      { text: '스쿨존·횡단보도 특화' },
      { text: '규격 가이드 제공' },
    ],
    anchor: '/products#footprint',
    hero: shot('place-school', '학교 앞 건널목', '단풍 든 학교 앞 횡단보도 앞 보도에 붙인 노란발자국과 노란 띠'),
    cases: [
      shot('place-footprint', '건널목 앞 보도', '보도블록 위 노란발자국과 주위를 보고 건너요 띠'),
      shot('ba-crossing-after', '노란 횡단보도 앞', '노란 횡단보도 앞 보도에 붙인 노란발자국과 안내 띠'),
      shot('ba-footprint-after', '학교 앞 보도', '학교 앞 보도 끝에 붙인 노란 띠와 노란발자국'),
    ],
  },
  {
    id: 'fabric',
    folder: '친환경그래픽직물시트',
    name: '친환경 그래픽 직물시트',
    short: '직물시트',
    basePrice: '기준가 88,000원/㎡(부가세 포함) — 정확한 견적은 규격·수량에 따라 문의',
    tagline: '벽과 기둥, 천장을 캔버스로',
    summary:
      '실내외 벽면(울퉁불퉁한 면·벽돌면 외)과 기둥(신호등·전봇대 등), 천장에 부착하는 친환경 그래픽 직물시트. 공간의 분위기와 브랜드 메시지를 손쉽게 바꿉니다.',
    points: [
      { text: '실내외 벽면·기둥면·천장면 등 시공' },
      { text: '탈부착 용이' },
      { text: '대형 그래픽 대응' },
      { text: '기존 안내판 등 화면 교체 용이 — 감싸서 새것처럼' },
    ],
    anchor: '/products#fabric',
    hero: shot('fabric-crew', '청사 복도 벽면', '작업자가 청사 복도 벽면에 대형 그래픽을 밀대로 문질러 붙이는 모습'),
    cases: [
      shot('place-office', '청사 기둥', '청사 입구 둥근 기둥에 붙인 통합 안내실 방향 안내'),
      shot('fabric-pillar', '역 승강장 기둥', '역 승강장 기둥에 붙인 역 이름 안내'),
      shot('fabric-corridor', '청사 복도 벽면 완성', '청사 복도 벽면에 길게 붙인 대형 그래픽'),
    ],
  },
  {
    // 직물시트의 시그니처 하위 제품 — 노란발자국(노면표시재 짝)과 같은 격 (대표 지시 2026-08-26)
    id: 'bollard',
    folder: '친환경그래픽직물시트-노란볼라드',
    name: '친환경 그래픽 직물시트 · 노란볼라드',
    short: '노란볼라드',
    tagline: '기존 볼라드에 입히는 안전',
    summary:
      '낡은 기존 볼라드에 노란 직물시트를 부착해 어린이보호구역의 시인성을 높이는 노란볼라드. 새로 설치하지 않고 감싸서 새것처럼 바꾸는 안전시설 드레스업입니다.',
    points: [
      { text: '기존 볼라드 재활용 — 신규 설치 불필요' },
      { text: '어린이보호구역·스쿨존 시인성 강화' },
      { text: '2023 굿디자인(GD) 선정', strong: true },
      { text: '안전시설관리 구독으로 정기 관리' },
    ],
    anchor: '/products#bollard',
    hero: shot('ba-bollard-after', '초등학교 정문 앞', '초등학교 앞 건널목에 노란 직물시트를 감싼 볼라드가 늘어선 모습'),
    cases: [
      shot('crew-bollard', '감싸 붙이는 모습', '작업자 둘이 볼라드에 노란 직물시트를 감싸 붙이는 모습'),
      shot('place-police', '교차로', '교차로 보도에 선 우회전 시 보행자주의 노란볼라드'),
      shot('bollard-crossing', '학교 담장 앞 보도', '노란발자국과 노란 띠 앞에 선 어린이보호구역 노란볼라드'),
    ],
  },
  {
    id: 'promo',
    folder: '친환경홍보판촉물',
    name: '친환경 홍보판촉물',
    short: '홍보판촉물',
    tagline: '전하고 싶은 마음을 친환경으로',
    summary:
      '친환경 소재를 기반으로 한 홍보·판촉물. 캠페인과 브랜드에 어울리는 굿즈를 기획·제작합니다.',
    points: [
      { text: '친환경 소재' },
      { text: '소량·맞춤 제작' },
      { text: '캠페인 연계 기획' },
    ],
    anchor: '/products#promo',
    hero: shot('goods-exhibit', '타이벡 가방과 컵받침', '전시 탁자에 놓인 퍼블릭아이디 타이벡 가방·파우치·컵받침'),
    cases: [
      shot('goods-bag', '타이벡 손가방', '끈으로 여미는 타이벡 안감 손가방'),
      shot('goods-pouch', '타이벡 파우치', '갈색과 회색 타이벡 파우치 두 개'),
      shot('goods-deskbanner', '탁상용 배너', '나란히 세운 타이벡 미니배너를 가까이 찍은 모습'),
    ],
  },
]
