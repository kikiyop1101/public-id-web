import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Hero from "@/components/sections/Hero";
import TrustBar from "@/components/sections/TrustBar";
import ShowcaseStrip from "@/components/sections/ShowcaseStrip";
import DesignRefStrip from "@/components/sections/DesignRefStrip";
import ProductGateway from "@/components/sections/ProductGateway";
import ProofSection from "@/components/sections/ProofSection";
import PlayStrip from "@/components/sections/PlayStrip";
import DioramaTeaser from "@/components/sections/DioramaTeaser";
import NewsStrip from "@/components/sections/NewsStrip";
import ContactCTA from "@/components/sections/ContactCTA";
import FaqBlock, { type FaqItem } from "@/components/FaqBlock";
import { OS_SUMMARY } from "@/lib/os-lineup";

// 2026-08-25 리디자인 확정판 — 섹션 다이어트 9→5(대표 지시 "4~5개"):
// ①히어로(아치+신뢰 바) ②작품 스트립 ③3갈래 게이트웨이 ④가치+퍼이 밴드 ⑤상담 CTA.
// 2026-08-26 +소식(대표 "다음 단계 다 해줘" — 최신 활동 노출·네이버 유입 보강).
// 2026-11-17 다이어트·순서(대표 "페이지가 너무 많은 느낌"): 섹션 11 → 10.
//  · 순서 = 무엇을 하는 회사인가(세 갈래) → 실제로 한 일(사진) → 근거(수치). 종전엔 사진이 먼저 나와 주종목 우리회사OS가 세 번째 화면에야 보였다.
//  · 체험(PlayStrip)과 영상(VideoStrip)을 한 섹션으로 합쳤다.
// 2026-12-31 첫 화면을 코드로 지은 3D 밤 광장(빛의 다리)으로(대표). 흐름 = 빛으로 선 여섯 가지 일 → 아치를 지나 시공 영상과 숫자 → 주력 넷의 아치 다리 → … → 같은 광장의 상담 자리.
//  되돌리기 = git 태그 home-before-light-2026-12-31(그때의 sections·Header·globals.css).
// 2026-12-28 회사를 소개하는 글(제목·설명·FAQ 첫 답)의 순서 = 대표 확정 12-27: 주력 넷 → 거기서 나온 여섯 → 우리회사OS.
export const metadata: Metadata = pageMeta({
  title: { absolute: "퍼블릭아이디 | 친환경 노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물 · 우리회사OS" },
  description:
    "퍼블릭아이디는 친환경 그래픽 노면표시재와 직물시트, 디자인 구독, 친환경 홍보판촉물을 만드는 산업디자인전문회사이자 인증 사회적기업입니다. 노란발자국·노란볼라드·웨이파인딩 같은 안전시설의 시공과 관리, 작은 회사용 AI 업무 시스템 우리회사OS까지 함께합니다.",
  path: "/",
  markdown: true,
  ogDescription: "친환경 그래픽 노면표시재·직물시트, 디자인 구독, 친환경 홍보판촉물에서 안전시설 시공·관리와 AI 업무 시스템 우리회사OS까지 — 인증 사회적기업 퍼블릭아이디.",
});

