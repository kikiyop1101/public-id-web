// AI 에이전트용 마크다운 — 같은 주소를 `Accept: text/markdown`으로 부르거나 /md/<경로>·<경로>.md로 열면 이 글이 나간다(2026-10-08).
// 근거: 엑사(exa.ai)가 홈을 Accept: text/markdown·/index.md로 내주고, Claude Code 등은 이 헤더를 보낸다(Vercel·Cloudflare 가이드).
// 사실은 화면과 같은 정본(llms.txt·products.ts·os-lineup.ts·news.json·answers.json)에서만 조립한다 — 여기서 새 문구를 짓지 않는다.
// 빌드 때 만들 주소 목록은 mdPaths()가 정본이다. proxy.ts의 MD_PATH(경로 판정)는 엣지 번들을 가볍게 두려고 따로 둔다 — 둘을 같이 고친다.
import type { DocKind } from "@/lib/doc-sheet";
import { DOC_TOOLS } from "@/lib/doc-tools";
import fs from "node:fs";
import path from "node:path";
import { site } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { CONTENT_PROPOSALS } from "@/lib/content-proposals";
import { smartstoreUrl, STICKER_FACT, STICKERS } from "@/lib/store-stickers";
import { OS_FAQ, OS_INDUSTRY, OS_JOBS, OS_PRICE, OS_SUMMARY, OS_TIERS } from "@/lib/os-lineup";
import { OS_JOB_DETAILS, osJobBySlug } from "@/lib/os-jobs";
import { OS_BUYER_NOTE, OS_RELEASE_NOTE } from "@/lib/os-release";
import { OS_UPDATES, osUpdatesBySlug, type OsRelease } from "@/lib/os-updates";
import { news, getNews } from "@/lib/news";
import { answers, getAnswer } from "@/lib/answers";
import { searchSite } from "@/lib/site-search";
import { QUOTE_FAQ, UNIT, won } from "@/lib/estimate";
import { beforeAfter, clients, credentialGroups, credibility, documents, placeShots, requestDocs } from "@/lib/credibility";
import { SUBSCRIBE_FAQ, SAFETY_CARE, SUBSCRIBE_PLANS } from "@/lib/subscribe";
import { FESTIVAL_PROCESS, FESTIVAL_PRODUCTS } from "@/lib/festival";
import { ALL_ITEMS, FACTS, PRODUCTS as VN_PRODUCTS, VENTURE_NARA_URL, vnOrderUrl, vnPrice } from "@/data/venture-nara";

const url = (p: string) => `${site.url}${p === "/" ? "" : p}`;
const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

/** 모든 마크다운 문서 머리 — 어디서 왔고 사람용 원문이 어디인지 */
function head(title: string, pagePath: string): string {
  return `# ${title}\n\n> 출처: ${site.legalName}(${site.nameEn}) 공식 홈페이지 · 원문 ${url(pagePath)} · 회사 요약 ${site.url}/llms.txt\n`;
}

/** 업데이트 기록 한 버전 — 화면(/os#updates·/os/jobs/<일>#updates)과 같은 os-updates.ts */
const releaseMd = (r: OsRelease) => `- ${r.version} (${r.dateText})\n${r.changes.map((c) => `  - ${c}`).join("\n")}`;

function mdHome(): string {
  const llms = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  const recent = news
    .slice(0, 5)
    .map((n) => `- [${n.title}](${url(`/news/${n.slug}`)}) — ${n.subtitle}`)
    .join("\n");
  const versions = OS_UPDATES.map((p) => `${p.name} ${p.releases[0].version}(${p.releases[0].dateText})`).join(" · ");
  return `${llms.trimEnd()}\n\n## 우리회사OS 지금 버전\n${versions}. 고친 기록: ${url("/os#updates")}\n\n## 최근 소식\n${recent}\n`;
}

function mdProducts(): string {
  const body = PRODUCTS.map((p) => {
    const lines = [`## ${p.name}`, "", `${p.tagline}. ${p.summary}`, ""];
    if (p.basePrice) lines.push(`- 가격: ${p.basePrice}`);
    for (const pt of p.points) lines.push(`- ${pt.text}`);
    lines.push(`- 자세히: ${url(p.anchor)}`);
    return lines.join("\n");
  }).join("\n\n");
  return `${head("퍼블릭아이디 제품", "/products")}
가격은 모두 기준가(부가세 포함)이며 정확한 견적은 규격·수량·현장 조건에 따라 문의로 안내합니다. 기준가 계산 ${url("/quote#simulator")} · 맞춤 견적 ${url("/quote")} · 전화 ${site.tel}

${body}

## 한 장부터 사는 문구 스티커

${STICKER_FACT}. 견적 없이 네이버 스마트스토어에서 바로 주문합니다.

${STICKERS.map((s) => `- ${s.name} — ${s.place}: ${smartstoreUrl(s.no, "md")}`).join("\n")}

## 콘텐츠별 제안서 PDF

${CONTENT_PROPOSALS.map((c) => `- ${c.code} ${c.title} — ${c.desc} (${c.pages}쪽): ${url(c.file)}`).join("\n")}
`;
}

