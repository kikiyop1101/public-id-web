"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ANONYMOUS, loadTossPayments, type TossPaymentsWidgets } from "@tosspayments/tosspayments-sdk";
import { FREE_SHIPPING_FROM, MAX_QTY, SHIPPING_FEE, newOrderId, priceOrder } from "@/lib/pay-products";
import type { ShopProduct } from "@/lib/shop-catalog";
import { won } from "@/lib/os-lineup";
import { site } from "@/lib/site";

// /shop/order — 실물 상품 주문서(토스 결제위젯, 비회원). 금액은 priceOrder()에서만 읽고,
// 서버(/api/payments/confirm)가 주문번호의 규격·수량으로 같은 함수를 불러 승인 전에 다시 맞춘다.

const FIELD =
  "border-line-input text-ink focus:border-teal-700 focus:ring-teal-700/20 mt-2 block h-12 w-full rounded-xl border bg-white px-4 text-[16px] outline-none focus:ring-2";
const LABEL = "text-ink text-sm font-semibold";
const LINK = "text-teal-700 underline underline-offset-2";
const STEP =
  "border-line-input text-ink hover:border-teal-700 inline-flex h-12 w-12 items-center justify-center rounded-full border bg-white text-xl leading-none disabled:cursor-not-allowed disabled:opacity-40";

