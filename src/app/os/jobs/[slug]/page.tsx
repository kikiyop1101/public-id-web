import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { pageMeta } from '@/lib/seo'
import { OS_JOB_DETAILS, OS_QUOTE_STORE, osJobBySlug } from '@/lib/os-jobs'
import BreadcrumbLd from '@/components/BreadcrumbLd'
import JobResult from '@/components/os/JobResult'
import JobRail from '@/components/os/JobRail'
import JobFilm from '@/components/os/JobFilm'

// 우리회사OS 10가지 일 상세페이지 — 2026-12-04 대표 "상세페이지를 좀 더 보기 좋게 … 설명도 더욱 간결하게".
// 고른 배치 = "사장님 한마디 → 돌아오는 것". 문구는 전부 src/lib/os-jobs.ts. 한 쪽 = 다섯 구역(첫 화면 · 이런 날 · 쓰는 길 · 함께 · 끝 행동).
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
const LABEL = 'text-ink-soft text-sm'

const OS_FREE_DEMO = '/os/demo'
const SUBSCRIBE_PLAN: Record<string, string> = {
  scan: 'Basic·Standard',
  docs: 'Basic·Standard',
  customer: 'Basic·Standard',
  content: 'Standard',
  assistant: 'Standard',
}

export default async function OsJobPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params
  const job = osJobBySlug(slug)
  if (!job) notFound()

  const contact = `/contact?msg=${encodeURIComponent(`[우리회사OS 구축 상담] ${job.name}`)}`
  const demo = job.paths.free === OS_FREE_DEMO
  const related = job.related.map((s) => osJobBySlug(s)).filter((j): j is NonNullable<typeof j> => !!j)
  const lines = job.title.split('\n')
  const screen = job.example.out_kind === '화면'
  const outCols = job.outputs.length === 3 ? 'lg:grid-cols-3' : 'lg:grid-cols-4'

  // 쓰는 길 — 줄마다 이름 · 한 문장 · 글자 링크
  const paths: { name: string; text: string; links: { href: string; label: string }[] }[] = []
  paths.push(
    job.paths.free
      ? {
          name: '무료로 써 보기',
          text: '지금 바로 써 볼 수 있습니다.',
          links: demo
            ? [
                { href: job.paths.free, label: '견적시스템 써 보기' },
                { href: '/tools/quote', label: '견적서 만들기' },
                { href: '/tools/statement', label: '거래명세서 만들기' },
              ]
            : [{ href: job.paths.free, label: '3분 무료 진단' }],
        }
      : {
          name: '무료로 써 보기',
          text: '3분 무료 진단으로 우리 회사에 맞는지 먼저 봅니다.',
          links: [{ href: '/os#scan', label: '3분 무료 진단' }],
        },
  )
  // 이 일만 따로 사기 — 판매처에 올린 내려받기 묶음(12-05, 판매 중인 것만 주소가 있다). 값은 이 쪽에 쓰지 않는다
  if (job.store)
    paths.push({ name: '따로 사기', text: '이 일만 따로 사서 내 PC에서 쓸 수 있습니다.', links: [{ href: job.store, label: '구매 페이지 보기' }] })
  // 디자인 구독에 든 일(Basic 3가지 · Standard 5가지 — /subscribe Pricing과 같은 구성). 가장 싼 길이 빠져 있었다(12-04 검수)
  const plan = SUBSCRIBE_PLAN[job.slug]
  if (plan)
    paths.push({ name: '디자인 구독', text: `디자인 구독 ${plan}에 들어 있습니다.`, links: [{ href: '/subscribe#pricing', label: '구독 플랜 보기' }] })
  if (job.paths.quote)
    paths.push({ name: '견적시스템', text: '견적시스템에 들어 있습니다.', links: [{ href: '/os#quote-system', label: '견적시스템 보기' }, ...(OS_QUOTE_STORE ? [{ href: OS_QUOTE_STORE, label: '구매 페이지 보기' }] : [])] })
  if (job.paths.build)
    paths.push({ name: '구축', text: '우리회사OS 구축에 10가지 일이 모두 들어 있습니다.', links: [{ href: '/os#build', label: '구축 보기' }, { href: '/os#price', label: '값 보기' }] })

  const sub = <p className={`text-ink-soft break-keep text-base leading-[1.7] sm:text-lg ${job.film ? 'max-w-[34em]' : ''}`}>{job.sub}</p>
  const buttons = (
    <div className="mt-7 flex flex-wrap items-center gap-3">
      {demo ? (
        <a href={OS_FREE_DEMO} className={BTN_MAIN}>
          견적시스템 써 보기
        </a>
      ) : (
        <a href="/os#scan" className={BTN_MAIN}>
          3분 무료 진단
        </a>
      )}
      <a href={contact} className={BTN_SUB}>
        구축 상담
      </a>
    </div>
  )

  return (
    <>
      <BreadcrumbLd
        trail={[
          { name: '우리회사OS', path: '/os' },
          { name: job.name, path: `/os/jobs/${job.slug}` },
        ]}
      />

      {/* 1 첫 화면 — 위층: 약속 한 문장 */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 pb-11 pt-10 sm:px-8 sm:pb-16 sm:pt-14">
          <div className={`grid gap-8 lg:grid-cols-12 lg:gap-x-8 ${job.film ? 'lg:items-center' : 'lg:items-end'}`}>
            <div className="lg:col-span-7">
              <p className="text-teal-700 text-[15px] font-bold">
                <Link href="/os" className="hover:underline">
                  우리회사OS
                </Link>{' '}
                · {job.name}
              </p>
              <h1 className="text-ink mt-4 break-keep text-[30px] font-extrabold leading-[1.18] tracking-[-0.03em] min-[400px]:text-[32px] lg:text-[58px]">
                {lines.map((l, i) => (
                  <span key={i}>
                    {i > 0 && <br />}
                    {l}
                  </span>
                ))}
              </h1>
              {job.film && (
                <div className="mt-8">
                  {sub}
                  {buttons}
                </div>
              )}
            </div>
            {job.film ? (
              <div className="lg:col-span-5">
                <JobFilm film={job.film} />
              </div>
            ) : (
              <div className="lg:col-span-5">
                {sub}
                {buttons}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 1 첫 화면 — 아래층: 사장님 한마디 → 돌아오는 것 (종이 결 바탕 그대로) */}
      <section className="pb-14 pt-10 sm:pb-20 sm:pt-16">
        <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
          <div className={`grid gap-6 lg:gap-x-6 ${screen ? 'lg:grid-cols-[4fr_1fr_7fr]' : 'lg:grid-cols-[5fr_1fr_6fr]'}`}>
            <div className={screen ? 'lg:mt-12 lg:self-start' : 'lg:self-center'}>
              <p className={LABEL}>사장님이 한마디</p>
              <div className="relative mt-3">
                <div className="bg-navy rounded-[20px] rounded-bl-[4px] px-7 py-6">
                  <p className="break-keep text-[19px] font-bold leading-[1.45] text-white sm:text-[22px]">{job.ask}</p>
                  <p className="mt-2 break-keep text-sm leading-relaxed text-white/70">{job.ask_detail}</p>
                </div>
                {/* 잇는 선(PC) — 말풍선 오른쪽 가운데에서 결과물 쪽으로 */}
                <span
                  aria-hidden
                  className={`absolute left-full top-1/2 hidden -translate-y-1/2 pl-2 lg:flex lg:items-center ${screen ? 'w-[calc(25%+2rem)]' : 'w-[calc(20%+2rem)]'}`}
                >
                  <svg width="100%" height="2" className="flex-1" preserveAspectRatio="none">
                    <line x1="0" y1="1" x2="100%" y2="1" stroke="#0b6c7d" strokeWidth="1.5" />
                  </svg>
                  <svg width="8" height="12" viewBox="0 0 8 12" className="-ml-px flex-none">
                    <polyline points="1,1 7,6 1,11" fill="none" stroke="#0b6c7d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
              </div>
            </div>

            {/* 잇는 선(휴대폰) — 세로 */}
            <span aria-hidden className="flex justify-start pl-7 lg:hidden">
              <svg width="12" height="40" viewBox="0 0 12 40">
                <line x1="6" y1="0" x2="6" y2="38" stroke="#0b6c7d" strokeWidth="1.5" />
                <polyline points="1,33 6,39 11,33" fill="none" stroke="#0b6c7d" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </span>
            <span aria-hidden className="hidden lg:block" />

            <div>
              <p className={LABEL}>돌아오는 것</p>
              <div className="mt-3">
                <JobResult job={job} />
              </div>
              {job.example.check && (
                <p className="text-ink border-line mt-10 break-keep border-t pt-4 text-base sm:mt-9">{job.example.check}</p>
              )}
            </div>
          </div>

          <div className="mt-10 sm:mt-16">
            <h2 className="text-ink break-keep text-2xl font-extrabold tracking-[-0.025em] sm:text-[28px]">
              맡기면 이런 것이 나옵니다
            </h2>
            <ul className={`mt-8 grid gap-8 sm:grid-cols-2 ${outCols}`}>
              {job.outputs.map((o) => (
                <li key={o.name}>
                  <span aria-hidden className="block h-0.5 w-12 bg-teal-700" />
                  <p className="text-ink mt-4 break-keep text-[17px] font-bold">{o.name}</p>
                  <p className="text-ink-soft mt-1.5 break-keep text-[15px] leading-relaxed">{o.line}</p>
                </li>
              ))}
            </ul>
          </div>

          {job.results.length > 0 && (
            <div className="mt-12 sm:mt-16">
              <h2 className="text-ink break-keep text-2xl font-extrabold tracking-[-0.025em] sm:text-[28px]">실제로 나온 결과물</h2>
              <p className="text-ink-soft mt-2 break-keep text-[15px]">가상의 회사 자료로 만든 화면입니다. 누르면 크게 볼 수 있습니다.</p>
              <ul className="-mx-5 mt-6 flex snap-x snap-mandatory scroll-px-5 gap-4 overflow-x-auto px-5 pb-2 sm:mx-0 sm:gap-6 sm:px-0">
                {job.results.map((r) => (
                  <li key={r.src} className="w-[70%] max-w-[270px] flex-none snap-start sm:w-[calc((100%-4.5rem)/4)] sm:max-w-none">
                    <a href={r.src} target="_blank" rel="noopener noreferrer" className="group block">
                      <span className="border-line-strong block overflow-hidden rounded-[14px] border bg-white">
                        <Image src={r.src} alt={`우리회사OS가 만든 ${r.name}(가상의 회사 자료)`} width={900} height={1000} sizes="(min-width: 640px) 270px, 70vw" className="h-auto w-full" />
                      </span>
                      <span className="text-ink mt-3 block text-[15px] font-bold group-hover:underline group-hover:underline-offset-4">{r.name}</span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      </section>

      {/* 2 이런 날에 씁니다 — 책상 위 메모 석 장 */}
      <section className="cv-defer bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
          <h2 className={SECTION_H2}>이런 날에 씁니다</h2>
          <ul className="mt-12 grid gap-7 md:grid-cols-3">
            {job.pains.map((p, i) => (
              <li
                key={p}
                className={`text-ink break-keep rounded-[4px] border border-[#eadfb8] bg-[#fbf6e6] p-7 text-lg font-bold leading-[1.5] shadow-[0_1px_2px_rgba(15,23,42,.06)] sm:text-[21px] ${
                  ['-rotate-[0.6deg] md:-rotate-[1.2deg]', 'rotate-[0.5deg] md:rotate-[0.8deg]', '-rotate-[0.4deg] md:-rotate-[0.6deg]'][i % 3]
                }`}
              >
                {p}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 3 이 일은 이렇게 쓸 수 있습니다 */}
      <section className="cv-defer">
        <div className={WRAP}>
          <h2 className={SECTION_H2}>이 일은 이렇게 쓸 수 있습니다</h2>
          <ul className="border-line-strong mt-10 border-t">
            {paths.map((p) => (
              <li
                key={p.name}
                className="border-line grid gap-x-8 border-b py-3 sm:grid-cols-[150px_1fr_auto] sm:items-center"
              >
                <b className="text-ink pt-2 text-base font-bold sm:pt-0">{p.name}</b>
                <span className="text-ink-soft break-keep text-base">{p.text}</span>
                <span className="flex gap-4">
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
            <dl className="border-line mt-10 max-w-[52em] border-t">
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

      {/* 4 함께 쓰면 좋은 일 + 다른 일 보기 */}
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

      {/* 5 끝 행동 */}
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
    </>
  )
}