function mdOsHub(): string {
  const jobs = OS_JOBS.map((j) => {
    const slug = OS_JOB_DETAILS.find((d) => d.name === j.name)?.slug;
    return `| ${cell(j.name)} | ${cell(j.line)} | ${slug ? url(`/os/jobs/${slug}`) : ""} | ${j.href ? url(j.href.startsWith("#") ? `/os${j.href}` : j.href) : ""} |`;
  }).join("\n");
  const tiers = OS_TIERS.map((t) => `### ${t.name} — ${t.price}${t.vat ? "(부가세 포함)" : ""}\n${t.items.map((x) => `- ${x}`).join("\n")}`).join("\n\n");
  const industry = OS_INDUSTRY.map(([n, js]) => `- ${n}: ${js.join(" · ")}`).join("\n");
  return `${head("우리회사OS — 회사 일 10가지를 우리 회사 방식대로", "/os")}
${OS_SUMMARY}

- 견적시스템 써 보기(가입 없음, 입력 내용은 브라우저에만 저장): ${url("/os/demo")}
- 3분 무료 진단: ${url("/os#scan")}
- 구축 상담: ${url("/contact")} · 전화 ${site.tel}
- 따로 드는 것: AI 구독료(월 3만 원 안팎부터, 값은 앤트로픽이 정하며 바뀔 수 있음, 이미 쓰고 있으면 추가 비용 없음)

## 맡길 수 있는 일 10가지

| 일 | 하는 일 | 자세히 | 지금 써 보기 |
|---|---|---|---|
${jobs}

## 가격

${tiers}

## 업종별로 먼저 쓰는 세 가지

${industry}

## 업데이트 기록

${OS_BUYER_NOTE}

${OS_RELEASE_NOTE} 10가지 일은 지금 버전만 적고, 지난 기록은 일마다 있는 문서에 있습니다.

${OS_UPDATES.map((p) => `### ${p.name}\n${(osJobBySlug(p.slug) ? p.releases.slice(0, 1) : p.releases).map(releaseMd).join("\n")}`).join("\n\n")}

## 자주 묻는 질문

${OS_FAQ.flatMap((f) => [`### ${f.q}`, f.link ? `${f.a} [${f.link.label}](${f.link.href.startsWith("/") ? url(f.link.href) : f.link.href})` : f.a]).join("\n")}
`;
}

function mdNews(slug: string): string | null {
  const n = getNews(slug);
  if (!n) return null;
  const body = n.body.map((para) => (para.startsWith("### ") ? `\n${para}` : para)).join("\n\n");
  return `${head(n.title, `/news/${n.slug}`)}
**${n.subtitle}**

${body}
`;
}

function mdAnswer(slug: string): string | null {
  const a = getAnswer(slug);
  if (!a) return null;
  const t = a.table;
  const table = [
    `| ${t.columns.map(cell).join(" | ")} |`,
    `|${t.columns.map(() => "---").join("|")}|`,
    ...t.rows.map((r) => `| ${r.map(cell).join(" | ")} |`),
  ].join("\n");
  const ours = a.ours.items.map((it, i) => `${a.ours.ordered ? `${i + 1}.` : "-"} **${it.title}** — ${it.text}`).join("\n");
  const faq = a.faq.map((f) => `### ${f.q}\n${f.a}`).join("\n\n");
  const actions = a.actions.map((x) => `- [${x.label}](${url(x.href)})`).join("\n");
  return `${head(a.question, `/answers/${a.slug}`)}
${a.answer}

## ${t.title}

${table}

## ${a.ours.title}

${ours}

## 자주 묻는 질문

${faq}

## 다음 행동

${actions}
`;
}

const faqMd = (items: { q: string; a: string }[]) => `## 자주 묻는 질문\n\n${items.map((f) => `### ${f.q}\n${f.a}`).join("\n\n")}`;