export default function ShopOrderClient({ clientKey, product, initialSpec }: { clientKey: string; product: ShopProduct; initialSpec: string }) {
  const [specId, setSpecId] = useState(initialSpec);
  const [design, setDesign] = useState(product.designs?.[0] ?? "");
  const [qtyText, setQtyText] = useState("1");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [zip, setZip] = useState("");
  const [addr, setAddr] = useState("");
  const [addr2, setAddr2] = useState("");
  const [agreed, setAgreed] = useState(false);

  const qty = /^\d{1,2}$/.test(qtyText) ? Number(qtyText) : 0;
  const order = priceOrder(specId, qty);
  const unit = product.unit ?? "개";

  const widgetsRef = useRef<TossPaymentsWidgets | null>(null);
  const started = useRef(false);
  const initialAmount = useRef(priceOrder(initialSpec, 1)?.total ?? 0);
  const [ready, setReady] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  // 위젯은 한 번만 띄운다(개발 모드의 이중 실행도 막는다)
  useEffect(() => {
    if (started.current) return;
    started.current = true;
    (async () => {
      try {
        const toss = await loadTossPayments(clientKey);
        const widgets = toss.widgets({ customerKey: ANONYMOUS });
        await widgets.setAmount({ currency: "KRW", value: initialAmount.current });
        await Promise.all([
          widgets.renderPaymentMethods({ selector: "#payment-method", variantKey: "DEFAULT" }),
          widgets.renderAgreement({ selector: "#agreement", variantKey: "AGREEMENT" }),
        ]);
        widgetsRef.current = widgets;
        setReady(true);
      } catch (e) {
        console.error(e);
        setError("결제 화면을 불러오지 못했습니다. 새로 고침하거나 전화로 문의해 주세요.");
      }
    })();
  }, [clientKey]);

  // 규격·수량이 바뀌면 위젯 금액도 같이 바꾼다
  const total = order?.total ?? 0;
  useEffect(() => {
    if (ready && total > 0) void widgetsRef.current?.setAmount({ currency: "KRW", value: total });
  }, [ready, total]);

  const phoneDigits = phone.replace(/\D/g, "");
  const valid =
    name.trim().length >= 2 &&
    /^\d{9,11}$/.test(phoneDigits) &&
    (email.trim() === "" || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) &&
    /^\d{5}$/.test(zip.trim()) &&
    addr.trim().length >= 4;
  const canPay = ready && !!order && valid && agreed && !busy;

  const setQty = (n: number) => setQtyText(String(Math.min(MAX_QTY, Math.max(1, n))));

  async function pay() {
    const widgets = widgetsRef.current;
    if (!widgets || !canPay || !order) return;
    setBusy(true);
    setError("");
    try {
      await widgets.setAmount({ currency: "KRW", value: order.total });
      // 상품 줄 + 배송비 줄(있을 때) — 합이 결제 금액과 같다
      const escrowProducts = [
        { id: order.id, name: `${order.name} ${order.specLabel}`, code: order.id, unitPrice: order.unitPrice, quantity: order.qty },
        ...(order.shippingFee ? [{ id: "shipping", name: "배송비", code: "shipping", unitPrice: order.shippingFee, quantity: 1 }] : []),
      ];
      await widgets.requestPayment({
        orderId: newOrderId(order.id, order.qty),
        orderName: `${order.name} ${order.specLabel} ${order.qty}${unit}`,
        successUrl: `${window.location.origin}/shop/success`,
        failUrl: `${window.location.origin}/shop/fail`,
        customerName: name.trim(),
        customerEmail: email.trim() || undefined,
        customerMobilePhone: phoneDigits,
        // 배송하는 상품이라 계좌이체·가상계좌는 에스크로(구매안전서비스)로만 받는다(전자상거래법 제24조 제2항). 카드는 해당 없음.
        // 인자 = 토스 결제위젯 SDK v2 requestPayment의 transfer·virtualAccount .useEscrow/.escrowProducts (docs.tosspayments.com/sdk/v2/js/payment-widget)
        transfer: { useEscrow: true, escrowProducts },
        virtualAccount: { useEscrow: true, escrowProducts },
        // metadata는 토스 규칙상 최대 5칸이라 배송지는 한 칸(shipTo)으로 합친다.
        // 승인 결과(서버)에 그대로 실려 와 회사 알림에 쓰인다 — 상품·규격·수량·금액은 주문번호에서 서버가 다시 만든다
        metadata: Object.fromEntries(
          Object.entries({
            buyerName: name.trim(),
            buyerEmail: email.trim(),
            buyerPhone: phoneDigits,
            shipTo: `(${zip.trim()}) ${addr.trim()} ${addr2.trim()}`.trim(),
            design,
          }).filter(([, v]) => v),
        ),
      });
    } catch (e) {
      const err = e as { code?: string; message?: string };
      if (err.code !== "USER_CANCEL") setError(err.message || "결제를 시작하지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <section aria-labelledby="shop-product" className="lg:col-span-5">
        <h2 id="shop-product" className="sr-only">
          상품
        </h2>
        <div className="border-line overflow-hidden rounded-2xl border bg-white">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            width={product.image.w}
            height={product.image.h}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className={`aspect-[4/3] w-full ${product.image.contain ? "object-contain p-6" : "object-cover"}`}
            priority
          />
        </div>
        <p className="text-ink-soft mt-6 break-keep text-[15px] leading-relaxed">{product.summary}</p>
        {product.note && <p className="text-ink-soft mt-2 break-keep text-sm leading-relaxed">{product.note}</p>}

        <fieldset className="mt-8">
          <legend className="text-ink text-lg font-bold">규격</legend>
          <div className="mt-3 space-y-2">
            {product.specs.map((s) => (
              <label
                key={s.id}
                className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3 transition ${
                  s.id === specId ? "border-teal-700 ring-1 ring-teal-700" : "border-line hover:border-teal-700"
                }`}
              >
                <input type="radio" name="spec" value={s.id} checked={s.id === specId} onChange={() => setSpecId(s.id)} className="h-4 w-4 accent-teal-700" />
                <span className="text-ink break-keep text-[15px] font-semibold">{s.label}</span>
                <span className="text-ink ml-auto whitespace-nowrap text-[15px] font-bold">{won(s.price)}원</span>
              </label>
            ))}
          </div>
        </fieldset>

        {product.designs && (
          <div className="mt-6">
            <label htmlFor="shop-design" className="text-ink text-lg font-bold">
              도안
            </label>
            <select id="shop-design" value={design} onChange={(e) => setDesign(e.target.value)} className={FIELD}>
              {product.designs.map((d) => (
                <option key={d} value={d}>
                  {d}
                </option>
              ))}
            </select>
          </div>
        )}

        <div className="mt-6">
          <label htmlFor="shop-qty" className="text-ink text-lg font-bold">
            수량{unit === "㎡" ? "(㎡)" : ""}
          </label>
          <div className="mt-3 flex items-center gap-3">
            <button type="button" aria-label="수량 줄이기" className={STEP} onClick={() => setQty(qty - 1)} disabled={qty <= 1}>
              −
            </button>
            <input
              id="shop-qty"
              className="border-line-input text-ink focus:border-teal-700 focus:ring-teal-700/20 h-12 w-20 rounded-xl border bg-white text-center text-[16px] outline-none focus:ring-2"
              inputMode="numeric"
              value={qtyText}
              onChange={(e) => setQtyText(e.target.value.replace(/\D/g, "").slice(0, 2))}
              onBlur={() => setQty(qty || 1)}
            />
            <button type="button" aria-label="수량 늘리기" className={STEP} onClick={() => setQty(qty + 1)} disabled={qty >= MAX_QTY}>
              +
            </button>
          </div>
          <p className="text-ink-soft mt-2 text-sm">한 번에 1~{MAX_QTY}까지 주문할 수 있습니다. 더 필요하시면 나눠서 주문하거나 견적 문의로 알려 주세요.</p>
        </div>
      </section>

      <section aria-labelledby="shop-form" className="lg:col-span-7">
        <h2 id="shop-form" className="text-ink text-lg font-bold">
          받으시는 분
        </h2>
        <p className="text-ink-soft mt-2 text-sm">로그인 없이 결제할 수 있습니다. 결제 확인과 배송에만 씁니다.</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="ship-name" className={LABEL}>
              받는 분
            </label>
            <input id="ship-name" className={FIELD} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="ship-phone" className={LABEL}>
              연락처
            </label>
            <input
              id="ship-phone"
              className={FIELD}
              type="tel"
              inputMode="tel"
              autoComplete="tel"
              placeholder="01012345678"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ship-email" className={LABEL}>
              이메일(선택)
            </label>
            <input id="ship-email" className={FIELD} type="email" inputMode="email" autoComplete="email" value={email} onChange={(e) => setEmail(e.target.value)} />
          </div>
          <div>
            <label htmlFor="ship-zip" className={LABEL}>
              우편번호
            </label>
            <input
              id="ship-zip"
              className={FIELD}
              inputMode="numeric"
              autoComplete="postal-code"
              placeholder="5자리"
              value={zip}
              onChange={(e) => setZip(e.target.value.replace(/\D/g, "").slice(0, 5))}
            />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ship-addr" className={LABEL}>
              주소
            </label>
            <input id="ship-addr" className={FIELD} autoComplete="street-address" value={addr} onChange={(e) => setAddr(e.target.value)} />
          </div>
          <div className="sm:col-span-2">
            <label htmlFor="ship-addr2" className={LABEL}>
              상세 주소(선택)
            </label>
            <input id="ship-addr2" className={FIELD} autoComplete="address-line2" value={addr2} onChange={(e) => setAddr2(e.target.value)} />
          </div>
        </div>

        <h2 className="text-ink mt-12 text-lg font-bold">결제 금액</h2>
        <dl className="border-line mt-3 border-t text-[15px]">
          <div className="border-line flex justify-between gap-4 border-b py-3">
            <dt className="text-ink-soft">
              {product.name} {order?.specLabel} × {order?.qty ?? "-"}
              {unit === "㎡" ? "" : unit}
            </dt>
            <dd className="text-ink whitespace-nowrap font-medium" data-testid="goods-amount">
              {order ? `${won(order.goodsAmount)}원` : "수량을 확인해 주세요"}
            </dd>
          </div>
          <div className="border-line flex justify-between gap-4 border-b py-3">
            <dt className="text-ink-soft">
              배송비<span className="ml-2 text-sm">({won(FREE_SHIPPING_FROM)}원 이상 무료)</span>
            </dt>
            <dd className="text-ink whitespace-nowrap font-medium" data-testid="shipping-fee">
              {order ? (order.shippingFee ? `${won(order.shippingFee)}원` : "무료") : "-"}
            </dd>
          </div>
          <div className="flex items-baseline justify-between gap-4 py-4">
            <dt className="text-ink font-bold">합계(부가세 포함)</dt>
            <dd className="text-ink text-2xl font-extrabold tracking-[-0.02em]" data-testid="total-amount">
              {order ? `${won(order.total)}원` : "-"}
            </dd>
          </div>
        </dl>
        <p className="text-ink-soft break-keep text-sm leading-relaxed">
          기본 배송비 {won(SHIPPING_FEE)}원. 주문을 확인한 뒤 제작해 결제 확인일부터 5영업일 안에 로젠택배로 보냅니다. 현장 시공비는 들어 있지 않습니다.
        </p>

        <h2 className="text-ink mt-12 text-lg font-bold">결제 수단</h2>
        <p className="text-ink-soft mt-2 break-keep text-sm leading-relaxed">계좌이체·가상계좌는 구매안전서비스(에스크로)로 결제됩니다.</p>
        <div id="payment-method" className="mt-3 min-h-24" />
        <div id="agreement" />
        {!ready && !error && <p className="text-ink-soft text-sm">결제 화면을 불러오는 중입니다.</p>}

        <div className="border-line bg-cloud/50 mt-8 rounded-2xl border p-5">
          <label className="flex cursor-pointer items-start gap-3">
            <input type="checkbox" checked={agreed} onChange={(e) => setAgreed(e.target.checked)} className="mt-1 h-5 w-5 shrink-0 accent-teal-700" />
            <span className="text-ink break-keep text-[15px] leading-relaxed">
              <Link href="/terms" target="_blank" className={LINK}>
                이용약관
              </Link>
              , 교환·반품·{" "}
              <Link href="/terms#refund" target="_blank" className={LINK}>
                환불 규정
              </Link>
              , 그리고{" "}
              <Link href="/privacy" target="_blank" className={LINK}>
                개인정보처리방침
              </Link>
              을 확인했고 동의합니다.
            </span>
          </label>
          <p className="text-ink-soft mt-3 break-keep pl-8 text-sm leading-relaxed">
            제작을 시작하기 전에는 언제든지 주문을 취소할 수 있고 결제 금액 전액을 환불합니다. 상품을 받은 날부터 7일 안에 교환·반품을 신청할 수 있으며, 마음이 바뀐 경우 반품
            배송비 5,000원, 교환 배송비 10,000원은 구매하시는 분이 부담합니다. 이형지를 떼거나 부착해 상품의 가치가 크게 줄어든 경우에는 교환·반품이 제한됩니다.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={pay}
            disabled={!canPay}
            className="bg-teal-700 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {busy ? "결제창을 여는 중" : order ? `${won(order.total)}원 결제하기` : "수량을 확인해 주세요"}
          </button>
          {!valid && <p className="text-ink-soft text-sm">받는 분, 연락처, 우편번호, 주소를 알맞게 적어 주세요.</p>}
          {valid && !agreed && <p className="text-ink-soft text-sm">약관 동의에 체크해 주세요.</p>}
        </div>
        {error && (
          <p role="alert" className="text-danger-deep mt-4 break-keep text-sm">
            {error}
          </p>
        )}
        <p className="text-ink-soft mt-6 text-sm">
          주문·결제 문의 {site.tel} · {site.email}
        </p>
      </section>
    </div>
  );
}
