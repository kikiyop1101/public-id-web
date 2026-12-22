// 따로 사는 묶음의 구매 페이지 주소에 '어느 쪽에서 눌렀는지'를 붙인다(2026-12-23). 판매처 → 홈페이지 링크와 같은 꼴(utm_campaign=os10).
// 누른 횟수는 SiteAnalytics의 lead_store가 우리 GA4에 남긴다 — 판매처는 우리 기록 밖이라 누른 순간밖에 셀 수 없다.
export const storeUrl = (url: string, from: string) =>
  `${url}?utm_source=homepage&utm_medium=referral&utm_campaign=os10&utm_content=${from}`
