import { clientIp, rateLimited } from "@/lib/rate-limit";
import { relayToHermes } from "@/lib/hermes-relay";
import { paymentsEnabled, productFromOrderId } from "@/lib/pay-products";
import { won } from "@/lib/os-lineup";

// 토스페이먼츠 결제 승인(서버) — 성공 주소(/os/pay/success)가 받은 paymentKey·orderId·amount를 여기로 보낸다.
// ① 주문번호 앞의 상품 id로 금액을 OS_PRICE에서 다시 계산해 보낸 금액과 다르면 토스를 부르기 전에 거절한다.
// ② 승인 호출은 시크릿 키(TOSS_SECRET_KEY, 서버 env 전용)로만. ③ 승인되면 문의폼과 같은 헤르메스 릴레이로 회사에 알린다.
// DB 테이블은 두지 않는다 — 결제 원장은 토스 상점관리자, 알림은 릴레이.

const TOSS_API = "https://api.tosspayments.com/v1/payments";
const RATE_MAX = 10;

const fail = (status: number, code: string, message: string) =>
  Response.json({ ok: false, code, message }, { status });

const clip = (v: unknown, max: number) => (typeof v === "string" ? v.slice(0, max).trim() : "");

type TossPayment = {
  status?: string;
  orderId?: string;
  orderName?: string;
  method?: string;
  totalAmount?: number;
  approvedAt?: string;
  paymentKey?: string;
  metadata?: Record<string, unknown> | null;
  receipt?: { url?: string };
  virtualAccount?: { bankCode?: string; accountNumber?: string; dueDate?: string; customerName?: string };
  card?: { company?: string };
};

const authHeader = (secret: string) => "Basic " + Buffer.from(`${secret}:`).toString("base64");

/** 화면에 돌려줄 값만 추린다 */
function publicView(p: TossPayment) {
  return {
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

  const product = productFromOrderId(orderId);
  if (!product || !/^[A-Za-z0-9_-]{1,200}$/.test(paymentKey)) {
    return fail(400, "INVALID_ORDER", "주문 정보가 올바르지 않습니다.");
  }
  // 금액 검증 — 승인 호출 전에. 토스에는 서버가 계산한 금액만 보낸다.
  if (!Number.isInteger(amount) || amount !== product.amount) {
    console.error("payment amount mismatch:", orderId, amount, product.amount);
    return fail(400, "AMOUNT_MISMATCH", "결제 금액이 상품 가격과 달라 승인하지 않았습니다.");
  }

  let res: Response;
  try {
    res = await fetch(`${TOSS_API}/confirm`, {
      method: "POST",
      headers: { Authorization: authHeader(secret), "Content-Type": "application/json" },
      body: JSON.stringify({ paymentKey, orderId, amount: product.amount }),
      signal: AbortSignal.timeout(15_000),
    });
  } catch (err) {
    console.error("toss confirm request failed:", err);
    return fail(502, "UPSTREAM_UNAVAILABLE", "결제 승인 서버에 연결하지 못했습니다. 잠시 뒤 이 화면을 새로 고쳐 주세요.");
  }

  const body = (await res.json().catch(() => ({}))) as TossPayment & { code?: string; message?: string };

  if (!res.ok) {
    // 새로 고침 등으로 이미 승인된 주문이면 조회해 보여 준다(알림은 다시 보내지 않는다).
    if (body.code === "ALREADY_PROCESSED_PAYMENT") {
      try {
        const g = await fetch(`${TOSS_API}/${encodeURIComponent(paymentKey)}`, {
          headers: { Authorization: authHeader(secret) },
          signal: AbortSignal.timeout(10_000),
        });
        const p = (await g.json()) as TossPayment;
        if (g.ok && p.orderId === orderId && p.totalAmount === product.amount) {
          return Response.json({ ok: true, already: true, payment: publicView(p) });
        }
      } catch (err) {
        console.error("toss lookup failed:", err);
      }
    }
    return fail(res.status >= 500 ? 502 : 400, body.code ?? "TOSS_ERROR", body.message ?? "결제 승인에 실패했습니다.");
  }

  // 승인 직후 한 번 더 — 토스가 돌려준 금액·주문번호가 서버 계산과 같은지
  if (body.orderId !== orderId || body.totalAmount !== product.amount) {
    console.error("payment response mismatch:", orderId, body.orderId, body.totalAmount);
    return fail(502, "RESPONSE_MISMATCH", "승인 결과가 주문과 맞지 않습니다. 문의해 주세요.");
  }

  const md = body.metadata ?? {};
  const buyer = {
    name: clip(md.buyerName, 50),
    email: clip(md.buyerEmail, 100),
    phone: clip(md.buyerPhone, 30),
  };
  const waiting = body.status === "WAITING_FOR_DEPOSIT";
  const va = body.virtualAccount;
  await relayToHermes({
    name: buyer.name || "(이름 없음)",
    contact: [buyer.phone, buyer.email].filter(Boolean).join(" / "),
    message: [
      waiting ? "[온라인 결제 · 가상계좌 입금 대기]" : "[온라인 결제 완료]",
      `상품: ${product.name}`,
      `금액: ${won(product.amount)}원(부가세 포함)`,
      `결제수단: ${body.method ?? ""}`,
      `주문번호: ${orderId}`,
      waiting && va ? `가상계좌: ${va.bankCode ?? ""} ${va.accountNumber ?? ""} (입금기한 ${va.dueDate ?? ""})` : "",
      waiting ? "입금 확인은 토스페이먼츠 상점관리자에서 합니다." : "담당자가 연락해 회사 자료를 받고 설치·교육 일정을 정합니다.",
    ]
      .filter(Boolean)
      .join("\n"),
    source: "public-id.co.kr 결제",
  });

  return Response.json({ ok: true, already: false, payment: publicView(body) });
}
