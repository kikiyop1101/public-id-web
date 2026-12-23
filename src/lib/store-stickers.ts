import { FREE_SHIPPING_FROM, SHIPPING_FEE } from '@/lib/pay-products'

// 한 장부터 스마트스토어에서 바로 사는 문구 스티커(2026-12-23). 지난 2년 두 가게에서 가장 많이 팔린 것들인데, 제품 쪽에는 ㎡ 값과 견적 길만 있어
// 한 장이 필요한 손님이 살 곳을 못 찾았다. 값·크기는 스토어 판매 화면 그대로 — 스토어 값이 바뀌면 여기 한 곳만 고친다(제품 쪽·도우미·AI용 글이 함께 읽는다).
// 그림 = 출력 원본에서 뽑은 실제 도안(600×100mm)
export const STICKER_SIZE = '600×100mm'
export const STICKER_PRICE = 12000

export const STICKERS = [
  { no: 9774753568, name: '단차주의', place: '턱과 경계석', img: 'a04-b' },
  { no: 9749442088, name: '계단주의', place: '계단 앞', img: 'a01-a' },
  { no: 9754458767, name: '미끄럼주의', place: '화장실과 수영장', img: 'a03-b' },
  { no: 9775600410, name: '추락주의', place: '옥상과 난간', img: 'a05-c' },
  { no: 9794214949, name: '신발은 신발장에', place: '현관과 학원 입구', img: 'a09-b' },
  { no: 9754314969, name: '뛰지마시오', place: '학교 복도', img: 'a02-a' },
  { no: 9795338664, name: '금연구역', place: '건물 앞과 주차장', img: 'a10-a' },
  { no: 9973822214, name: '지게차 작업주의', place: '창고와 공장', img: 'a15-b' },
] as const

const won = (n: number) => n.toLocaleString('ko-KR')

export const STICKER_FACT = `${STICKER_SIZE} 한 장 ${won(STICKER_PRICE)}원(부가세 포함), 배송비 ${won(SHIPPING_FEE)}원(${won(FREE_SHIPPING_FROM)}원 이상 무료), 결제 뒤 5영업일 안에 택배로 발송`

/** 스마트스토어 주소 — nt_* 는 스토어 통계의 '사용자 정의 채널'이 읽는 꼬리표 */
export const smartstoreUrl = (no?: number, from = 'products') =>
  `https://smartstore.naver.com/public-id${no ? `/products/${no}` : ''}?nt_source=homepage&nt_medium=referral&nt_detail=${from}`
