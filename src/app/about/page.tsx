import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import Link from "@/components/Link";
import PhotoHero from "@/components/PhotoHero";
import Button from "@/components/Button";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import FaqBlock, { type FaqItem } from "@/components/FaqBlock";
import StoryFilm from "@/components/StoryFilm";
import FullViewLink from "@/components/FullViewLink";
import { site } from "@/lib/site";
import { STORY_FILM } from "@/lib/story-film";

export const metadata: Metadata = pageMeta({
  title: "회사소개 — 세종의 산업디자인 사회적기업",
  description:
    "2017년 세종에서 설립한 산업디자인전문회사 제07691호이자 인증 사회적기업입니다. 친환경 그래픽 노면표시재·직물시트·디자인 구독·홍보판촉물을 주력으로 노란발자국·웨이파인딩 같은 안전 디자인을 시공까지 맡고, 우리회사OS로 작은 회사를 돕습니다.",
  path: "/about",
});

const facts = [
  { k: "전문성", v: "산업디자인전문회사 제07691호" },
  { k: "가치", v: "윤리적 가치를 담은 인증 사회적기업" },
  { k: "분야", v: "친환경 그래픽 노면표시재·직물시트, 디자인 구독, 친환경 홍보판촉물, 우리회사OS" },
  { k: "거점", v: "세종특별자치시 · 전국 시공" },
];

const history = [
  { y: "2007", t: "디자인 전문 경력 시작", d: "시각 · 공간(환경) · 제품 디자인" },
  { y: "2017", t: "사업 등록 · 법인 설립", d: "주식회사 퍼블릭아이디\n인쇄사·출판사 신고" },
  { y: "2018", t: "산업디자인전문회사 제07691호", d: "한국디자인진흥원 신고" },
  { y: "2020", t: "인증 사회적기업", d: "고용노동부 인증" },
  { y: "2026", t: "디자인 구독 · 우리회사OS 런칭", d: "디자인 구독 서비스\n작은 회사용 AI 업무 시스템" },
];

