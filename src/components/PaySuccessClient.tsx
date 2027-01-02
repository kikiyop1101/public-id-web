"use client";

import { useEffect, useRef, useState } from "react";
import Link from "@/components/Link";
import { won } from "@/lib/os-lineup";
import { site } from "@/lib/site";
import { bankName, statusKo } from "@/lib/bank-codes";

// 결제 인증 뒤 도착하는 화면 — 쿼리의 paymentKey·orderId·amount를 서버 승인(/api/payments/confirm)에 넘기고,
// 서버가 확인해 준 결과(status·금액·주문번호)만 보여 준다. 쿼리 값을 그대로 믿고 '완료'라고 쓰지 않는다.

type Payment = {
  order: { kind: "os" | "goods"; name: string; specLabel: string; qty: number; goodsAmount: number; shippingFee: number; total: number };
  status: string;
  orderId: string;
  orderName: string;
  method: string;
  totalAmount: number;
  approvedAt: string;
  receiptUrl: string;
  virtualAccount: { bankCode: string; accountNumber: string; dueDate: string } | null;
};
type State =
  | { kind: "loading" }
  | { kind: "ok"; payment: Payment }
  // unknown = 서버·연결이 끊겨 승인 여부를 모른다(이미 빠져나갔을 수 있다) — 다시 결제가 아니라 다시 확인으로 이끈다
  | { kind: "error"; message: string; code?: string; unknown?: boolean };

const fmtDate = (iso: string) => {
  const d = new Date(iso);
  return Number.isNaN(d.getTime()) ? iso : d.toLocaleString("ko-KR", { dateStyle: "long", timeStyle: "short" });
};

