import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "@/components/Link";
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
      {/* 첫 화면 — 두 구독을 그림으로 고른다(2026-12-23) */}
      <Container className="grid gap-10 pb-16 pt-12 sm:pb-20 sm:pt-16 lg:grid-cols-12 lg:items-center lg:gap-8 lg:py-20">
        <div className="lg:col-span-5">
          <h1 className="text-[40px] font-extrabold leading-[1.14] tracking-tight text-ink sm:text-5xl lg:text-[54px]">
            구독으로 완성하는
            <br />
            디자인과 안전
          </h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">
            매달 새로운 브랜드 콘텐츠를 받는 구독과, 거리의 안전표지를 시공부터 관리까지 맡기는 구독입니다. 필요한 쪽만 고르셔도 됩니다.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Button href={`/contact?msg=${encodeURIComponent("[구독 상담] ")}`} size="lg">상담 신청</Button>
            <Link href="#pricing" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
              구독 플랜과 값 보기
            </Link>
          </div>
        </div>
        <div className="grid grid-cols-2 gap-3 sm:gap-5 lg:col-span-7">
          {[
            { href: "#design", name: "디자인 구독", img: "/design/still-crop.webp", alt: "같은 색과 무늬로 맞춘 배너, 제안서, 명함", pos: "object-[38%_0]" },
            { href: "#safety", name: "안전시설관리 구독", img: "/work/cases/place-police.webp", alt: "교차로 보도에 선 노란볼라드", pos: "object-[92%_50%]" },
          ].map((c) => (
            <Link key={c.href} href={c.href} className="group block">
              <span className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-cloud lg:aspect-auto lg:h-[470px]">
                <Image src={c.img} alt={c.alt} fill priority sizes="(min-width: 1024px) 640px, 90vw" className={`object-cover ${c.pos} transition duration-700 ease-out group-hover:scale-[1.03]`} />
              </span>
              <span className="mt-4 block text-lg font-bold text-ink transition group-hover:text-teal-700 sm:text-xl">{c.name}</span>
            </Link>
          ))}
        </div>
      </Container>
      <Subscription />
      <HowItWorks />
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
            <Button href={`/contact?msg=${encodeURIComponent("[구독 상담] ")}`}>상담 신청</Button>
            <Button href="/os" variant="navy">우리회사OS 보기</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
