import type { NextConfig } from "next";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()",
  },
  {
    // Partial CSP on purpose: a full default-src/script-src policy would need
    // nonces for Next's inline bootstrap scripts, which SSG cannot provide.
    key: "Content-Security-Policy",
    value:
      "frame-ancestors 'none'; object-src 'none'; base-uri 'self'; form-action 'self'",
  },
];

const nextConfig: NextConfig = {
  // 2026-12-23 블로그 대표 그림(원본 최대 2MB)을 줄여 보낸다 — 우리 Supabase 저장소의 blog 폴더만
  images: {
    minimumCacheTTL: 2678400, // 31일 — 우리 저장소 그림을 포함해 모든 그림에 걸린다: 바꿀 땐 새 파일 이름(12-31, 4시간마다 다시 줄이던 것)
    remotePatterns: [
      { protocol: "https", hostname: "loosvurlqfiyiiskkopp.supabase.co", pathname: "/storage/v1/object/public/blog/**" },
    ],
  },
  experimental: {
    serverActions: {
      // 관리자 화면의 시공 사진·블로그 그림 업로드 여유(제보 사진은 2026-12-26부터 /api/safety-report로 받는다)
      bodySizeLimit: "8mb",
    },
  },
  async headers() {
    return [
      { source: "/(.*)", headers: securityHeaders },
      // 2026-09-17 대표 지시 — 사내 업무 웹앱 PI-System을 /pis로. 검색 차단(메뉴·사이트맵·robots 미기재).
      { source: "/pis/:path*", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      { source: "/pis", headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }] },
      // 2026-09-20 PI-System 「실무 도구」는 같은 주소(/pis/tools) iframe — 위 DENY·frame-ancestors 'none'을 이 경로만 같은 사이트 허용으로(뒤 항목이 덮는다)
      {
        source: "/pis/tools/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
      // 2026-09-30 아웃리치 제안서 열람 페이지(/p/<토큰>)가 같은 사이트의 /proposals/*.pdf 를 iframe 으로 넣는다 —
      // 전역 DENY·frame-ancestors 'none'이면 미리보기가 막혀 이 경로만 같은 사이트 허용으로(/pis/tools 와 같은 방식).
      {
        source: "/proposals/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
      // 2026-10-03 노란발자국 캠페인 게임(/campaign-game)이 같은 사이트의 /games/* 정적 게임을 iframe 으로 넣는다 — /proposals 와 같은 방식.
      {
        source: "/games/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
      // 2026-12-10 /os 자주 묻는 질문의 강의 자료(public/ai-note)를 같은 사이트 iframe으로 화면 가득 띄운다(FullViewLink) — /games 와 같은 방식.
      {
        source: "/ai-note/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
      // 2026-12-28 회사소개의 사무실 3D(public/office)를 같은 사이트 iframe으로 화면 가득 띄운다(FullViewLink) — /ai-note 와 같은 방식.
      {
        source: "/office/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
      // 2027-01-02 안전관리지도 탭 위쪽 3D(public/safety-map-3d)를 같은 사이트 iframe으로 — /office 와 같은 방식.
      {
        source: "/safety-map-3d/:path*",
        headers: [
          { key: "X-Frame-Options", value: "SAMEORIGIN" },
          { key: "Content-Security-Policy", value: "frame-ancestors 'self'; object-src 'none'; base-uri 'self'; form-action 'self'" },
        ],
      },
      // 도시 자료(5MB)는 폴더 이름이 내용 도장이라 바뀌면 주소가 바뀐다 — 한 번 받은 것은 다시 받지 않는다
      {
        source: "/safety-map-3d/d/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      // 2026-12-21 토스페이먼츠 결제(/os/pay·success·fail) — 결제창(iframe)이 Payment Request를 쓸 수 있게 이 경로만 payment를 연다(전역은 payment=()).
      {
        source: "/os/pay/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=*, usb=()" }],
      },
      // 같은 이유로 상품 구매(/shop/order·success·fail)
      {
        source: "/shop/:path*",
        headers: [{ key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=*, usb=()" }],
      },
      // 2027-01-02 자주 여는 쪽은 5분 안에 다시 열면 받아 둔 것을 바로 보인다(왕복 한 번을 줄임, 새로고침은 늘 새것). 크롬은 쪽에는 stale-while-revalidate를 쓰지 않는다
      ...["/", "/:page(products|os|subscribe|safety-map|about|contact|quote|credibility|news|answers|guide)"].map((source) => ({
        source,
        headers: [{ key: "Cache-Control", value: "public, max-age=300" }, { key: "Age", value: "0" }],
      })),
      // 2026-09-30 public 정적 자산 캐시 — 종전엔 전부 max-age=0(재방문마다 재검증).
      // 폰트는 파일이 바뀌지 않아 immutable, 이미지·영상은 파일명에 해시가 없어 1일(+7일 swr)만.
      // ⚠️ 경로가 아니라 확장자로만 거른다 — /os·/news·/products 같은 경로 패턴은 페이지(HTML)까지 캐시한다. PDF(/proposals)는 제외.
      // 같은 경로의 사진을 교체하면 방문자에게는 최대 하루 뒤에 반영된다.
      {
        source: "/fonts/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
      {
        source: "/:file(.*\\.(?:webp|png|jpg|jpeg|gif|svg|mp4|webm))",
        headers: [{ key: "Cache-Control", value: "public, max-age=86400, stale-while-revalidate=604800" }],
      },
      // 2026-12-06 일 상세페이지 첫 화면 영상·포스터(public/os/film) — 파일 이름에 -v1이 들어 있어 바뀌면 이름이 바뀐다. 위 확장자 규칙보다 뒤에 둬 이 경로만 1년 immutable로 덮는다.
      {
        source: "/os/film/:path*",
        headers: [{ key: "Cache-Control", value: "public, max-age=31536000, immutable" }],
      },
    ];
  },
  async rewrites() {
    // 2026-09-28 대표 지시 — 주소는 소문자 /pis. 경로 매칭은 대소문자 무시라 여기 redirect로는 무한 반복(09-17 실측) → 대문자 변형은 src/proxy.ts가 대소문자 구분해 /pis로 308.
    // PI-System 본체는 Vercel 프로젝트 pi-contract-web(정본 Agent/영업본부/PI-계약관리시스템). 여기선 주소만 빌려준다.
    return {
      beforeFiles: [
        { source: "/pis", destination: "https://pi-contract-web.vercel.app/" },
        { source: "/pis/:path*", destination: "https://pi-contract-web.vercel.app/:path*" },
        // 2026-12-04 대표 "데모 먼저 … 이게 가장 좋을듯해" — 우리회사OS 견적시스템 써 보기(정적, 브라우저 저장만). 파일 = public/os-demo/.
        { source: "/os/demo", destination: "/os-demo/index.html" },
      ],
      afterFiles: [],
      fallback: [],
    };
  },
  async redirects() {
    // Canonical host = www (metadataBase/sitemap/robots/JSON-LD all use www);
    // apex previously served duplicate 200s, splitting SEO signals.
    return [
      // 2026-11-26 세이프타운 디지털 디오라마(정적 3D 페이지, public/diorama-3d) — 짧은 주소.
      { source: "/diorama", destination: "/diorama-3d/index.html", permanent: false },
      // 2026-12-08 우리회사OS 해부도(정적 쪽, public/os-anatomy) — 짧은 주소. /os/<이름>은 위 301에 걸리므로 /os-anatomy로 둔다.
      { source: "/os-anatomy", destination: "/os-anatomy/index.html", permanent: false },
      // 2026-12-08 퍼블릭아이디 AI 작업 시스템 해부도(정적 쪽, public/system-anatomy) — 짧은 주소.
      { source: "/system-anatomy", destination: "/system-anatomy/index.html", permanent: false },
      // 2026-12-08 우리회사OS 견적시스템 해부도(정적 쪽, public/quote-anatomy) — 짧은 주소.
      { source: "/quote-anatomy", destination: "/quote-anatomy/index.html", permanent: false },
      // 2026-12-10 AI 노트 강의 자료(정적 발표 화면, public/ai-note) — 짧은 주소.
      { source: "/ai-note", destination: "/ai-note/index.html", permanent: false },
      // 2026-12-28 사무실 3D(정적 쪽, public/office) — 짧은 주소.
      { source: "/office", destination: "/office/index.html", permanent: false },
      // 2026-12-04 우리회사OS 10가지 개편 — 키트별 쪽(/os/<킷>) 47개를 없애고 /os로 잇는다. /os/demo(견적시스템 써 보기)와 점이 든 주소(public/os 그림 파일)는 뺀다 — redirects가 rewrites·정적 파일보다 먼저 돈다.
      // 2026-12-23 일별 상세의 윗주소(/os/jobs)로 들어오면 /os 맨 위가 아니라 10가지 일 목록으로 바로 보낸다
      { source: "/os/jobs", destination: "/os#kits", permanent: false },
      { source: "/os/:slug((?!demo$|pay$)[^/.]+)", destination: "/os", permanent: true },
      // 2026-12-15 네이버 블로그 11월 글 13편의 본문 링크가 발행 때 '/os</span>?utm…'로 깨져 나갔다 — 퍼센트 인코딩 그대로 적어야 맞는다(위 '/복제-노란발자국'과 같은 이유).
      { source: "/os%3C/span%3E", destination: "/os", permanent: true },
      // 2026-08-26 대표 지시 — /design 전용 페이지 복원("눌러서 다 볼 수 있던 게 없어졌다").
      // 08-25의 /design→/subscribe#design-system 301은 해제, 구독 안 요약 섹션은 유지.
      {
        // 2026-09-18 — 구 store 호스트의 /scan은 www로 바로(1단). next.config redirects가 proxy.ts(LEGACY_HOSTS 301)보다
        // 먼저 돌아 종전엔 store/scan → store/os#scan → www/os 2단이었다. 이 규칙이 아래 일반 /scan 규칙보다 앞서야 한다.
        source: "/scan",
        has: [{ type: "host", value: "(www\\.)?store\\.public-id\\.co\\.kr" }],
        destination: "https://www.public-id.co.kr/os#scan",
        permanent: true,
      },
      {
        // 2026-09-30 — apex(public-id.co.kr)/scan 도 www로 바로(1단). 종전엔 아래 일반 /scan 규칙이 먼저 잡혀
        // apex/scan → apex/os#scan → www/os 2단이었다. apex→www 308 자체는 맨 아래 규칙 그대로.
        source: "/scan",
        has: [{ type: "host", value: "public-id\\.co\\.kr" }],
        destination: "https://www.public-id.co.kr/os#scan",
        permanent: true,
      },
      {
        // 2026-08-26 대표 지시 — 무료 진단(/scan)을 우리회사OS 안으로 통합.
        // 발행물·봇 캐논에 나간 /scan 링크가 있어 삭제가 아니라 301로 물린다.
        source: "/scan",
        destination: "/os#scan",
        permanent: true,
      },
      // 2026-11-05 옛 Wix 사이트(~2026-06) 주소 — 카톡 공유·빙·네이버·애플봇이 아직 요청한다(11-04~05 Vercel 404 기록).
      // 옛 쪽 내용 기록이 없어(웨이백 보관 0) blank-N은 홈으로, '복제-노란발자국'은 노란발자국 제품 칸으로, Wix 사이트맵은 새 사이트맵으로.
      { source: "/blank-:n(\\d+)", destination: "/", statusCode: 301 },
      // '/복제-노란발자국' — 요청 주소는 퍼센트 인코딩으로 와서 한글 그대로 적으면 안 맞는다(11-05 next start 실측 404).
      { source: "/%EB%B3%B5%EC%A0%9C-%EB%85%B8%EB%9E%80%EB%B0%9C%EC%9E%90%EA%B5%AD", destination: "/products#footprint", statusCode: 301 },
      { source: "/:wix(pages|dynamic-pages)-sitemap.xml", destination: "/sitemap.xml", statusCode: 301 },
      // 2026-11-17 페이지 다이어트(대표 "페이지가 너무 많은 느낌 — 필요 없는 부분은 삭제해도") — 합치거나 없앤 6쪽의 옛 주소.
      // 발행물·검색 색인·AI 답변에 나간 링크가 있어 지우지 않고 301로 잇는다. 목적지를 www 절대 주소로 적어 apex·옛 store 호스트도 한 번에 간다.
      //  · /work(사업영역) → 회사소개 안 #work · /credentials(인증·특허) → 실적 안 #credentials
      //  · /press(보도자료 — 소식 43건이 전부 보도자료라 /news 와 같은 목록이었다) → /news
      //  · /estimate(견적 시뮬레이터) → 맞춤 견적 안 #simulator
      //  · /board(소통 게시판 — 4개월 동안 손님 글 0건·유흥 광고 스팸 1건, 무검수 즉시 공개) → 문의
      { source: "/work", destination: "https://www.public-id.co.kr/about#work", statusCode: 301 },
      { source: "/credentials", destination: "https://www.public-id.co.kr/credibility#credentials", statusCode: 301 },
      { source: "/press", destination: "https://www.public-id.co.kr/news", statusCode: 301 },
      { source: "/estimate", destination: "https://www.public-id.co.kr/quote#simulator", statusCode: 301 },
      { source: "/board/:path*", destination: "https://www.public-id.co.kr/contact", statusCode: 301 },
      // 2026-12-28 접은 사업의 소식 글을 내림 — 검색 색인에 남은 주소는 소식 목록으로(.md 판 포함)
      { source: "/news/safety-sign-700-catalog-online:md(\\.md)?", destination: "https://www.public-id.co.kr/news", statusCode: 301 },
      {
        source: "/:path*",
        has: [{ type: "host", value: "public-id.co.kr" }],
        destination: "https://www.public-id.co.kr/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