// 사업영역(#work) — 2026-11-17 옛 /work 쪽을 회사소개 안으로 합쳤다(대표 "페이지가 너무 많은 느낌", /work → /about#work 301).
// 그림은 AI 연출 컷(/work/gen-*) 대신 자사 실제 시공·캠페인 사진으로 — "우리가 했다"를 말하는 자리(루트 규약). 문구는 옛 쪽 그대로(특허 줄만 '보유'로).
// 2026-12-28 순서·비중 = 대표 확정 12-27(정본 BRAND_CONSTANTS §사업 순서): 주력 넷(큰 칸) → 거기서 나온 여섯(작은 칸) → 우리회사OS(띠).
//  대표 "꼭 노란발자국이 1번인 회사처럼 느껴지거든" — 노란발자국을 주력 칸이나 맨 앞에 두지 않는다.
type Work = { img: string; alt: string; title: string; desc: string; tag?: string; href: string };
const CORE: Work[] = [
  {
    img: "/work/cases/place-playfloor.webp",
    alt: "상가 광장 바닥에 붙인 사방치기와 멀리뛰기 그래픽",
    title: "친환경 그래픽 노면표시재",
    // 특허는 '보유'로만 쓴다(대표 2026-11-09 — 제품에 '적용'이라고 쓰지 않는다)
    desc: "횡단보도 앞 안전보행, 아이들의 안전한 놀이공간, 금연표지를 비롯한 표지 등을 유도하는 노면 그래픽. 자체 특허(제10-1974029호)와 국제특허 보유 · GREENGUARD GOLD 인증 잉크로 인쇄.",
    tag: "특허 보유",
    href: "/products#roadmark",
  },
  {
    img: "/work/cases/fabric-corridor.webp",
    alt: "청사 복도 벽면에 길게 붙인 대형 직물시트 그래픽",
    title: "친환경 그래픽 직물시트",
    desc: "실내외 벽면과 기둥, 천장에 부착하는 그래픽 시트. 공간의 분위기와 브랜드 메시지를 손쉽게 바꿉니다.",
    href: "/products#fabric",
  },
  {
    img: "/design/still-crop.webp",
    alt: "같은 색과 무늬로 맞춘 배너, 제안서, 명함과 안내판",
    title: "디자인 구독",
    desc: "홈페이지 제작 · 전용 마스코트 · 매월 웹툰 · 디자인 시스템.",
    href: "/subscribe",
  },
  {
    img: "/work/cases/goods-exhibit.webp",
    alt: "전시 탁자에 놓인 타이벡 가방과 파우치, 컵받침",
    title: "친환경 홍보판촉물",
    desc: "Tyvek 소재로 만드는 친환경 현수막·배너, 그리고 이를 재활용한 친환경 홍보판촉물.",
    href: "/products#promo",
  },
];
const GROWN: Work[] = [
  {
    img: "/work/cases/crew-bollardback.webp",
    alt: "퍼블릭아이디 조끼를 입은 작업자가 교차로 볼라드에 노란 직물시트를 붙이는 뒷모습",
    title: "안전시설관리 구독",
    desc: "직접 시공한 안전시설을 시공 후 1년 동안 점검하고 보수합니다.",
    href: "/subscribe#safety",
  },
  {
    img: "/work/cases/place-footprint.webp",
    alt: "횡단보도 앞 보도에 나란히 붙인 노란발자국과 주의 문구",
    title: "노란발자국",
    desc: "횡단보도 앞 보도에 아이들이 서서 기다릴 자리를 만듭니다.",
    href: "/products#footprint",
  },
  {
    img: "/work/cases/bollard-crossing.webp",
    alt: "학교 담장 앞 보도에 선 어린이보호구역 노란볼라드",
    title: "노란볼라드",
    desc: "있던 볼라드에 노란 직물시트를 감싸 눈에 잘 띄게 합니다.",
    href: "/products#bollard",
  },
  {
    img: "/work/cases/place-office.webp",
    alt: "청사 기둥에 붙인 통합 안내실 방향 표지",
    title: "웨이파인딩",
    desc: "공공·상업 공간을 위한 길찾기 사인과 안내 그래픽.",
    href: "/credibility",
  },
  {
    img: "/work/cases/place-trail.webp",
    alt: "산책로 바닥에 붙인 긴급신고 위치 번호 표시",
    title: "셉테드(CPTED)",
    desc: "산책길 신고 위치 번호처럼 범죄 예방을 돕는 표지.",
    href: "/products#contents",
  },
  {
    img: "/work/cases/place-festival.webp",
    alt: "축제 공연장 바닥에 붙인 공연 안내 포스터",
    title: "캠페인",
    desc: "캠페인과 축제 현장의 사인과 바닥 그래픽.",
    href: "/festival",
  },
];

// 회사 FAQ (2026-09-27) — 사실 정본 = assistant-knowledge.ts·llms.txt·credibility.ts. 규모 수치(임직원·매출) 비공개.
const ABOUT_FAQ: FaqItem[] = [
  {
    q: "퍼블릭아이디는 언제, 어디서 설립됐나요?",
    a: "2017년 세종특별자치시에서 설립한 주식회사 퍼블릭아이디입니다. 본사는 세종특별자치시 한누리대로 2135, 에이동 401호(보람동, 스타힐타워Ⅰ)이며 전국에 시공합니다.",
  },
  {
    q: "퍼블릭아이디는 사회적기업인가요?",
    a: "네, 고용노동부 인증 사회적기업(제2020-227호)입니다. 「사회적기업 육성법」 제12조에 따른 공공기관 우선구매 대상이며, 산업디자인전문회사 제07691호이기도 합니다.",
  },
  {
    q: "어떤 특허와 인증을 보유하고 있나요?",
    a: "자체 특허(제10-1974029호)와 국제특허를 보유하고 있습니다. 친환경 그래픽 노면표시재는 GREENGUARD GOLD(UL 2818) 인증 친환경 라텍스 잉크로 인쇄하고, 노란발자국은 상표등록(제40-1257164호) 제품, 노란볼라드는 GD2023 굿디자인 선정 제품입니다.",
  },
  {
    q: "어떤 곳과 일해 왔나요?",
    a: "세종시·서울시·경기도청·국립세종수목원·유니세프·세이브더칠드런·스타벅스·현대자동차 등과 함께했습니다. 누적 960여 건 가운데 63%가 공공기관·지자체 일이고, 거래처 278곳 중 129곳이 공공기관·지자체입니다.",
  },
];

