import { clientIp, rateLimited } from "@/lib/rate-limit";
import { relayToHermes } from "@/lib/hermes-relay";
import { createAdminClient } from "@/lib/supabase/admin";
import { ORDER_APPROVED, ORDER_APPROVING, ORDER_PENDING } from "@/lib/order-ledger";
import { goodsEnabled, paymentsEnabled, orderFromOrderId, orderLine, orderUuid, type PricedOrder } from "@/lib/pay-products";
import { SHOP_SPEC_INDEX } from "@/lib/shop-catalog";
import { won } from "@/lib/os-lineup";
import { bankName } from "@/lib/bank-codes";

// 토스페이먼츠 결제 승인(서버) — 성공 주소(/os/pay/success)가 받은 paymentKey·orderId·amount를 여기로 보낸다.
// ① 주문번호의 <규격 id>_<수량>으로 금액(상품+배송비)을 서버 표에서 다시 계산해 보낸 금액과 다르면 토스를 부르기 전에 거절한다.
// ② 결제 전에 저장한 주문서(/api/payments/prepare — 연락처·배송지)가 없으면 승인하지 않는다.
// ③ 승인 호출은 시크릿 키(TOSS_SECRET_KEY, 서버 env 전용)로만. ④ 승인되면 주문서를 '신규 신청'으로 올리고 헤르메스 릴레이로도 알린다 —
// 응답이 끊겨 새로 고침으로 다시 들어와도 주문서가 아직 '승인됨'이 아니면 그때 알린다(한 주문에 한 번).

const TOSS_API = "https://api.tosspayments.com/v1/payments";
const RATE_MAX = 10;

const fail = (status: number, code: string, message: string) =>
  Response.json({ ok: false, code, message }, { status });

type TossPayment = {
  status?: string;
  orderId?: string;
  orderName?: string;
  method?: string;
  totalAmount?: number;
  approvedAt?: string;
  paymentKey?: string;
  receipt?: { url?: string };
  virtualAccount?: { bankCode?: string; accountNumber?: string; dueDate?: string; customerName?: string };
  card?: { company?: string };
};

const authHeader = (secret: string) => "Basic " + Buffer.from(`${secret}:`).toString("base64");

/** 화면에 돌려줄 값만 추린다 — order는 서버가 주문번호에서 계산한 값이다 */
function publicView(p: TossPayment, o: PricedOrder) {
  return {
    order: {
      kind: o.kind,
      name: o.name,
      specLabel: o.specLabel,
      qty: o.qty,
      goodsAmount: o.goodsAmount,
      shippingFee: o.shippingFee,
      total: o.total,
    },
    status: p.status ?? "",
    orderId: p.orderId ?? "",
    orderName: p.orderName ?? "",
    method: p.method ?? "",
    totalAmount: p.totalAmount ?? 0,
    approvedAt: p.approvedAt ?? "",
    receiptUrl: p.receipt?.url ?? "",
    virtualAccount: p.virtualAccount
      ? { bankCode: p.virtualAccount.bankCode ?? "", accountNumber: p.virtualAccount.accountNumber ?? "", dueDate: p.virtualAccount.dueDate ?? "" }
      : null,
  };
}

// 승인이 끝난 결제가 아닌 상태 — 이 상태로 조회되면 승인된 것으로 치지 않는다
const NOT_APPROVED = new Set(["READY", "IN_PROGRESS", "ABORTED", "EXPIRED"]);
// 돈을 받았거나(가상계좌는 받을) 주문으로 올릴 상태 — 취소된 결제(CANCELED·PARTIAL_CANCELED)는 새 주문으로 알리지 않는다
const PAID = new Set(["DONE", "WAITING_FOR_DEPOSIT"]);
// 4xx지만 이미 승인됐거나 승인 중일 수 있는 답
const MAYBE_PAID = new Set(["ALREADY_PROCESSED_PAYMENT", "ALREADY_PROCESSING_REQUEST"]);
// 다시 살아나지 않는 결제 — 조회가 이 상태면 주문서를 '결제 전'으로 되돌린다
const DEAD = new Set(["ABORTED", "EXPIRED"]);

/** 승인 응답을 못 받았거나 이미 처리된 결제를 토스에서 다시 확인한다. 확인하지 못했거나 이 주문의 결제가 아니면 null. */
async function lookup(secret: string, paymentKey: string, orderId: string, total: number): Promise<TossPayment | null> {
  try {
    const g = await fetch(`${TOSS_API}/${encodeURIComponent(paymentKey)}`, {
      headers: { Authorization: authHeader(secret) },
      signal: AbortSignal.timeout(10_000),
    });
    const p = (await g.json()) as TossPayment;
    return g.ok && p.orderId === orderId && p.totalAmount === total ? p : null;
  } catch (err) {
    console.error("toss lookup failed:", err);
    return null;
  }
}

