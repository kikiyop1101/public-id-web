// AI 에이전트용 마크다운 — 같은 주소를 `Accept: text/markdown`으로 부르거나 /md/<경로>·<경로>.md로 열면 이 글이 나간다(2026-10-08).
// 근거: 엑사(exa.ai)가 홈을 Accept: text/markdown·/index.md로 내주고, Claude Code 등은 이 헤더를 보낸다(Vercel·Cloudflare 가이드).
// 사실은 화면과 같은 정본(llms.txt·products.ts·os-lineup.ts·news.json·answers.json)에서만 조립한다 — 여기서 새 문구를 짓지 않는다.
// 빌드 때 만들 주소 목록은 mdPaths()가 정본이다. proxy.ts의 MD_PATH(경로 판정)는 엣지 번들을 가볍게 두려고 따로 둔다 — 둘을 같이 고친다.
import fs from "node:fs";
import path from "node:path";
import { site } from "@/lib/site";
import { PRODUCTS } from "@/lib/products";
import { CONTENT_PROPOSALS } from "@/lib/content-proposals";
import { OS_FAQ, OS_INDUSTRY, OS_JOBS, OS_SUMMARY, OS_TIERS } from "@/lib/os-lineup";
import { OS_JOB_DETAILS, osJobBySlug } from "@/lib/os-jobs";
import { news, getNews } from "@/lib/news";
import { answers, getAnswer } from "@/lib/answers";
import { searchSite } from "@/lib/site-search";

const url = (p: string) => `${site.url}${p === "/" ? "" : p}`;
const cell = (s: string) => s.replace(/\|/g, "\\|").replace(/\n/g, " ");

/** 모든 마크다운 문서 머리 — 어디서 왔고 사람용 원문이 어디인지 */
function head(title: string, pagePath: string): string {
  return `# ${title}\n\n> 출처: ${site.legalName}(${site.nameEn}) 공식 홈페이지 · 원문 ${url(pagePath)} · 회사 요약 ${site.url}/llms.txt\n`;
}

function mdHome(): string {
  const llms = fs.readFileSync(path.join(process.cwd(), "public", "llms.txt"), "utf8");
  const recent = news
    .slice(0, 5)
    .map((n) => `- [${n.title}](${url(`/news/${n.slug}`)}) — ${n.subtitle}`)
    .join("\n");
  return `${llms.trimEnd()}\n\n## 최근 소식\n${recent}\n`;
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
- 구축 상담: ${url("/contact")}
- 따로 드는 것: AI 구독료(월 3만 원 안팎부터, 값은 앤트로픽이 정하며 바뀔 수 있음, 이미 쓰고 있으면 추가 비용 없음)

## 맡길 수 있는 일 10가지

| 일 | 하는 일 | 자세히 | 지금 써 보기 |
|---|---|---|---|
${jobs}

## 가격

${tiers}

## 업종별로 먼저 쓰는 세 가지

${industry}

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
  const ex = j.example;
  const table = (rows: string[][]) =>
    [`| ${rows[0].map(cell).join(" | ")} |`, `|${rows[0].map(() => "---").join("|")}|`, ...rows.slice(1).map((r) => `| ${r.map(cell).join(" | ")} |`)].join("\n");
  const result = ex.out_rows?.length ? table(ex.out_rows) : ex.out_text ? ex.out_text.split("\n").map((l) => `> ${l}`).join("\n") : "";
  const free = j.paths.free ? url(j.paths.free) : url("/os#scan");
  return `${head(`우리회사OS ${j.name} — ${j.title.replace(/\n/g, " ")}`, `/os/jobs/${j.slug}`)}
${j.sub}

## 사장님이 한마디
- ${j.ask}
- ${j.ask_detail.replace(/\n/g, " ")}

## 돌아오는 것${ex.out_label ? ` — ${ex.out_label}` : ""}
${result}
${ex.check ? `\n${ex.check}.\n` : ""}
## 맡기면 이런 것이 나옵니다
${j.outputs.map((o) => `- ${o.name}: ${o.line}`).join("\n")}

## 이런 날에 씁니다
${j.pains.map((p) => `- ${p}`).join("\n")}

## 이 일은 이렇게 쓸 수 있습니다
- 무료로 써 보기: ${free}
${j.paths.quote ? `- 견적시스템: ${url("/os#quote-system")}\n` : ""}${j.paths.build ? `- 구축: ${url("/os#build")}\n` : ""}- 값: ${url("/os#price")}
${j.faq.length ? `\n${j.faq.map((f) => `**${f.q}** ${f.a}`).join("\n\n")}\n` : ""}
## 함께 쓰면 좋은 일
${j.related.map((s) => osJobBySlug(s)).filter((r): r is NonNullable<typeof r> => !!r).map((r) => `- ${r.name}: ${url(`/os/jobs/${r.slug}`)}`).join("\n")}

- 우리회사OS 전체: ${url("/os")}
`;
}

/** 빌드 때 미리 만드는 마크다운 주소(사람용 경로 기준). /search는 동적이라 뺀다. */
export function mdPaths(): string[] {
  return [
    "/",
    "/products",
    "/os",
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
