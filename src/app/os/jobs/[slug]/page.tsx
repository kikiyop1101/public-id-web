import type { Metadata } from 'next'
import Link from '@/components/Link'
import { notFound } from 'next/navigation'
import { pageMeta } from '@/lib/seo'
import { OS_JOB_DETAILS, OS_QUOTE_STORE, osJobBySlug } from '@/lib/os-jobs'
import { OS_PRICE, won } from '@/lib/os-lineup'
import { OS_BUYER_NOTE, osReleaseLd } from '@/lib/os-release'
import { osUpdatesBySlug, type OsRelease } from '@/lib/os-updates'
import { site } from '@/lib/site'
import { storeUrl } from '@/lib/store-link'
import BreadcrumbLd from '@/components/BreadcrumbLd'
import JobStage from '@/components/os/JobStage'
import JobRail from '@/components/os/JobRail'
import JobFilm from '@/components/os/JobFilm'

// 우리회사OS 10가지 일 상세페이지 — 2026-12-04 대표 "상세페이지를 좀 더 보기 좋게 … 설명도 더욱 간결하게".
// 배치 = "사장님 한마디 → 돌아오는 것"(12-04). 2026-12-23 첫 화면에 결과물·값·시작하는 길을 함께 올렸다(들어온 사람이 0~3초 만에 나가서).
// 한 쪽 = 첫 화면 · 이런 날 · 따로 사서 쓰기(업데이트 기록 포함) · 다른 길 · 함께 · 끝 행동. 글과 값은 전부 src/lib/os-jobs.ts·os-updates.ts(정본에서 뽑은 파일).
export const dynamicParams = false

export function generateStaticParams() {
  return OS_JOB_DETAILS.map((j) => ({ slug: j.slug }))
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params
  const job = osJobBySlug(slug)
  if (!job) return {}
  return pageMeta({
    title: `우리회사OS ${job.name} — ${job.title.replace(/\n/g, ' ')}`,
    description: job.sub,
    path: `/os/jobs/${job.slug}`,
    markdown: true,
  })
}

const SECTION_H2 = 'text-ink break-keep text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] sm:text-4xl'
const WRAP = 'mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28'
const BTN_MAIN =
  'bg-teal-700 inline-flex h-14 items-center justify-center rounded-full px-7 text-[15px] font-semibold text-white transition hover:brightness-110'
const BTN_SUB =
  'border-line-strong text-ink inline-flex h-14 items-center justify-center rounded-full border bg-white px-7 text-[15px] font-semibold transition hover:border-teal-700'
const TEXT_LINK =
  'text-teal-700 inline-flex min-h-12 items-center text-[15px] font-semibold underline underline-offset-4 hover:no-underline'

const OS_FREE_DEMO = '/os/demo'
const SUBSCRIBE_PLAN: Record<string, string> = {
  scan: 'Basic·Standard',
  docs: 'Basic·Standard',
  customer: 'Basic·Standard',
  content: 'Standard',
  assistant: 'Standard',
}
const START = [
  ['받아서 풀기', '구매하시면 압축 파일을 받습니다. 바탕화면이든 문서 폴더든 원하시는 곳에 푸시면 됩니다.'],
  ['‘처음 보는 글’ 열기', '폴더 맨 위에 있습니다. 시작하는 법과 견본이 한 장에 들어 있습니다.'],
  ['말로 시키기', '클로드나 코덱스에서 그 폴더를 열고 평소 말로 시키십니다. AI 없이 쓰실 때는 도구 창에서 단추를 누르시면 됩니다.'],
]

// 업데이트 기록 한 줄 — 버전과 날짜 · 바뀐 것
const releaseRow = (r: OsRelease) => (
  <div key={r.version} className="border-line grid gap-x-6 gap-y-1.5 border-b py-4 sm:grid-cols-[150px_1fr]">
    <dt className="text-ink-soft text-[15px]">
      <b className="text-ink mr-2 text-base font-bold sm:mr-0 sm:block">{r.version}</b>
      {r.dateText}
    </dt>
    <dd className="text-ink-soft space-y-1.5 text-[15px] leading-relaxed">
      {r.changes.map((c) => (
        <p key={c} className="break-keep">
          {c}
        </p>
      ))}
    </dd>
  </div>
)

