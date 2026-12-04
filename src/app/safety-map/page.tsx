import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Button from "@/components/Button";
import SafetyMapApp from "@/components/safety-map/SafetyMapApp";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "안전관리 지도 — 설치 위치·관리 이력",
  description:
    "퍼블릭아이디가 시공하고 관리하는 노란발자국·노란볼라드의 설치 위치와 관리기간을 지도에서 한눈에 확인하세요.",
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
        description="퍼블릭아이디가 시공하고 관리한 노란발자국·노란볼라드를 발주처·설치일·관리기간으로 보여드립니다."
      />
      <section className="pb-24 pt-10 sm:pt-14">
        <Container>
          <SafetyMapApp />
          <div className="mt-10">
            <Button href="/subscribe#safety" variant="outline">
              안전시설관리 구독 보기
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
