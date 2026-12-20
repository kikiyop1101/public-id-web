// 온라인 결제(토스페이먼츠) 상품 정본 — 값은 os-lineup.ts의 OS_PRICE에서만 읽는다(가격 복제 금지).
// 5,500,000원 '우리회사OS 구축'은 온라인에서 팔지 않는다(토스 500만 원 이상 품목 심사 — 상담으로만).
import { OS_PRICE, OS_TIERS } from './os-lineup'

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
  src: '/os/demo-items.webp',
  w: 1600,
  h: 962,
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

/** 주문번호 = `<상품 id>_<무작위>` — DB 없이 서버가 금액을 다시 계산할 수 있게 상품 id를 앞에 둔다(토스 규칙: 6~64자, 영문·숫자·-·_). */
export function newOrderId(id: PayProductId): string {
  return `${id}_${crypto.randomUUID()}`
}

export function productFromOrderId(orderId: unknown): PayProduct | null {
  if (typeof orderId !== 'string' || !/^[A-Za-z0-9_-]{6,64}$/.test(orderId)) return null
  const id = orderId.split('_')[0]
  return isPayProductId(id) ? PAY_PRODUCTS[id] : null
}

/** 결제 켜짐 = 공개 키와 시크릿 키가 둘 다 있을 때만. 서버에서만 부른다(시크릿은 브라우저에 없다). */
export function paymentsEnabled(): boolean {
  return Boolean(process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY && process.env.TOSS_SECRET_KEY)
}