const storyJsonLd = {
  "@context": "https://schema.org",
  "@type": "VideoObject",
  name: STORY_FILM.title,
  description: STORY_FILM.description,
  thumbnailUrl: `${site.url}${STORY_FILM.poster}`,
  contentUrl: `${site.url}${STORY_FILM.src}`,
  uploadDate: "2026-12-21T00:00:00+09:00",
  duration: "PT1M23S",
  inLanguage: "ko-KR",
  publisher: { "@id": `${site.url}/#organization` },
};

export default function AboutPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "회사소개", path: "/about" }]} />
      <PhotoHero
        title={
          <>
            디자인으로
            <br />
            공공의 가치를
            <br />
            만듭니다
          </>
        }
        description="안전한 보행환경과 작은 브랜드의 성장을 디자인으로 함께 만드는 회사, 퍼블릭아이디입니다."
        src="/work/cases/place-playbridge.webp"
        alt="강 위 보행교 바닥에 길게 붙인 과녁·사방치기 놀이 그래픽과 난간의 노란 배너"
        position="50% 100%"
      >
        <Button href="/contact" size="lg">상담·견적 문의</Button>
        <Link href="#work" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
          하는 일 보기
        </Link>
      </PhotoHero>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-6">
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
              작은 표지 하나가
              <br />
              거리를 바꿉니다
            </h2>
            <div className="mt-6 space-y-4 text-lg leading-relaxed text-ink-soft">
              <p>
                퍼블릭아이디는{" "}
                <b className="font-semibold text-ink">친환경 그래픽 노면표시재와 직물시트, 디자인 구독, 친환경 홍보판촉물</b>을
                주력으로 하는 산업디자인전문회사입니다.
              </p>
              <p>
                이 네 가지에서 안전시설관리 구독과 노란발자국, 노란볼라드, 웨이파인딩, 셉테드, 캠페인이
                나왔습니다. 공공과 민간을 잇는 친절한 디자인으로{" "}
                <b className="font-semibold text-ink">
                  아동·청소년·여성의 사회 문제
                </b>
                를 함께 풀고, 아이템 선정은 언제나 <b className="font-semibold text-ink">안전과 친환경</b>을
                최우선으로 합니다.
              </p>
              <p>
                그 전문성을 이제 작은 회사를 위한{" "}
                <b className="font-semibold text-ink">우리회사OS(AI 업무 시스템)</b>로 넓혀가고
                있습니다. 디자인이 만드는 안전과 가치를, 더 많은 곳에 더 가까이.
              </p>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-6" delay={80}>
            <div className="relative aspect-[16/10] overflow-hidden rounded-3xl border border-line bg-cloud">
              <Image
                src="/work/cases/place-curb.webp"
                alt="어린이보호구역 연석을 따라 붙인 주정차 금지 노면표시"
                fill
                sizes="(min-width:1024px) 568px, (min-resolution: 2.5dppx) 70vw, 100vw"
                className="object-cover"
              />
            </div>
            <dl className="mt-6 divide-y divide-line border-y border-line">
              {facts.map((f) => (
                <div key={f.k} className="flex gap-5 py-3.5">
                  <dt className="w-14 shrink-0 text-sm font-semibold text-teal-700">{f.k}</dt>
                  <dd className="break-keep text-sm font-medium leading-relaxed text-ink">{f.v}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </Container>
      </section>

      {/* 회사 이야기 애니메이션 — 2026-12-21 대표 "홈페이지에 잘 배치해서 넣어줘 … 무겁지 않게". 누르기 전엔 표지 그림 한 장(StoryFilm).
          2026-12-28 회사 소개 글 앞에서 뒤로 옮겼다 — 노란발자국 이야기가 회사 설명보다 먼저 나왔다 */}
      <section id="story" className="scroll-mt-24 border-t border-line bg-white py-16 sm:py-24">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(storyJsonLd).replace(/</g, "\\u003c") }}
        />
        <Container className="grid items-center gap-8 lg:grid-cols-12 lg:gap-14">
          <div className="lg:col-span-4">
            <h2 className="break-keep text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-[40px]">
              제가 왜 이 일을
              <br />
              하냐면요
            </h2>
            <p className="mt-5 break-keep text-lg leading-relaxed text-ink-soft">
              횡단보도에서 사고를 당한 뒤, 아이들이 매일 건너는 길이 걱정되기 시작했습니다. 대표 조용민이
              노란발자국을 붙이고 우리회사OS를 만들게 된 이야기를 83초 애니메이션에 담았습니다.
            </p>
          </div>
          <div className="lg:col-span-8">
            <StoryFilm place="about" sizes="(min-width:1024px) 760px, 100vw" />
          </div>
        </Container>
      </section>

      {/* 사업영역 — 옛 /work. 주력 넷 = 사진+글 큰 칸, 거기서 나온 여섯 = 작은 사진 줄, 우리회사OS = 띠 */}
      <section id="work" className="scroll-mt-24 border-t border-line bg-white py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
              사업영역
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              디자인부터 제작, 시공까지 한 회사에서 맡습니다. 전국 관공서·공공기관 현장에 직접 설치하고 점검합니다.
            </p>
          </Reveal>
          <ul className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2">
            {CORE.map((w, i) => (
              <Reveal as="li" key={w.title} delay={(i % 2) * 80}>
                <Link href={w.href} className="group block">
                  <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-line bg-cloud">
                    <Image src={w.img} alt={w.alt} fill sizes="(min-width:1200px) 556px, (min-width:640px) 50vw, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover" />
                    {w.tag && (
                      <span className="absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-teal-700">
                        {w.tag}
                      </span>
                    )}
                  </div>
                  <h3 className="mt-4 text-xl font-bold text-ink transition group-hover:text-teal-700">{w.title}</h3>
                  <p className="mt-2 break-keep text-[15px] leading-relaxed text-ink-soft">{w.desc}</p>
                </Link>
              </Reveal>
            ))}
          </ul>

          <h3 className="mt-16 text-xl font-bold tracking-tight text-ink sm:text-2xl">네 가지에서 나온 콘텐츠</h3>
          <ul className="mt-6 grid gap-x-6 gap-y-5 sm:grid-cols-2 lg:grid-cols-3">
            {GROWN.map((w) => (
              <li key={w.title}>
                <Link href={w.href} className="group flex items-center gap-4">
                  <span className="relative block aspect-square w-24 shrink-0 overflow-hidden rounded-xl bg-cloud">
                    <Image src={w.img} alt={w.alt} fill sizes="130px" className="object-cover" />
                  </span>
                  <span>
                    <span className="block font-bold text-ink transition group-hover:text-teal-700">{w.title}</span>
                    <span className="mt-1 block break-keep text-sm leading-relaxed text-ink-soft">{w.desc}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>

          <Link href="/os" className="group mt-14 grid overflow-hidden rounded-2xl bg-navy sm:grid-cols-2">
            <span className="flex flex-col justify-center p-7 sm:p-10">
              <span className="text-2xl font-extrabold tracking-tight text-white">우리회사OS</span>
              <span className="mt-3 break-keep leading-relaxed text-white/80">
                견적·수금·마감처럼 매주 돌아오는 회사 일 10가지를 우리 회사 방식대로 AI에 맡기는 업무 시스템.
              </span>
            </span>
            <span className="relative block aspect-[16/9] sm:aspect-auto sm:min-h-[220px]">
              <Image
                src="/os/layer1-sheet.webp"
                alt="우리회사OS 회사 기록을 한곳에 모은 화면(예시 데이터)"
                fill
                sizes="(min-width:640px) 560px, (min-resolution: 2.5dppx) 70vw, 100vw"
                className="object-cover object-left-top"
              />
            </span>
          </Link>
          <p className="mt-12 flex flex-wrap gap-x-8 gap-y-2 text-sm font-semibold">
            <Link href="/products" className="link-underline inline-flex min-h-11 items-center gap-1.5 text-teal-700">
              제품과 기준가 보기
            </Link>
            <Link href="/guide" className="link-underline inline-flex min-h-11 items-center gap-1.5 text-teal-700">
              칠하지 않고 붙이는 부착 가이드
            </Link>
            <Link href="/credibility" className="link-underline inline-flex min-h-11 items-center gap-1.5 text-teal-700">
              실적·인증 보기
            </Link>
          </p>
        </Container>
      </section>

      <section id="history" className="border-y border-line bg-cloud/50 py-20 sm:py-24">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              걸어온 길
            </h2>
          </Reveal>
          <ol className="mt-10 lg:mt-14 lg:grid lg:grid-cols-5 lg:gap-6">
            {history.map((h) => (
              <li key={h.y} className="grid grid-cols-[84px_1fr] gap-x-4 border-t border-ink/20 py-5 lg:block lg:border-t-2 lg:border-teal-700 lg:pb-0">
                <p className="num text-2xl font-extrabold tracking-tight text-teal-700 lg:text-[32px]">{h.y}</p>
                <div className="lg:mt-3">
                  <h3 className="break-keep font-bold leading-snug text-ink">{h.t}</h3>
                  <p className="mt-1 whitespace-pre-line break-keep text-[15px] leading-relaxed text-ink-soft">{h.d}</p>
                </div>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      {/* 사무실 3D — 2026-12-28 대표 "우리 홈페이지에도 올려줘 적당한 자리 찾아서". 쪽·메뉴를 늘리지 않고 회사소개 안에 둔다.
          3D(public/office)는 누른 사람만 받는다. 판 색 #e9ecec = 그림의 바탕색이라 이음매가 없다(그림을 바꾸면 같이 맞춘다).
          다시 뽑기 = 시스템-외부보관\2-자산\우리사무실-3D\홈페이지판.py */}
      <section id="office" className="scroll-mt-24 bg-white pt-20 sm:pt-28">
        <Container>
          <div className="grid overflow-hidden rounded-3xl bg-[#e9ecec] lg:grid-cols-12 lg:items-center">
            <div className="px-6 pt-10 sm:px-10 sm:pt-12 lg:col-span-5 lg:py-14 lg:pl-14 lg:pr-0">
              <h2 className="text-3xl font-extrabold leading-tight tracking-tight text-ink sm:text-4xl">
                저희가 일하는
                <br />
                사무실입니다
              </h2>
              <p className="mt-5 break-keep text-lg leading-relaxed text-ink-soft">
                디자인하는 책상과 출력·재단실이 한 공간에 있는 세종 사무실을 3D로 옮겼습니다. 바닥을 누르면 그
                자리로 걸어가고, 가구나 기계를 누르면 이름과 크기가 나옵니다.
              </p>
              <FullViewLink
                href="/office/index.html"
                label="사무실 둘러보기"
                title="퍼블릭아이디 사무실 3D"
                className="mt-8 inline-flex h-14 items-center justify-center whitespace-nowrap rounded-full bg-arch px-7 text-[15px] font-semibold text-white transition duration-300 hover:brightness-105 motion-reduce:transition-none"
              />
              <p className="mt-4 break-keep text-sm leading-relaxed text-ink-soft">
                휴대폰에서도 열립니다(약 5MB). 물건은 정리한 모습입니다.
              </p>
            </div>
            <FullViewLink
              href="/office/index.html"
              title="퍼블릭아이디 사무실 3D"
              className="group block lg:col-span-7"
              label={
                <Image
                  src="/office/cutaway-1228.webp"
                  alt="지붕을 연 퍼블릭아이디 사무실 3D: 로고 벽과 안내데스크, 책상, 대형 출력기, 작업대가 보인다"
                  width={1600}
                  height={1297}
                  sizes="(min-width:1024px) 660px, 100vw"
                  className="block h-auto w-full transition duration-700 group-hover:scale-[1.02] motion-reduce:transition-none"
                />
              }
            />
          </div>
        </Container>
      </section>

      <FaqBlock title="회사에 대해 자주 묻는 질문" items={ABOUT_FAQ} className="bg-white" />

      {/* 다음 행동 — 회사·사업영역을 본 뒤 상담으로(2026-09-27 동선 점검, 옛 /work 맺음).
          2026-12-04 회사소개는 두 손님(작은 회사·공공기관)이 다 보므로 공공안전 견적만 말하던 문구를 넓히고, 버튼 이름을 머리 버튼(상담·견적)과 맞췄다 */}
      <section className="border-t border-line bg-cloud/50 py-20 text-center sm:py-24">
        <Container>
          <h2 className="text-2xl font-bold text-ink sm:text-3xl">무엇부터 맡길지 알려 주세요</h2>
          <p className="mx-auto mt-3 max-w-xl text-ink-soft">
            하실 일과 장소를 알려 주시면 맞춤으로 안내해 드립니다.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button href="/contact">상담·견적 문의</Button>
            <Button href="/products" variant="outline">제품 보기</Button>
          </div>
          <p className="mt-6 text-sm text-ink-soft">
            소재부터 시공·관리까지 스크롤로 둘러보려면{" "}
            <a href="/world" className="font-semibold text-teal-700 hover:underline">
              퍼블릭아이디 3D 월드
            </a>
          </p>
        </Container>
      </section>
    </>
  );
}