function mdQuote(): string {
  return `${head("맞춤 견적 · 기준가 계산", "/quote")}
가격은 모두 기준가(부가세 포함)이며 시공비·출장비와 디자인비는 별도입니다. 정식 견적서는 신청하면 담당자가 확인해 이메일로 보냅니다.

## 공개 기준가

| 품목 | 기준가(부가세 포함) |
|---|---|
| 친환경 그래픽 노면표시재 | ${won(UNIT.roadmark)}/㎡ |
| 친환경 그래픽 직물시트 | ${won(UNIT.fabric)}/㎡ |
| 노란발자국 전면형(1세트 = 횡단보도 한 곳 양쪽) | ${won(UNIT.footprintFront)}~/세트 |
| 노란발자국 우측면형(1세트 = 횡단보도 한 곳 양쪽) | ${won(UNIT.footprintSide)}~/세트 |
| 아이타존 전체형 | ${won(UNIT.aitazone)}~/세트 |

## 신청하는 길

- 기준가 계산(규격·수량을 넣으면 합계, 산출서 A4 PDF 저장): ${url("/quote#simulator")}
- 견적 신청서(성함·이메일 필수, 관심 제품·희망 시기·함께 필요한 서류·현장 사진 선택): ${url("/quote#apply")}
- 전화 ${site.tel} · 이메일 ${site.email} · 카카오톡 채널 ${site.kakao}

${faqMd(QUOTE_FAQ)}
`;
}

function mdContact(): string {
  return `${head("상담·견적 문의", "/contact")}
- 전화: ${site.tel}
- 카카오톡 채널: ${site.kakao}
- 이메일: ${site.email}
- 팩스: ${site.fax}
- 주소: (${site.zip}) ${site.address.replace("\n", " ")}
- 문의 양식: ${url("/contact")} (현장 사진 5장까지 붙일 수 있음)
- 시공·제품 견적: ${url("/quote")}
- 우리회사OS: ${url("/os")}
`;
}

function mdSubscribe(): string {
  const plans = SUBSCRIBE_PLANS.map((t) => `### ${t.name} — ${t.price}${t.price.endsWith("원") ? `${t.period}(부가세 포함 기준가)` : ""}\n\n${t.tagline}\n\n${[...t.features, `${t.kit.label}: ${t.kit.items.join(" / ")}`].map((x) => `- ${x}`).join("\n")}`).join("\n\n");
  return `${head("디자인 구독·안전시설관리 구독", "/subscribe")}
마스코트·매월 웹툰·디자인 시스템·홈페이지 제작을 담은 디자인 구독과, 시공 후 1년 동안 관리하는 안전시설관리 구독입니다. 상담 ${url("/contact")}

## 디자인 구독 요금

${plans}

## 안전시설관리 구독 요금

- ${SAFETY_CARE.price}(${SAFETY_CARE.terms}). 시공 후 1년 동안 정기 점검과 보수를 맡습니다. 제품 값은 따로입니다.
- 3D 안전관리 지도: ${SAFETY_CARE.map} 세종 행정중심복합도시 지도 ${url("/safety-map")}

${faqMd(SUBSCRIBE_FAQ)}
`;
}

