// 온라인 결제(토스페이먼츠) 상품·금액 정본 — 우리회사OS 값은 os-lineup.ts의 OS_PRICE, 실물 상품 값은 shop-catalog.ts에서만 읽는다(가격 복제 금지).
// 5,500,000원 '우리회사OS 구축'은 온라인에서 팔지 않는다(토스 500만 원 이상 품목 심사 — 상담으로만).
import { OS_PRICE, OS_TIERS } from './os-lineup'
import { SHOP_SPEC_INDEX } from './shop-catalog'

export type PayProductId = 'quote' | 'quote-renew' | 'build-renew'

export type PayProduct = {
  id: PayProductId
  name: string
  /** 부가세 포함 결제 금액 */
  amount: number
  /** 상품 쪽에 보여 줄 한 줄 */
  summary: string
  /** 포함 내용(OS_TIERS 문구 그대로) */
  items: string[]
  image: { src: string; w: number; h: number; alt: string }
}

const quoteTier = OS_TIERS.find((t) => t.name === '우리회사OS 견적시스템')
const QUOTE_IMAGE = {
  src: '/os/demo2-items.webp',
  w: 1600,
  h: 1008,
  alt: '견적시스템 품목 줄 화면 — 가로·세로를 넣으면 면적과 금액이 계산됩니다(예시 데이터)',
}

export const PAY_PRODUCTS: Record<PayProductId, PayProduct> = {
  quote: {
    id: 'quote',
    name: '우리회사OS 견적시스템 구축',
    amount: OS_PRICE.quote,
    summary: '우리 회사 단가와 양식에 맞춘 견적 프로그램을 깔고 쓰는 법을 알려 드립니다. 이용 기간은 설치를 마친 날부터 1년입니다.',
    items: (quoteTier?.items ?? []).filter((x) => !x.startsWith('2년차부터')),
    image: QUOTE_IMAGE,
  },
  'quote-renew': {
    id: 'quote-renew',
    name: '우리회사OS 견적시스템 연 이용료(2년차부터)',
    amount: OS_PRICE.quoteYearly,
    summary: '견적시스템을 설치한 첫 1년이 지난 뒤 이어서 쓰는 연 이용료입니다.',
    items: [],
    image: QUOTE_IMAGE,
  },
  'build-renew': {
    id: 'build-renew',
    name: '우리회사OS 구축 연 이용료(2년차부터)',
    amount: OS_PRICE.buildYearly,
    summary: '우리회사OS 구축을 설치한 첫 1년이 지난 뒤 이어서 쓰는 연 이용료입니다.',
    items: [],
    image: { src: '/os/layers-3d.webp', w: 998, h: 1037, alt: '우리회사OS 구축본의 층 구조를 입체로 그린 그림' },
  },
}

export const PAY_PRODUCT_LIST = Object.values(PAY_PRODUCTS)

export function isPayProductId(v: unknown): v is PayProductId {
  return typeof v === 'string' && Object.hasOwn(PAY_PRODUCTS, v)
}

export const SHIPPING_FEE = 4000
export const FREE_SHIPPING_FROM = 50000
export const MAX_QTY = 50

/** 배송비 — 상품 금액 50,000원 이상이면 무료, 아니면 4,000원 */
export const shippingFor = (goodsAmount: number) => (goodsAmount >= FREE_SHIPPING_FROM ? 0 : SHIPPING_FEE)

export type PricedOrder = {
  kind: 'os' | 'goods'
  /** 규격 id(우리회사OS는 상품 id) */
  id: string
  name: string
  specLabel: string
  qty: number
  unitPrice: number
  goodsAmount: number
  shippingFee: number
  /** 결제 금액 = 상품 금액 + 배송비 */
  total: number
}

