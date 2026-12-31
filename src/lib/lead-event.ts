import { track } from "@vercel/analytics";

// 상담으로 이어지는 행동을 Vercel Analytics와 GA4에 같은 이름으로 남긴다(2026-12-23).
//   lead_tel · lead_kakao · lead_os · lead_store = 누름(SiteAnalytics)   generate_lead = 신청·문의 접수(GA4에만)
//   버셀의 접수 이름은 lead_contact(ContactForm) · lead_quote · lead_festival(LeadForm) — generate_lead로 찾으면 늘 0이다. 한눈에 = 볼트 vercel-site-audit의 route_visits.py --leads
type Gtag = (cmd: "event", name: string, params: Record<string, string>) => void;

/** GA4에만 보낸다 — 태그가 없거나 아직 안 왔으면 조용히 넘어간다. */
export function gaEvent(name: string, params: Record<string, string>): void {
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}

export function leadEvent(name: string, params: Record<string, string>): void {
  track(name, params);
  gaEvent(name, params);
}
