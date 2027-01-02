"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { ANONYMOUS, loadTossPayments, type TossPaymentsWidgets } from "@tosspayments/tosspayments-sdk";
import { PAY_PRODUCT_LIST, PAY_PRODUCTS, missingBuyerFields, newOrderId, priceOrder, type PayProductId } from "@/lib/pay-products";
import { saveOrder } from "@/lib/save-order";
import { won } from "@/lib/os-lineup";
import { site } from "@/lib/site";

// /os/pay — 토스페이먼츠 결제위젯(SDK v2, 주문서형). 비회원 결제(ANONYMOUS)라 로그인이 없다.
// 금액은 PAY_PRODUCTS(= OS_PRICE)에서만 읽고, 서버(/api/payments/confirm)가 승인 전에 같은 값으로 다시 맞춘다.

const FIELD =
  "border-line-input text-ink focus:border-teal-700 focus:ring-teal-700/20 mt-2 block h-12 w-full rounded-xl border bg-white px-4 text-[16px] outline-none focus:ring-2";
const LABEL = "text-ink text-sm font-semibold";
const LINK = "text-teal-700 underline underline-offset-2";

export default function PayClient({ clientKey, initial }: { clientKey: string; initial: PayProductId }) {
  const [productId, setProductId] = useState<PayProductId>(initial);
  const product = PAY_PRODUCTS[productId];

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [agreed, setAgreed] = useState(false);

  const widgetsRef = useRef<TossPaymentsWidgets | null>(null);
  const started = useRef(false);
  const initialAmount = useRef(product.amount);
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

  // 상품을 바꾸면 위젯 금액도 같이 바꾼다
  useEffect(() => {
    if (ready) void widgetsRef.current?.setAmount({ currency: "KRW", value: product.amount });
  }, [ready, product.amount]);

  const phoneDigits = phone.replace(/\D/g, "");
  const buyer = { name, phone, email, zip: "", addr: "", addr2: "", design: "" };
  const order = priceOrder(productId, 1);
  const missing = order ? missingBuyerFields(buyer, order) : [];
  const valid = missing.length === 0;
  const canPay = ready && valid && agreed && !busy;

  async function pay() {
    const widgets = widgetsRef.current;
    if (!widgets || !canPay) return;
    setBusy(true);
    setError("");
    try {
      await widgets.setAmount({ currency: "KRW", value: product.amount });
      const orderId = newOrderId(product.id);
      await saveOrder(orderId, buyer);
      await widgets.requestPayment({
        orderId,
        orderName: product.name,
        successUrl: `${window.location.origin}/os/pay/success`,
        failUrl: `${window.location.origin}/os/pay/fail`,
        customerName: name.trim(),
        customerEmail: email.trim(),
        customerMobilePhone: phoneDigits,
      });
    } catch (e) {
      const err = e as { code?: string; message?: string };
      // 구매자가 결제창을 닫은 경우는 오류가 아니다
      if (err.code !== "USER_CANCEL") setError(err.message || "결제를 시작하지 못했습니다. 잠시 뒤 다시 시도해 주세요.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
      <section aria-labelledby="pay-product" className="lg:col-span-5">
        <h2 id="pay-product" className="text-ink text-lg font-bold">
          상품
        </h2>
        <fieldset className="mt-4">
          <legend className="sr-only">결제할 상품 고르기</legend>
          <div className="space-y-2">
            {PAY_PRODUCT_LIST.map((p) => (
              <label
                key={p.id}
                className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border bg-white px-4 py-3 transition ${
                  p.id === productId ? "border-teal-700 ring-1 ring-teal-700" : "border-line hover:border-teal-700"
                }`}
              >
                <input
                  type="radio"
                  name="product"
                  value={p.id}
                  checked={p.id === productId}
                  onChange={() => setProductId(p.id)}
                  className="h-4 w-4 accent-teal-700"
                />
                <span className="text-ink break-keep text-[15px] font-semibold">{p.name}</span>
                <span className="text-ink ml-auto whitespace-nowrap text-[15px] font-bold">{won(p.amount)}원</span>
              </label>
            ))}
          </div>
        </fieldset>

        <div className="border-line mt-8 overflow-hidden rounded-2xl border bg-white">
          <Image
            src={product.image.src}
            alt={product.image.alt}
            width={product.image.w}
            height={product.image.h}
            sizes="(min-width: 1024px) 40vw, 100vw"
            className="h-auto w-full"
            priority
          />
        </div>
        <h3 className="text-ink mt-6 break-keep text-xl font-extrabold tracking-[-0.02em]">{product.name}</h3>
        <p className="text-ink mt-2 flex flex-wrap items-baseline gap-x-2 text-3xl font-extrabold tracking-[-0.02em]">
          {won(product.amount)}원
          <span className="text-ink-soft text-sm font-normal tracking-normal">부가세 포함</span>
        </p>
        <p className="text-ink-soft mt-3 break-keep text-[15px] leading-relaxed">{product.summary}</p>
        {product.items.length > 0 && (
          <ul className="mt-4">
            {product.items.map((x) => (
              <li key={x} className="border-line text-ink break-keep border-t py-2.5 text-[15px]">
                {x}
              </li>
            ))}
          </ul>
        )}
        <p className="text-ink-soft mt-4 break-keep text-sm leading-relaxed">
          결제가 확인되면 담당자가 연락해 회사 자료를 받고 설치·교육 일정을 정합니다. 이용 기간은 설치를 마친 날부터 1년이며, 2년차부터는 연 이용료를 내면 이어서 씁니다.
        </p>
      </section>

      <section aria-labelledby="pay-form" className="lg:col-span-7">
        <h2 id="pay-form" className="text-ink text-lg font-bold">
          구매하시는 분
        </h2>
        <p className="text-ink-soft mt-2 text-sm">로그인 없이 결제할 수 있습니다. 결제 확인과 설치 일정 안내에만 씁니다.</p>

        <div className="mt-6 grid gap-5 sm:grid-cols-2">
          <div>
            <label htmlFor="buyer-name" className={LABEL}>
              이름 또는 회사명
            </label>
            <input id="buyer-name" className={FIELD} autoComplete="name" value={name} onChange={(e) => setName(e.target.value)} />
          </div>
          <div>
            <label htmlFor="buyer-phone" className={LABEL}>
              연락처
            </label>
            <input
              id="buyer-phone"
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
            <label htmlFor="buyer-email" className={LABEL}>
              이메일
            </label>
            <input
              id="buyer-email"
              className={FIELD}
              type="email"
              inputMode="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
          </div>
        </div>

        <h2 className="text-ink mt-12 text-lg font-bold">결제 수단</h2>
        <div id="payment-method" className="mt-3 min-h-24" />
        <div id="agreement" />
        {!ready && !error && <p className="text-ink-soft text-sm">결제 화면을 불러오는 중입니다.</p>}

        <div className="border-line bg-cloud/50 mt-8 rounded-2xl border p-5">
          <label className="flex cursor-pointer items-start gap-3">
            <input
              type="checkbox"
              checked={agreed}
              onChange={(e) => setAgreed(e.target.checked)}
              className="mt-1 h-5 w-5 shrink-0 accent-teal-700"
            />
            <span className="text-ink break-keep text-[15px] leading-relaxed">
              <Link href="/terms" target="_blank" className={LINK}>
                이용약관
              </Link>
              , 청약철회·{" "}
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
            결제일부터 7일 안이고 설치 작업을 시작하기 전이면 전액 환불합니다. 설치와 교육을 마친 뒤에는 회사에 맞춰 만든 서비스라 청약철회가 제한됩니다. 자세한 내용은 환불 규정을 확인해 주세요.
          </p>
        </div>

        <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          <button
            type="button"
            onClick={pay}
            disabled={!canPay}
            className="bg-teal-700 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-110 disabled:cursor-not-allowed disabled:opacity-45"
          >
            {busy ? "결제창을 여는 중" : `${won(product.amount)}원 결제하기`}
          </button>
          {!valid && <p className="text-ink-soft text-sm">확인해 주세요: {missing.join(", ")}</p>}
          {valid && !agreed && <p className="text-ink-soft text-sm">약관 동의에 체크해 주세요.</p>}
        </div>
        {error && (
          <p role="alert" className="mt-4 break-keep text-sm text-danger-deep">
            {error}
          </p>
        )}
        <p className="text-ink-soft mt-6 text-sm">
          결제 문의 {site.tel} · {site.email}
        </p>
      </section>
    </div>
  );
}
