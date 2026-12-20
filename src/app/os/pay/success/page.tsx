import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import Container from "@/components/Container";
import PaySuccessClient from "@/components/PaySuccessClient";
import { paymentsEnabled } from "@/lib/pay-products";

export async function generateMetadata(): Promise<Metadata> {
  if (!paymentsEnabled()) notFound();
  return pageMeta({
    title: "결제 결과",
    description: "우리회사OS 결제 승인 결과를 확인합니다.",
    path: "/os/pay/success",
    robots: { index: false, follow: false },
  });
}

// 토스가 결제 인증 뒤 보내는 주소 — ?paymentKey&orderId&amount. 승인은 서버(/api/payments/confirm)가 한다.
export default async function PaySuccessPage({
  searchParams,
}: {
  searchParams: Promise<{ paymentKey?: string | string[]; orderId?: string | string[]; amount?: string | string[] }>;
}) {
  if (!paymentsEnabled()) notFound();
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";
  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <PaySuccessClient paymentKey={one(sp.paymentKey)} orderId={one(sp.orderId)} amount={one(sp.amount)} />
        </div>
      </Container>
    </section>
  );
}
