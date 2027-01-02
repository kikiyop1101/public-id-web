import Link from "@/components/Link";
import Container from "@/components/Container";
import Reveal from "@/components/Reveal";
import Button from "@/components/Button";
import { Check } from "@/components/icons";
import { cn } from "@/lib/cn";
import { SUBSCRIBE_PLANS as tiers } from "@/lib/subscribe";

export default function Pricing() {
  return (
    <section id="pricing" className="bg-cloud py-20 sm:py-28">
      <Container>
        <Reveal className="mx-auto max-w-2xl text-center">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            브랜드 규모에 맞는 구독 플랜
          </h2>
          <p className="mt-4 text-lg text-ink-soft">
            연 단위 구독 플랜입니다. 1년 이후에는 합리적인 월 요금으로 연장할 수
            있습니다.
          </p>
        </Reveal>

        <div className="mt-14 grid gap-6 lg:grid-cols-3">
          {tiers.map((t, idx) => (
            <Reveal key={t.name} delay={idx * 80}>
              <article
                className={cn(
                  "relative flex h-full flex-col rounded-3xl border bg-white p-8",
                  t.highlight
                    ? "border-teal"
                    : "border-line",
                )}
              >
                <h3 className="font-display text-xl font-bold text-ink">
                  {t.name}
                </h3>
                <p className="mt-1 text-sm text-ink-soft">{t.tagline}</p>
                <p className="mt-5 text-2xl font-extrabold text-ink">
                  {t.price}
                  <span className="ml-1 text-sm font-medium text-ink-soft">
                    {t.period}
                  </span>
                </p>
                {/* 값은 따로 말하지 않는 한 부가세 포함(대표 12-05) — 맞춤 견적 칸은 금액이 없어 붙이지 않는다 */}
                {t.price !== "맞춤 견적" && <p className="mt-1 text-xs text-ink-soft">부가세 포함</p>}
                <ul className="mt-6 flex-1 space-y-3">
                  {t.features.map((f) => (
                    <li key={f} className="flex gap-2.5 text-sm text-ink">
                      <Check className="mt-0.5 h-4 w-4 shrink-0 text-teal-700" />
                      {f}
                    </li>
                  ))}
                </ul>
                {t.kit && (
                  <details className="mt-6 border-t border-line pt-4 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="-my-3 flex cursor-pointer items-center justify-between gap-2 py-3 text-sm font-semibold text-teal-700">
                      {t.kit.label}
                      <span aria-hidden className="text-xs text-ink-soft">자세히</span>
                    </summary>
                    <ul className="mt-3 space-y-2 border-t border-line pt-3">
                      {t.kit.items.map((k) => (
                        <li key={k} className="text-sm leading-relaxed text-ink-soft">
                          {k}
                        </li>
                      ))}
                    </ul>
                    <p className="mt-3 text-xs leading-relaxed text-ink-soft">{t.kit.note}</p>
                    {/* 체크 목록의 '우리회사OS N가지 일' 줄은 이 펼침 줄과 같은 말이라 뺐다 — 10가지 전체는 /os(2026-12-04 정리) */}
                    <Link
                      href="/os"
                      className="mt-2 inline-flex text-xs font-semibold text-teal-700 underline underline-offset-2 hover:text-teal"
                    >
                      10가지 일 전체 보기
                    </Link>
                  </details>
                )}
                <div className="mt-6 border-t border-line pt-4">
                  <div className="flex items-center justify-between gap-2 text-sm">
                    <span className="font-semibold text-ink">1년 이후 월 연장</span>
                    <span className="font-bold text-teal-700">{t.renew}</span>
                  </div>
                  <p className="mt-1 text-xs leading-relaxed text-ink-soft">
                    최초 1년 구독이 끝난 다음 달부터 적용됩니다(부가세 포함).
                  </p>
                </div>
                <div className="mt-6">
                  <Button
                    href={`/contact?msg=${encodeURIComponent(`[디자인 구독 상담 · ${t.name}] `)}`}
                    variant={t.highlight ? "arch" : "outline"}
                    className="w-full"
                  >
                    상담 신청
                  </Button>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
