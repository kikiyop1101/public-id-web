import { clientIp, rateLimited } from "@/lib/rate-limit";
import { createAdminClient } from "@/lib/supabase/admin";
import { goodsEnabled, missingBuyerFields, orderFromOrderId, orderLine, orderUuid, paymentsEnabled } from "@/lib/pay-products";
import { ORDER_PENDING, purgeUnpaidOrders } from "@/lib/order-ledger";

// 결제창을 열기 전에 주문서를 먼저 저장한다(2026-12-23). 연락처·배송지가 빠진 채 돈부터 받는 일을 막고,
// 승인 뒤 알림이 빠져도 무엇을 누구에게 보낼지 남아 있게 한다. 승인은 /api/payments/confirm.

const fail = (status: number, message: string) => Response.json({ ok: false, message }, { status });
const clip = (v: unknown, max: number) =>
  typeof v === "string" ? v.replace(/[\u0000-\u001f\u007f]+/g, " ").slice(0, max).trim() : "";

export async function POST(request: Request) {
  if (!paymentsEnabled()) return fail(404, "결제를 지금은 받지 않습니다.");
  if (rateLimited(`pay-prepare:${clientIp(request.headers)}`, 10, 60_000)) return fail(429, "잠시 뒤에 다시 시도해 주세요.");

  const b = ((await request.json().catch(() => null)) ?? {}) as Record<string, unknown>;
  const order = orderFromOrderId(b.orderId);
  const id = orderUuid(b.orderId);
  if (!order || !id) return fail(400, "주문 정보가 올바르지 않습니다. 화면을 새로 고친 뒤 다시 시도해 주세요.");
  if (order.kind === "goods" && !goodsEnabled()) return fail(404, "결제를 지금은 받지 않습니다.");

  const buyer = {
    name: clip(b.name, 50),
    phone: clip(b.phone, 30),
    email: clip(b.email, 100),
    zip: clip(b.zip, 5),
    addr: clip(b.addr, 200),
    addr2: clip(b.addr2, 100),
    design: clip(b.design, 30),
  };
  const missing = missingBuyerFields(buyer, order);
  if (missing.length) return fail(400, `확인해 주세요: ${missing.join(", ")}`);

  try {
    const db = createAdminClient();
    await purgeUnpaidOrders(db);
    const { error } = await db.from("leads").insert({
      id,
      kind: "contact",
      name: buyer.name,
      email: buyer.email,
      phone: buyer.phone,
      product: orderLine(order),
      message: [
        buyer.design ? `도안: ${buyer.design}` : "",
        order.kind === "goods" ? `배송지: (${buyer.zip}) ${buyer.addr} ${buyer.addr2}`.trim() : "",
      ]
        .filter(Boolean)
        .join("\n"),
      status: "closed",
      utm: ORDER_PENDING,
    }).abortSignal(AbortSignal.timeout(6000)); // 저장소가 멈춰도 화면이 '여는 중'에 갇히지 않게
    if (error) throw new Error(error.message);
  } catch (err) {
    console.error("order save failed:", err);
    return fail(502, "주문서를 저장하지 못해 결제를 시작하지 않았습니다. 잠시 뒤 다시 시도해 주세요.");
  }
  return Response.json({ ok: true });
}
