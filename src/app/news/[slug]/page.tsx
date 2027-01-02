import type { Metadata } from "next";
import { Fragment } from "react";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "@/components/Link";
import { notFound } from "next/navigation";
import Container from "@/components/Container";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import { site } from "@/lib/site";
import { news, getNews, newsKind, newsProduct } from "@/lib/news";

// 보도자료 개별 페이지 — 데이터는 src/content/news.json(정적)이라 빌드 시 전부 생성한다.
export const dynamicParams = false;

export function generateStaticParams() {
  return news.map((n) => ({ slug: n.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const item = getNews(slug);
  if (!item) return {};
  return pageMeta({
    title: item.title,
    description: item.summary,
    path: `/news/${item.slug}`,
    ogType: "article",
    markdown: true,
  });
}

// 닫는 따옴표 뒤의 조사가 다음 줄 맨 앞으로 떨어지지 않게(예: ‘노란발자국’ / 으로) — 화면에만, 자료 글자는 그대로
const glue = (s: string) => s.replace(/([’”」])(?=[가-힣])/g, "$1\u2060");

export default async function NewsDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const item = getNews(slug);
  if (!item) notFound();

  const idx = news.findIndex((n) => n.slug === item.slug);
  const prev = idx > 0 ? news[idx - 1] : undefined; // 더 최신
  const next = idx >= 0 && idx < news.length - 1 ? news[idx + 1] : undefined; // 이전 글

  // 2026-12-04 우리회사OS 개편(키트 47종 → 10가지 일·견적시스템·구축). 지난 글 본문은 발행 기록이라 그대로 두고,
  // 옛 상품 구성으로 쓴 글(sme-ai-*)은 머리에 한 줄 안내를 붙이고 다음 행동을 /os로 보낸다. 보임 글(boim-*)은 보임으로.
  const isOldOs = item.slug.startsWith("sme-ai-");
  const isBoim = item.slug.startsWith("boim-");
  const product = newsProduct(item);
  const primary = isOldOs
    ? { href: "/os", label: "우리회사OS 보기" }
    : isBoim
      ? { href: site.boim, label: "보임 바로가기" }
      : product
        ? {
            href: `/quote?items=${encodeURIComponent(`[${product.name}]\n설치 장소·규격·수량: `)}&product=${encodeURIComponent(product.name)}#apply`,
            label: `${product.short} 견적 받기`,
          }
        : { href: "/quote", label: "맞춤 견적 받기" };

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "NewsArticle",
    headline: item.title,
    description: item.summary,
    articleBody: item.body.join("\n\n"),
    inLanguage: "ko-KR",
    ...(item.datePublished
      ? { datePublished: item.datePublished, dateModified: item.dateModified ?? item.datePublished }
      : {}),
    image: item.photos?.length ? `${site.url}${item.photos[0].src}` : `${site.url}/og.png`,
    mainEntityOfPage: `${site.url}/news/${item.slug}`,
    author: { "@type": "Organization", "@id": `${site.url}/#organization`, name: site.legalName, url: site.url },
    publisher: {
      "@type": "Organization",
      "@id": `${site.url}/#organization`,
      name: site.legalName,
      url: site.url,
      logo: { "@type": "ImageObject", url: `${site.url}/logo.png` },
    },
  };

  return (
    <>
      <BreadcrumbLd
        trail={[
          { name: "소식", path: "/news" },
          { name: item.title, path: `/news/${item.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <section className="py-16 sm:py-24 print:pb-0 print:pt-6">
        <Container>
          <article className="mx-auto max-w-3xl">
            <Link
              href="/news"
              className="text-sm font-semibold text-teal-700 transition hover:text-teal print:hidden"
            >
              ← 소식 목록
            </Link>
            <div className="mt-8 h-1.5 w-12 rounded-full bg-arch" />
            <p className="mt-5 text-sm font-semibold tracking-normal text-teal-700">
              {newsKind(item)}
            </p>
            <h1 className="mt-3 break-keep text-3xl font-extrabold leading-[1.22] tracking-tight text-ink sm:text-[34px]">
              {glue(item.title)}
            </h1>
            <p className="mt-4 break-keep text-lg font-medium leading-relaxed text-ink-soft">
              {glue(item.subtitle)}
            </p>
            {isOldOs ? (
              <p className="mt-6 break-keep rounded-2xl border border-line bg-cloud/50 px-5 py-4 text-sm leading-relaxed text-ink">
                이 글은 지난 상품 구성 기준이며, 글에 나온 상품 판매와 모집은 끝났습니다. 지금의 우리회사OS는 &lsquo;10가지 일 · 견적시스템 · 구축&rsquo;입니다.{" "}
                <Link href="/os" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal">
                  우리회사OS 보기
                </Link>
              </p>
            ) : null}
            {isOldOs || item.slug.startsWith("our-company-os-") ? (
              <p className="mt-4 break-keep text-sm leading-relaxed text-ink-soft">
                가입 없이 바로 쓰는 도구:{" "}
                <Link href="/tools/statement" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal">
                  거래명세서 만들기
                </Link>{" "}
                ·{" "}
                <Link href="/tools/quote" className="font-semibold text-teal-700 underline underline-offset-2 hover:text-teal">
                  견적서 만들기
                </Link>
              </p>
            ) : null}

            {/* 글이 다루는 제품 — 검색으로 바로 들어온 손님이 첫 화면에서 제품과 값을 본다(2026-12-23) */}
            {product ? (
              <Link
                href={product.anchor}
                className="group mt-7 flex items-center gap-4 rounded-2xl border border-line bg-white p-3 pr-5 transition hover:border-teal-700/40 print:hidden"
              >
                <Image
                  src={product.cases[0].src}
                  alt={product.cases[0].alt}
                  width={224}
                  height={168}
                  className="h-[84px] w-[112px] shrink-0 rounded-xl object-cover"
                />
                <span className="min-w-0 break-keep">
                  <span className="block text-base font-bold text-ink">{product.short}</span>
                  {product.basePrice ? (
                    <span className="mt-0.5 block text-sm leading-snug text-ink-soft">{product.basePrice.split(" — ")[0].replace("(부가세 포함)", " (부가세\u00a0포함)")}</span>
                  ) : null}
                  <span className="mt-1.5 block text-sm font-semibold text-teal-700 underline underline-offset-4 group-hover:no-underline">
                    제품과 시공 사진 보기
                  </span>
                </span>
              </Link>
            ) : null}

            <div className="mt-8 space-y-5 border-t border-line pt-8">
              {item.body.map((p, pi) => (
                <Fragment key={pi}>
                  {p.startsWith("### ") ? (
                    <h2 className="break-keep pt-2 text-xl font-bold leading-snug text-ink">
                      {p.slice(4)}
                    </h2>
                  ) : (
                    <p className="break-keep text-[16px] leading-[1.8] text-ink">{p}</p>
                  )}
                  {item.photos
                    ?.filter((ph) => ph.after === pi)
                    .map((ph) => (
                      <figure key={ph.src} className="break-inside-avoid py-3">
                        <Image
                          src={ph.src}
                          width={ph.w}
                          height={ph.h}
                          alt={ph.caption}
                          sizes="(max-width: 768px) 100vw, 768px"
                          className="max-h-[720px] w-full rounded-2xl object-cover print:w-3/5"
                        />
                        <figcaption className="mt-3 flex items-start gap-2 break-keep text-sm leading-relaxed text-ink-soft">
                          <span className="mt-[7px] h-2 w-2 shrink-0 rounded-full bg-teal" />
                          <span>{ph.caption}{!ph.screen && " · 퍼블릭아이디 실제 시공 현장"}</span>
                        </figcaption>
                      </figure>
                    ))}
                </Fragment>
              ))}
            </div>

            <div className="mt-12 break-inside-avoid rounded-3xl border border-line bg-cloud/50 p-7 sm:p-9 print:mt-6 print:p-5">
              <p className="text-sm font-semibold tracking-normal text-teal-700">
                회사 소개
              </p>
              <p className="mt-2 text-lg font-bold text-ink">{site.legalName}</p>
              {/* 회사 소개 = 보도자료 맺음말. 설립 연도·인증 번호·전문회사 표기는 BRAND_CONSTANTS 정본대로(2026-12-05) */}
              <p className="mt-3 break-keep text-sm leading-relaxed text-ink-soft">
                2017년 세종에 설립된 인증 사회적기업(제2020-227호)이자 산업디자인전문회사 제07691호입니다.
                친환경 그래픽 노면표시재와 직물시트, 디자인 구독, 친환경 홍보판촉물을 주력으로 하고, 안전시설 시공과
                관리, 작은 회사용 AI 업무 시스템 우리회사OS까지 함께합니다.
              </p>
              <p className="mt-5 text-sm text-ink-soft">
                취재·자료 요청은{" "}
                <Link href="/contact" className="font-semibold text-teal-700">
                  문의
                </Link>
                {" "}또는 {site.email}으로 부탁드립니다.
              </p>
              {/* 다음 행동 하나 — 글 주제에 맞춰(공공안전 = 견적, 옛 우리회사OS 글 = /os, 보임 글 = 보임). 문의는 위 글 속 링크 */}
              <div className="mt-6 print:hidden">
                {primary.href.startsWith("http") ? (
                  <a
                    href={primary.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex h-10 items-center justify-center rounded-full bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal"
                  >
                    {primary.label}
                  </a>
                ) : (
                  <Link
                    href={primary.href}
                    className="inline-flex h-10 items-center justify-center rounded-full bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal"
                  >
                    {primary.label}
                  </Link>
                )}
              </div>
            </div>

            <nav className="mt-10 grid gap-3 sm:grid-cols-2 print:hidden">
              {prev ? (
                <Link
                  href={`/news/${prev.slug}`}
                  className="rounded-2xl border border-line bg-white p-5 transition hover:border-teal-700/40"
                >
                  <span className="text-xs font-semibold text-ink-soft">다음 글</span>
                  <span className="mt-1 block break-keep text-sm font-bold text-ink">
                    {prev.title}
                  </span>
                </Link>
              ) : (
                <span />
              )}
              {next ? (
                <Link
                  href={`/news/${next.slug}`}
                  className="rounded-2xl border border-line bg-white p-5 transition hover:border-teal-700/40 sm:text-right"
                >
                  <span className="text-xs font-semibold text-ink-soft">지난 글</span>
                  <span className="mt-1 block break-keep text-sm font-bold text-ink">
                    {next.title}
                  </span>
                </Link>
              ) : null}
            </nav>
          </article>
        </Container>
      </section>
    </>
  );
}
