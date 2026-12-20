import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import { OS_FAQ, OS_INDUSTRY, OS_JOBS, OS_PRICE, OS_STEPS, OS_SUMMARY, OS_TIERS, won } from '@/lib/os-lineup'
import ScanClient from '@/components/ScanClient'
import BreadcrumbLd from '@/components/BreadcrumbLd'
import FullViewLink from '@/components/FullViewLink'
import { OS_JOB_DETAILS } from '@/lib/os-jobs'
import { paymentsEnabled } from '@/lib/pay-products'

// 2026-12-04 대표 확정 — 키트 47종 목록을 10가지 일 + 가격 세 단(무료 · 견적시스템 · 전체 구축)으로.
// 시안 A안(휴대폰 화면 중심, public-greensign.com/2026-12-04/os-page-10/)을 옮겼다. 문구·값 정본 = src/lib/os-lineup.ts.
// 화면 구성: 첫 화면 → 10가지 일 → 다른 점 → 견적시스템 → 전체 구축 → 가격 → 업종별 → 진행 순서 → 3분 진단 → 질문 → 마지막 띠
export const metadata: Metadata = pageMeta({
  title: '우리회사OS — 회사 일 10가지를 우리 회사 방식대로',
  description: OS_SUMMARY,
  path: '/os',
  markdown: true,
  ogTitle: '우리회사OS — 견적·수금·마감을 우리 회사 방식대로 | 퍼블릭아이디',
  ogDescription: '3분 무료 진단과 견적시스템 써 보기부터. 맞으면 회사에 맞춰 깔아 드립니다.',
})

const DEMO_URL = '/os/demo'
const CONTACT_URL = `/contact?msg=${encodeURIComponent('[우리회사OS 구축 상담] ')}`
const QUOTE_CONTACT_URL = `/contact?msg=${encodeURIComponent('[우리회사OS 견적시스템 상담] ')}`
// 2026-12-08 대표 지시 — 우리회사OS 해부도(정적 쪽, 볼트 Agent/관리본부/윤결-시스템-소개/build-os.mjs가 만든다)를 '구축 상담' 옆 버튼으로
const ANATOMY_URL = '/os-anatomy/index.html'
const SYSTEM_ANATOMY_URL = '/system-anatomy/index.html'
// 2026-12-08 대표 "우리회사OS견적시스템 198만원짜리도 해부도 형태로" — 견적시스템 자리(가격 칸·견적시스템 칸)에 같은 그라데이션 버튼
const QUOTE_ANATOMY_URL = '/quote-anatomy/index.html'
// 가격 세 칸(OS_TIERS 순서: 무료 · 견적시스템 · 구축)의 버튼
const TIER_CTA: { href: string; label: string }[] = [
  { href: DEMO_URL, label: '견적시스템 써 보기' },
  { href: QUOTE_CONTACT_URL, label: '견적시스템 상담' },
  { href: CONTACT_URL, label: '구축 상담' },
]

const SECTION_H2 = 'text-ink break-keep text-3xl font-extrabold leading-[1.2] tracking-[-0.025em] sm:text-4xl'
const WRAP = 'mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28'
const BTN_MAIN =
  'bg-teal-700 inline-flex h-14 items-center justify-center rounded-full px-7 text-[15px] font-semibold text-white transition hover:brightness-110'
const BTN_SUB =
  'border-line-strong text-ink inline-flex h-14 items-center justify-center rounded-full border bg-white px-7 text-[15px] font-semibold transition hover:border-teal-700'
// 해부도 두 버튼은 아치 그라데이션으로 눈에 띄게(대표 12-08 — '구축 상담' 옆·구조 칸)
const BTN_ARCH =
  'bg-arch inline-flex h-14 items-center justify-center rounded-full px-7 text-[15px] font-semibold text-white transition hover:brightness-105'
