'use client'

import { useRef, useState } from 'react'
import {
  AREAS,
  AREA_JOBS,
  JOB_SLUG,
  MAX_TOTAL,
  QUESTIONS,
  areaScores,
  priorityOrder,
  savedHours,
  verdict,
} from '@/lib/scan'

// 2026-08-26 /scan 페이지 통합(대표: "같은 페이지 아닌가? 합쳐라") —
// 별도 랜딩의 중복 마케팅(페인포인트·소개)은 /os 본문이 이미 하므로 버리고,
// 진단 엔진(15문항 → 리포트 → 맞는 일 안내)만 /os 안의 #scan 섹션으로 임베드.
// 2026-12-04 개편 — 결과 끝의 래피드 키트 안내를 10가지 일 + 견적시스템 써 보기·구축 상담으로 바꿨다.
// 구 /scan 주소는 next.config 301 → /os#scan.
type View = 'intro' | 'quiz' | 'result'

export default function ScanClient() {
  const rootRef = useRef<HTMLElement>(null)
  const [view, setView] = useState<View>('intro')
  const [answers, setAnswers] = useState<number[]>(() => Array(QUESTIONS.length).fill(-1))
  const [cur, setCur] = useState(0)
  const [copied, setCopied] = useState(false)

  const scores = areaScores(answers)
  const total = scores.reduce((a, b) => a + b, 0)
  const { level, summary } = verdict(total)
  const order = priorityOrder(scores)
  const hours = savedHours(scores)

  function toSectionTop() {
    rootRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  function start() {
    setAnswers(Array(QUESTIONS.length).fill(-1))
    setCur(0)
    setView('quiz')
    toSectionTop()
  }

  function pick(optionIndex: number) {
    const next = [...answers]
    next[cur] = optionIndex
    setAnswers(next)
    if (cur < QUESTIONS.length - 1) {
      setCur(cur + 1)
    } else {
      setView('result')
      toSectionTop()
    }
  }

  async function copyResult() {
    const lines = [
      '[우리회사OS 무료 진단 결과]',
      `종합 ${total}/${MAX_TOTAL}점 · ${level}`,
      '',
      ...scores.map((v, i) => `· ${AREAS[i].name}: ${v}/9`),
      '',
      'AI에 먼저 맡길 세 가지',
      ...order.slice(0, 3).map((ai, r) => `${r + 1}. ${AREAS[ai].name}`),
      '',
      `예상 절감 시간: 주당 약 ${hours}시간 (추정치)`,
      '진단: 퍼블릭아이디 우리회사OS · www.public-id.co.kr/os',
    ]
    try {
      await navigator.clipboard.writeText(lines.join('\n'))
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section
      ref={rootRef}
      id="scan"
      className="border-line scroll-mt-20 border-t bg-white"
    >
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-20">
        {/* ── 시작 패널 ── */}
        {view === 'intro' && (
          <>
            <h2 className="text-ink text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
              우리 회사, 뭘 AI에 맡겨야 할까? — 3분 무료 진단
            </h2>
            <p className="text-ink-soft mt-5 max-w-[42em] text-lg leading-relaxed">
              도구가 없어서가 아니라 <strong className="text-ink font-semibold">순서</strong>가
              없어서 막힙니다. 15문항으로 아래 5개 영역을 점검하면, AI에 맡기면 좋은
              우선순위 세 가지와 주당 절감 시간이 그 자리에서 나옵니다.
            </p>
            <p className="text-ink mt-5 break-keep text-[15px] font-semibold">
              점검하는 영역: {AREAS.map((a) => a.short).join(' · ')}
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={start}
                className="bg-teal-700 inline-flex h-14 items-center justify-center rounded-full px-7 text-[15px] font-semibold text-white transition hover:brightness-110"
              >
                3분 무료 진단 시작하기
              </button>
              <p className="text-ink-soft text-sm">
                15문항 · 약 3분 · <strong className="text-ink font-semibold">로그인 없음</strong> ·
                서버로 보내는 데이터 없음
              </p>
            </div>
          </>
        )}

        {/* ── 진단 ── */}
        {view === 'quiz' && (
          <div className="mx-auto max-w-[640px]">
            <h2 className="text-ink text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
              우리회사OS 무료 진단
            </h2>

            <div className="border-line mt-8 rounded-3xl border bg-white/50 p-6 shadow-sm sm:p-8">
              <div className="flex items-center justify-between">
                <span className="text-ink-soft text-sm">
                  <strong className="text-ink font-bold">{cur + 1}</strong> / {QUESTIONS.length}
                </span>
                <span className="border-line text-ink-soft rounded-full border bg-white/60 px-3 py-1 text-xs font-semibold">
                  {AREAS[QUESTIONS[cur].area].short}
                </span>
              </div>
              <div className="border-line mt-3 h-1.5 w-full overflow-hidden rounded-full border bg-white/60">
                <div
                  className="bg-arch h-full rounded-full transition-[width] duration-300"
                  style={{ width: `${(cur / QUESTIONS.length) * 100}%` }}
                />
              </div>

              <p className="text-ink mt-7 text-lg font-bold leading-snug">{QUESTIONS[cur].text}</p>

              <div className="mt-6 grid gap-3">
                {QUESTIONS[cur].options.map((label, i) => (
                  <button
                    key={label}
                    type="button"
                    onClick={() => pick(i)}
                    className={`border-line rounded-xl border px-4 py-4 text-left text-[15px] font-medium transition ${
                      answers[cur] === i
                        ? 'border-teal-700 text-teal-700 bg-teal-100'
                        : 'text-ink hover:border-teal'
                    }`}
                  >
                    {label}
                  </button>
                ))}
              </div>

              <div className="mt-6 flex items-center justify-between gap-4">
                {cur > 0 ? (
                  <button
                    type="button"
                    onClick={() => setCur(cur - 1)}
                    className="border-line text-ink inline-flex h-10 items-center rounded-full border px-5 text-sm font-semibold transition"
                  >
                    이전
                  </button>
                ) : (
                  <span />
                )}
                <span className="text-ink-soft text-xs">답을 고르면 자동으로 넘어갑니다</span>
              </div>
            </div>
          </div>
        )}

        {/* ── 결과 리포트 ── */}
        {view === 'result' && (
          <>
            <h2 className="text-ink text-2xl font-extrabold tracking-[-0.025em] sm:text-3xl">
              우리 회사 AI 진단 리포트
            </h2>
            <div className="mt-6 flex items-baseline gap-3">
              <span className="text-teal-700 text-5xl font-extrabold">{total}</span>
              <span className="text-ink-soft text-sm">
                / {MAX_TOTAL}점 · {level}
              </span>
            </div>
            <p className="text-ink-soft mt-4 max-w-[42em] text-lg leading-relaxed">{summary}</p>

            {/* 영역별 점수 */}
            <div className="border-line mt-10 rounded-3xl border bg-white/50 p-6 shadow-sm sm:p-8">
              <h3 className="text-ink text-lg font-bold">영역별 AI 위임 여지</h3>
              <ul className="mt-6 space-y-4">
                {scores.map((v, i) => (
                  <li key={AREAS[i].name} className="flex items-center gap-4">
                    <span className="text-ink w-20 shrink-0 text-sm font-semibold">
                      {AREAS[i].short}
                    </span>
                    <span className="border-line h-6 min-w-0 flex-1 overflow-hidden rounded-full border bg-white/60">
                      <span
                        className="block h-full rounded-full"
                        style={{
                          width: `${Math.max(3, (v / 9) * 100)}%`,
                          background: v >= 6 ? '#0b6c7d' : '#069CBB',
                          opacity: v >= 6 ? 1 : 0.55,
                        }}
                      />
                    </span>
                    <span className="text-ink-soft w-10 shrink-0 text-right text-sm font-bold">
                      {v}/9
                    </span>
                  </li>
                ))}
              </ul>
              <p className="text-ink-soft mt-5 text-xs">
                점수가 높을수록 지금 사람 손에 잡혀 있는 시간이 많고, AI에 맡겼을 때 돌아오는
                시간이 큰 영역입니다.
              </p>
            </div>

            {/* 먼저 맡길 세 가지 */}
            <div className="mt-12">
              <h3 className="text-ink text-xl font-extrabold tracking-[-0.025em]">
                AI에 먼저 맡길 세 가지
              </h3>
              <ol className="mt-6 space-y-5">
                {order.slice(0, 3).map((ai, rank) => (
                  <li key={AREAS[ai].name} className="border-line/70 flex gap-4 border-b pb-5">
                    <span
                      className={`flex size-8 shrink-0 items-center justify-center rounded-full text-sm font-bold ${
                        rank === 0 ? 'bg-teal-700 text-white' : 'bg-teal-100 text-teal-700'
                      }`}
                    >
                      {rank + 1}
                    </span>
                    <div>
                      <h4 className="text-ink text-base font-bold">
                        {AREAS[ai].name}{' '}
                        <span className="text-teal-700 text-sm">{scores[ai]}/9</span>
                      </h4>
                      <p className="text-ink-soft mt-1 text-sm">{AREAS[ai].prescription}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>

            {/* 절감 시간 */}
            <div className="border-line mt-12 rounded-3xl border bg-white/50 p-6 shadow-sm sm:p-8">
              <h3 className="text-ink text-lg font-bold">예상 절감 시간</h3>
              <p className="text-teal-700 mt-3 text-4xl font-extrabold">
                {hours}
                <span className="text-lg">시간/주</span>
              </p>
              <p className="text-ink-soft mt-3 text-sm">
                답변 기준으로 계산한 추정치입니다. 우선순위 상위 영역부터 AI로 바꿨을 때 주당
                돌려받을 수 있는 시간의 어림값이며, 실제 값은 업무 구조에 따라 달라집니다.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={copyResult}
                className="border-line text-ink inline-flex h-12 items-center rounded-full border px-6 text-sm font-semibold transition"
              >
                결과 텍스트 복사
              </button>
              <button
                type="button"
                onClick={start}
                className="border-line text-ink inline-flex h-12 items-center rounded-full border px-6 text-sm font-semibold transition"
              >
                다시 진단하기
              </button>
              {copied && (
                <span className="text-teal-700 text-sm">
                  복사되었습니다. 메모장이나 메신저에 붙여 넣으세요.
                </span>
              )}
            </div>

            {/* 결과에 맞는 일 — 우선순위 세 영역을 10가지 일 이름으로 잇는다 */}
            <div className="bg-navy mt-12 rounded-3xl p-7 sm:p-10">
              <h3 className="break-keep text-xl font-extrabold tracking-[-0.025em] text-white sm:text-2xl">
                이 우선순위에 맞는 우리회사OS 일
              </h3>
              <ul className="mt-6 border-t border-white/15">
                {order.slice(0, 3).map((ai) => (
                  <li
                    key={AREAS[ai].name}
                    className="grid gap-1 border-b border-white/15 py-4 text-sm sm:grid-cols-[180px_1fr] sm:gap-6"
                  >
                    <span className="text-white/70">{AREAS[ai].name}</span>
                    <b className="break-keep text-base text-white">
                      {AREA_JOBS[ai].map((name, k) => (
                        <span key={name}>
                          {k > 0 && ' · '}
                          <a href={`/os/jobs/${JOB_SLUG[name]}`} className="underline underline-offset-4 hover:no-underline">
                            {name}
                          </a>
                        </span>
                      ))}
                    </b>
                  </li>
                ))}
              </ul>
              <p className="mt-6 max-w-[42em] break-keep text-sm leading-relaxed text-white/75">
                견적시스템은 가입 없이 바로 써 볼 수 있습니다. 우리 회사에 맞춰 깔아 드리는 구축은 상담으로
                이어집니다.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-3">
                <a
                  href="/os/demo"
                  className="text-navy inline-flex h-12 items-center justify-center rounded-full bg-white px-6 text-sm font-semibold transition hover:bg-white/90"
                >
                  견적시스템 써 보기
                </a>
                <a
                  href={`/contact?msg=${encodeURIComponent('[우리회사OS 구축 상담] ')}`}
                  className="inline-flex h-12 items-center justify-center rounded-full border border-white/40 px-6 text-sm font-semibold text-white transition hover:border-white"
                >
                  구축 상담
                </a>
              </div>
            </div>
          </>
        )}
      </div>
    </section>
  )
}
