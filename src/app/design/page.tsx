import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import DesignTokenDemo from "@/components/sections/DesignTokenDemo";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "디자인 시스템 — 체험 데모와 구독 안내",
  description:
    "퍼블릭아이디가 직접 만들어 쓰는 디자인 시스템을 체험해 보세요. 색 하나를 바꾸면 명함부터 현수막까지 한 번에 바뀌고, 디자인 구독으로 그 체계를 귀사의 것으로 만들어 드립니다.",
  path: "/design",
});

const problems = [
  {
    q: "“로고 최신 파일이 어디 있죠?”",
    a: "부서마다, 업체마다 다른 로고와 색. 자료를 찾는 시간부터 비용입니다.",
  },
  {
    q: "“지난번 현수막이랑 색이 달라요.”",
    a: "매번 새로 맞추다 보면 같은 회사 산출물인데 매번 다른 회사처럼 보입니다.",
  },
  {
    q: "“업체 바뀌니 처음부터 다시래요.”",
    a: "규칙이 문서로 없으면 담당자·업체가 바뀔 때마다 처음부터 다시 시작합니다.",
  },
];

const stats = [
  { v: "395", u: "개", l: "색·글꼴·간격 규칙" },
  { v: "20", u: "종", l: "상태·접근성 규격을 포함한 컴포넌트" },
  { v: "27", u: "페이지", l: "누구나 따라 쓸 수 있는 문서 사이트" },
  { v: "2", u: "중", l: "색 정본 일치·규격 위반 자동 검증" },
];

// 2026-12-04 정리: 전문 용어 목록(WCAG·KRDS·HIG 등)과 끝 3단계(/subscribe '네 단계'와 같은 흐름)는 뺐다.

export default function DesignPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "디자인 시스템", path: "/design" }]} />
      <PageHero
        eyebrow="디자인 시스템"
        title={
          <>
            디자인이 흔들리지 않는
            <br />
            회사를 만듭니다
          </>
        }
        description="명함, 현수막, 안내판, 홈페이지 — 어디에 있어도 한눈에 같은 회사로 보이도록. 퍼블릭아이디는 색·글꼴·간격의 정본(디자인 시스템)을 먼저 만들고, 모든 디자인을 거기서 꺼내 씁니다."
      />

      {/* 문제 */}
      <section className="bg-cloud py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              디자인이 흩어져 있으면,
              <br />
              만들 때마다 비용입니다
            </h2>
          </Reveal>
          <div className="mt-14 grid gap-6 lg:grid-cols-3">
            {problems.map((p, i) => (
              <Reveal key={p.q} delay={i * 80}>
                <div className="h-full rounded-2xl border border-line bg-white p-6">
                  <h3 className="font-bold text-ink">{p.q}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{p.a}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      {/* 인터랙티브 데모 */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              색 하나를 바꾸면,
              <br />
              전부가 한 번에 바뀝니다
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              이것이 디자인 시스템의 힘입니다. 귀사의 색을 정본 한 곳에 정하면 — 명함·현수막·
              홈페이지·안내판이 같은 언어로 다시 태어납니다. 아래 버튼을 눌러 보세요.
            </p>
          </Reveal>
          <Reveal className="mt-12" delay={120}>
            <DesignTokenDemo />
          </Reveal>
        </Container>
      </section>

      {/* 증거 */}
      <section className="bg-cloud py-20 sm:py-28">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              우리 스스로에게 먼저 만들어 썼습니다
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              아래 숫자는 홍보 문구가 아니라, 지금 실제로 운영 중인 퍼블릭아이디
              디자인 시스템(PI-DS)의 실측값입니다.
            </p>
          </Reveal>
          <div className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {stats.map((s, i) => (
              <Reveal key={s.l} delay={i * 80}>
                <div className="h-full rounded-2xl border border-line bg-white p-6">
                  <div className="font-display text-4xl font-bold text-navy">
                    {s.v}
                    <span className="ml-0.5 text-base font-bold text-teal-700">{s.u}</span>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-ink-soft">{s.l}</p>
                </div>
              </Reveal>
            ))}
          </div>
          <Reveal className="mt-10" delay={160}>
            <div className="flex flex-wrap gap-4">
              <Button href="/design-docs/index.html" variant="outline" external>
                디자인 시스템 문서 전체 보기
              </Button>
              <Button href={site.designShare} variant="outline" external>
                디자인 시안 레퍼런스 보기
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      {/* CTA — 디자인 구독 */}
      <section className="py-20 sm:py-28">
        <Container>
          <Reveal className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              이 체계를, 귀사의 것으로
              <br />
              만들어 드립니다
            </h2>
            <p className="mt-4 text-lg text-ink-soft">
              한 번 만들고 끝나는 외주가 아니라 — 정본을 함께 만들고, 매월 필요한 디자인을 그
              정본에서 꺼내 드리는 구독 방식입니다.
            </p>
          </Reveal>
          <Reveal className="mt-10 flex flex-wrap items-center justify-center gap-4" delay={160}>
            <Button href={`/contact?msg=${encodeURIComponent("[디자인 구독 상담] ")}`} size="lg">
              디자인 구독 문의하기
            </Button>
            <Button href="/subscribe" variant="outline" size="lg">
              구독 서비스 자세히 보기
            </Button>
          </Reveal>
        </Container>
      </section>
    </>
  );
}
