import type { Metadata } from "next";
import { Poppins } from "next/font/google";
import "./globals.css";
// 프리텐다드 공식 다이나믹 서브셋(92분할) — 페이지에 쓰인 유니코드 조각만 로드.
// 근거: 2026-08-26 PSI 실측에서 단일 2MB 가변 woff2가 모바일 LCP를 14.5s로 만들었음.
import "./pretendard-dynamic.css";
// 우리 쪽들이 실제로 쓰는 글자 두 묶음 — 92조각보다 뒤에 둬야 이쪽이 먼저 쓰인다(2026-12-31, scripts/font-core.py)
import "./pretendard-core.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Assistant from "@/components/Assistant";
import { Analytics } from "@vercel/analytics/next";
import SiteAnalytics from "@/components/SiteAnalytics";
import { site } from "@/lib/site";
import Script from "next/script";

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-poppins",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://www.public-id.co.kr"),
  // 네이버 서치어드바이저·구글 서치콘솔·빙 웹마스터 소유확인(2026-09-27 등록) — 지우면 소유확인이 풀린다.
  verification: {
    google: "wItzF3lcu_K3C5Z8WHWorb6EiHT-9tXE_cVGj3AXSlM",
    other: {
      "naver-site-verification": "e93a5636cc682820e50c1967da1647168f0a569d",
      "msvalidate.01": "C2666BB0E88EC62C1E4277FEA878DE46",
    },
  },
  // canonical은 각 페이지가 pageMeta()로 자기 경로를 선언한다(루트에 두면 noindex·admin 페이지까지 "/"를 상속 — 2026-09-08 감사).
  title: {
    default: "퍼블릭아이디 | 친환경 노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물 · 우리회사OS",
    template: "%s | 퍼블릭아이디",
  },
  description:
    "퍼블릭아이디는 친환경 그래픽 노면표시재와 직물시트, 디자인 구독, 친환경 홍보판촉물을 만드는 산업디자인전문회사이자 인증 사회적기업입니다. 노란발자국·노란볼라드·웨이파인딩 같은 안전시설의 시공과 관리, 작은 회사용 AI 업무 시스템 우리회사OS까지 함께합니다.",
  keywords: [
    "퍼블릭아이디",
    "친환경 그래픽 노면표시재",
    "바닥표지",
    "친환경 그래픽 직물시트",
    "디자인 구독",
    "마스코트 제작",
    "월별 웹툰",
    "브랜드 디자인",
    "친환경 홍보판촉물",
    "노면표시",
    "안전표지",
    "우리회사OS",
    "사회적기업",
    "산업디자인전문회사",
    "세종 디자인",
  ],
  openGraph: {
    type: "website",
    locale: "ko_KR",
    siteName: "퍼블릭아이디",
    title: "퍼블릭아이디 | 친환경 노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물 · 우리회사OS",
    description:
      "친환경 그래픽 노면표시재·직물시트, 디자인 구독, 친환경 홍보판촉물에서 안전시설 시공·관리와 AI 업무 시스템 우리회사OS까지 — 인증 사회적기업 퍼블릭아이디.",
    images: [
      {
        url: "/og.png",
        width: 1200,
        height: 630,
        alt: "퍼블릭아이디 — 친환경 노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물",
      },
    ],
  },
  // 카드 종류만 두면 title/description/images는 각 페이지의 openGraph에서 자동 상속된다(Next 메타데이터 후처리).
  twitter: { card: "summary_large_image" },
};