// 10가지 일 줄의 '눌러서 보게 될 것'(대표 12-08 "자세히 < 이걸 누를 생각이 잘 안들거든") — 상세 쪽의 실제 예시 결과 이름(os-jobs.ts example.out_label)을 짧게
const JOB_PEEK: Record<string, string> = {
  scan: '진단 결과',
  quote: '견적서와 수금 문자',
  money: '마진 리포트',
  people: '주휴수당 표',
  customer: '리뷰 답글',
  content: '쇼츠 촬영 순서',
  docs: '회의 실행 항목',
  stock: '발주 리포트',
  leads: '영업할 곳 후보',
  assistant: '아침 브리핑',
}
// 가격 칸 버튼 — 두 개가 칸 폭(약 315px) 안에 가로 한 줄로 들어가게 작게(대표 12-08 "크기를 줄여서라도 가로로")
const TIER_BTN = 'inline-flex h-12 items-center justify-center whitespace-nowrap rounded-full px-3 text-[13px] font-semibold transition xl:px-4 xl:text-[14px]'
const TIER_MAIN = `bg-teal-700 text-white hover:brightness-110 ${TIER_BTN}`
const TIER_SUB = `border-line-strong text-ink border bg-white hover:border-teal-700 ${TIER_BTN}`
const TIER_ARCH = `bg-arch text-white hover:brightness-105 ${TIER_BTN}`
const SHOT_FRAME = 'border-line overflow-hidden rounded-2xl border bg-white'
const PHONE_FRAME = 'border-line-strong rounded-[40px] border bg-white p-2.5'

const DIFFS: [string, string][] = [
  ['우리 회사 양식과 단가로', '견적서·명세서·문자가 우리 회사 이름과 양식으로 나옵니다. 매번 처음부터 설명하지 않아도 됩니다.'],
  ['숫자는 계산식으로, 보내기 전에는 사람이', '금액 계산은 정해 둔 계산식이 하고, 보내기·결제 전에는 사람이 확인합니다.'],
  ['맞춰 깔아 드리고 알려 드립니다', '회사 자료를 받아 우리 회사에 맞게 넣고, 쓰는 법을 알려 드립니다.'],
]

// 견적시스템 화면 — 전부 데모(/os/demo)의 실제 화면, 예시 데이터
const QUOTE_SHOTS = [
  {
    src: '/os/demo-items.webp',
    w: 1600,
    h: 962,
    alt: '견적시스템 품목 줄 — 가로·세로를 넣으면 면적과 금액이 계산되고 야간 시공 옵션이 붙은 화면(예시 데이터)',
    title: '면적과 옵션까지 계산합니다',
    desc: '가로·세로를 넣으면 면적으로 계산합니다. 야간 시공이나 철거 같은 추가 비용도 품목 줄마다 붙습니다.',
  },
  {
    src: '/os/demo-3an.webp',
    w: 1600,
    h: 448,
    alt: '견적 세 가지 안(실속·기본·추천)의 공급가액과 합계를 나란히 비교하는 화면(예시 데이터)',
    title: '세 가지 안을 나란히 비교합니다',
    desc: '같은 견적을 실속·기본·추천 세 안으로 만들어 금액을 비교하고 하나를 고릅니다.',
  },
]

const BUILD_SHOTS = [
  { src: '/os/layer1-sheet.webp', w: 1600, h: 1146, alt: '퍼블릭아이디 자체 운영의 기록 화면 — 오늘의 브리핑과 업무 상태(예시 데이터)', cap: '퍼블릭아이디 자체 운영의 기록 화면(예시)' },
  { src: '/os/layer3-board.webp', w: 1600, h: 956, alt: '퍼블릭아이디 자체 운영의 작업보드(카드 내용은 가림)', cap: '퍼블릭아이디 자체 운영의 작업보드(예시, 구축 기본 구성에는 들어 있지 않음)' },
  { src: '/os/layer2-brief.webp', w: 1200, h: 682, alt: '아침에 받는 브리핑 — 오늘의 경보와 할 일(예시 데이터)', cap: '아침에 받는 브리핑' },
]