/** 결제 금액의 단일 계산 — 화면과 서버(승인 전 검증)가 같은 함수를 쓴다. 모르는 규격·범위 밖 수량이면 null. */
export function priceOrder(id: unknown, qty: unknown): PricedOrder | null {
  if (typeof id !== 'string' || typeof qty !== 'number' || !Number.isInteger(qty) || qty < 1 || qty > MAX_QTY) return null
  if (isPayProductId(id)) {
    if (qty !== 1) return null
    const p = PAY_PRODUCTS[id]
    return { kind: 'os', id, name: p.name, specLabel: '', qty, unitPrice: p.amount, goodsAmount: p.amount, shippingFee: 0, total: p.amount }
  }
  const hit = SHOP_SPEC_INDEX.get(id)
  if (!hit || hit.product.hold) return null
  const goodsAmount = hit.spec.price * qty
  const shippingFee = shippingFor(goodsAmount)
  return {
    kind: 'goods',
    id,
    name: hit.product.name,
    specLabel: hit.spec.label,
    qty,
    unitPrice: hit.spec.price,
    goodsAmount,
    shippingFee,
    total: goodsAmount + shippingFee,
  }
}

/** 주문번호 = `<규격 id>_<수량>_<무작위>` — 서버가 금액을 다시 계산할 수 있게 규격·수량을 앞에 둔다(토스 규칙: 6~64자, 영문·숫자·-·_). */
export function newOrderId(id: string, qty = 1): string {
  return `${id}_${qty}_${crypto.randomUUID()}`
}

/** 주문번호 끝의 무작위 값(UUID) — 주문서(leads 한 줄)의 id로 쓴다. 형식이 어긋나면 null. */
export function orderUuid(orderId: unknown): string | null {
  const m = typeof orderId === 'string' && /_([0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12})$/.exec(orderId)
  return m ? m[1] : null
}

/** 주문서와 알림에 적는 상품 한 줄 — 결제 전에 저장한 주문서와 승인할 주문이 같은지도 이 줄로 맞춘다 */
export const orderLine = (o: PricedOrder) => [o.name, o.specLabel, `× ${o.qty}`].filter(Boolean).join(' ')

export type Buyer = { name: string; phone: string; email: string; zip: string; addr: string; addr2: string; design: string }

/** 주문서에서 덜 적었거나 잘못 적은 칸 이름 — 화면(왜 결제 단추가 안 눌리나)과 서버(결제창을 열기 전 저장)가 같은 검사를 쓴다. */
export function missingBuyerFields(b: Buyer, order: PricedOrder): string[] {
  const goods = order.kind === 'goods'
  const designs = SHOP_SPEC_INDEX.get(order.id)?.product.designs
  return [
    b.name.trim().length < 2 && (goods ? '받는 분' : '이름 또는 회사명'),
    !/^\d{9,11}$/.test(b.phone.replace(/\D/g, '')) && '연락처',
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(b.email.trim()) && '이메일',
    goods && !/^\d{5}$/.test(b.zip.trim()) && '우편번호',
    goods && b.addr.trim().length < 4 && '주소',
    goods && designs && !designs.includes(b.design) && '도안',
  ].filter((x): x is string => Boolean(x))
}

/** 주문번호에서 상품·수량을 되살려 금액까지 계산한다. 형식이 어긋나면 null(수량은 선행 0·부호·소수 없는 1~2자리 정수만). */
export function orderFromOrderId(orderId: unknown): PricedOrder | null {
  if (typeof orderId !== 'string' || !/^[A-Za-z0-9_-]{6,64}$/.test(orderId)) return null
  const m = /^([A-Za-z0-9-]+)_([1-9][0-9]?)_([A-Za-z0-9-]{8,40})$/.exec(orderId)
  return m ? priceOrder(m[1], Number(m[2])) : null
}

/** 결제 켜짐 = 공개 키와 시크릿 키가 둘 다 있을 때만. 서버에서만 부른다(시크릿은 브라우저에 없다). */
export function paymentsEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY && process.env.TOSS_SECRET_KEY && process.env.HERMES_WEBHOOK_SECRET)
}

/** 실물 상품(/shop) 판매 = 결제 켜짐 + 이용약관의 배송·교환·반품·환불 조항 시행일(2026-12-28 KST) 이후 */
export function goodsEnabled(): boolean {
  return paymentsEnabled() && Date.now() >= Date.parse("2026-12-28T00:00:00+09:00")
}
