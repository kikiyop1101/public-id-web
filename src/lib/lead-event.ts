import { track } from "@vercel/analytics";

// 상담으로 이어지는 행동을 Vercel Analytics와 GA4에 같은 이름으로 남긴다(2026-12-23).
//   lead_tel · lead_kakao · lead_os · lead_store = 누름(SiteAnalytics)   generate_lead = 신청·문의 접수(LeadForm·ContactForm, GA4 권장 이벤트 이름)
type Gtag = (cmd: "event", name: string, params: Record<string, string>) => void;

/** GA4에만 보낸다 — 태그가 없거나 아직 안 왔으면 조용히 넘어간다. */
export function gaEvent(name: string, params: Record<string, string>): void {
  (window as Window & { gtag?: Gtag }).gtag?.("event", name, params);
}

export function leadEvent(name: string, params: Record<string, string>): void {
  track(name, params);
  gaEvent(name, params);
}
