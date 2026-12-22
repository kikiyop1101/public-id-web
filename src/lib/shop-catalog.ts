// /shop 상품 정본(2026-12-21 대표 확정 값, 부가세 포함) — 이 표에 있는 것만 판다. 값은 여기서만 읽는다(복제 금지).
// 규격 id는 주문번호에 들어가므로 영문·숫자·하이픈만(밑줄 금지). 서버(/api/payments/confirm)가 같은 표로 금액을 다시 계산한다.
// 그림은 상품과 맞는 것만 — 실제 시공 사진(public/products/<폴더>)이나 벤처나라 등록 도안(public/venture-nara).

export type ShopSpec = { id: string; label: string; price: number }
/** contain = 도안 그림(잘리지 않게 흰 바탕에 통째로) */
export type ShopImage = { src: string; w: number; h: number; alt: string; contain?: boolean }
export type ShopProduct = {
  id: string
  category: ShopCategoryId
  name: string
  summary: string
  /** 값 아래 작은 안내 */
  note?: string
  /** 판매 보류 — 목록에는 보이되 값 대신 '구매 문의'로 보이고, 주문 만들기·금액 계산(priceOrder)도 거절한다 */
  hold?: boolean
  /** 규격 외에 고르는 도안(값은 같다) — 주문 알림에만 실린다 */
  designs?: string[]
  /** 규격 대신 쓰는 수량 단위(기본 '개') */
  unit?: string
  image: ShopImage
  specs: ShopSpec[]
}
export type ShopCategoryId = 'floor' | 'fabric' | 'os' | 'tyvek'

export const SHOP_CATEGORIES: { id: ShopCategoryId; name: string; summary: string }[] = [
  { id: 'floor', name: '친환경그래픽노면표시재', summary: '바닥에 붙이는 안전 표지와 노란발자국입니다. 미끄럼저항 72BPN.' },
  { id: 'fabric', name: '친환경직물시트', summary: '벽면·기둥·기존 볼라드에 부착하는 직물시트 표지입니다.' },
  { id: 'os', name: '우리회사OS', summary: '우리 회사 단가와 양식에 맞춘 업무 시스템입니다. 배송 없이 설치·교육으로 제공합니다.' },
  { id: 'tyvek', name: '친환경홍보판촉물', summary: '타이벡 소재 현수막과 미니배너입니다.' },
]

const P = '/products/'
const img = (folder: string, file: string, w: number, h: number, alt: string): ShopImage => ({
  src: `${P}${encodeURIComponent(folder)}/${encodeURIComponent(file)}`,
  w,
  h,
  alt,
})

const vn = (file: string, w: number, h: number, alt: string, contain = false): ShopImage => ({ src: `/venture-nara/${file}`, w, h, alt, contain })