function mdCredibility(): string {
  const c = credibility;
  const pct = (rows: readonly { label: string; pct: number }[]) => rows.map((r) => `- ${r.label}: ${r.pct}%`).join("\n");
  return `${head("실적·인증", "/credibility")}
${c.period} 실제 실행 이력 기준 집계입니다.

- 누적 프로젝트: ${c.totalProjects}건
- 함께한 거래처: ${c.totalClients}곳(공공기관·지자체 ${c.publicOrgs}곳)
- 재거래율: ${c.repeatRatePct}%

## 같은 자리 전후 사진

${beforeAfter.map((x) => `- ${x.title}: ${x.desc}`).join("\n")}

## 장소별 실제 시공

${placeShots.map((x) => `- ${x.place}: ${x.what} (${x.product})`).join("\n")}

## 고객 구성(건수 비중)

${pct(c.segmentMix)}

## 사업영역 구성(건수 비중)

${pct(c.lineDistribution)}

## 주요 고객

${clients.map((x) => `- ${x.label}: ${x.names}`).join("\n")}

${credentialGroups.map((g) => `## ${g.label}\n\n${g.items.map((i) => `- ${i.t}: ${i.d}`).join("\n")}`).join("\n\n")}

## 결재에 붙일 서류

${documents.map((d) => `- ${d.title}(PDF ${d.pages}쪽): ${d.desc} ${url(d.file)}`).join("\n")}
- 기준가 산출서(A4 PDF): ${url("/quote#simulator")}
- 요청하면 메일로 보내는 서류: ${requestDocs.join(", ")} — ${url("/credibility#documents")}
`;
}

function mdFestival(): string {
  return `${head("축제·행사 공간 브랜딩 — 바닥·벽 그래픽", "/festival")}
행사장 바닥·계단·벽면에 붙이는 친환경 그래픽과 타이벡 현수막·홍보판촉물을 디자인부터 제작·부착 시공·철거까지 한 번에 진행합니다. 신청 ${url("/festival#apply")}

${FESTIVAL_PRODUCTS.map((p) => `## ${p.name}\n\n- 쓰는 곳: ${p.where}\n- 가격: ${p.price} (${p.priceNote})\n${p.points.map((x) => `- ${x}`).join("\n")}`).join("\n\n")}

## 진행 순서

${FESTIVAL_PROCESS.map((s, i) => `${i + 1}. ${s.step} — ${s.desc}`).join("\n")}
`;
}

function mdVentureNara(): string {
  const groups = VN_PRODUCTS.map((p) => `## ${p.name} ${p.count}\n\n${p.desc}\n\n| 모델명 | 상품 | 규격 | 소재 | 벤처나라 등록가(원, 부가세 포함) | 주문 화면 |\n|---|---|---|---|---|---|\n${p.groups.flatMap((g) => g.items.map((i) => `| ${i.code} | ${cell(i.name)} | ${i.size} | ${g.material} | ${vnPrice(i.code)} | ${vnOrderUrl(i.code)} |`)).join("\n")}`).join("\n\n");
  return `${head(`조달청 벤처나라 바로 주문 ${ALL_ITEMS.length}종`, "/products/venture-nara")}
${FACTS.round} 벤처나라제품 지정 · ${FACTS.ours} · 지정 기간 ${FACTS.period}
조달청 벤처나라에서 바로 주문합니다. 아래 표의 주문 화면을 열면 로그인 안내창이 먼저 뜨는데, '아니요'를 누르면 상품과 값이 보이고 기관 계정으로 로그인하면 주문할 수 있습니다. 벤처나라 첫 화면(${VENTURE_NARA_URL}) 검색칸에 '퍼블릭아이디'를 넣어도 32개 모델이 모두 나옵니다. 휴대폰에서는 나라장터 앱 설치 안내로 넘어가니 PC에서 엽니다.
규격 변경·시공 포함 견적: ${url("/quote#apply")} · 전화 ${site.tel}. 부착 시공비는 등록가와 따로 안내합니다.

${groups}
`;
}

