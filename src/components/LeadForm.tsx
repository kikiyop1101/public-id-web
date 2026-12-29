'use client'

import { useEffect, useRef, useState } from 'react'
import { track } from '@vercel/analytics'
import { createLead, type LeadFormState } from '@/app/quote/actions'
import LeadDone from '@/components/LeadDone'
import type { LeadPhotos } from '@/components/LeadPhotoStatus'
import PhotoField from '@/components/PhotoField'
import { site } from '@/lib/site'
import { gaEvent } from '@/lib/lead-event'
import { LEAD_KINDS, type LeadKind } from '@/lib/leads'
import { photoLine } from '@/lib/photo'
import { readUtm } from '@/lib/utm'
import { useHydrated } from '@/lib/use-hydrated'

const initial: LeadFormState = {}

// 선언형 WebMCP(크롬 시험 기능) — 브라우저 AI가 신청서 칸을 채워 줄 수 있게 이름과 쓰임을 단다. 지원하지 않는 브라우저는 무시한다.
// 칸 설명은 라벨 글자를 그대로 쓴다. toolautosubmit은 넣지 않는다 — 보내기는 사람이 누른다(2026-12-23, developer.chrome.com/docs/ai/webmcp/declarative-api).
const AGENT_FORM = {
  toolname: 'publicid_request_quote',
  tooldescription: '퍼블릭아이디에 견적이나 상담을 신청하는 양식을 채웁니다. 채운 뒤 사용자가 내용을 확인하고 직접 보냅니다.',
}

const SEND_FAILED: LeadFormState = {
  unsaved: true,
  error: `신청을 보내지 못했습니다. 인터넷 연결을 확인하고 다시 신청해 주세요. 계속 안 되면 ${site.email} 으로 보내 주세요.`,
}
const after = (ms: number, res: LeadFormState) => new Promise<LeadFormState>((resolve) => setTimeout(resolve, ms, res))
const sure = (p: Promise<LeadFormState>) => p.then((res) => (res.ok ? res : Promise.reject()))

// 서버 액션 호출 자체가 실패(오프라인·배포 교체 중)하면 던진다 — 오류 화면 대신 폼 안에서 안내한다.
// 서버가 신청을 어디에도 못 남겼거나 8초 동안 답이 없으면 회사 메일로도 보내고, 먼저 접수된 쪽으로 알린다(서버의 오류 안내는 메일도 안 갔을 때만). 늦어도 20초 안에는 답한다.
async function submitLead(data: FormData, saved: Promise<LeadFormState>): Promise<LeadFormState> {
  const first = await Promise.race([saved, after(8_000, SEND_FAILED)])
  if (!first.unsaved) {
    if (first.ok) void sendEmailNotice(data)
    return first
  }
  const mail = sendEmailNotice(data).then((ok): LeadFormState => (ok ? { ok: true } : SEND_FAILED))
  return Promise.race([Promise.any([sure(saved), sure(mail)]).catch(() => saved), after(12_000, first)])
}

// 이메일 알림 — Web3Forms 무료 플랜은 브라우저 호출만 허용하므로(본사이트 문의폼과 동일 방식)
// 접수 결과를 받은 뒤 클라이언트에서 보내고, 메일이 받아졌는지를 돌려준다. 공개용 클라이언트 키(노출 안전)를 빌드타임 env로 주입.
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

async function sendEmailNotice(data: FormData): Promise<boolean> {
  if (!WEB3FORMS_KEY) return false
  const get = (key: string) => String(data.get(key) ?? '').trim()
  if (!get('email')) return false // 값이 못 잡힌 제출엔 빈 메일을 보내지 않는다
  if (get('company')) return false // 허니팟 — 서버가 성공한 척한 봇 제출엔 메일도 보내지 않는다

  const kindLabel = LEAD_KINDS[get('kind') as LeadKind] ?? get('kind')
  const org = get('org')
  const product = get('product')
  const message = get('message')

  return fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      // 제목·보낸이는 '손님 문의'로 바로 보이게(10-10 대표 — '[스토어 …]'·'퍼블릭아이디 스토어'는 자동 알림처럼 보여 묻혔다)
      subject: `[홈페이지 ${kindLabel} 신청 · 회신 필요] ${get('name')}${org ? ` · ${org}` : ''}`,
      from_name: get('name') || '홈페이지 신청',
      name: get('name'),
      email: get('email'),
      phone: get('phone'),
      message: [
        `신청 종류: ${kindLabel}`,
        org ? `기관·회사: ${org}` : '',
        product ? `관심 제품: ${product}` : '',
        message ? `요청 내용:\n${message}` : '',
        '',
        '확인·관리: https://www.public-id.co.kr/admin',
      ]
        .filter(Boolean)
        .join('\n'),
    }),
    signal: AbortSignal.timeout(20_000),
  })
    .then(async (res) => res.ok && (await res.json()).success === true)
    .catch(() => false)
}

