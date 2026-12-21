import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import Container from "@/components/Container";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import ShopOrderClient from "@/components/ShopOrderClient";
import { paymentsEnabled } from "@/lib/pay-products";
import { SHOP_SPEC_INDEX, shopProductById } from "@/lib/shop-catalog";

export const dynamic = "force-dynamic";

// 키가 없으면 제목까지 404(탭 제목에 '구매'가 새지 않게). 모르는 상품도 404.
export async function generateMetadata(): Promise<Metadata> {
  if (!paymentsEnabled()) notFound();
  return pageMeta({
    title: "상품 주문",
    description: "규격과 수량을 고르고 받으시는 분의 정보를 적어 결제합니다. 값은 부가세 포함입니다.",
    path: "/shop/order",
    robots: { index: false, follow: false },
  });
}

export default async function ShopOrderPage({ searchParams }: { searchParams: Promise<{ item?: string | string[]; spec?: string | string[] }> }) {
  if (!paymentsEnabled()) notFound();
  const sp = await searchParams;
  const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v);
  const product = shopProductById(one(sp.item));
  if (!product || product.hold) notFound();
  const wanted = one(sp.spec);
  const specId = wanted && SHOP_SPEC_INDEX.get(wanted)?.product.id === product.id ? wanted : product.specs[0].id;

  return (
    <>
      <BreadcrumbLd trail={[{ name: "상품 구매", path: "/shop" }, { name: product.name, path: "/shop/order" }]} />
      <section className="py-14 sm:py-20">
        <Container>
          <h1 className="text-ink break-keep text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-4xl">{product.name} 주문</h1>
          <div className="mt-12">
            <ShopOrderClient clientKey={process.env.NEXT_PUBLIC_TOSS_CLIENT_KEY ?? ""} product={product} initialSpec={specId} />
          </div>
        </Container>
      </section>
    </>
  );
}