export default async function OsJobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = osJobBySlug(slug)
  if (!job) notFound()

  const contact = `/contact?msg=${encodeURIComponent(`[우리회사OS 구축 상담] ${job.name}`)}`
  const demo = job.paths.free === OS_FREE_DEMO
  const free = demo ? { href: OS_FREE_DEMO, label: '무료로 써 보기' } : { href: '/os#scan', label: '3분 무료 진단' }
  const buy = job.store && storeUrl(job.store, job.slug)
  const related = job.related.map((s) => osJobBySlug(s)).filter((j): j is NonNullable<typeof j> => !!j)
  const lines = job.title.split('\n')
  const { releases } = osUpdatesBySlug(job.slug)!
  // 따로 파는 묶음을 값·지금 버전 그대로 검색·AI가 읽게(2026-12-24)
  const appJsonLd = buy && {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: `우리회사OS ${job.name}`,
    url: `${site.url}/os/jobs/${job.slug}`,
    description: job.sub,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Windows',
    featureList: job.tools.map((t) => `${t.name}: ${t.line}`),
    ...osReleaseLd(job.slug),
    publisher: { '@id': `${site.url}/#organization` },
    offers: {
      '@type': 'Offer',
      url: `${site.url}/os/jobs/${job.slug}#buy`,
      price: job.price,
      priceCurrency: 'KRW',
      priceSpecification: { '@type': 'PriceSpecification', price: job.price, priceCurrency: 'KRW', valueAddedTaxIncluded: true },
      availability: 'https://schema.org/InStock',
      seller: { '@id': `${site.url}/#organization` },
    },
  }

  // 다른 길 — 줄마다 이름 · 한 문장 · 글자 링크
  const paths: { name: string; text: string; links: { href: string; label: string }[] }[] = [
    {
      name: '무료로 써 보기',
      text: demo ? '견적시스템과 서류 만들기는 가입 없이 지금 됩니다.' : '3분 무료 진단으로 우리 회사에 맞는지 먼저 봅니다.',
      links: demo
        ? [
            { href: OS_FREE_DEMO, label: '견적시스템 써 보기' },
            { href: '/tools/quote', label: '견적서 만들기' },
            { href: '/tools/statement', label: '거래명세서 만들기' },
          ]
        : [{ href: '/os#scan', label: '3분 무료 진단' }],
    },
  ]
  // 디자인 구독에 든 일(Basic 3가지 · Standard 5가지 — /subscribe Pricing과 같은 구성)
  const plan = SUBSCRIBE_PLAN[job.slug]
  if (plan)
    paths.push({ name: '디자인 구독', text: `디자인 구독 ${plan}에 들어 있습니다.`, links: [{ href: '/subscribe#pricing', label: '구독 플랜 보기' }] })
  if (job.paths.quote)
    paths.push({
      name: '견적시스템',
      text: `우리 회사 단가 규칙을 넣은 견적 프로그램에 이 일이 들어 있습니다. ${won(OS_PRICE.quote)}원.`,
      links: [{ href: '/os#quote-system', label: '견적시스템 보기' }, ...(OS_QUOTE_STORE ? [{ href: storeUrl(OS_QUOTE_STORE, `${job.slug}-quote-system`), label: '구매 페이지 보기' }] : [])],
    })
  if (job.paths.build)
    paths.push({ name: '구축', text: `10가지 일을 모두 우리 회사에 맞춰 깔고 쓰는 법을 알려 드립니다. ${won(OS_PRICE.build)}원.`, links: [{ href: '/os#build', label: '구축 보기' }, { href: contact, label: '구축 상담' }] })

  return (
    <>
      <BreadcrumbLd
        trail={[
          { name: '우리회사OS', path: '/os' },
          { name: job.name, path: `/os/jobs/${job.slug}` },
        ]}
      />

      {appJsonLd && (
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(appJsonLd).replace(/</g, '\\u003c') }} />
      )}

      {/* 1 첫 화면 — 내 일이 있고, 이런 것이 나오고, 얼마에 어떻게 시작하는지. 휴대폰은 약속 → 결과물 → 값 순서 */}
      <section className="bg-white">
        <div className="mx-auto grid max-w-[1200px] px-5 pb-14 pt-6 sm:px-8 sm:pb-20 sm:pt-10 lg:grid-cols-12 lg:grid-rows-[1fr_auto_auto_1fr] lg:gap-x-10">
          <div className="lg:col-span-5 lg:row-start-2">
            <p className="text-teal-700 break-keep text-[15px] font-bold">
              <Link href="/os" className="hover:underline">
                우리회사OS
              </Link>{' '}
              · {job.name} <span className="text-ink-soft ml-1 inline-block text-sm font-medium">내 PC에 받아 쓰는 AI 도구</span>
            </p>
            <h1 className="text-ink mt-2 break-keep text-[28px] font-extrabold leading-[1.2] tracking-[-0.03em] min-[400px]:text-[30px] sm:mt-4 sm:text-[40px]">
              {lines.map((l, i) => (
                <span key={i}>
                  {i > 0 && <br />}
                  {l}
                </span>
              ))}
            </h1>
          </div>

          <div className="mt-3 min-w-0 sm:mt-8 lg:col-span-7 lg:col-start-6 lg:row-span-4 lg:row-start-1 lg:mt-0">
            <JobStage stage={job.stage} />
          </div>

          <div className="mt-8 lg:col-span-5 lg:row-start-3 lg:mt-5">
            <p className="text-ink-soft max-w-[32em] break-keep text-base leading-[1.7] sm:text-[17px]">{job.sub}</p>
            {buy && (
              <p className="border-line-strong mt-7 flex flex-wrap items-baseline gap-x-2.5 gap-y-1 border-t pt-6">
                <b className="text-ink text-[32px] font-extrabold leading-none tracking-[-0.02em]">{won(job.price)}원</b>
                <span className="text-ink-soft break-keep text-[15px]">부가세 포함 · 한 번 사면 월 이용료 없음</span>
              </p>
            )}
            {/* '월 이용료 없음' 바로 옆에서 따로 드는 것을 밝힌다 — 아래 구매 칸에만 있어 사고 나서야 알 수 있었다(2026-12-23) */}
            {buy && (
              <p className="text-ink-soft mt-2.5 break-keep text-[15px] leading-relaxed">
                윈도우 PC에서 씁니다. 말로 시키시려면 클로드 구독이나 코덱스가 따로 필요합니다.
              </p>
            )}
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a href={free.href} className={BTN_MAIN}>
                {free.label}
              </a>
              {buy && (
                <a href={buy} target="_blank" rel="noopener noreferrer" className={BTN_SUB}>
                  이 일만 사기
                </a>
              )}
            </div>
            {buy && (
              <p className="text-ink-soft mt-4 flex flex-wrap items-baseline gap-x-3 text-[15px] leading-relaxed">
                <span>
                  지금 버전 <b className="text-ink font-bold">{releases[0].version}</b> · {releases[0].dateText}
                </span>
                <a href="#updates" className="text-teal-700 font-semibold underline underline-offset-4 hover:no-underline">
                  바뀐 것 보기
                </a>
              </p>
            )}
            <p className="text-ink-soft mt-5 break-keep text-[15px] leading-relaxed">
              10가지 일을 우리 회사에 맞춰 모두 깔아 드리는 구축은 {won(OS_PRICE.build)}원입니다.{' '}
              <a href={contact} className="text-teal-700 whitespace-nowrap font-semibold underline underline-offset-4 hover:no-underline">
                구축 상담
              </a>
            </p>
          </div>
        </div>
      </section>

      {/* 2 이런 날에 씁니다 — 연출 영상 옆에 메모 석 장 */}
      <section>
        <div className="mx-auto grid max-w-[1200px] gap-x-14 gap-y-10 px-5 py-16 sm:px-8 sm:py-24 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <JobFilm film={job.film} />
          </div>
          <div className="lg:col-span-6">
            <h2 className={SECTION_H2}>이런 날에 씁니다</h2>
            <ul className="mt-8 grid gap-4">
              {job.pains.map((p, i) => (
                <li
                  key={p}
                  className={`text-ink w-fit break-keep rounded-[4px] border border-[#eadfb8] bg-[#fbf6e6] px-6 py-5 text-lg font-bold leading-[1.45] shadow-[0_1px_2px_rgba(15,23,42,.06)] sm:text-xl ${
                    ['-rotate-[0.8deg]', 'rotate-[0.6deg] sm:ml-10', '-rotate-[0.5deg] sm:ml-4'][i % 3]
                  }`}
                >
                  {p}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 3 이 일만 따로 사서 쓰기 — 묶음에 든 것 · 시작하는 순서 · 필요한 것과 하지 않는 것 */}
      {buy && (
        <section id="buy" className="cv-defer scroll-mt-24 bg-white">
          <div className={WRAP}>
            <h2 className={SECTION_H2}>이 일만 사서 내 PC에서 쓰기</h2>
            <div className="mt-10 grid gap-x-14 gap-y-12 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
              <div className="lg:col-span-7">
                <h3 className="text-ink text-lg font-bold">
                  {job.name} 묶음에 든 도구 {job.tools.length}가지
                </h3>
                <dl className="border-line-strong mt-4 border-t">
                  {job.tools.map((t) => (
                    <div key={t.name} className="border-line grid gap-x-6 gap-y-1 border-b py-4 sm:grid-cols-[150px_1fr]">
                      <dt className="text-ink break-keep font-bold">{t.name}</dt>
                      <dd className="text-ink-soft break-keep text-[15px] leading-relaxed">{t.line}</dd>
                    </div>
                  ))}
                </dl>
                <h3 className="text-ink mt-12 text-lg font-bold">하지 않는 것</h3>
                <ul className="text-ink-soft mt-4 list-disc space-y-2 pl-5 text-[15px] leading-relaxed">
                  {job.nots.map((n) => (
                    <li key={n} className="break-keep">
                      {n}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="lg:col-span-5 lg:row-span-2">
                <div className="border-line-strong rounded-3xl border p-6 sm:p-8">
                  <p className="flex flex-wrap items-baseline gap-x-2.5 gap-y-1">
                    <b className="text-ink text-[32px] font-extrabold leading-none tracking-[-0.02em]">{won(job.price)}원</b>
                    <span className="text-ink-soft text-[15px]">부가세 포함 · 한 번 사면 월 이용료 없음</span>
                  </p>
                  <ol className="mt-7 space-y-5">
                    {START.map(([t, d]) => (
                      <li key={t}>
                        <b className="text-ink break-keep font-bold">{t}</b>
                        <span className="text-ink-soft mt-1 block break-keep text-[15px] leading-relaxed">{d}</span>
                      </li>
                    ))}
                  </ol>
                  <p className="border-line text-ink-soft mt-6 break-keep border-t pt-5 text-[15px] leading-relaxed">
                    윈도우 PC 한 대가 필요합니다. 말로 시키시려면 클로드 구독이나 코덱스가 있어야 합니다. 설치 대행은 들어 있지 않고, 받으신 뒤에는 단순 변심으로 환불되지 않습니다.
                  </p>
                  <a href={buy} target="_blank" rel="noopener noreferrer" className={`mt-6 w-full ${BTN_MAIN}`}>
                    구매 페이지로 가기
                  </a>
                  <p className="text-ink-soft mt-4 break-keep text-[15px]">
                    망설여지시면{' '}
                    <a href={`/contact?msg=${encodeURIComponent(`[우리회사OS 묶음 문의] ${job.name}`)}`} className="text-teal-700 font-semibold underline underline-offset-4 hover:no-underline">
                      먼저 물어봐 주세요
                    </a>
                  </p>
                </div>
              </div>
              {/* 휴대폰에서는 구매 칸 아래, 데스크톱에서는 왼쪽 단의 이어지는 자리 */}
              <div id="updates" className="scroll-mt-24 lg:col-span-7">
                <h3 className="text-ink text-lg font-bold">업데이트 기록</h3>
                <p className="text-ink-soft mt-2 max-w-[42em] break-keep text-[15px] leading-relaxed">{OS_BUYER_NOTE}</p>
                <dl className="border-line-strong mt-4 border-t">{releases.slice(0, 1).map(releaseRow)}</dl>
                {releases.length > 1 && (
                  <details className="group">
                    <summary className="text-teal-700 inline-flex min-h-12 cursor-pointer list-none items-center gap-1.5 text-[15px] font-semibold group-open:hidden [&::-webkit-details-marker]:hidden">
                      지난 기록 {releases.length - 1}개 보기
                      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                        <path d="m6 9 6 6 6-6" />
                      </svg>
                    </summary>
                    <dl>{releases.slice(1).map(releaseRow)}</dl>
                  </details>
                )}
                <Link href="/os#updates" className={TEXT_LINK}>
                  다른 상품의 기록까지 보기
                </Link>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 4 다른 길 */}
      <section className="cv-defer">
        <div className={WRAP}>
          <h2 className={SECTION_H2}>다르게 시작하실 수도 있습니다</h2>
          <ul className="border-line-strong mt-10 border-t">
            {paths.map((p) => (
              <li key={p.name} className="border-line grid gap-x-8 border-b py-3 sm:grid-cols-[150px_1fr_auto] sm:items-center">
                <b className="text-ink pt-2 text-base font-bold sm:pt-0">{p.name}</b>
                <span className="text-ink-soft break-keep text-base">{p.text}</span>
                <span className="flex flex-wrap gap-x-4">
                  {p.links.map((l) => (
                    <a
                      key={l.href}
                      href={l.href}
                      {...(l.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                      className={TEXT_LINK}
                    >
                      {l.label}
                    </a>
                  ))}
                </span>
              </li>
            ))}
          </ul>
          {job.faq.length > 0 && (
            <dl className="mt-10 max-w-[52em]">
              {job.faq.map((f) => (
                <div key={f.q} className="pt-7">
                  <dt className="text-ink break-keep text-[17px] font-bold">{f.q}</dt>
                  <dd className="text-ink-soft mt-2 break-keep text-base leading-relaxed">{f.a}</dd>
                </div>
              ))}
            </dl>
          )}
        </div>
      </section>

      {/* 5 함께 쓰면 좋은 일 + 다른 일 보기 */}
      <section className="cv-defer bg-white">
        <div className={WRAP}>
          <h2 className={SECTION_H2}>함께 쓰면 좋은 일</h2>
          <ul className="mt-10 grid gap-x-8 md:grid-cols-3">
            {related.map((r) => (
              <li key={r.slug} className="border-line-strong border-t">
                <Link href={`/os/jobs/${r.slug}`} className="group block min-h-12 py-5">
                  <b className="text-ink text-lg font-bold group-hover:underline group-hover:underline-offset-4">{r.name}</b>
                  <span className="text-ink-soft mt-1.5 block break-keep text-[15px] leading-relaxed">{r.line}</span>
                </Link>
              </li>
            ))}
          </ul>
          <JobRail current={job.slug} />
        </div>
      </section>

      {/* 6 끝 행동 */}
      <section className="cv-defer bg-navy">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="break-keep text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
            우리 회사에는 무엇부터 맡기면 좋을까요
          </h2>
          <p className="mt-4 break-keep text-base text-white/80">
            3분이면 먼저 맡길 일 세 가지가 나옵니다. 로그인이 없습니다.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="/os#scan"
              className="text-ink inline-flex h-14 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold transition hover:bg-white/90"
            >
              3분 무료 진단
            </a>
            <a
              href={contact}
              className="inline-flex h-14 items-center justify-center rounded-full border border-white px-7 text-[15px] font-semibold text-white transition hover:bg-white/10"
            >
              구축 상담
            </a>
          </div>
        </div>
      </section>

      {/* 휴대폰 아래 고정 줄 — 값과 시작하는 길이 첫 화면부터 보인다. 도우미 단추는 globals.css가 이 줄 위로 올린다 */}
      {buy && (
        <div className="pi-estimate-bar border-line fixed inset-x-0 bottom-0 z-40 flex items-center gap-2 border-t bg-white/95 px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_16px_-8px_rgba(22,48,61,0.18)] backdrop-blur lg:hidden">
          <p className="mr-auto leading-tight">
            <b className="text-ink block text-[17px] font-extrabold tracking-[-0.02em]">{won(job.price)}원</b>
            <span className="text-ink-soft text-xs">부가세 포함</span>
          </p>
          <a href={buy} target="_blank" rel="noopener noreferrer" className="border-line-strong text-ink inline-flex h-12 items-center rounded-full border bg-white px-4 text-sm font-semibold">
            이 일만 사기
          </a>
          <a href={free.href} className="bg-teal-700 inline-flex h-12 items-center rounded-full px-4 text-sm font-semibold text-white">
            {demo ? '무료로 써 보기' : '무료 진단'}
          </a>
        </div>
      )}
    </>
  )
}