// 홈 FAQ (2026-09-27 검색 노출 다듬기) — 회사·구독 가격·스쿨존·수의계약·견적. 사실 정본 = assistant-knowledge.ts·llms.txt.
const HOME_FAQ: FaqItem[] = [
  {
    q: "퍼블릭아이디는 어떤 회사인가요?",
    a: "친환경 그래픽 노면표시재, 친환경 그래픽 직물시트, 디자인 구독, 친환경 홍보판촉물을 주력으로 하는 산업디자인전문회사 제07691호이자 인증 사회적기업(제2020-227호)입니다. 이 네 가지에서 나온 안전시설관리 구독·노란발자국·노란볼라드·웨이파인딩·셉테드·캠페인을 디자인부터 시공까지 맡고, 작은 회사용 AI 업무 시스템 우리회사OS도 만듭니다. 2017년 세종특별자치시에서 설립했고, 전국에 시공합니다.",
  },
  {
    q: "디자인 구독 가격은 얼마인가요?",
    a: "Basic은 연 1,100,000원, Standard는 연 4,000,000원이며 모두 부가세 포함 기준가입니다. Basic에는 홈페이지 제작·전용 마스코트·월 1편 웹툰이 포함되고, Premium은 전담 디자이너와 안전시설 정기 관리를 더한 맞춤 견적입니다.",
  },
  {
    q: "어린이보호구역(스쿨존) 안전시설도 하나요?",
    a: "네. 친환경 그래픽 노면표시재·노란발자국·아이타존·어린이보호구역 안전표지를 디자인부터 부착 시공까지 진행합니다. 노란발자국은 차도가 아니라 인도(보도)의 횡단 대기 공간에 붙이는 표시이고, 노면표시재는 페인트 도색이 아니라 인쇄된 점착식 표시재입니다. 안전시설관리 구독을 이용하면 시공 후 1년 동안 책임지고 관리합니다.",
  },
  {
    // 문구·가격 정본 = os-lineup.ts(llms.txt와 같은 값).
    q: "우리회사OS는 무엇인가요?",
    a: `${OS_SUMMARY} 무엇부터 맡길지는 우리회사OS 페이지의 3분 무료 진단으로 확인하실 수 있습니다.`,
  },
  {
    q: "공공기관이 수의계약으로 구매할 수 있나요?",
    a: "추정가격 2천만 원 이하는 1인 견적 수의계약으로 진행할 수 있습니다. 노란발자국·바닥 표지·현수막 32개 모델은 조달청 벤처나라에서 바로 주문하실 수도 있습니다. 퍼블릭아이디는 인증 사회적기업이어서 구매하시면 공공기관 우선구매 실적에 반영됩니다. 계약 절차는 문의로 안내해 드립니다.",
  },
  {
    q: "견적은 어떻게 받나요?",
    a: "맞춤 견적 페이지에서 기준가 합계를 바로 확인하고 그대로 견적을 신청하실 수 있습니다. 금액은 수량·규격·현장 조건에 따라 달라지므로, 정확한 견적은 견적 신청이나 전화(070-4150-1172)·이메일(public-id@naver.com)로 문의해 주세요.",
  },
];

export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ProductGateway />
      <ShowcaseStrip />
      {/* 2026-11-19 디자인 시안 레퍼런스 최근 4건(시안 사이트에서 읽어 옴) — 작품 줄과 같은 흰 면에 이어 붙는다 */}
      <DesignRefStrip />
      {/* 2026-11-27 대표 "모르는 사람이 궁금함을 가지고 누를 수 있게" — 3D 디지털 디오라마 입구(숨은 제품 찾기 — 11-30 72가지, 12-01 현수막·배너 더해 74가지).
          2026-12-04 ProductGateway 앞 → 작품 줄 뒤로: 사업 소개보다 먼저 나와 휴대폰에서 주종목 우리회사OS가 약 2,200px 아래로 밀렸다. 입구는 그대로. */}
      <DioramaTeaser />
      {/* 2026-10-08 엑사 구조 대조 — 근거(미끄럼저항·시험·인증) 탭. 실적 한 줄은 TrustBar */}
      <ProofSection />
      {/* 2026-09-08 체류시간 기획안 — 만질거리(위험 찾기·캠페인 게임·안전 점수) + 영상 3칸(2026-11-17 한 섹션) */}
      <PlayStrip />
      {/* 2026-12-04 가치+퍼이 밴드(Story)를 뺐다 — 제목이 /about 첫 제목과 같고, 디자인 구독 안내는 세 갈래 둘째 줄과 겹쳤다 */}
      <NewsStrip />
      <FaqBlock title="자주 묻는 질문" intro="퍼블릭아이디에 처음 문의하실 때 가장 많이 확인하시는 내용입니다." items={HOME_FAQ} />
      <ContactCTA />
    </>
  );
}