type Props = {
  /** 노출할 신청 종류. 1개면 라디오 없이 hidden으로 고정한다. */
  kinds: { value: string; label: string }[]
  /** 견적용 제품 선택지(없으면 선택 필드 미노출) */
  products?: string[]
  /** 요청 내용 textarea 안내문 */
  messagePlaceholder?: string
  /** 요청 내용 기본값 — 견적 시뮬레이터(/quote#simulator)가 구성 요약을 ?items= 로 넘길 때 채운다 */
  defaultMessage?: string
  /** 관심 제품 기본값 — 제품 쪽 '이 제품 견적 받기' 등이 ?product= 로 넘긴 이름 */
  defaultProduct?: string
  submitLabel?: string
}

// 견적 회신에 늘 필요한데 묻지 않아 한 번 더 오가던 두 가지(2026-12-23). DB 칸은 늘리지 않고 요청 내용 끝에 붙여 보낸다.
const WHEN = ['이번 달', '다음 달', '2~3개월 안', '아직 미정']
const DOCS = ['견적서', '사업자등록증', '통장 사본', '시험성적서', '직접생산확인증명서']
/** 봇 알림·원장은 4,000자까지 받는다 — 뒤에 붙는 두 줄 몫을 남긴 넉넉한 상한 */
const MESSAGE_MAX = 1800

// 모바일 16px(iOS 입력 확대 방지) · sm부터 14px — 디자인 정본 C-5
const inputCls =
  'w-full rounded-xl border border-line bg-white px-3 py-2.5 text-base text-ink outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20 sm:text-sm'
const labelCls = 'mb-1.5 block text-sm font-medium text-ink'
const optional = <span className="text-ink-soft font-normal">(선택)</span>

