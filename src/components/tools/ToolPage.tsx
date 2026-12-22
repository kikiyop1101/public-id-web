import Link from "next/link";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import Container from "@/components/Container";
import FaqBlock from "@/components/FaqBlock";
import { DOC_TOOLS } from "@/lib/doc-tools";
import type { DocKind } from "@/lib/doc-sheet";
import { site } from "@/lib/site";
import DocMaker from "./DocMaker";
import { FormLink, OsLink } from "./ToolLinks";

/** 무료 문서 도구 한 쪽 — 첫 화면에서 바로 쓰고, 다 쓴 뒤에 우리회사OS 길 하나와 자주 묻는 것을 만난다 */
export default function ToolPage({ kind }: { kind: DocKind }) {
  const tool = DOC_TOOLS[kind];
  const pair = DOC_TOOLS[kind === "statement" ? "quote" : "statement"];
  const appLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: tool.h1,
    url: `${site.url}${tool.path}`,
    description: tool.description,
    applicationCategory: "BusinessApplication",
    operatingSystem: "웹 브라우저",
    inLanguage: "ko",
    isAccessibleForFree: true,
    offers: { "@type": "Offer", price: "0", priceCurrency: "KRW" },
    featureList: ["카톡·문자·엑셀에서 붙여 넣으면 품목으로 정리", "부가세 별도·포함·면세 계산", "한글 금액 표기", "A4 PDF 저장·인쇄·공유", "도장 사진 넣기", "가입·워터마크·광고 없음"],
    provider: { "@id": `${site.url}/#organization` },
  };
  return (
    <>
      <BreadcrumbLd trail={[{ name: tool.h1, path: tool.path }]} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appLd).replace(/</g, "\\u003c") }} />

      <Container className="pb-20 pt-9 sm:pt-12 lg:pt-14">
        <DocMaker kind={kind}>
          <h1 className="text-4xl font-extrabold leading-[1.15] tracking-[-0.025em] text-ink lg:text-5xl">{tool.h1}</h1>
          <p className="mt-4 break-keep text-[17px] leading-relaxed text-ink-soft lg:text-lg">{tool.lead}</p>
          <p className="mb-9 mt-3 flex gap-2 break-keep text-[15px] leading-relaxed text-ink">
            <svg className="mt-[3px] h-[18px] w-[18px] shrink-0 text-teal-700" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
              <rect x="5" y="11" width="14" height="9" rx="2" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" />
            </svg>
            적은 내용은 이 기기에만 남습니다.
          </p>
        </DocMaker>

        <p className="mt-2 border-t border-line pt-7 text-[15px] leading-loose text-ink-soft">
          빈 양식만 필요하시면{" "}
          {tool.forms.map((f, i) => (
            <span key={f.href}>
              {i > 0 && " · "}
              <FormLink tool={kind} href={f.href} file={f.file}>
                {f.label}
              </FormLink>
            </span>
          ))}
          <br />
          짝이 되는 도구:{" "}
          <Link href={pair.path} className="font-semibold text-teal-700 underline underline-offset-4 hover:no-underline">
            {pair.h1}
          </Link>
        </p>
      </Container>

      <section className="bg-navy text-white">
        <Container className="grid gap-6 py-14 lg:grid-cols-[1fr_auto] lg:items-center lg:gap-12 lg:py-16">
          <div>
            <h2 className="break-keep text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">{tool.osTitle}</h2>
            <p className="mt-3 max-w-2xl break-keep text-[17px] leading-relaxed text-white/80">{tool.osText}</p>
          </div>
          <OsLink tool={kind} className="inline-flex h-12 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold text-navy transition hover:bg-teal-100">
            견적시스템 보기
          </OsLink>
        </Container>
      </section>

      <FaqBlock title={tool.faqTitle} items={tool.faq} />
    </>
  );
}