export const SHOP_PRODUCTS: ShopProduct[] = [
  {
    id: 'floor-sign',
    category: 'floor',
    name: '바닥 표지',
    summary: '금연구역·흡연구역·출입금지·주차금지 도안을 바닥에 부착하는 표지입니다. 규격과 도안을 고르세요.',
    designs: ['금연구역', '흡연구역', '출입금지', '주차금지'],
    image: vn('PI-NS0802.jpg', 720, 186, '금연구역 바닥 표지 도안 800×200mm', true),
    specs: [
      { id: 'fs-800x200', label: '800×200mm', price: 21120 },
      { id: 'fs-800x400', label: '800×400mm', price: 42240 },
      { id: 'fs-r600', label: '원형 600×600mm', price: 47520 },
      { id: 'fs-h600x300', label: '반원형 600×300mm', price: 23760 },
      { id: 'fs-400x400', label: '400×400mm', price: 21120 },
    ],
  },
  {
    id: 'yellow-foot',
    category: 'floor',
    name: '노란발자국',
    summary: '횡단보도 앞 보도의 대기 자리를 알려 주는 노란 정지선과 발자국 한 세트입니다.',
    note: '현장 시공비는 별도입니다.',
    hold: true,
    image: img('친환경그래픽노면표시재-노란발자국', '참조07.jpg', 773, 435, '횡단보도 앞 보도에 부착한 노란발자국 시공 사진'),
    specs: [
      { id: 'yf-front', label: '전면형', price: 600000 },
      { id: 'yf-right', label: '우측면형', price: 400000 },
    ],
  },
  {
    id: 'fabric-sign',
    category: 'fabric',
    name: '안내표지',
    summary: '금연·위험 안내표지를 벽면에 부착하는 직물시트입니다. 도안을 고르세요.',
    designs: ['금연', '위험'],
    image: vn('PI-TX0303N.jpg', 720, 720, '금연구역 직물시트 안내표지 도안', true),
    specs: [{ id: 'fb-400x600', label: '400×600mm', price: 21120 }],
  },
  {
    id: 'fabric-pole',
    category: 'fabric',
    name: '기둥 주차 안내표지',
    summary: '기둥을 감싸 부착하는 주차 안내 직물시트입니다.',
    image: img('친환경그래픽직물시트', '참조32.jpg', 773, 1374, '주차장 기둥에 부착한 직물시트 주차 안내표지 시공 사진'),
    specs: [{ id: 'fb-pole', label: '500×2,000mm', price: 88000 }],
  },
  {
    id: 'image-wall',
    category: 'fabric',
    name: '이미지월',
    summary: '벽면 전체에 부착하는 대형 직물시트입니다. 규격을 고르세요.',
    note: '원하는 이미지로 만들려면 견적 문의로 알려 주세요.',
    image: img('친환경그래픽직물시트', '참조24.jpg', 773, 580, '복도 벽면 전체에 부착한 대형 직물시트 시공 사진'),
    specs: [
      { id: 'iw-3500x1200', label: '3,500×1,200mm', price: 369600 },
      { id: 'iw-2400x2400', label: '2,400×2,400mm', price: 506880 },
      { id: 'iw-3600x2400', label: '3,600×2,400mm', price: 760320 },
    ],
  },
  {
    id: 'bollard',
    category: 'fabric',
    name: '노란볼라드 드레스업',
    summary: '기존 볼라드에 부착하는 노란 직물시트입니다. 새로 설치하는 것이 아니라 있는 볼라드를 감싸 새것처럼 바꿉니다.',
    note: '수량은 ㎡ 수입니다. 현장 시공비는 별도입니다.',
    unit: '㎡',
    image: img('친환경그래픽직물시트-노란볼라드', '참조02.jpg', 773, 580, '기존 볼라드에 노란 직물시트를 부착하는 시공 사진'),
    specs: [{ id: 'bd-1sqm', label: '1㎡', price: 88000 }],
  },
  {
    id: 'tyvek-banner',
    category: 'tyvek',
    name: '친환경 현수막',
    summary: '타이벡 소재의 친환경 현수막입니다. 규격을 고르세요.',
    image: vn('PI-TB5007-2.jpg', 720, 720, '강당 무대에 건 타이벡 소재 현수막 사진'),
    specs: [
      { id: 'tb-1000x1000', label: '1,000×1,000mm', price: 33000 },
      { id: 'tb-6000x900', label: '6,000×900mm', price: 66000 },
    ],
  },
  {
    id: 'tyvek-mini',
    category: 'tyvek',
    name: '미니배너',
    summary: '타이벡 소재의 작은 배너입니다. 규격을 고르세요.',
    note: '그림은 같은 소재로 만든 600×1,800mm 배너입니다.',
    image: vn('PI-TB0618-2.jpg', 246, 720, '타이벡 소재 배너(600×1,800mm)', true),
    specs: [
      { id: 'tm-150x300', label: '150×300mm', price: 12000 },
      { id: 'tm-180x420', label: '180×420mm', price: 14000 },
    ],
  },
]

export const SHOP_SPEC_INDEX: Map<string, { product: ShopProduct; spec: ShopSpec }> = new Map(
  SHOP_PRODUCTS.flatMap((product) => product.specs.map((spec) => [spec.id, { product, spec }] as const)),
)

export const shopProductById = (id: unknown) => SHOP_PRODUCTS.find((p) => p.id === id)
