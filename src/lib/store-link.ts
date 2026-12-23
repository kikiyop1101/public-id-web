// 우리 상품을 파는 바깥 주소 — 여기로 나가는 누름을 SiteAnalytics·track.js가 lead_store로 센다(2026-12-23 스마트스토어·쿠팡·가치장터·벤처나라를 더함)
export const STORE_HOSTS = ["www.latpeed.com", "smartstore.naver.com", "shop.coupang.com", "www.sepp.or.kr", "venture.g2b.go.kr"];

// 따로 사는 묶음의 구매 페이지 주소에 '어느 쪽에서 눌렀는지'를 붙인다(2026-12-23). 판매처 → 홈페이지 링크와 같은 꼴(utm_campaign=os10).
// 누른 횟수는 SiteAnalytics의 lead_store가 우리 GA4에 남긴다 — 판매처는 우리 기록 밖이라 누른 순간밖에 셀 수 없다.
export const storeUrl = (url: string, from: string) =>
  `${url}?utm_source=homepage&utm_medium=referral&utm_campaign=os10&utm_content=${from}`
