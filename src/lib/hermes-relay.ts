import { createHmac } from "node:crypto";

// 헤르메스 영업봇(라온) 웹훅 중계 — 문의폼(inquiry-relay)·구독·견적 신청(notify.ts)·결제 완료 알림(payments/confirm)이 같이 쓴다. 서버 전용.
// 시크릿(HERMES_WEBHOOK_SECRET)이 없으면 보내지 않고 false. 실패해도 던지지 않는다(알림은 보조 경로).
const WEBHOOK_URL =
  process.env.HERMES_WEBHOOK_URL ?? "https://kanban.public-id.co.kr/webhooks/inquiry";

export async function relayToHermes(p: {
  name: string;
  contact: string;
  message: string;
  source: string;
}): Promise<boolean> {
  const secret = process.env.HERMES_WEBHOOK_SECRET;
  if (!secret) return false;

  const payload = JSON.stringify({ event: "inquiry", ...p });
  const sig = "sha256=" + createHmac("sha256", secret).update(payload, "utf8").digest("hex");

  try {
    const res = await fetch(WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json", "X-Hub-Signature-256": sig },
      body: payload,
      signal: AbortSignal.timeout(4000),
    });
    if (!res.ok) {
      console.error("hermes relay rejected:", res.status);
      return false;
    }
    return true;
  } catch (err) {
    console.error("hermes relay failed:", err);
    return false;
  }
}