export default function PaySuccessClient({
  paymentKey,
  orderId,
  amount: amountRaw,
  from = "os",
}: {
  paymentKey: string;
  orderId: string;
  amount: string;
  /** 어느 결제 화면에서 왔나 — 다시 시도·돌아가기 링크가 갈 곳 */
  from?: "os" | "shop";
}) {
  const retryHref = from === "shop" ? "/shop" : "/os/pay";
  const [state, setState] = useState<State>({ kind: "loading" });
  const started = useRef(false);
  const missing = !paymentKey || !orderId || !amountRaw || !Number.isFinite(Number(amountRaw));

  useEffect(() => {
    if (started.current) return;
    started.current = true;
    if (missing) return;
    const amount = Number(amountRaw);
    fetch("/api/payments/confirm", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ paymentKey, orderId, amount }),
    })
      .then(async (r) => {
        const j = (await r.json().catch(() => ({}))) as { ok?: boolean; payment?: Payment; message?: string; code?: string };
        if (r.ok && j.ok && j.payment) setState({ kind: "ok", payment: j.payment });
        else setState({ kind: "error", message: j.message || "결제 승인에 실패했습니다.", code: j.code, unknown: r.status >= 500 || r.status === 429 });
      })
      .catch(() => setState({ kind: "error", message: "결제 승인 결과를 받지 못했습니다. 인터넷 연결을 확인해 주세요.", unknown: true }));
  }, [missing, paymentKey, orderId, amountRaw]);

  const view: State = missing
    ? { kind: "error", message: "결제 정보가 없습니다. 결제 화면에서 다시 시작해 주세요." }
    : state;

  if (view.kind === "loading") {
    return (
      <div role="status">
        <h1 className="text-ink text-3xl font-extrabold tracking-[-0.025em] sm:text-4xl">결제를 확인하고 있습니다</h1>
        <p className="text-ink-soft mt-4 text-[15px]">창을 닫지 말고 잠시만 기다려 주세요.</p>
      </div>
    );
  }

  if (view.kind === "error") {
    return (
      <div>
        <h1 className="text-ink break-keep text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-4xl">
          {view.unknown ? "결제 결과를 아직 확인하지 못했습니다" : "결제를 승인하지 못했습니다"}
        </h1>
        <p role="alert" className="text-ink-soft mt-4 break-keep text-[15px] leading-relaxed">
          {view.message}
          {view.unknown && " 이미 결제됐을 수 있으니 다시 결제하지 말고 아래 단추로 먼저 확인해 주세요."}
        </p>
        {view.code && <p className="text-ink-soft mt-2 text-sm">오류 코드 {view.code}</p>}
        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {view.unknown ? (
            <button
              type="button"
              onClick={() => window.location.reload()}
              className="bg-teal-700 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-110"
            >
              결제 결과 다시 확인하기
            </button>
          ) : (
            <Link
              href={retryHref}
              className="bg-teal-700 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-110"
            >
              {from === "shop" ? "상품 화면으로" : "결제 화면으로"}
            </Link>
          )}
        </div>
        <p className="text-ink-soft mt-8 break-keep text-sm leading-relaxed">
          결제 금액이 빠져나간 것 같다면 전화 {site.tel} 또는 메일 {site.email}로 주문번호와 함께 알려 주세요.
        </p>
      </div>
    );
  }

  const p = view.payment;
  const waiting = p.status === "WAITING_FOR_DEPOSIT";
  const done = p.status === "DONE";
  const goods = p.order.kind === "goods";
  const rows: [string, string][] = [
    ["상품", goods ? `${p.order.name} ${p.order.specLabel}` : p.orderName],
    ...(goods
      ? ([
          ["수량", String(p.order.qty)],
          ["상품 금액", `${won(p.order.goodsAmount)}원`],
          ["배송비", p.order.shippingFee ? `${won(p.order.shippingFee)}원` : "무료"],
        ] as [string, string][])
      : []),
    ["결제 금액", `${won(p.totalAmount)}원(부가세 포함)`],
    ["결제 수단", p.method],
    ["주문번호", p.orderId],
    ["결제 상태", statusKo(p.status)],
    ...(p.approvedAt ? ([["승인 시각", fmtDate(p.approvedAt)]] as [string, string][]) : []),
    ...(p.virtualAccount
      ? ([
          ["입금 계좌", `${p.virtualAccount.accountNumber} (${bankName(p.virtualAccount.bankCode)})`],
          ["입금 기한", fmtDate(p.virtualAccount.dueDate)],
        ] as [string, string][])
      : []),
  ];

  return (
    <div>
      <h1 className="text-ink break-keep text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-4xl">
        {done ? "결제가 완료되었습니다" : waiting ? "입금을 기다리고 있습니다" : "결제 상태를 확인해 주세요"}
      </h1>
      {(done || waiting) && (
        <p className="text-ink-soft mt-4 break-keep text-[15px] leading-relaxed">
          {waiting
            ? `가상계좌로 입금하시면 결제가 끝납니다. 입금 기한 안에 입금해 주시고, 입금 뒤 확인이 필요하면 전화 ${site.tel}로 알려 주세요.`
            : goods
              ? "주문을 확인한 뒤 제작해, 결제 확인일부터 5영업일 안에 로젠택배로 보냅니다. 수량이나 규격 때문에 더 걸리면 미리 연락드립니다."
              : "담당자가 연락해 회사 자료를 받고 설치·교육 일정을 정합니다. 이용 기간은 설치를 마친 날부터 1년입니다."}
        </p>
      )}
      <dl className="border-line mt-8 border-t">
        {rows.map(([k, v]) => (
          <div key={k} className="border-line grid grid-cols-[6.5rem_1fr] gap-x-4 border-b py-3 text-[15px] sm:grid-cols-[8rem_1fr]">
            <dt className="text-ink-soft">{k}</dt>
            <dd className="text-ink break-all font-medium" data-testid={`pay-${k}`}>
              {v}
            </dd>
          </div>
        ))}
      </dl>
      <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
        {p.receiptUrl && (
          <a
            href={p.receiptUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-teal-700 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-110"
          >
            매출전표 보기
          </a>
        )}
        <Link href={goods || from === "shop" ? "/shop" : "/os"} className="text-ink hover:text-teal-700 text-[15px] font-semibold underline underline-offset-4">
          {goods || from === "shop" ? "상품 화면으로 돌아가기" : "우리회사OS로 돌아가기"}
        </Link>
      </div>
      <p className="text-ink-soft mt-8 break-keep text-sm leading-relaxed">
        취소·환불은{" "}
        <Link href="/terms#refund" className="text-teal-700 underline underline-offset-2">
          환불 규정
        </Link>
        대로 처리합니다. 문의 {site.tel} · {site.email}
      </p>
    </div>
  );
}
