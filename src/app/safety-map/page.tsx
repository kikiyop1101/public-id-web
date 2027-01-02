import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Button from "@/components/Button";
import { SAFETY_CARE } from "@/lib/subscribe";
import SafetyMapApp from "@/components/safety-map/SafetyMapApp";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "안전관리 지도 — 설치 위치·관리 이력",
  description:
    "세종 행정중심복합도시를 3D로 걸어 보고, 퍼블릭아이디가 시공하고 관리한 노란발자국·노란볼라드의 설치 위치와 관리기간을 확인하세요.",
  path: "/safety-map",
});

export default function SafetyMapPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "안전관리 지도", path: "/safety-map" }]} />
      {/* 2026-12-04 정리: 라벨을 메뉴 이름과 맞추고, 지금 지도에 있는 종류·지역만 말한다 */}
      <PageHero
        eyebrow="안전관리 지도"
        title={
          <>
            설치 현황과 관리기간을
            <br />
            지도에서 한눈에
          </>
        }
        description="세종을 3D로 걸어 보고, 퍼블릭아이디가 시공하고 관리한 노란발자국·노란볼라드의 발주처·설치일·관리기간을 확인하세요."
      />
      <section className="pb-24 pt-10 sm:pt-14">
        <Container>
          <SafetyMapApp />
          <div className="mt-16 grid gap-8 border-t border-line pt-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">담당 구역도 이런 지도로 관리합니다</h2>
              <p className="mt-4 max-w-xl leading-relaxed text-ink-soft">{SAFETY_CARE.map}</p>
            </div>
            <div className="lg:col-span-5">
              <p className="text-sm text-ink-soft">안전시설관리 구독 1년</p>
              <p className="num mt-1 text-2xl font-extrabold text-ink sm:text-3xl">{SAFETY_CARE.price}</p>
              <p className="mt-1 text-sm text-ink-soft">{SAFETY_CARE.terms}</p>
              <div className="mt-5">
                <Button href="/subscribe#safety" variant="teal">안전시설관리 구독 보기</Button>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
