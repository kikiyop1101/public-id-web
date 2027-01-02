import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import Link from "@/components/Link";
import ContactForm from "@/components/ContactForm";
import { site } from "@/lib/site";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "상담·견적 문의",
  description:
    "노면표시재·직물시트·홍보판촉물 견적, 디자인 구독, 우리회사OS 구축까지 전화(070-4150-1172)·이메일·문의 폼으로 퍼블릭아이디에 편하게 문의하세요.",
  path: "/contact",
  markdown: true,
});

const info: [string, string][] = [
  ["전화", site.tel],
  ["카카오톡", "퍼블릭아이디 채널"],
  ["이메일", site.email],
  ["팩스", site.fax],
  ["주소", `(${site.zip}) ${site.address}`],
];

export default function ContactPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "상담·견적 문의", path: "/contact" }]} />
      {/* 2026-12-04 정리: 머리 메뉴 버튼 '상담·견적'과 이름을 맞추고 · 2026-12-28 첫 문장은 대표 확정 12-27 사업 순서로 */}
      <PageHero
        eyebrow="상담·견적"
        title="상담·견적 문의"
        description="제품·시공 견적, 디자인 구독, 우리회사OS 구축까지 편하게 문의해 주세요. 영업일 기준 빠르게 답변드리겠습니다."
      >
        {/* 휴대폰은 연락처 표가 신청서 아래(화면 두 장 밑)라 바로 걸 수 있는 버튼을 앞에도 둔다(2026-12-31) */}
        <div className="mt-7 flex flex-wrap gap-3 lg:hidden">
          <a href={`tel:${site.tel.replace(/[^0-9+]/g, "")}`} className="inline-flex h-12 items-center rounded-full bg-teal-700 px-6 text-[15px] font-semibold text-white">
            전화하기
          </a>
          <a href={site.kakao} target="_blank" rel="noopener noreferrer" className="inline-flex h-12 items-center rounded-full border border-line bg-white px-6 text-[15px] font-semibold text-ink">
            카카오톡 상담
          </a>
        </div>
      </PageHero>

      <section className="py-20 sm:py-28">
        <Container className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-7">
            {/* 2026-11-17 헤더 버튼이 '상담·견적' 하나로 줄어 견적을 찾는 사람도 이 쪽으로 온다 — 숫자가 필요한 사람은 바로 견적 쪽으로 */}
            <ContactForm>
            <Link
              href="/quote"
              className="group mb-6 flex flex-wrap items-center justify-between gap-x-6 gap-y-3 rounded-2xl border border-line bg-white p-5 transition hover:border-teal"
            >
              <span className="break-keep text-sm leading-relaxed text-ink">
                <span className="font-semibold">시공·제품 견적이 필요하신가요?</span>
                <br />
                <span className="text-ink-soft">
                  규격·수량을 움직여 기준가 합계를 먼저 보고, 그 구성 그대로 신청하실 수 있습니다.
                </span>
              </span>
              <span className="inline-flex h-10 shrink-0 items-center rounded-full border border-line px-4 text-sm font-semibold text-teal-700 transition group-hover:border-teal">
                맞춤 견적 · 기준가 계산
              </span>
            </Link>
            </ContactForm>
          </div>

          <div className="lg:col-span-5">
            <h2 className="text-sm font-semibold tracking-normal text-teal-700">
              연락처
            </h2>
            <dl className="mt-5 space-y-1">
              {info.map(([k, v]) => (
                <div key={k} className="flex gap-4 border-b border-line py-4">
                  <dt className="w-16 shrink-0 text-sm font-medium text-ink-soft">
                    {k}
                  </dt>
                  <dd className="whitespace-pre-line text-sm leading-relaxed text-ink">
                    {k === "전화" ? (
                      <a href={`tel:${v.replace(/[^0-9+]/g, "")}`} className="-my-3 inline-block py-3 transition hover:text-teal-700">
                        {v}
                      </a>
                    ) : k === "카카오톡" ? (
                      <a href={site.kakao} target="_blank" rel="noopener noreferrer" className="-my-3 inline-block py-3 transition hover:text-teal-700">
                        {v}
                      </a>
                    ) : k === "이메일" ? (
                      <a href={`mailto:${v}`} className="-my-3 inline-block py-3 transition hover:text-teal-700">
                        {v}
                      </a>
                    ) : k === "주소" ? (
                      <>
                        {v}
                        <br />
                        <Link href="/about#office" className="link-underline -mb-3 inline-flex min-h-11 items-center font-semibold text-teal-700">
                          사무실 3D로 보기
                        </Link>
                      </>
                    ) : (
                      v
                    )}
                  </dd>
                </div>
              ))}
            </dl>
            {/* 온라인 스토어 목록은 바로 아래 바닥글과 같아 뺐다(2026-12-04 정리) */}
          </div>
        </Container>
      </section>
    </>
  );
}
