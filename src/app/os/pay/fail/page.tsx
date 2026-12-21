import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import Container from "@/components/Container";
import { paymentsEnabled, orderFromOrderId } from "@/lib/pay-products";
import { site } from "@/lib/site";

export async function generateMetadata(): Promise<Metadata> {
  if (!paymentsEnabled()) notFound();
  return pageMeta({
    title: "결제 실패",
    description: "우리회사OS 결제가 끝나지 않았습니다. 다시 시도하거나 문의해 주세요.",
    path: "/os/pay/fail",
    robots: { index: false, follow: false },
  });
}

const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) ?? "";

// 토스가 결제 인증에 실패했거나 구매자가 취소했을 때 보내는 주소 — ?code&message&orderId. 승인(confirm)은 부르지 않는다.
export default async function PayFailPage({
  searchParams,
}: {
  searchParams: Promise<{ code?: string | string[]; message?: string | string[]; orderId?: string | string[] }>;
}) {
  if (!paymentsEnabled()) notFound();
  const sp = await searchParams;
  const code = one(sp.code);
  const message = one(sp.message).slice(0, 200);
  const order = orderFromOrderId(one(sp.orderId));
  const canceled = code === "PAY_PROCESS_CANCELED";

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div className="mx-auto max-w-2xl">
          <h1 className="text-ink break-keep text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-4xl">
            {canceled ? "결제를 취소하셨습니다" : "결제가 끝나지 않았습니다"}
          </h1>
          <p className="text-ink-soft mt-4 break-keep text-[15px] leading-relaxed">
            {canceled ? "결제는 진행되지 않았고, 돈은 빠져나가지 않았습니다." : message || "결제를 마치지 못했습니다. 돈은 빠져나가지 않았습니다."}
          </p>
          {code && !canceled && <p className="text-ink-soft mt-2 text-sm">오류 코드 {code}</p>}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={`/os/pay?item=${order?.kind === "os" ? order.id : "quote"}`}
              className="bg-teal-700 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-110"
            >
              다시 결제하기
            </Link>
            <Link href="/os" className="text-ink hover:text-teal-700 text-[15px] font-semibold underline underline-offset-4">
              우리회사OS로 돌아가기
            </Link>
          </div>
          <p className="text-ink-soft mt-8 break-keep text-sm leading-relaxed">
            결제가 되지 않는다면 전화 {site.tel} 또는 메일 {site.email}로 알려 주세요.
          </p>
        </div>
      </Container>
    </section>
  );
}