export default function LeadForm({
  kinds,
  products,
  messagePlaceholder = '요청 내용을 입력해 주세요.',
  defaultMessage,
  defaultProduct = '',
  submitLabel = '신청하기',
}: Props) {
  // useActionState로 묶으면 서버가 멈췄을 때 20초 뒤 결과까지 화면에 못 나온다(전환이 서버 응답을 기다린다) — 상태를 직접 든다.
  const [state, setState] = useState(initial)
  const [pending, setPending] = useState(false)
  const hydrated = useHydrated()
  // 제출 "순간"의 폼 값 — 서버 액션 성공 후에는 React가 폼을 비워버리므로 여기서 잡아둔다.
  const lastSubmit = useRef<FormData | null>(null)
  const [sent, setSent] = useState<{ email: string; phone: string; product: string; message: string; photos?: LeadPhotos } | null>(null)
  const [photos, setPhotos] = useState<File[]>([])
  const [packing, setPacking] = useState(false)
  const notifiedState = useRef<LeadFormState | null>(null)
  const utmInput = useRef<HTMLInputElement | null>(null)

  // 신청 종류가 견적이면 요청 내용이 필수(서버 validateLead와 같은 규칙) — 왕복 전에 브라우저가 알려준다.
  const messageRequired = kinds.length === 1 && kinds[0].value === 'quote'

  // 접수 성공(state 갱신) 1회당 전환 이벤트 1발.
  useEffect(() => {
    if (state.ok && lastSubmit.current && notifiedState.current !== state) {
      notifiedState.current = state
      const data = lastSubmit.current
      if (!data.get('company')) {
        track(`lead_${String(data.get('kind') ?? '')}`, {
          path: window.location.pathname,
          utm: String(data.get('utm') ?? '') || '(none)',
        })
        gaEvent('generate_lead', { lead_source: String(data.get('kind') ?? '') })
      }
      lastSubmit.current = null
    }
  }, [state])

  if (state.ok && sent) return <LeadDone {...sent} />

  return (
    <>
    {defaultMessage && (
      <p className="mb-4 break-keep rounded-xl bg-teal-100 px-4 py-3 text-sm font-medium text-teal-700">
        고르신 내용을 아래 &lsquo;요청 내용&rsquo;에 넣어 두었습니다. 빈칸을 채우고 성함과 이메일을 적으면 신청됩니다.
      </p>
    )}
    <form
      action={() => {}} // 화면이 깨어나기 전에 눌러도 적은 값이 주소창으로 나가지 않게 — 보내기는 onSubmit이 한다
      {...AGENT_FORM}
      onSubmit={(event) => {
        // 기본 form action은 서버 응답 뒤 입력을 비운다 — 검증 오류가 나도 입력이 남도록 직접 보낸다.
        event.preventDefault()
        if (pending || packing) return
        // 유입 꼬리표(2026-09-27) — 제출 순간 값을 숨김 필드에 넣어 서버 액션(leads.utm)으로
        if (utmInput.current) utmInput.current.value = readUtm()
        const data = new FormData(event.currentTarget)
        const docs = data.getAll('docs').join(', ')
        const extra = [
          data.get('when') ? `[희망 시기] ${data.get('when')}` : '',
          docs ? `[함께 필요한 서류] ${docs}` : '',
          photos.length ? photoLine(photos.length) : '',
        ].filter(Boolean)
        const message = String(data.get('message') ?? '')
        if (extra.length) data.set('message', [message.trimEnd(), '', ...extra].join('\n'))
        if (photos.length) data.set('photos', String(photos.length))
        lastSubmit.current = data
        const saved = createLead(initial, data).catch(() => SEND_FAILED)
        setSent({
          email: String(data.get('email') ?? ''),
          phone: String(data.get('phone') ?? ''),
          product: String(data.get('product') ?? ''),
          message,
          photos: photos.length ? { files: photos, lead: saved.then((res) => res.id) } : undefined,
        })
        setPending(true)
        void submitLead(data, saved).then((res) => {
          setState(res)
          setPending(false)
        })
      }}
      aria-describedby={state.error ? 'lead-form-error' : undefined}
      className="rounded-2xl border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      <input ref={utmInput} type="hidden" name="utm" defaultValue="" />
      {/* 허니팟(사람에겐 숨김) */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />

      {kinds.length === 1 ? (
        <input type="hidden" name="kind" value={kinds[0].value} />
      ) : (
        <fieldset className="mb-4">
          <legend className="text-ink text-sm font-semibold">신청 종류</legend>
          <div className="mt-2 flex flex-wrap gap-4">
            {kinds.map((kind, i) => (
              <label key={kind.value} className="text-ink flex items-center gap-2 text-sm">
                <input
                  type="radio"
                  name="kind"
                  value={kind.value}
                  defaultChecked={i === 0}
                  className="accent-teal"
                />
                {kind.label}
              </label>
            ))}
          </div>
        </fieldset>
      )}

      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className={labelCls}>성함(담당자명)</span>
          <input
            name="name"
            autoComplete="name"
            placeholder="홍길동"
            maxLength={50}
            required
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className={labelCls}>기관·회사명 {optional}</span>
          <input
            name="org"
            autoComplete="organization"
            placeholder="(주)○○"
            maxLength={100}
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className={labelCls}>회신받을 이메일</span>
          <input
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            placeholder="you@example.com"
            maxLength={100}
            required
            className={inputCls}
          />
        </label>
        <label className="block">
          <span className={labelCls}>연락처 {optional}</span>
          <input
            name="phone"
            type="tel"
            autoComplete="tel"
            placeholder="010-0000-0000"
            maxLength={30}
            className={inputCls}
          />
        </label>
      </div>

      {products && products.length > 0 && (
        <label className="mt-4 block">
          <span className={labelCls}>관심 제품 {optional}</span>
          <select key={defaultProduct} name="product" defaultValue={defaultProduct} className={inputCls}>
            <option value="">선택 안 함</option>
            {products.map((product) => (
              <option key={product} value={product}>
                {product}
              </option>
            ))}
          </select>
        </label>
      )}

      <label className="mt-4 block">
        <span className={labelCls}>요청 내용 {messageRequired ? null : optional}</span>
        {/* key — 견적 시뮬레이터가 같은 쪽에서 구성을 다시 넘기면(?items= 변경) 이 칸만 새 기본값으로 다시 그린다.
            폼 전체에 key 를 걸면 이미 적은 이름·연락처까지 지워진다(2026-11-17 배포 전 검토) */}
        <textarea
          key={defaultMessage ?? ''}
          name="message"
          placeholder={messagePlaceholder}
          defaultValue={defaultMessage}
          rows={defaultMessage ? 8 : 5}
          maxLength={MESSAGE_MAX}
          required={messageRequired}
          className={inputCls}
        />
      </label>

      {messageRequired && <PhotoField photos={photos} setPhotos={setPhotos} packing={packing} setPacking={setPacking} sending={pending} />}

      {messageRequired && (
        <div className="mt-4 grid gap-4 sm:grid-cols-[minmax(0,11rem)_1fr]">
          <label className="block">
            <span className={labelCls}>희망 시기 {optional}</span>
            <select name="when" defaultValue="" className={inputCls}>
              <option value="">선택 안 함</option>
              {WHEN.map((w) => (
                <option key={w}>{w}</option>
              ))}
            </select>
          </label>
          <fieldset>
            <legend className={labelCls}>함께 필요한 서류 {optional}</legend>
            <div className="flex flex-wrap gap-2">
              {DOCS.map((d) => (
                <label
                  key={d}
                  className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line px-3.5 text-sm text-ink transition has-[:checked]:border-teal-700 has-[:checked]:bg-teal-100 has-[:checked]:font-semibold has-[:checked]:text-teal-700 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal/40"
                >
                  <input type="checkbox" name="docs" value={d} className="accent-teal-700 h-4 w-4 outline-none" />
                  {d}
                </label>
              ))}
            </div>
          </fieldset>
        </div>
      )}

      <p className="text-ink-soft mt-4 text-xs">
        남겨주신 정보는 상담·회신 목적으로만 사용합니다.
      </p>

      {state.error && (
        <p id="lead-form-error" role="alert" className="mt-2 text-sm text-red-600">
          {state.error}
        </p>
      )}

      <button
        type="submit"
        disabled={!hydrated || pending || packing}
        className="bg-arch mt-4 inline-flex h-12 w-full items-center justify-center rounded-full px-8 text-[15px] font-semibold text-white transition hover:brightness-105 disabled:opacity-50 sm:w-auto"
      >
        {pending ? '접수 중…' : packing ? '사진 준비 중…' : submitLabel}
      </button>
    </form>
    </>
  )
}