export async function POST(request: Request) {
  const secret = process.env.TOSS_SECRET_KEY;
  if (!paymentsEnabled() || !secret) return fail(404, "DISABLED", "결제를 지금은 받지 않습니다.");

  if (rateLimited(`pay-confirm:${clientIp(request.headers)}`, RATE_MAX, 60_000)) {
    return fail(429, "RATE_LIMITED", "잠시 뒤에 다시 시도해 주세요.");
  }

  let raw: unknown;
  try {
    raw = await request.json();
  } catch {
    return fail(400, "BAD_REQUEST", "요청 형식이 올바르지 않습니다.");
  }
  const b = (raw ?? {}) as Record<string, unknown>;
  const paymentKey = typeof b.paymentKey === "string" ? b.paymentKey : "";
  const orderId = typeof b.orderId === "string" ? b.orderId : "";
  const amount = typeof b.amount === "number" ? b.amount : Number(b.amount);

  const order = orderFromOrderId(orderId);
  const ledgerId = orderUuid(orderId);
  if (order?.kind === "goods" && !goodsEnabled()) return fail(404, "DISABLED", "결제를 지금은 받지 않습니다.");
  if (!order || !ledgerId || !/^[A-Za-z0-9_-]{1,200}$/.test(paymentKey)) {
    return fail(400, "INVALID_ORDER", "주문 정보가 올바르지 않습니다.");
  }
  // 금액 검증 — 승인 호출 전에. 토스에는 서버가 계산한 금액만 보낸다.
  if (!Number.isInteger(amount) || amount !== order.total) {
    console.error("payment amount mismatch:", orderId, amount, order.total);
    return fail(400, "AMOUNT_MISMATCH", "결제 금액이 상품 가격과 달라 승인하지 않았습니다.");
  }

  // 결제 전에 저장한 주문서 — 연락처·배송지가 없으면 돈을 받지 않는다(승인하지 않은 결제는 토스가 저절로 버린다).
  const db = createAdminClient();
  const { data: saved, error: ledgerError } = await db
    .from("leads")
    .select("name, email, phone, product, message, utm")
    .eq("id", ledgerId)
    .in("utm", [ORDER_PENDING, ORDER_APPROVING, ORDER_APPROVED])
    .maybeSingle();
  if (ledgerError) {
    console.error("order ledger read failed:", ledgerError.message);
    return fail(502, "LEDGER_UNAVAILABLE", "주문서를 확인하지 못했습니다.");
  }
  if (!saved || saved.product !== orderLine(order)) {
    return fail(400, "ORDER_NOT_FOUND", "받는 분 정보가 담긴 주문서를 찾지 못해 결제를 승인하지 않았습니다. 상품 화면에서 다시 주문해 주세요.");
  }

  // 승인을 부르기 전에 '승인 중'으로 올린다 — 승인 뒤 여기서 멈춰도 주문서가 지워지지 않고 신규 신청으로 뜬다.
  let raised = false;
  if (saved.utm === ORDER_PENDING) {
    const { data, error } = await db
      .from("leads")
      .update({ utm: ORDER_APPROVING, status: "new" })
      .eq("id", ledgerId)
      .eq("utm", ORDER_PENDING)
      .select("id");
    if (error) {
      console.error("order ledger update failed:", error.message);
      return fail(502, "LEDGER_UNAVAILABLE", "주문서를 확인하지 못했습니다.");
    }
    raised = data.length > 0;
  }

  const rollback = async () => {
    const { error } = await db.from("leads").update({ utm: ORDER_PENDING, status: "closed" }).eq("id", ledgerId).eq("utm", ORDER_APPROVING);
    if (error) console.error("order ledger rollback failed:", orderId, error.message);
  };

  let paid: TossPayment | null = null;
  let already = false;
  try {
    const res = await fetch(`${TOSS_API}/confirm`, {
      method: "POST",
      headers: { Authorization: authHeader(secret), "Content-Type": "application/json" },
      body: JSON.stringify({ paymentKey, orderId, amount: order.total }),
      signal: AbortSignal.timeout(15_000),
    });
    const body = (await res.json().catch(() => ({}))) as TossPayment & { code?: string; message?: string };
    if (res.ok) {
      paid = body;
    } else {
      // 새로 고침으로 이미 승인된 주문이거나 토스 쪽 오류면, 실제로 승인됐는지 조회해 본다
      const maybePaid = res.status >= 500 || MAYBE_PAID.has(body.code ?? "");
      if (maybePaid) paid = await lookup(secret, paymentKey, orderId, order.total);
      if (!paid || NOT_APPROVED.has(paid.status ?? "")) {
        // 조회로도 모르면 5xx로 답한다 — 4xx면 화면이 '승인하지 못했습니다'라며 다시 결제로 이끈다
        const unknown = maybePaid && !DEAD.has(paid?.status ?? "");
        if (!unknown) {
          // 앞선 시도가 '승인 중'·'승인됨'으로 남긴 주문서는 이번 거절 답(요청 제한·키 오류일 수도 있다)만 믿지 않고 조회로 끝난 결제인지 확인한 뒤 되돌린다
          let dead = raised;
          if (!dead && saved.utm !== ORDER_PENDING) {
            paid ??= await lookup(secret, paymentKey, orderId, order.total);
            dead = DEAD.has(paid?.status ?? "");
          }
          if (dead) await rollback();
        }
        // 조회해 보니 돈이 들어온 결제면 거절로 답하지 않고 아래 승인 길로 — 다시 결제하면 두 번 낸다
        if (!paid || !PAID.has(paid.status ?? "")) {
          return fail(unknown ? 502 : 400, body.code ?? "TOSS_ERROR", body.message ?? "결제 승인에 실패했습니다.");
        }
      }
      already = true;
    }
  } catch (err) {
    // 응답만 끊기고 승인은 됐을 수 있다
    console.error("toss confirm request failed:", err);
    paid = await lookup(secret, paymentKey, orderId, order.total);
    if (paid && DEAD.has(paid.status ?? "")) {
      await rollback();
      return fail(400, "PAYMENT_NOT_APPROVED", "결제가 승인되지 않았습니다.");
    }
    if (!paid || NOT_APPROVED.has(paid.status ?? "")) return fail(502, "UPSTREAM_UNAVAILABLE", "결제 승인 서버에 연결하지 못했습니다.");
  }

  // 승인 직후 한 번 더 — 토스가 돌려준 금액·주문번호가 서버 계산과 같은지
  if (paid.orderId !== orderId || paid.totalAmount !== order.total) {
    console.error("payment response mismatch:", orderId, paid.orderId, paid.totalAmount);
    return fail(502, "RESPONSE_MISMATCH", "승인 결과가 주문과 맞지 않습니다. 문의해 주세요.");
  }

  if (saved.utm !== ORDER_APPROVED && PAID.has(paid.status ?? "")) {
    const waiting = paid.status === "WAITING_FOR_DEPOSIT";
    const va = paid.virtualAccount;
    const goods = order.kind === "goods";
    const message = [
      waiting ? "[온라인 결제 · 가상계좌 입금 대기]" : "[온라인 결제 완료]",
      `상품: ${order.name}`,
      goods ? `규격: ${order.specLabel}` : "",
      goods ? `수량: ${order.qty}${SHOP_SPEC_INDEX.get(order.id)?.product.unit ?? "개"} (단가 ${won(order.unitPrice)}원)` : "",
      goods ? `상품 금액: ${won(order.goodsAmount)}원` : "",
      goods ? `배송비: ${order.shippingFee ? `${won(order.shippingFee)}원` : "무료"}` : "",
      `결제 금액: ${won(order.total)}원(부가세 포함)`,
      `${goods ? "받는 분" : "구매하신 분"}: ${saved.name} / ${saved.phone}`,
      saved.message, // 도안·배송지(주문서에 저장한 줄)
      `결제수단: ${paid.method ?? ""}`,
      `주문번호: ${orderId}`,
      waiting && va ? `가상계좌: ${bankName(va.bankCode ?? "")} ${va.accountNumber ?? ""} (입금기한 ${va.dueDate ?? ""})` : "",
      waiting
        ? "입금 확인은 토스페이먼츠 상점관리자에서 합니다."
        : goods
          ? "결제 확인일부터 5영업일 안에 로젠택배로 발송합니다."
          : "담당자가 연락해 회사 자료를 받고 설치·교육 일정을 정합니다.",
    ]
      .filter(Boolean)
      .join("\n");

    // 주문서를 '신규 신청'으로 올린다 — 먼저 올린 쪽만 알린다(새로 고침이 겹쳐도 한 번). 릴레이가 실패해도 신규로 남아 신청 감시기가 집는다.
    const { data: claimed, error: claimError } = await db
      .from("leads")
      .update({ utm: ORDER_APPROVED, status: "new", message })
      .eq("id", ledgerId)
      .in("utm", [ORDER_PENDING, ORDER_APPROVING])
      .select("id");
    if (claimError) console.error("ORDER NOT MARKED — 토스 상점관리자에서 확인:", orderId, claimError.message);
    if (claimError || claimed.length > 0) {
      const relayed = await relayToHermes({
        name: saved.name,
        contact: [saved.phone, saved.email].filter(Boolean).join(" / "),
        message,
        source: "public-id.co.kr 결제",
      });
      if (!relayed) console.error("ORDER NOT RELAYED — 관리자 화면 신규 신청에 남아 있음:", orderId, order.total);
    }
  }

  return Response.json({ ok: true, already, payment: publicView(paid, order) });
}