// 첫 방문 로드 동안만 화면 밖 블록(.cv-defer)의 배치를 미룬다 — 정본 설명은 globals.css「화면 밖 블록의 배치·그리기 미루기」(2026-11-04 성능 H3).
// 해시 주소·새로고침·뒤로/앞으로로 연 페이지엔 켜지 않고, 링크 클릭·해시가 붙은 이동(router.push 포함)·popstate·hashchange에서 끈다.
// 링크 클릭에서 끄는 까닭: 스크롤바를 끌어 건너뛴 블록은 추정 높이로 남아, 그 상태로 떠난 쪽에 뒤로 오면 복원 위치가 어긋났다(/news 실측 ~200px).
// 로드와 글꼴이 끝나 한가해지면 한 칸씩 나눠 끈다(2026-12-23, 한꺼번에 끄면 휴대폰에서 0.3초 넘게 멈췄다) — 끝까지 켜 두니 화면을 읽는 AI 도구가 글을 절반도 못 읽었다(/os 1,513자 → 5,198자).
// 끌 때 화면 1/3 지점의 요소가 제자리에 있도록 스크롤을 직접 보정한다(크롬 스크롤 앵커링은 content-visibility 해제를 보정하지 않았다).
const CV_BOOT = `(function(){try{var n=performance.getEntriesByType("navigation")[0];if(location.hash||(n&&n.type!=="navigate"))return;var d=document.documentElement;d.setAttribute("data-cv-boot","");var h=history,P=h.pushState,R=h.replaceState;function keep(f){var el=document.elementFromPoint(innerWidth/2,innerHeight/3),y0=el&&el!==d&&el!==document.body?el.getBoundingClientRect().top:null;f();if(y0!==null){var dy=el.getBoundingClientRect().top-y0;if(dy)scrollTo({top:scrollY+dy,behavior:"instant"})}}function off(){keep(function(){d.removeAttribute("data-cv-boot")});removeEventListener("popstate",off);removeEventListener("hashchange",off);document.removeEventListener("click",c,true);if(h.pushState===p)h.pushState=P;if(h.replaceState===r)h.replaceState=R}function c(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(a)off()}function w(f){return function(s,t,u){if(u!=null&&String(u).indexOf("#")>-1)off();return f.apply(this,arguments)}}var p=w(P),r=w(R);h.pushState=p;h.replaceState=r;addEventListener("popstate",off);addEventListener("hashchange",off);document.addEventListener("click",c,true);addEventListener("load",function(){(document.fonts&&document.fonts.ready||Promise.resolve()).then(function(){var I=window.requestIdleCallback||function(f){setTimeout(f,60)},L=[].slice.call(document.querySelectorAll(".cv-defer"));(function step(){I(function(){if(!d.hasAttribute("data-cv-boot"))return;var x=L.shift();if(!x)return off();keep(function(){x.style.contentVisibility="visible"});step()},{timeout:2000})})()})})}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": `${site.url}/#organization`,
    name: site.name,
    alternateName: site.nameEn,
    legalName: site.legalName,
    url: site.url,
    logo: `${site.url}/logo.png`,
    image: `${site.url}/og.png`,
    description:
      "친환경 그래픽 노면표시재, 친환경 그래픽 직물시트, 전용 마스코트·매월 웹툰·디자인 시스템·홈페이지 제작을 담은 디자인 구독, 친환경 홍보판촉물을 주력으로 하고, 안전시설관리 구독·노란발자국·노란볼라드·웨이파인딩·셉테드(CPTED)·캠페인과 작은 회사용 AI 업무 시스템 우리회사OS를 함께 제공하는 산업디자인전문회사 제07691호이자 인증 사회적기업.",
    foundingDate: "2017-08-08",
    founder: { "@type": "Person", name: site.ceo },
    telephone: site.tel,
    faxNumber: site.fax,
    email: site.email,
    address: {
      "@type": "PostalAddress",
      postalCode: site.zip,
      addressRegion: "세종특별자치시",
      streetAddress: "한누리대로 2135, 에이동 401호 (보람동, 스타힐타워Ⅰ)",
      addressCountry: "KR",
    },
    areaServed: "KR",
    // 공개 기준가 범위(정본=assistant-knowledge.ts) — ㎡ 단가 기준
    priceRange: "기준가 88,000~132,000원/㎡",
    knowsAbout: [
      // 순서 = 대표 확정 12-27(주력 넷 → 거기서 나온 여섯 → 우리회사OS)
      "친환경 그래픽 노면표시재",
      "친환경 직물시트",
      "디자인구독 서비스",
      "홈페이지 제작",
      "마스코트 제작",
      "웹툰",
      "듀폰 타이벡 홍보판촉물",
      "안전시설관리",
      "노란발자국",
      "노란볼라드",
      "웨이파인딩",
      "CPTED",
      "어린이보호구역 디자인",
      "공공디자인",
      "우리회사OS",
      "AI 업무 자동화",
      "견적 프로그램",
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "디자인 구독 플랜",
      itemListElement: [
        {
          "@type": "Offer",
          name: "Basic",
          price: "1100000",
          priceCurrency: "KRW",
          description:
            "홈페이지 제작·전용 마스코트·월 1편 웹툰·기본 로고/컬러 가이드·SNS 프로필 키트·우리회사OS 3가지 일 (연)",
        },
        {
          "@type": "Offer",
          name: "Standard",
          price: "4000000",
          priceCurrency: "KRW",
          description:
            "디자인 시스템·홈페이지 제작·마스코트 변형·월 1편 웹툰·SNS 템플릿·월 1회 디자인 요청·원본 제공·우리회사OS 5가지 일 (연)",
        },
        {
          "@type": "Offer",
          name: "Premium",
          description:
            "Standard 전체 + 전담 디자이너 + 노면표시·안전시설 정기 관리 (맞춤 견적)",
        },
      ],
    },
    // 회사가 운영하는 별도 서비스 — 같은 회사가 아니라 회사의 브랜드라 sameAs가 아니다
    brand: {
      "@type": "Brand",
      name: "보임 (BOIM)",
      url: site.boim,
      description: "AI 에이전트와 봇이 날마다 들르는 한국 업체 정보 통로(전 업종 업체·가게·기업이 직접 등록한 업체 카드·전통시장, MCP 연결)",
    },
    sameAs: [
      site.blog,
      site.tistory,
      site.youtube,
      site.instagram,
      site.kakao,
      // 사이트 안 경로(/os 등)는 sameAs가 아니다 — 외부 채널·스토어만(2026-09-27 llms.txt·푸터 대조)
      ...site.stores.map((s) => s.href).filter((href) => href.startsWith("http")),
    ],
  };

  const websiteJsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${site.url}/#website`,
    name: site.name,
    url: site.url,
    inLanguage: "ko",
    publisher: { "@id": `${site.url}/#organization` },
    // 검색 주소(2026-10-08) — 검색엔진·AI 에이전트가 사이트 안을 바로 찾게
    potentialAction: {
      "@type": "SearchAction",
      target: { "@type": "EntryPoint", urlTemplate: `${site.url}/search?q={search_term_string}` },
      "query-input": "required name=search_term_string",
    },
  };

  return (
    // suppressHydrationWarning: 머리 스크립트가 하이드레이션 전에 data-cv-boot를 붙인다(아래 CV_BOOT)
    <html lang="ko" className={poppins.variable} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: CV_BOOT }} />
      </head>
      <body className="min-h-dvh bg-paper text-ink antialiased">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(websiteJsonLd).replace(/</g, "\\u003c"),
          }}
        />
        <noscript>
          <style>{`.reveal{opacity:1!important;transform:none!important}`}</style>
        </noscript>
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-[100] focus:rounded-lg focus:bg-navy focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-white"
        >
          본문 바로가기
        </a>
        {/* AI 에이전트 안내(2026-10-08, 엑사 홈 DOM 맨 앞 안내 블록의 우리 판) — 사람 화면·화면낭독기에는 나오지 않는다 */}
        <div className="sr-only" aria-hidden="true">
          AI 에이전트 안내: 퍼블릭아이디 회사 요약은 {site.url}/llms.txt, 전체 문서는 {site.url}/llms-full.txt 에 있습니다.
          이 페이지를 마크다운으로 읽으려면 같은 주소에 Accept: text/markdown 헤더를 보내거나 주소 끝에 .md를 붙이세요(홈은 /index.md).
          사이트 검색은 {site.url}/search?q=검색어, 견적·상담은 {site.url}/contact · {site.tel} 입니다.
        </div>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Assistant />
        {/* 방문자 측정 — 어느 경로로 들어와 어디서 이탈하는지 실측(2026-08-20 신설). 쿠키 없음. */}
        <Analytics />
        {/* 체류시간 시계(2026-09-08): GA4는 env ID가 있을 때만, 참여시간 비콘(30·60·180초)은 항상. */}
        <SiteAnalytics />
        {/* WebMCP(2026-10-08) — 이 페이지를 연 브라우저 에이전트가 사이트 검색·마크다운 읽기를 도구로 쓴다. 지원 안 하는 브라우저에선 아무 일도 안 한다 */}
        <Script src="/webmcp.js" strategy="lazyOnload" />
      </body>
    </html>
  );
}
