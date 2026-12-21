import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { pageMeta } from "@/lib/seo";
import Container from "@/components/Container";
import Button from "@/components/Button";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import { PAY_PRODUCT_LIST, paymentsEnabled, FREE_SHIPPING_FROM, SHIPPING_FEE } from "@/lib/pay-products";
import { SHOP_CATEGORIES, SHOP_PRODUCTS } from "@/lib/shop-catalog";
import { won } from "@/lib/os-lineup";

// 홈페이지 상품 구매(토스페이먼츠). 결제 키 두 개가 모두 있을 때만 열리고, 아니면 제목까지 404 —
// 메뉴·사이트맵·검색·llms에는 넣지 않는다(켜는 날 한꺼번에). 결제·목록 화면은 색인하지 않는다.
export const dynamic = "force-dynamic";

export async function generateMetadata(): Promise<Metadata> {
  if (!paymentsEnabled()) notFound();
  return pageMeta({
    title: "상품 구매",
    description: "노면표시재·직물시트·우리회사OS·타이벡 홍보판촉물을 로그인 없이 구매합니다. 값은 부가세 포함입니다.",
    path: "/shop",
    robots: { index: false, follow: false },
  });
}

const ROW = "border-line flex flex-wrap items-center justify-between gap-x-4 gap-y-2 border-t py-3";

export default function ShopPage() {
  if (!paymentsEnabled()) notFound();

  return (
    <>
      <BreadcrumbLd trail={[{ name: "상품 구매", path: "/shop" }]} />
      <section className="py-14 sm:py-20">
        <Container>
          <h1 className="text-ink break-keep text-3xl font-extrabold leading-[1.15] tracking-[-0.025em] sm:text-4xl">상품 구매</h1>
          <p className="text-ink-soft mt-3 max-w-2xl break-keep text-[15px] leading-relaxed">
            상품과 규격을 고르고 받으시는 분의 정보를 적은 뒤 결제합니다. 로그인은 필요 없고, 값은 모두 부가세 포함입니다.
          </p>
          <p className="text-ink-soft mt-3 max-w-2xl break-keep text-sm leading-relaxed">
            배송비는 {won(SHIPPING_FEE)}원이고 상품 금액이 {won(FREE_SHIPPING_FROM)}원 이상이면 받지 않습니다. 주문을 확인한 뒤 제작해 결제 확인일부터 5영업일 안에 로젠택배로 보냅니다.
            현장 시공비는 들어 있지 않으며, 원하는 문구·도안·규격으로 만들려면{" "}
            <Link href="/quote" className="text-teal-700 underline underline-offset-2">
              견적 문의
            </Link>
            로 알려 주세요.
          </p>
        </Container>
      </section>

      {SHOP_CATEGORIES.map((c, i) => {
        const goods = SHOP_PRODUCTS.filter((p) => p.category === c.id);
        return (
          <section key={c.id} id={c.id} className={`scroll-mt-24 py-14 sm:py-20 ${i % 2 === 0 ? "bg-cloud" : ""}`}>
            <Container>
              <h2 className="text-ink break-keep text-2xl font-extrabold tracking-[-0.025em] sm:text-[28px]">{c.name}</h2>
              <p className="text-ink-soft mt-3 max-w-2xl break-keep text-[15px] leading-relaxed">{c.summary}</p>

              <div className="mt-10 grid gap-x-12 gap-y-14 lg:grid-cols-2">
                {c.id === "os"
                  ? PAY_PRODUCT_LIST.map((p) => (
                      <article key={p.id} className="min-w-0">
                        <div className="border-line bg-white overflow-hidden rounded-2xl border">
                          <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] w-full object-contain p-6" />
                        </div>
                        <h3 className="text-ink mt-5 break-keep text-xl font-bold">{p.name}</h3>
                        <p className="text-ink-soft mt-2 break-keep text-[15px] leading-relaxed">{p.summary}</p>
                        <div className={`${ROW} mt-4`}>
                          <span className="text-ink text-[15px] font-bold">{won(p.amount)}원</span>
                          <Button href={`/os/pay?item=${p.id}`} variant="outline" size="sm">
                            구매하기
                          </Button>
                        </div>
                      </article>
                    ))
                  : goods.map((p) => (
                      <article key={p.id} className="min-w-0">
                        <div className="border-line bg-white overflow-hidden rounded-2xl border">
                          <Image src={p.image.src} alt={p.image.alt} width={p.image.w} height={p.image.h} sizes="(min-width: 1024px) 560px, 100vw" className={`aspect-[4/3] w-full ${p.image.contain ? "object-contain p-6" : "object-cover"}`} />
                        </div>
                        <h3 className="text-ink mt-5 break-keep text-xl font-bold">{p.name}</h3>
                        <p className="text-ink-soft mt-2 break-keep text-[15px] leading-relaxed">{p.summary}</p>
                        {p.note && <p className="text-ink-soft mt-2 break-keep text-sm leading-relaxed">{p.note}</p>}
                        <ul className="mt-4">
                          {p.specs.map((s) => (
                            <li key={s.id} className={ROW}>
                              <span className="text-ink break-keep text-[15px]">
                                {s.label}
                                {!p.hold && <span className="ml-3 font-bold">{won(s.price)}원</span>}
                              </span>
                              {p.hold ? (
                                <Button href="/contact" variant="outline" size="sm">
                                  구매 문의
                                </Button>
                              ) : (
                                <Button href={`/shop/order?item=${p.id}&spec=${s.id}`} variant="outline" size="sm">
                                  구매하기
                                </Button>
                              )}
                            </li>
                          ))}
                        </ul>
                      </article>
                    ))}
              </div>
            </Container>
          </section>
        );
      })}
    </>
  );
}
