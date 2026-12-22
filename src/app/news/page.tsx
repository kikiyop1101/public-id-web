import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import NewsListSection from "@/components/NewsListSection";
import ReadingNav from "@/components/ReadingNav";
import { site } from "@/lib/site";
import { news } from "@/lib/news";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "소식 — 안전 디자인 활동과 보도자료",
  description:
    "퍼블릭아이디의 소식과 보도자료. 친환경 그래픽 노면표시재, 어린이보호구역 노란발자국, 배리어프리 안내표지, 사회적기업 우선구매 등 안전 디자인 활동을 전합니다.",
  path: "/news",
});

// 목록 페이지는 ItemList — 개별 NewsArticle 스키마는 /news/[slug]에서 낸다(중복 마크업 방지).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ItemList",
  name: "퍼블릭아이디 소식",
  itemListElement: news.map((n, i) => ({
    "@type": "ListItem",
    position: i + 1,
    name: n.title,
    url: `${site.url}/news/${n.slug}`,
  })),
};

export default function NewsPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "소식", path: "/news" }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      {/* 2026-12-04 홈페이지 전체 정리: h1 = 메뉴 이름 '보도자료', 설명은 실제로 실린 글(안전·우리회사OS·회사 소식)에 맞춤 */}
      <PageHero
        eyebrow="소식"
        title="보도자료"
        description="퍼블릭아이디가 낸 보도자료입니다. 통학로와 보호구역 안전 소식, 우리회사OS와 회사 소식을 전합니다."
      />
      <ReadingNav current="/news" />
      {/* 목록 카드는 제목·부제만 쓴다 — 본문까지 클라이언트로 넘기지 않게 필요한 칸만 추린다 */}
      <NewsListSection items={news.map(({ slug, title, subtitle, photos }) => ({ slug, title, subtitle, photo: photos?.[0]?.src }))} />
    </>
  );
}