/** 검색 결과 — /search?q= 를 마크다운으로(동적) */
export function mdSearch(q: string): string {
  // 제목에 반영하는 검색어는 줄바꿈·마크다운 기호를 빼 가짜 공지·링크 삽입을 막는다(보안 스캔 F2)
  const shown = q.replace(/[\r\n#>*_`\[\]()<|~]/g, " ").replace(/\s+/g, " ").trim();
  const hits = searchSite(q, 12);
  const list = hits.length
    ? hits.map((h) => `- [${h.label}](${h.external ? h.href : url(h.href)}) — ${h.group} · ${h.desc}`).join("\n")
    : `- 맞는 페이지가 없습니다. 회사 요약 ${site.url}/llms.txt 또는 문의 ${url("/contact")} · 전화 ${site.tel}`;
  return `${head(`퍼블릭아이디 사이트 검색: ${shown || "(빈 검색어)"}`, `/search?q=${encodeURIComponent(q)}`)}
${list}
`;
}

function mdOsJob(slug: string): string | null {
  const j = osJobBySlug(slug);
  if (!j) return null;
  const free = j.paths.free ? url(j.paths.free) : url("/os#scan");
  return `${head(`우리회사OS ${j.name} — ${j.title.replace(/\n/g, " ")}`, `/os/jobs/${j.slug}`)}
${j.sub}

## 말하면 이런 것이 나옵니다
${j.stage.map((s) => `- "${s.ask}"${s.detail ? `(${s.detail})` : ""} → ${s.name}: ${s.line}. 결과 그림 ${url(s.full)}`).join("\n")}

${j.check}

## 이 일만 따로 사기 — ${won(j.price)}(부가세 포함, 한 번 사면 월 이용료 없음)
${j.tools.map((t) => `- ${t.name}: ${t.line}`).join("\n")}
${j.store ? `- 구매 페이지: ${j.store}\n` : ""}- 필요한 것: 윈도우 PC 한 대. 말로 시키려면 클로드 구독이나 코덱스(없으면 도구 창에서 단추로)

### 하지 않는 것
${j.nots.map((n) => `- ${n}`).join("\n")}

### 업데이트 기록
${OS_BUYER_NOTE}
${osUpdatesBySlug(j.slug)!.releases.map(releaseMd).join("\n")}

## 이런 날에 씁니다
${j.pains.map((p) => `- ${p}`).join("\n")}

## 다르게 시작하기
- 무료로 써 보기: ${free}
${j.paths.quote ? `- 견적시스템 ${won(OS_PRICE.quote)}: ${url("/os#quote-system")}\n` : ""}${j.paths.build ? `- 구축 ${won(OS_PRICE.build)}(10가지 일 모두): ${url("/os#build")}\n` : ""}
${j.faq.length ? `\n${j.faq.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}\n` : ""}
## 함께 쓰면 좋은 일
${j.related.map((s) => osJobBySlug(s)).filter((r): r is NonNullable<typeof r> => !!r).map((r) => `- ${r.name}: ${url(`/os/jobs/${r.slug}`)}`).join("\n")}

- 우리회사OS 전체: ${url("/os")}
`;
}

function mdDocTool(kind: DocKind): string {
  const t = DOC_TOOLS[kind];
  const pair = DOC_TOOLS[kind === "statement" ? "quote" : "statement"];
  return `${head(`${t.h1} — 가입 없이 쓰는 무료 도구`, t.path)}
${t.lead}

- 쓰는 법: ${t.pasteLabel} → 자동으로 나뉜 품목을 확인 → 우리 회사 이름을 한 번 적기 → PDF 저장·인쇄·카톡으로 보내기
- 붙여 넣는 글의 예: ${t.placeholder.split("\n").join(" / ")}
- 자동으로 되는 것: 부가세 별도·포함·면세 계산, 합계와 한글 금액, 여러 장 넘김${kind === "statement" ? ", 한 장에 두 벌(공급받는자·공급자 보관용)" : ", 유효기간·납품 기한·결제 조건"}, 도장 사진 바탕 지우기
- 값: 무료. 가입·워터마크·광고 없음. 적은 내용은 쓰는 사람의 기기(브라우저)에만 저장
- 빈 양식: ${t.forms.map((f) => `[${f.label}](${url(f.href)})`).join(" · ")}
- 짝이 되는 도구: [${pair.h1}](${url(pair.path)})

## ${t.faqTitle}

${t.faq.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}

## ${t.osTitle}

${t.osText} ${url("/os#quote-system")}
`;
}

/** 한 쪽짜리 글 판 — 여기 넣는 주소는 proxy.ts MD_PATH와 그 쪽 pageMeta의 markdown: true를 같이 고친다 */
const PAGE_MD: Record<string, () => string> = {
  "/quote": mdQuote,
  "/contact": mdContact,
  "/subscribe": mdSubscribe,
  "/credibility": mdCredibility,
  "/festival": mdFestival,
  "/products/venture-nara": mdVentureNara,
  "/tools/statement": () => mdDocTool("statement"),
  "/tools/quote": () => mdDocTool("quote"),
};

/** 빌드 때 미리 만드는 마크다운 주소(사람용 경로 기준). /search는 동적이라 뺀다. */
export function mdPaths(): string[] {
  return [
    "/",
    "/products",
    "/os",
    ...Object.keys(PAGE_MD),
    ...OS_JOB_DETAILS.map((j) => `/os/jobs/${j.slug}`),
    ...news.map((n) => `/news/${n.slug}`),
    ...answers.map((a) => `/answers/${a.slug}`),
  ];
}

/** 사람용 경로 → 마크다운. 없는 경로면 null */
export function mdFor(pagePath: string): string | null {
  if (pagePath === "/") return mdHome();
  if (pagePath === "/products") return mdProducts();
  if (pagePath === "/os") return mdOsHub();
  if (PAGE_MD[pagePath]) return PAGE_MD[pagePath]();
  const job = pagePath.match(/^\/os\/jobs\/([^/]+)$/);
  if (job) return mdOsJob(decodeURIComponent(job[1]));
  const m = pagePath.match(/^\/(news|answers)\/([^/]+)$/);
  if (!m) return null;
  const slug = decodeURIComponent(m[2]);
  if (m[1] === "news") return mdNews(slug);
  return mdAnswer(slug);
}

export function mdResponse(body: string, pagePath: string, status = 200): Response {
  return new Response(body, {
    status,
    headers: {
      "Content-Type": "text/markdown; charset=utf-8",
      Vary: "Accept",
      "X-Robots-Tag": "noindex",
      Link: `<${url(pagePath)}>; rel="canonical"`,
    },
  });
}
