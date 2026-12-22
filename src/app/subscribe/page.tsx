import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Button from "@/components/Button";
import Subscription from "@/components/sections/Subscription";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import FaqBlock from "@/components/FaqBlock";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import { SUBSCRIBE_FAQ } from "@/lib/subscribe";

export const metadata: Metadata = pageMeta({
  title: "디자인 구독·안전시설관리 구독",
  description:
    "마스코트·매월 웹툰·디자인 시스템·홈페이지 제작을 담은 디자인 구독과, 시공 후 1년 동안 책임지고 관리하는 안전시설관리 구독. 소상공인부터 지자체까지 필요한 구독만 고르세요.",
  path: "/subscribe",
  markdown: true,
  images: [{ url: "/og/subscribe.jpg", alt: "교차로 보도에 선 노란볼라드" }],
});

export default function SubscribePage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "디자인 구독", path: "/subscribe" }]} />
      <PageHero
        eyebrow="구독"
        title={
          <>
            구독으로 완성하는
            <br />
            디자인과 안전
          </>
        }
        description="디자인 팀이 없어도 매달 새로운 브랜드 콘텐츠를, 홈페이지는 디자인 시스템으로 제작까지, 노면표시·안전표지는 시공부터 정기 관리까지. 필요한 만큼만 합리적으로 이용하세요."
      />
      <Subscription pricing />
      <HowItWorks />
      {/* 디자인 시스템 설명·색 바꾸기 체험은 /design 한 곳에만 둔다 — 디자인 구독 카드의 '디자인 시스템 체험해 보기'로 잇는다(2026-12-04 정리) */}
      <Pricing />
      <FaqBlock
        title="자주 묻는 질문"
        intro="구독 서비스에 대해 자주 궁금해하시는 점을 모았습니다."
        items={SUBSCRIBE_FAQ}
      />
      {/* 다음 행동 — 구독 상담 + 같은 구독 메뉴의 우리회사OS(2026-09-27 동선 점검) */}
      <section className="border-t border-line bg-cloud py-20 text-center sm:py-24">
        <Container>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">어떤 구독이 맞을지 함께 정해요</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">
            필요한 업무를 알려주시면 맞는 구독을 안내해 드립니다. 회사 일을 AI에 맡기고 싶으시면 우리회사OS도 살펴보세요.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/contact">상담 신청</Button>
            <Button href="/os" variant="navy">우리회사OS 보기</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