// 2026-12-08 구조 칸 — 퍼블릭아이디 전체와 우리회사OS로 옮긴 것을 해부도 두 장으로(옛 10-25 입체도 /embed/ai-anatomy.html 대신).
// 두 쪽의 원본 = 볼트 Agent/관리본부/윤결-시스템-소개(build.mjs·build-os.mjs), 숫자 = 2026-12-08 실측·설치 묶음 0.9.4.
const ANATOMY_CARDS = [
  {
    href: SYSTEM_ANATOMY_URL,
    img: '/system-anatomy/og.jpg',
    alt: '퍼블릭아이디OS 해부도 첫 화면 — 바탕·기억과 정본·장치·봇 다섯·윤결·대표 여섯 층이 벌어진 입체 그림',
    title: '퍼블릭아이디가 쓰는 전체',
    desc: 'AI 작업 파트너와 봇 다섯, 자동 작업 188건, 기억과 지킴 장치까지 — 우리 회사가 일하는 구조 전부입니다.',
    cta: '퍼블릭아이디OS 해부도',
  },
  {
    href: ANATOMY_URL,
    img: '/os-anatomy/og.jpg',
    alt: '우리회사OS 해부도 첫 화면 — 사장님 PC·회사 정보와 기억·지킴 장치·기능 16가지·비서·사장님 여섯 층이 벌어진 입체 그림',
    title: '우리회사OS로 옮긴 것',
    desc: 'Claude 계정 하나로 도는 비서와 기능 16가지, 정해진 시간 일 43가지 — 회사 PC 한 대에 들어가는 만큼입니다.',
    cta: '우리회사OS 해부도',
  },
]


