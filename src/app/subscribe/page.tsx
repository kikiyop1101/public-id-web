import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Button from "@/components/Button";
import Subscription from "@/components/sections/Subscription";
import HowItWorks from "@/components/sections/HowItWorks";
import Pricing from "@/components/sections/Pricing";
import FaqBlock, { type FaqItem } from "@/components/FaqBlock";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "디자인 구독·안전시설관리 구독",
  description:
    "마스코트·매월 웹툰·디자인 시스템·홈페이지 제작을 담은 디자인 구독과, 시공 후 1년 동안 책임지고 관리하는 안전시설관리 구독. 소상공인부터 지자체까지 필요한 구독만 고르세요.",
  path: "/subscribe",
});

// 구독 FAQ — 2026-09-27 FaqBlock으로 통합(종전 sections/Faq). 사실 정본 = assistant-knowledge.ts·Pricing.tsx.
const SUBSCRIBE_FAQ: FaqItem[] = [
  {
    q: "디자인 구독 가격은 얼마인가요?",
    a: "Basic은 연 1,100,000원, Standard는 연 4,000,000원이며 모두 부가세 포함 기준가입니다. Premium은 Standard 전체에 전담 디자이너와 노면표시·안전시설 정기 관리를 더한 맞춤 견적입니다. 정확한 구성과 금액은 문의로 안내해 드립니다.",
  },
  {
    q: "디자인 구독 Basic과 Standard는 무엇이 다른가요?",
    a: "Standard는 Basic에 디자인 시스템, 마스코트 변형, 월 1회 디자인 요청, 원본 제공을 더한 플랜입니다. Basic은 홈페이지 제작·전용 마스코트·월 1편 웹툰·기본 로고/컬러 가이드·SNS 프로필 키트와 우리회사OS 3가지 일을, Standard는 디자인 시스템 기반 홈페이지와 우리회사OS 5가지 일을 담습니다.",
  },
  {
    q: "1년 구독이 끝나면 어떻게 되나요?",
    a: "월 요금으로 연장할 수 있습니다. 최초 1년 구독이 끝난 다음 달부터 Basic은 월 88,000원, Standard는 월 99,000원(기준가)이 적용되고, Premium은 맞춤 견적입니다.",
  },
  {
    // 2026-12-04 정리: '얼마 동안'과 '어디까지'(같은 답) 두 질문을 하나로
    q: "안전시설관리 구독은 얼마 동안, 어디까지 관리해 주나요?",
    a: "시공 후 1년 동안 책임지고 관리합니다. 노란발자국·노란볼라드·안전표지·웨이파인딩 등 자사 시공물의 제작·시공부터 주기적인 점검·보수, CPTED(범죄 예방) 기반 안전 디자인 제안까지 포함하며, 설치 위치와 관리 이력은 안전관리 지도에서 공개합니다.",
  },
  {
    q: "구독에 포함된 우리회사OS에는 무엇이 들어 있나요?",
    a: "저희가 실제로 쓰는 우리회사OS의 일을 구독에 담아 드립니다. Basic은 3가지 일(업무진단·회사문서·손님응대)이고, Standard·Premium은 여기에 홍보콘텐츠·사장비서를 더한 5가지 일입니다. 구독을 시작할 때 우리 회사 양식과 말투에 맞춰 넣어 드리며, 별도 결제가 필요 없습니다. 견적시스템과 전체 구축은 구독과 따로이며 우리회사OS 페이지에서 보실 수 있습니다.",
  },
  {
    q: "전용 마스코트는 어떻게 제작되나요?",
    a: "브랜드 진단을 통해 업종과 가치를 파악한 뒤, 귀사만의 전용 캐릭터를 설계합니다. 완성된 마스코트는 웹툰·SNS·광고 등 다양한 콘텐츠로 확장되어 고객과 브랜드의 이야기를 전합니다. 퍼블릭아이디의 마스코트 '퍼이'가 좋은 예시입니다.",
  },
  {
    q: "디자인 구독과 안전시설관리 구독, 하나만 이용할 수도 있나요?",
    a: "네. 두 가지 구독은 따로 또 같이 이용하실 수 있습니다. 필요한 구독만 선택하셔도 되고, 디자인과 안전 관리를 함께 구독하시면 브랜드와 현장을 한 번에 관리할 수 있습니다.",
  },
  {
    q: "구독 없이 노면표시·안전표지 시공만 단건으로 의뢰할 수 있나요?",
    a: "가능합니다. 정기 구독 외에 단건 제작·시공도 진행하고 있으니, 필요하신 내용을 문의해 주시면 맞춤 견적을 안내해 드립니다.",
  },
];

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
