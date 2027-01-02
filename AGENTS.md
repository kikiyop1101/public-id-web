<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

Next.js 16.4.x(정확한 버전은 package.json의 next). `node_modules/next/dist/docs/`가 없으면(클론/CI 환경) 공식 nextjs.org 문서를 참조하거나 document-specialist에 위임한다.

## Commands

- dev: `npm run dev` (localhost:3000)
- build: `npm run build` (⚠️ git push 전 필수 — 빌드 깨진 채 push 금지. master push 시 Vercel 프로덕션 public-id.co.kr 자동 재배포)
- lint: `npm run lint` (스크립트는 `eslint`)
- deploy: `git push` (master → Vercel 자동 재배포, `npx vercel --prod` 수동 불필요)
- 소식(/news — 목록 컴포넌트 NewsListSection. 보도자료 탭 /press 는 2026-11-17 /news 로 합쳤다) 데이터 = `src/content/news.json`(최신이 맨 앞, 화면에 날짜를 내지 않음 — 대표 확정 2026-09-08. 기계용 `datePublished`만 있다 — 사이트맵 lastmod·JSON-LD용, 화면 비표시, 2026-09-12). 볼트 `Agent\콘텐츠본부\보도자료\publisher\news_publish.py`가 주 3건(월·수·금) 자동으로 검증→선두 삽입→build→commit→push 한다. 손으로 고칠 땐 slug 유일·플레인 텍스트 문단만 지키면 된다.

