import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import Container from "@/components/Container";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import PayClient from "@/components/PayClient";
import { isPayProductId, paymentsEnabled } from "@/lib/pay-products";

// 우리회사OS 온라인 결제(토스페이먼츠). 키 두 개(NEXT_PUBLIC_TOSS_CLIENT_KEY·TOSS_SECRET_KEY)가 모두 있을 때만 열리고,
// 아니면 404. 결제 화면은 색인하지 않는다(사이트맵 제외 = scripts/seo-audit.mjs SITEMAP_EXCLUDED).
// 키가 없으면 메타데이터도 404 — 탭 제목에 '결제'가 새지 않게(12-21 실측: 본문은 404인데 제목만 '우리회사OS 결제'였다)
export async function generateMetadata(): Promise<Metadata> {
  if (!paymentsEnabled()) notFound();
  return pageMeta({
    title: "우리회사OS 결제",
    description: "우리회사OS 견적시스템 구축과 연 이용료를 로그인 없이 결제합니다. 값은 부가세 포함입니다.",
    path: "/os/pay",
    robots: { index: false, follow: false },
  });
}

export default async function PayPage({ searchParams }: { searchParams: Promise<{ item?: string | string[] }> }) {
  if (!paymentsEnabled()) notFound();
  const { item } = await searchParams;
  const initial = isPayProductId(item) ? item : "quote";

  return (
    <>
      <BreadcrumbLd trail={[{ name: "우리회사OS", path: "/os" }, { name: "결제", path: "/os/pay" }]} />
      <section className="py-14 sm:py-20">
        <Container>
          <h1 className="text-ink break-keep text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-4xl">
            우리회사OS 결제
          </h1>
          <p className="text-ink-soft mt-3 max-w-2xl break-keep text-[15px] leading-relaxed">
            상품을 고르고 구매하시는 분의 정보를 적은 뒤 결제합니다. 로그인은 필요 없습니다.
          </p>
          <div className="mt-12">
            <PayClient clientKey={process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY ?? ""} initial={initial} />
          </div>
        </Container>
      </section>
    </>
  );
}