export default function OsPage() {
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name: '우리회사OS로 맡길 수 있는 일',
    numberOfItems: OS_JOBS.length,
    itemListElement: OS_JOBS.map((j, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `우리회사OS ${j.name}`,
      description: j.line,
    })),
  }

  return (
    <>
      <BreadcrumbLd trail={[{ name: '구독 서비스', path: '/subscribe' }, { name: '우리회사OS', path: '/os' }]} />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      {/* 화면의 질문을 FAQPage로도 낸다(같은 배열) */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            '@context': 'https://schema.org',
            '@type': 'FAQPage',
            mainEntity: OS_FAQ.map((f) => ({
              '@type': 'Question',
              name: f.q,
              acceptedAnswer: { '@type': 'Answer', text: f.a },
            })),
          }).replace(/</g, '\\u003c'),
        }}
      />

      {/* 첫 화면 — 왼쪽 글 · 오른쪽 실제 휴대폰 화면 두 장 */}
      <section className="border-line grid border-b lg:min-h-[calc(100vh-5.25rem)] lg:grid-cols-[52fr_48fr]">
        <div className="bg-cloud flex flex-col justify-center px-5 py-16 sm:px-8 lg:py-20 lg:pl-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:pr-12">
          <p className="text-teal-700 text-xl font-bold tracking-[-0.02em]">우리회사OS</p>
          <h1 className="text-ink mt-4 break-keep text-[28px] font-extrabold leading-[1.25] tracking-[-0.025em] sm:text-[46px] sm:leading-[1.2]">
            견적·수금·마감을 우리 회사 방식대로 AI에 맡깁니다
          </h1>
          <p className="text-ink-soft mt-6 max-w-[32em] break-keep text-lg leading-relaxed">
            매주 돌아오는 회사 일 10가지를 우리 회사 양식과 단가 그대로 처리합니다. 먼저 무료로 써 보고, 맞으면
            회사에 맞춰 깔아 드립니다.
          </p>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a href={DEMO_URL} className={BTN_MAIN}>
              견적시스템 써 보기
            </a>
            <a href="#scan" className={BTN_SUB}>
              3분 무료 진단
            </a>
          </div>
          <p className="text-ink-soft mt-5 break-keep text-sm">
            써 보기는 가입 없이 바로 됩니다. 입력한 내용은 내 브라우저에만 저장됩니다.
          </p>
        </div>
        <div className="flex items-start justify-start gap-5 px-5 pb-14 sm:px-8 lg:items-center lg:justify-center lg:gap-6 lg:px-6 lg:py-16">
          <div className={`${PHONE_FRAME} w-[260px] flex-none lg:w-[280px]`}>
            <Image
              src="/os/demo-m-items.webp"
              width={780}
              height={1328}
              loading="eager"
              fetchPriority="high"
              sizes="280px"
              alt="견적시스템 휴대폰 화면 — 품목 줄에 가로·세로를 넣어 면적과 금액을 계산(예시 데이터)"
              className="h-auto w-full rounded-[30px]"
            />
          </div>
          <div className={`${PHONE_FRAME} hidden w-[280px] flex-none lg:mt-[60px] lg:block`}>
            <Image
              src="/os/demo-m-sms.webp"
              width={780}
              height={1102}
              loading="eager"
              sizes="280px"
              alt="견적시스템 휴대폰 화면 — 입금이 늦어진 날수에 맞춘 수금 문자 문구(예시 데이터)"
              className="h-auto w-full rounded-[30px]"
            />
          </div>
        </div>
      </section>

      {/* 10가지 일 — 예전 #kits 주소로 들어와도 여기에 닿는다 */}
      <section id="kits" className={`cv-defer scroll-mt-24 ${WRAP}`}>
        <h2 className={SECTION_H2}>맡길 수 있는 일은 10가지입니다</h2>
        <p className="text-ink-soft mt-5 max-w-[42em] break-keep text-lg leading-relaxed">
          우리 회사에 필요한 것만 골라 회사 양식과 말투에 맞춰 넣어 드립니다. 이렇게 한마디로 시키면 됩니다.
        </p>
        <ul className="border-line-strong mt-10 grid gap-x-12 border-t md:grid-cols-2">
          {OS_JOBS.map((j) => {
            const d = OS_JOB_DETAILS.find((x) => x.name === j.name)
            const slug = d?.slug
            const text = (
              <p className="min-w-0 break-keep">
                <b className="text-ink group-hover:underline group-hover:underline-offset-4 mr-2 text-base font-bold">{j.name}</b>
                <span className="text-ink-soft text-[15px]">{j.line}</span>
                {d && <span className="text-teal-700 mt-1.5 block text-[15px] font-semibold">“{d.ask}”</span>}
              </p>
            )
            return (
              <li key={j.name} className="border-line border-b py-3">
                {slug ? (
                  <Link
                    href={`/os/jobs/${slug}`}
                    className="group -mx-3 flex items-start gap-4 rounded-2xl px-3 py-3 transition-colors hover:bg-white focus-visible:bg-white"
                  >
                    <Image
                      src={`/os/film/${slug}-v4.webp`}
                      width={960}
                      height={720}
                      sizes="88px"
                      alt=""
                      className="border-line mt-0.5 h-[60px] w-[80px] flex-none rounded-xl border object-cover sm:h-[66px] sm:w-[88px]"
                    />
                    <div className="min-w-0 flex-1">
                      {text}
                      <span className="border-teal-700 text-teal-700 group-hover:bg-teal-700 group-focus-visible:bg-teal-700 group-hover:text-white group-focus-visible:text-white mt-3 inline-flex h-9 items-center rounded-full border px-4 text-[13.5px] font-semibold transition-colors">
                        {(JOB_PEEK[slug] || j.name) + ' 예시 보기'}
                      </span>
                    </div>
                  </Link>
                ) : (
                  <div className="py-2">{text}</div>
                )}
                {j.href && (
                  <a
                    href={j.href}
                    className="text-teal-700 ml-[96px] inline-flex min-h-10 items-center text-sm font-semibold underline underline-offset-4 hover:no-underline sm:ml-[104px]"
                  >
                    {j.linkLabel}
                  </a>
                )}
              </li>
            )
          })}
        </ul>
      </section>

      {/* 다른 점 세 가지 */}
      <section className="cv-defer bg-cloud border-line border-y">
        <div className={WRAP}>
          <h2 className={`${SECTION_H2} max-w-[24ch]`}>그때그때 묻는 AI와 다른 점은 세 가지입니다</h2>
          <dl className="mt-12 grid gap-x-10 gap-y-8 md:grid-cols-3">
            {DIFFS.map(([t, d]) => (
              <div key={t} className="border-line-strong border-t pt-5">
                <dt className="text-ink break-keep text-lg font-bold">{t}</dt>
                <dd className="text-ink-soft mt-3 break-keep text-[15px] leading-relaxed">{d}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 견적시스템 — 그림과 글을 좌우로 번갈아 */}
      <section id="quote-system" className={`cv-defer scroll-mt-24 ${WRAP}`}>
        <h2 className={SECTION_H2}>견적부터 수금까지, 우리 회사 단가 규칙 그대로</h2>
        <p className="text-ink-soft mt-5 max-w-[42em] break-keep text-lg leading-relaxed">
          견적서를 쓰는 회사에 맞습니다 — 시공·인테리어·간판·인쇄·제조·도소매.
        </p>

        <div className="mt-14 space-y-16 sm:space-y-20">
          {QUOTE_SHOTS.map((s, i) => (
            <div key={s.src} className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
              <figure className={`${SHOT_FRAME} ${i % 2 ? 'lg:order-2' : ''}`}>
                <Image
                  src={s.src}
                  width={s.w}
                  height={s.h}
                  sizes="(min-width: 1024px) 660px, 100vw"
                  alt={s.alt}
                  className="h-auto w-full"
                />
              </figure>
              <div>
                <h3 className="text-ink break-keep text-2xl font-extrabold tracking-[-0.02em]">{s.title}</h3>
                <p className="text-ink-soft mt-3 max-w-[30em] break-keep text-[17px] leading-relaxed">{s.desc}</p>
              </div>
            </div>
          ))}

          {/* 견적서 A4 — 종이처럼 선만 */}
          <div className="grid items-center gap-8 lg:grid-cols-[1fr_1.35fr] lg:gap-14">
            <figure className="border-line mx-auto w-full max-w-[440px] border bg-white lg:mx-0">
              <Image
                src="/os/demo-sheet.webp"
                width={1200}
                height={1697}
                sizes="(min-width: 1024px) 440px, 90vw"
                alt="로고와 도장이 찍힌 견적서 A4 — 공급자 표, 품목, 합계와 한글 금액(예시 데이터)"
                className="h-auto w-full"
              />
            </figure>
            <div>
              <h3 className="text-ink break-keep text-2xl font-extrabold tracking-[-0.02em]">로고와 도장이 찍힌 견적서</h3>
              <p className="text-ink-soft mt-3 max-w-[30em] break-keep text-[17px] leading-relaxed">
                견적서와 거래명세서를 A4로 인쇄하거나 PDF로 저장합니다. 합계는 한글 금액으로도 적힙니다.
              </p>
            </div>
          </div>

          {/* 입금 확인과 수금 문자 — 휴대폰 틀 */}
          <div className="grid items-center gap-8 lg:grid-cols-[1.35fr_1fr] lg:gap-14">
            <div className="lg:order-2">
              <div className={`${PHONE_FRAME} w-[280px] max-w-full`}>
                <Image
                  src="/os/demo-m-sms.webp"
                  width={780}
                  height={1102}
                  sizes="280px"
                  alt="입금 기록 아래에 늦어진 날수에 맞춘 수금 문자 문구가 나온 휴대폰 화면(예시 데이터)"
                  className="h-auto w-full rounded-[30px]"
                />
              </div>
            </div>
            <div>
              <h3 className="text-ink break-keep text-2xl font-extrabold tracking-[-0.02em]">입금 확인과 수금 문자</h3>
              <p className="text-ink-soft mt-3 max-w-[30em] break-keep text-[17px] leading-relaxed">
                입금을 기록하면 남은 금액이 나오고, 늦어진 날수에 맞는 수금 문자 문구를 만듭니다. 휴대폰에서도
                됩니다.
              </p>
            </div>
          </div>
        </div>

        <div className="border-line mt-16 flex flex-wrap items-center gap-x-6 gap-y-4 border-t pt-10">
          <a href={DEMO_URL} className={BTN_MAIN}>
            견적시스템 써 보기
          </a>
          <a href={QUOTE_ANATOMY_URL} className={BTN_ARCH}>
            견적시스템 해부도
          </a>
          <p className="text-ink-soft break-keep text-sm">
            휴대폰에서도 같은 화면으로 됩니다. 화면의 회사와 금액은 예시입니다.
          </p>
        </div>
      </section>

      {/* 전체 구축 — 우리 회사가 매일 쓰는 AI 운영 구조(입체도는 2026-10-25 대표 "홈페이지에 걸고" 그대로 둔다) */}
      <section id="build" className="cv-defer bg-cloud border-line scroll-mt-24 border-y">
        <div className={WRAP}>
          <h2 className={`${SECTION_H2} max-w-[26ch]`}>퍼블릭아이디가 매일 쓰는 구조에서, 회사 PC 한 대로 도는 것을 옮겨 드립니다</h2>
          <p className="text-ink-soft mt-6 max-w-[44em] break-keep text-lg leading-relaxed">
            퍼블릭아이디는 직원 몇 명이 B2G 입찰부터 시공·콘텐츠 발행까지 굴리는 회사입니다. 사람을 늘리는 대신
            반복 업무를 하나씩 AI에 넘겼고, 그 구조를 하나씩 따져 다른 회사 PC 한 대에서도 그대로 도는 것을 다듬어
            우리회사OS로 냅니다.
          </p>
          <p className="text-ink mt-4 break-keep text-base font-semibold">
            퍼블릭아이디 자체 운영 기록입니다. 자동 작업 188건이 시간표대로 돌고, 봇 다섯이 메일·조달 소식·공식
            계정·리드·보고를 나눠 맡습니다(2026년 12월 8일 기준).
          </p>

          <div className="mt-10 grid gap-6 md:grid-cols-2">
            {ANATOMY_CARDS.map((c) => (
              <article key={c.href} className="border-line flex flex-col overflow-hidden rounded-3xl border bg-white">
                <a href={c.href} tabIndex={-1} aria-hidden="true" className="border-line block border-b">
                  <Image
                    src={c.img}
                    width={1200}
                    height={630}
                    sizes="(min-width: 768px) 560px, 100vw"
                    alt={c.alt}
                    className="h-auto w-full"
                  />
                </a>
                <div className="flex flex-1 flex-col p-6 sm:p-8">
                  <h3 className="text-ink text-xl font-bold tracking-[-0.011em]">{c.title}</h3>
                  <p className="text-ink-soft mt-2 break-keep text-[15px] leading-relaxed">{c.desc}</p>
                  <div className="mt-auto pt-6">
                    <a href={c.href} className={BTN_ARCH}>
                      {c.cta}
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
          <p className="text-ink-soft mt-6 break-keep text-[15px]">
            퍼블릭아이디가 쓰는 할 일 88가지 가운데 42가지는 그대로, 16가지는 일부만 옮겼습니다. 이 회사에만 맞는 것,
            특정 사이트·계정에 묶인 것, 봇 다섯은 옮기지 않았습니다(2026년 12월 7일 설치 묶음 0.9.4 기준).
          </p>

          <div className="mt-14 grid gap-6 md:grid-cols-3">
            {BUILD_SHOTS.map((s) => (
              <figure key={s.src}>
                <div className={SHOT_FRAME}>
                  <Image
                    src={s.src}
                    width={s.w}
                    height={s.h}
                    sizes="(min-width: 768px) 370px, 100vw"
                    alt={s.alt}
                    className="h-auto w-full"
                  />
                </div>
                <figcaption className="text-ink-soft mt-3 break-keep text-sm">{s.cap}</figcaption>
              </figure>
            ))}
          </div>
          <p className="text-ink border-line mt-10 break-keep border-t pt-6 text-base">
            우리회사OS는 말하듯 써서 시키면 일해 주는, 우리 회사 PC 안의 개인 AI 비서입니다. 우리 회사 정보를 한 번
            알려 주면 모든 일에 쓰고, 정해 둔 시간에는 알아서 일하며, 보내기·돈·지우기는 꼭 먼저 묻습니다. 골라 켜고
            끄는 기능이 16가지이고 8가지는 처음부터 켜져 있습니다. 이름·말투·캐릭터 색은 내 취향대로 바꾸고, 자주 하는 우리 가게만의 일은 말로 가르쳐 비서의 새 할 일로 만듭니다. 비서가
            첫 만남과 수업으로 직접 가르치고, 쉬운 설명서가 함께 갑니다. 설치와 교육은 퍼블릭아이디가 하고 1년 동안
            이용하실 수 있습니다.
          </p>
          <p className="text-ink-soft break-keep mt-4 text-sm">
            비서는 Claude로 돌아가므로 귀사 이름의 Claude 구독이 따로 필요합니다. 메일·문자 보내기와 사이트에 직접
            올리기는 들어 있지 않고(초안과 파일까지), 휴대폰에서 시키는 기능은 실제 연결 시험을 아직 하지 못했습니다.
          </p>
        </div>
      </section>

      {/* 가격 — 가는 선으로 나눈 세 칸 */}
      <section id="price" className={`cv-defer scroll-mt-24 ${WRAP}`}>
        <h2 className={SECTION_H2}>무료로 써 보고, 필요한 만큼만</h2>
        <div className="border-line-strong mt-12 grid border-t md:grid-cols-3">
          {OS_TIERS.map((t, i) => (
            <div
              key={t.name}
              className={`border-line flex flex-col py-8 md:px-8 ${i === 0 ? 'md:pl-0' : 'max-md:border-t md:border-l'} ${
                t.mid ? 'md:-mt-px md:border-t-2 md:border-t-teal-700' : ''
              }`}
            >
              <h3 className="text-ink text-lg font-bold">{t.name}</h3>
              <p className="text-ink mt-3 flex flex-wrap items-baseline gap-x-2 text-[32px] font-extrabold tracking-[-0.02em] sm:text-4xl">
                {t.price}
                {t.vat && <span className="text-ink-soft text-sm font-normal tracking-normal">부가세 포함</span>}
              </p>
              <ul className="mt-6">
                {t.items.map((x) => (
                  <li key={x} className="border-line text-ink break-keep border-t py-3 text-[15px]">
                    {x}
                  </li>
                ))}
              </ul>
              {/* 칸마다 다음 할 일 하나 — 칸 높이가 달라도 버튼은 칸 맨 아래 줄에 맞춘다(12-04 검수: 견적시스템 손님도 '구축 상담'으로만 갔다) */}
              {TIER_CTA[i] && (
                <div className="mt-auto flex flex-wrap gap-1.5 pt-8 xl:gap-2">
                  <a href={TIER_CTA[i].href} className={t.mid ? TIER_MAIN : TIER_SUB}>
                    {TIER_CTA[i].label}
                  </a>
                  {TIER_CTA[i].href === CONTACT_URL && (
                    <a href={ANATOMY_URL} className={TIER_ARCH}>
                      우리회사OS 해부도
                    </a>
                  )}
                  {TIER_CTA[i].href === QUOTE_CONTACT_URL && (
                    <a href={QUOTE_ANATOMY_URL} className={TIER_ARCH}>
                      견적시스템 해부도
                    </a>
                  )}
                  {/* 2026-12-21 토스페이먼츠 결제 키가 둘 다 있을 때만(없으면 버튼 없음) */}
                  {TIER_CTA[i].href === QUOTE_CONTACT_URL && paymentsEnabled() && (
                    <a href="/os/pay?item=quote" className={TIER_MAIN}>
                      결제하기
                    </a>
                  )}
                </div>
              )}
            </div>
          ))}
        </div>
        <p className="text-ink-soft mt-8 break-keep text-[15px]">
          따로 드는 것은 AI 구독료뿐입니다(구축의 비서는 Claude로 돌아가 귀사 이름의 Claude 구독이 필요합니다. 월 3만 원 안팎부터이며 값은 앤트로픽이 정하고 바뀔 수 있습니다. 이미 쓰고 계시면 추가 비용 없음).
        </p>
      </section>

      {/* 업종별 */}
      <section id="industry" className="cv-defer bg-cloud border-line scroll-mt-24 border-y">
        <div className={WRAP}>
          <h2 className={SECTION_H2}>업종별로 먼저 쓰는 세 가지</h2>
          <ul className="border-line-strong mt-10 max-w-[52em] border-t">
            {OS_INDUSTRY.map(([name, jobs]) => (
              <li key={name} className="border-line grid gap-1 border-b py-4 sm:grid-cols-[180px_1fr] sm:gap-8">
                <b className="text-ink text-base font-bold">{name}</b>
                <span className="text-ink-soft break-keep text-[15px]">{jobs.join(' · ')}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 진행 순서 */}
      <section className={`cv-defer ${WRAP}`}>
        <h2 className={SECTION_H2}>이렇게 진행합니다</h2>
        <ol className="mt-12 grid gap-x-6 gap-y-8 sm:grid-cols-2 lg:grid-cols-5">
          {OS_STEPS.map(([t, d], i) => (
            <li key={t} className="border-line-strong border-t pt-5">
              <p className="text-teal-700 text-sm font-semibold">{i + 1}단계</p>
              <p className="text-ink mt-1 text-lg font-bold">{t}</p>
              <p className="text-ink-soft mt-2 break-keep text-[15px] leading-relaxed">{d}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* 3분 무료 진단 — 구 /scan 주소는 301 → /os#scan */}
      <ScanClient />

      {/* 자주 묻는 질문 */}
      <section className="cv-defer bg-cloud border-line border-y">
        <div className={WRAP}>
          <h2 className={SECTION_H2}>자주 묻는 질문</h2>
          <dl className="border-line-strong mt-10 max-w-[52em] border-t">
            {OS_FAQ.map((f) => (
              <div key={f.q} className="border-line border-b py-6">
                <dt className="text-ink break-keep text-base font-bold">{f.q}</dt>
                <dd className="text-ink-soft mt-2 break-keep text-[15px] leading-relaxed">{f.a}</dd>
                {f.link ? (
                  <dd className="mt-3">
                    <FullViewLink
                      href={f.link.href}
                      label={f.link.label}
                      title="퍼블릭아이디 AI 노트 강의 자료"
                      className="text-teal-700 inline-flex min-h-10 items-center text-[15px] font-semibold underline underline-offset-4 hover:no-underline"
                    />
                  </dd>
                ) : null}
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* 마지막 띠 */}
      <section className="cv-defer bg-navy">
        <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
          <h2 className="break-keep text-2xl font-extrabold tracking-[-0.025em] text-white sm:text-3xl">
            먼저 써 보시고, 맞으면 말씀해 주세요
          </h2>
          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={DEMO_URL}
              className="text-navy inline-flex h-14 items-center justify-center rounded-full bg-white px-7 text-[15px] font-semibold transition hover:bg-white/90"
            >
              견적시스템 써 보기
            </a>
            <a
              href={CONTACT_URL}
              className="inline-flex h-14 items-center justify-center rounded-full border border-white/40 px-7 text-[15px] font-semibold text-white transition hover:border-white"
            >
              구축 상담
            </a>
            <a href={ANATOMY_URL} className={BTN_ARCH}>
              우리회사OS 해부도
            </a>
            <a href={SYSTEM_ANATOMY_URL} className={BTN_ARCH}>
              퍼블릭아이디OS 해부도
            </a>
          </div>
          <p className="mt-6 break-keep text-sm text-white/70">
            견적시스템 {won(OS_PRICE.quote)}원 · 구축 {won(OS_PRICE.build)}원(부가세 포함)
          </p>
        </div>
      </section>
    </>
  )
}