- IndexNow(빙·네이버·얀덱스 등, 구글 미지원) 자동 제출 = `.github/workflows/indexnow.yml` → `scripts/indexnow.mjs`. Vercel 프로덕션 배포 성공 시 직전 성공 배포 커밋과 diff해 바뀐 공개 URL만 제출한다(`src/app/<경로>` → 그 경로, `news.json` → 바뀐 글·/news·/press·홈, 공용 파일·public 자산처럼 애매한 변경 → sitemap lastmod 최근 7일 URL). 공개 URL 목록은 `sitemap.ts`의 routes를 읽으므로 새 페이지는 거기 넣으면 된다. 키 파일 `public/9706e13d3e584e3e0a8eac7f7ff78fdd.txt`(공개가 원래 설계)는 지우지 말 것. 수동: `node scripts/indexnow.mjs --base <sha> --dry-run`, 큰 개편 땐 `--all`.
- **SEO·AEO 구조 점검(2026-11-04)**: 빌드 뒤 `node scripts/seo-audit.mjs` — 빌드 결과를 임시 포트로 띄워 깨진 내부 링크·#앵커, 사이트맵↔색인 대상 쪽, JSON-LD 문법·필수 칸·빈 값, 제목 ≤60자·설명 ≤160자, `/md`·`llms-full.txt`·`public/llms.txt`가 현재 쪽과 맞는지 본다(문제 있으면 종료 코드 1). 사이트맵에 일부러 안 넣는 쪽은 스크립트의 `SITEMAP_EXCLUDED`에 이유와 함께 적는다. 제목·설명 길이는 `pageMeta()`가 자동으로 맞춘다(`fitTitle`·`fitDescription`). 디자인시스템 정적 문서(`public/design-docs`)를 다시 내보내면 `node scripts/design-docs-meta.mjs`로 설명·canonical을 다시 넣는다(사이트맵은 그 묶음의 `search-index.json`에서 자동).
- **신청 길 시험(2026-12-23)**: 접수·알림·결제 코드(`src/app/quote/actions.ts`·`api/inquiry-relay`·`api/payments`·`lib/notify`·`lib/hermes-relay`)를 고치면 `npm test`(= `scripts/lead-flow.test.mjs`, 가짜 저장소·봇·토스로 돌아 실제 발송 0건). 지키는 것 = 저장·봇 알림·회사 메일 가운데 하나라도 된 것이 확인될 때만 '접수됐습니다' · 결제는 주문서(leads 한 줄, `utm` = `order:pending` → 승인을 부르기 직전 `order:approving` → `order:approved`)가 먼저 저장돼야 승인하고, 승인되거나 승인 여부를 모르면 '신규 신청'으로 올라간다.
- **현장 사진(2026-12-29)**: 문의·견적 신청의 사진은 글이 접수된 뒤 화면이 한 장씩 `api/lead-photos`로 올린다(비공개 버킷 `lead-photos/<신청 id>/<번호>.jpg`, 만드는 SQL = `docs/sql/2026-12-29-lead-photos.sql`). 글 접수를 사진에 묶지 않고, 못 간 장수를 접수 화면이 그대로 말한다. 관리자 화면에서 신청을 지우면 사진도 지운다.
- **신청서 걸어 보기(2026-12-26)**: `node scripts/form-walk.mjs [주소]`(1분 남짓) — 진짜 화면을 손님처럼 눌러 본다: 화면이 깨어나기 전에 적은 글·고른 사진이 남는지, 두 번 눌러도 한 번만 가는지, 끊김·서버 오류·답 없음에 안내가 나오고 다시 보낼 수 있는지, 계산기 값, 휴대폰 옆 넘침. 보내기는 시험이 모두 붙잡는다. 배포가 끝나면 `.github/workflows/form-walk.yml`이 운영 화면에 저절로 돌리고, 신청서(`LeadForm`·`ReportForm`·`ContactForm`·`QuoteApply`)나 계산기를 고치면 push 전에 `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=x npm run build && npm start`를 띄워 로컬 주소로도 돌린다. 지키는 것 = 신청서는 `Suspense` 안에 두지 않는다(깨어날 때 갈아 끼워져 적은 글이 지워진다) · 답 없음에는 늦어도 견적·문의 20초, 사진이 붙는 제보 60초 안에 안내한다.
- **따로 된 정적 쪽**(`/os/demo`·해부도 3장)의 방문·누름은 `/track.js`(`src/app/track.js/route.ts`)가 GA4에 남긴다. 해부도는 볼트에서 다시 만들어 덮어쓰므로 seo-audit이 그 줄이 있는지 본다.
- **AI 에이전트 층(2026-10-08, 엑사 구조 대조)**: 같은 주소에 `Accept: text/markdown`을 보내거나 `<주소>.md`·`/index.md`를 열면 `src/proxy.ts`가 `/md/...`(정적, `src/lib/agent-md.ts`)로 넘긴다. 마크다운 판 = `/`(llms.txt+최근 소식)·`/products`·`/os`·`/os/jobs/<일>`·`/quote`·`/contact`·`/subscribe`·`/credibility`·`/festival`·`/products/venture-nara`·`/news/<글>`·`/answers/<질문>`·`/search?q=`(동적). **새 종류의 페이지에 마크다운을 붙이려면 agent-md.ts의 `mdFor`·`mdPaths`와 proxy.ts의 `MD_PATH`를 같이 고치고, 그 페이지 `pageMeta`에 `markdown: true`**(→ `<link rel="alternate" type="text/markdown">`). `/llms-full.txt`는 빌드 때 전 문서를 합친다(손 정본은 `public/llms.txt`). 검색 주소 `/search?q=`(noindex, `src/lib/site-search.ts` — 헤더 검색과 같은 규칙 + 소식·질문 답변·킷 상세), WebSite `SearchAction`, `public/webmcp.js`(브라우저 에이전트용 읽기 전용 도구 3개)·신청서 선언형 도구(LeadForm `AGENT_FORM`, 보내기는 사람이 누른다), layout 맨 앞 `sr-only` 에이전트 안내 문단.
- **우리회사OS 버전·업데이트 기록(2026-12-24)**: 자료는 `src/lib/os-updates.ts` 하나(볼트 `Agent\관리본부\우리회사OS\버전-기록.json`에서 `gen_os_jobs_ts.py --write`가 만든다, 손으로 고치지 않는다). `/os#updates`·`/os/jobs/<일>#updates`·JSON-LD·`/os.md`·사이트맵 lastmod·사이트 검색·상담 도우미가 모두 여기서 읽으니(`src/lib/os-release.ts`) 번호와 날짜를 다른 곳에 적지 않는다. 이미 한 일만 적고 앞으로의 일정이나 무료 업데이트는 약속하지 않는다.
- **홈 첫 화면 = 빛의 다리(2026-12-31, 대표 "저 코드를 활용해서 어울리게 우리 메인화면을 바꿔줘")**: 코드로 지은 3D 밤 광장(`src/components/light/`, WebGL2 three.js, 읽는 법 = 그 폴더 `README.md`). 로고의 다리가 빛으로 서고 그 창에서 실제 시공 영상(`public/hero/arch.mp4`, 휴대폰은 `arch-m-av1.mp4`→`arch-m.mp4`)이 돈다. 앞에는 사업 여섯 장면이 확정 순서로 선다. 내리면 아치를 지나 영상이 화면을 채우고 실적 숫자(credibility.ts)가 나온다. 첫 그림(LCP)은 찍어 둔 `public/light/first-*.webp`이고 3D가 준비되면 스며든다. 장면·카메라를 바꾸면 이 그림도 다시 찍는다. WebGL이 없으면 그림과 영상 한 장으로, 움직임 줄이기면 붙잡지 않고 두 칸으로 편다. 영상은 실적을 말하는 자리라 AI 생성 영상을 쓰지 않는다. **되돌리기 = git 태그 `home-before-light-2026-12-31`**.
- 홈 구조(2026-12-31): 첫 화면(새 소식 한 줄·제목·장면 설명·버튼 둘·장면 여섯) → `TrustBar` 고객사 이름 줄 → `ProductGateway` = 질문창 `HeroAsk`(찾기 = 사이트 검색 / AI에게 묻기 = 도우미에 `pi:open-assistant` 이벤트 `detail.q`로 질문 전달) + 주력 넷의 네모 사진(아치 띠는 12-31 대표 "쌩뚱맞고 보기싫어"로 뺐다, 아치는 첫 화면 하나만) + 거기서 나온 여섯 링크 + 우리회사OS 큰 칸(대표가 정한 화면) → 작품 줄 → `DesignRefStrip`(시안 사이트 public-greensign.com의 `refs.json`을 1시간마다 읽어 최근 4건, 실패·0건이면 안 그림) → 디오라마 입구 → `ProofSection` 근거 탭 3개(수치는 BRAND_CONSTANTS 기관·연도 병기, 숨은 탭도 HTML에 남기고 탭 전환은 JS 없이 라디오+`:has()` — 클라이언트 탭은 휴대폰 TBT를 약 110ms 늘려 교체) → 체험·영상 → 소식 → FAQ → `ContactCTA`(첫 화면과 같은 광장의 정지 그림 `public/light/close-*.webp`). 머리 메뉴는 홈 첫 화면(`[data-over="dark"]`) 위에서만 비치는 바탕에 흰 글자다.
- **회사를 소개하는 순서(대표 확정 2026-12-27, 정본 = 볼트 `Agent\PI정본\BRAND_CONSTANTS.md` §사업 순서)**: 주력 넷(친환경 그래픽 노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물) → 거기서 나온 여섯(안전시설관리 구독 · 노란발자국 · 노란볼라드 · 웨이파인딩 · 셉테드 · 캠페인) → 우리회사OS. 제목·설명(`layout.tsx`·홈·`manifest.ts`), 구조화 데이터, `/about`, `public/llms.txt`, 푸터, 상담 도우미, 공유 그림 `og.png` 글자가 이 순서다. 노란발자국이나 우리회사OS를 회사의 1번으로 앞세우지 않는다. 예외 = 머리 메뉴 맨 앞 칸 우리회사OS(대표 12-05)와 홈 세 갈래의 큰 칸은 대표가 따로 정한 화면이라 그대로 둔다.
- **사진(2026-12-23)**: 시공 사진 정본 = `public/work/cases/`(긴 변 1600px webp, 얼굴·타사 로고·날짜 없는 것) · 사진이 오른쪽 끝까지 나가는 첫 화면 = `PhotoHero` · 같은 자리 전후 = `BeforeAfter`(두 장을 같은 구도로 맞춰 넣는다) · `/design` 정물 = `scripts/design-still/`(인쇄물 원고 → Blender 렌더) · 쪽마다 다른 공유 그림 = `public/og/<쪽>.jpg`를 `pageMeta({ images })`로. 이미지 캐시가 31일(`minimumCacheTTL`)이라 바꿀 땐 새 파일 이름을 쓴다.
- **화면 글꼴(2026-12-31, 2027-01-02 고침)**: `pretendard-core.css`(우리 쪽들이 실제로 쓰는 글자 한 묶음, 135KB)만 화면을 막고 받는다. 묶음에 없는 드문 글자는 `public/fonts/pretendard-dynamic/list-*.css`(공식 92조각)를 `layout.tsx`의 REST_FONT가 필요할 때만 끼운다(쪽에 묶음 밖 한글이 있을 때·손님이 글을 적기 시작할 때·안전관리 지도) — 끼우는 순간 쪽 전체를 다시 배치해 늘 부르면 느리고, 글꼴을 preload하면 첫 글자가 늦는다(재 봄). 나중에 받아 온 글을 그리는 쪽을 새로 만들면 REST_FONT의 주소 조건에 넣는다. 묶음은 `npm run build` 뒤 `scripts/font-core.py <PretendardVariable.ttf>`로 다시 만든다.
- **쪽 사이 이동(2027-01-02)**: 링크는 `next/link`가 아니라 `@/components/Link`(보통 `<a>`)를 쓴다. 쪽은 브라우저가 옮기고, 누르기 전에 `layout.tsx`의 speculation rules가 다음 쪽을 미리 그려 둔다(데이터 절약·배터리 절약이면 브라우저가 스스로 안 함). 그래서 ① 쪽이 열릴 때 도는 집계·3D·기록은 `src/lib/when-shown.ts`의 `whenShown`/`calmly`로 감싼다(안 그러면 안 연 쪽도 방문으로 센다) ② 값을 바꾸거나 돈·접수가 걸린 주소는 `layout.tsx`의 `NEVER`에 넣는다 ③ 같은 쪽 안에서 적던 글을 지키며 주소만 바꿀 때만 `next/link`+`data-soft`(견적 계산기 → 신청서).
- **쪽 무게 상한(2027-01-02)**: `seo-audit.mjs`의 `WEIGHT_MAX`(그림 빼고 받는 양 280KB, 스크립트 190KB, gzip). 넘으면 상한을 올리기 전에 무엇이 늘었는지 본다. 화면 막힘은 이 검사가 못 잰다.
- **이 PC에서 `form-walk.mjs`를 돌릴 때**: 예비 메일 키가 운영에만 있어 `NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY=test npm run build`로 지어야 `/quote` 세 항목이 통과한다(보내기는 시험이 모두 붙잡는다).
- **해가 바뀌어도 맞는 말(2026-12-31)**: 연도는 `src/lib/year.ts thisYear()`(한국 시각)로 쓴다. 소식 글의 '올해·내년·지난해'는 `news.ts`가 해가 바뀌면 쓴 해의 연도로 바꿔 보여 준다(원문 JSON은 그대로). 버셀이 홈을 다시 구울 때 `usePathname()`이 `/index`로 온다 — 홈인지 볼 때 둘 다 본다.
- **가입 없이 쓰는 문서 도구(2026-12-23)**: `/tools/statement`(거래명세서) · `/tools/quote`(견적서) — 검색으로 들어온 사장님이 주문 글을 붙여 넣어 PDF까지 가져가고 우리회사OS를 만나는 자리. 한 엔진이다: 종이 배치 = `src/lib/doc-sheet.ts`(mm 단위 그릴 것 목록 하나를 화면 SVG·PDF·그림이 함께 그린다), 붙여 넣기 읽기 = `doc-parse.ts`(정해진 규칙, 서버·AI 없음), PDF·그림 = `doc-export.ts`(jsPDF는 저장할 때만 받는다), 기기 저장 = `doc-memory.ts`, 문구·질문 = `doc-tools.ts`, 화면 = `src/components/tools/`. **적은 내용은 서버로 보내지 않는다**(화면에 그렇게 적혀 있으니 지킨다 — 화면 녹화 도구를 다시 붙이면 이 두 쪽은 가린다). 계산·읽기 규칙을 고치면 `npm test`. PDF 글꼴(`public/fonts/pretendard-doc-*.ttf`)을 바꾸면 글자 폭 표 `doc-font-widths.json`도 같이 뽑는다. 기록 = GA4·Vercel의 `tool_use`·`tool_pdf`·`tool_share`·`tool_print`·`tool_image`·`tool_form`(빈 양식, GA4만)·`tool_to_os`(우리회사OS로 넘어감).
- **사무실 3D(2026-12-28)**: 회사소개 `/about#office`에서 누르면 `public/office/index.html`이 화면 가득 뜬다(`FullViewLink`, 누른 사람만 약 5MB). 손으로 고치지 않고 `시스템-외부보관\2-자산\우리사무실-3D\홈페이지판.py`로 다시 뽑는다(이름에 해시가 붙은 `img/`까지 통째로 바뀐다). 판 배경 `#e9ecec`는 `cutaway-*.webp`의 바탕색이다. 문의 쪽 주소 칸에서도 잇는다.
- **쪽 구성(2026-11-17 다이어트, 대표 "페이지가 너무 많은 느낌 — 필요 없는 부분은 삭제해도")**: 합친 쪽은 그 쪽 안의 자리로 잇고 옛 주소는 `next.config.ts` 301 — 사업영역 `/work` → `/about#work` · 인증·특허 `/credentials` → `/credibility#credentials` · 보도자료 `/press` → `/news` · 견적 시뮬레이터 `/estimate` → `/quote#simulator`(시뮬레이터 = `src/app/quote/EstimateClient.tsx`, 같은 쪽 신청서 `#apply`로 `?items=`를 넘긴다) · 소통 게시판 `/board` → `/contact`(손님 글 0건·스팸 1건이라 없앴다, DB 표 `board_posts`·`board_comments`는 남아 있다). 헤더 = 메뉴 5(하위 19줄) + 버튼 2(우리회사OS·상담·견적) — 게임·진단·웹툰·제보는 헤더에 두지 않고 푸터 '체험·참여'와 홈 `PlayStrip`(체험 3 + 영상 3칸)에서 닿는다. 메뉴·푸터 = `src/lib/site.ts`, 검색 = `src/lib/search-index.ts`, 사이트맵 = `src/app/sitemap.ts`, AI용 = `public/llms.txt` — 쪽을 더하거나 빼면 넷을 같이 고친다. 새 쪽을 더하기 전에 기존 쪽 안의 자리(#)로 넣을 수 있는지 먼저 본다(방문 기록 = Vercel Web Analytics 경로별).
- **페이지 메타데이터는 `pageMeta()`(`src/lib/seo.ts`) 하나로 쓴다**(2026-09-08 감사). Next는 openGraph를 병합이 아니라 통째 교체하므로 손으로 `openGraph: {…}`를 쓰면 og:image·siteName이 사라지고, 안 쓰면 홈 문구가 상속된다. 새 페이지 = `export const metadata: Metadata = pageMeta({ title, description, path })`. 루트 layout에는 canonical을 두지 않는다. FAQ가 있는 페이지는 `FaqBlock`(FAQPage JSON-LD 동반)으로.

- **개인정보처리방침(`src/app/privacy/page.tsx`)은 실제 데이터 흐름과 같이 고친다.** 양식·알림·분석·AI 처리에 외부 서비스를 새로 붙이거나 떼면 5번(위탁)과 6번(국외 이전 — 사업자명·소재 국가·문의처·항목·목적)을 같은 커밋에서 고치고 시행일을 바꾼다. 사업자 정보는 그 사업자의 공식 방침에서 확인한다(2026-09-30 실측: 문의 중계 `inquiry-relay` → 회사 봇 서버·OpenAI 처리와 GA4·Clarity 실사용이 방침에 빠져 있었다. Clarity는 2026-12-23에 걷었다 — 아무도 안 읽었다).

환경 함정(Windows PowerShell): npx가 차단되면 npm.cmd 절대경로로 우회 — `& 'C:\Program Files\nodejs\npm.cmd' exec <pkg>` (또는 Bash 툴 사용).

배포 검증: push 후 https://public-id.co.kr 를 실제 브라우저로 렌더해 눈으로 확인한다(curl은 Cloudflare 봇차단으로 403). **데스크톱+모바일 2벌 필수** — `node <시스템>\Agent\관리본부\_tools\shot.mjs <url> <out> [--mobile]`. 홈의 스크롤 연동(아치를 지나 시공 영상으로 들어가는 구간)은 `--scroll` 연속 프레임으로 겹침·잘림을 본다(정본 = `_design-system\design.md` §5 스크롤 연동, 2026-09-03).

클라우드 세션(볼트 없이 이 저장소만 클론된 환경): 시각 규칙 = `docs/design-canon.md`(볼트 `Agent\PI정본\_design-system\design.md` 사본, 화면을 바꾸기 전에 읽는다). `shot.mjs`가 없으니 Playwright로 데스크톱 1440px·모바일 390px 2벌을 캡처해 확인한다. master에 직접 push하지 말고 브랜치+PR로 낸다(master = 프로덕션 자동 배포). PR 본문 맨 위에 **의도 5줄**(문제 — 요청자 말 그대로 · 성공한 모습 — 눈·숫자로 확인되는 한 문장 · 닿는 곳 · 지킬 것/안 할 것 · 가정), 그 아래 검증(빌드·데스크톱/모바일 캡처 경로)을 '성공한 모습'에 대어 적는다(2026-10-24, 앤트로픽 intent.md·코드 리뷰 방식 — 검토는 그 의도 대비 빠진 것만).

## 공개 카피 절대규칙 (사이트 카피 수정 시 위반 금지)

- 마스코트는 항상 '퍼이'(청록 펭귄). 일반명칭('마스코트 펭귄' 등) 금지.
- '노란발자국'은 제품명으로만 쓴다(공동사용 상표, 단독 소유 아님). 또한 차도가 아니라 인도/보도의 횡단 대기 공간 표시다.
- 특허는 '자체 특허(제10-1974029호)와 국제특허 보유'라고 표기할 수 있다. 유럽특허 번호는 쓰지 않는다(대표 12-31). 법적 권리 주장(침해 경고 등)은 하지 않는다. 노란볼라드에는 '특허' 표현 금지(디자인등록·GD2023 선정).
- 협력·제조 기관은 일반화한다(특정 기관 단정 금지). 단 시공실적·고객사 레퍼런스 실명 표기는 허용(대표 확정 2026-08-26 — /credibility 등).
- 회사 규모 수치(임직원·매출)는 비공개.
- 가격은 '기준가'로 표기하고 정확한 견적은 문의로 안내한다.
- 노면표시재 = 인쇄된 알루미늄 박판 점착식 스티커(특허·미끄럼저항 72BPN(FITI)). 페인트 도색 아님.
- 목록 외 제품·모르는 사실 환각 금지.

⚠️ 이 규칙의 단일 출처와 전체 문구는 `src/lib/assistant-knowledge.ts`의 절대 규칙 블록이다. 카피 변경 전 그 블록을 확인하고 양쪽을 어긋나게 두지 말 것(중복 작성 금지, 출처를 가리킬 것).

## 변경 금지 (의도적 설계)

- `src/lib/clientLinks.ts`의 SALT·ADMIN_KEY 평문 상수는 현 공개 쇼케이스 설계상 의도적 수용 — 데이터 비공개 전환 전까지 env var로 옮기거나 토큰 스킴을 바꾸지 말 것(발주처 전용 링크 /safety-map/c/<token>·관리자 목록 /safety-map/links 키 입력(POST·쿠키 세션, 2026-11-22부터 ?key= 쿼리는 안 받음) 깨짐 — 옛 /api/facility-links는 2026-06-14에 없앰).
- `next.config.ts`의 부분 CSP(form-action/frame-ancestors만)는 SSG nonce 한계로 의도적 — default-src/script-src 임의 추가 금지.
- apex→www 308 redirect·보안헤더 5종은 의도적 유지.
- `vercel.json` `regions: ["syd1"]` = 함수를 DB(Supabase, 호주 시드니) 옆에서 돌린다(2026-11-05 운영 실측 TTFB 중앙값 /safety-report·/board(2026-11-17 없앰)·/blog: iad1 1.49·0.99·0.99초 → icn1 0.78·0.56·0.57초 → syd1 0.45·0.30·0.34초). 지역을 바꾸면 개인정보처리방침 6번 Vercel 서버 처리 지역도 같은 커밋에서 고친다.
- `.env*`·`.omc/`·`_세션복원-홈페이지.md`·`안전관리지도-운영가이드.md`·`.vercel`은 gitignore 유지(절대 커밋·추적 금지).

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
