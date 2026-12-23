import type { Buyer } from "@/lib/pay-products";
import { site } from "@/lib/site";

/** 결제창을 열기 전에 주문서(연락처·배송지·도안)를 서버에 남긴다. 못 남기면 던져서 결제를 시작하지 않는다 —
 *  주문서가 없는 결제는 /api/payments/confirm이 승인하지 않는다. */
export async function saveOrder(orderId: string, buyer: Buyer): Promise<void> {
  const res = await fetch("/api/payments/prepare", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ orderId, ...buyer }),
    signal: AbortSignal.timeout(20_000),
  }).catch(() => null);
  const j = (await res?.json().catch(() => null)) as { ok?: boolean; message?: string } | null;
  if (!j?.ok) throw new Error(j?.message || `주문서를 저장하지 못해 결제를 시작하지 않았습니다. 잠시 뒤 다시 시도하시거나 ${site.tel}로 전화해 주세요.`);
}
