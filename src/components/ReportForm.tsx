'use client'

import { useEffect, useRef, useState } from 'react'
import dynamic from 'next/dynamic'
import type { ReportFormState } from '@/app/api/safety-report/route'
import { compressPhoto } from '@/lib/photo'
import { useHydrated } from '@/lib/use-hydrated'
import { REPORT_CATEGORIES } from '@/lib/reports'

const SafetyMap = dynamic(() => import('@/components/SafetyMap'), { ssr: false })

const initial: ReportFormState = {}
const inputCls = 'rounded-xl border border-line px-3 py-2 text-sm'
const MAX_PHOTOS = 3

// 보내기가 실패(오프라인·배포 교체 중)해도 오류 화면 대신 폼 안에서 안내한다.
// 사진 3장을 느린 휴대폰으로 올리는 시간까지 1분을 기다리고, 그래도 답이 없으면 끊고 다시 보낼 수 있게 한다.
const submitReport = (data: FormData): Promise<ReportFormState> =>
  fetch('/api/safety-report', { method: 'POST', body: data, signal: AbortSignal.timeout(60_000) })
    .then((res) => res.json())
    .catch(() => ({ error: '제보를 보내지 못했습니다. 적으신 내용은 그대로 있으니 인터넷 연결을 확인하고 다시 보내 주세요.' }))

// 이메일 알림 — 리드와 동일하게 접수 성공 후 브라우저에서 발사(Web3Forms 공개 키).
const WEB3FORMS_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_ACCESS_KEY

function sendEmailNotice(data: FormData) {
  if (!WEB3FORMS_KEY) return
  const get = (key: string) => String(data.get(key) ?? '').trim()
  if (get('company')) return
  const category =
    REPORT_CATEGORIES[get('category') as keyof typeof REPORT_CATEGORIES] ?? get('category')
  fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: WEB3FORMS_KEY,
      subject: `[안전 리포트 제보] ${category}`,
      from_name: '퍼블릭아이디 스토어',
      name: get('reporter_name') || '익명 제보',
      email: 'public-id@naver.com',
      message: [
        `위험 유형: ${category}`,
        get('addr') ? `위치: ${get('addr')}` : '위치: 지도 핀 참조',
        `내용:\n${get('description')}`,
        '',
        '승인·관리: https://www.public-id.co.kr/admin',
      ].join('\n'),
    }),
  }).catch(() => {})
}

export default function ReportForm() {
  const [state, setState] = useState(initial)
  const [pending, setPending] = useState(false)
  const hydrated = useHydrated()
  const [photos, setPhotos] = useState<File[]>([])
  const [packing, setPacking] = useState(false)
  const packRun = useRef(0)
  const [pin, setPin] = useState<{ lat: number; lng: number } | null>(null)
  const formEl = useRef<HTMLFormElement | null>(null)
  const photoEl = useRef<HTMLInputElement | null>(null)
  const lastSubmit = useRef<FormData | null>(null)
  const notifiedState = useRef<ReportFormState | null>(null)

  useEffect(() => {
    if (state.ok && lastSubmit.current && notifiedState.current !== state) {
      notifiedState.current = state
      sendEmailNotice(lastSubmit.current)
      lastSubmit.current = null
      formEl.current?.reset()
      setPhotos([])
      setPin(null)
    }
  }, [state])

  // 화면이 깨어나기 전에 고른 사진은 onChange가 울리지 않는다 — 깨어날 때 한 번 읽는다.
  useEffect(() => {
    if (photoEl.current?.files?.length) void takePhotos(photoEl.current)
  }, [])

  async function takePhotos(input: HTMLInputElement) {
    const run = ++packRun.current
    const files = Array.from(input.files ?? []).slice(0, MAX_PHOTOS)
    setPacking(true)
    const compressed: File[] = []
    for (const file of files) {
      try {
        compressed.push(await compressPhoto(file))
      } catch {
        // 압축 실패(특이 포맷)면 해당 파일은 건너뛴다
      }
    }
    if (run !== packRun.current) return // 그사이 사진을 다시 골랐다 — 나중에 고른 쪽만 싣는다
    setPhotos(compressed)
    setPacking(false)
  }

  return (
    <form
      ref={formEl}
      action={() => {}} // 화면이 깨어나기 전에 눌러도 적은 값이 주소창으로 나가지 않게 — 보내기는 onSubmit이 한다
      onSubmit={(event) => {
        // 기본 form action은 오류가 나도 적은 글을 비운다 — 직접 보내고 접수됐을 때만 비운다(LeadForm과 같은 방식).
        event.preventDefault()
        if (pending || packing) return
        const formData = new FormData(event.currentTarget)
        // 파일 input 원본 대신 압축본을 싣는다
        formData.delete('photos')
        for (const photo of photos) formData.append('photos', photo)
        if (pin) {
          formData.set('lat', String(pin.lat))
          formData.set('lng', String(pin.lng))
        }
        lastSubmit.current = formData
        setPending(true)
        void submitReport(formData).then((res) => {
          setState(res)
          setPending(false)
        })
      }}
      className="rounded-2xl border border-line bg-white p-6 shadow-sm"
    >
      {/* 허니팟(사람에겐 숨김) */}
      <input
        type="text"
        name="company"
        tabIndex={-1}
        autoComplete="off"
        className="hidden"
        aria-hidden="true"
      />
      <input type="hidden" name="lat" />
      <input type="hidden" name="lng" />

      <fieldset>
        <legend className="text-ink text-sm font-semibold">어떤 위험인가요?</legend>
        <div className="mt-1 flex flex-wrap gap-x-4">
          {Object.entries(REPORT_CATEGORIES).map(([value, label], index) => (
            <label key={value} className="text-ink flex min-h-11 items-center gap-2 text-sm">
              <input
                type="radio"
                name="category"
                value={value}
                defaultChecked={index === 0}
                className="accent-teal"
              />
              {label}
            </label>
          ))}
        </div>
      </fieldset>

      <div className="mt-5">
        <p className="text-ink text-sm font-semibold">
          현장 사진 <span className="text-ink-soft font-normal">(1~3장, 필수)</span>
        </p>
        <input
          ref={photoEl}
          type="file"
          accept="image/*"
          multiple
          onChange={(event) => takePhotos(event.currentTarget)}
          aria-label="현장 사진 업로드"
          className="text-ink-soft mt-2 block w-full text-sm file:mr-3 file:rounded-full file:border-0 file:bg-teal-700 file:px-4 file:py-2 file:text-sm file:font-semibold file:text-white"
        />
        {photos.length > 0 && (
          <p className="text-teal-700 mt-1 text-xs">사진 {photos.length}장 준비됨 (위치 정보는 자동 제거됩니다)</p>
        )}
      </div>

      <div className="mt-5">
        <p className="text-ink text-sm font-semibold">
          위치 <span className="text-ink-soft font-normal">(지도를 눌러 핀을 찍어주세요)</span>
        </p>
        <div className="border-line mt-2 overflow-hidden rounded-xl border">
          <SafetyMap markers={[]} onPick={(lat, lng) => setPin({ lat, lng })} className="h-72 w-full" />
        </div>
        {pin && <p className="text-teal-700 mt-1 text-xs">핀 위치가 저장됐습니다.</p>}
        <input
          name="addr"
          aria-label="위치 설명"
          placeholder="위치 설명 (예: ○○초등학교 정문 앞 횡단보도)"
          maxLength={200}
          className={`mt-2 w-full ${inputCls}`}
        />
      </div>

      <textarea
        name="description"
        aria-label="위험 내용"
        placeholder="어떤 점이 위험한지 적어주세요. (예: 아이들이 신호를 기다리는 공간이 좁고 차가 가깝게 지나갑니다)"
        rows={4}
        required
        className={`mt-5 w-full ${inputCls}`}
      />

      <div className="mt-3 grid gap-3 sm:grid-cols-2">
        <input
          name="reporter_name"
          aria-label="이름 또는 별명"
          placeholder="이름·별명 (선택)"
          maxLength={50}
          className={inputCls}
        />
        <input
          name="reporter_contact"
          aria-label="연락처"
          placeholder="이메일·연락처 (선택 — 개선 소식 알림용)"
          maxLength={100}
          className={inputCls}
        />
      </div>

      <p className="text-ink-soft mt-3 text-xs">
        제보는 검토 후 게시되며, 공개 지도에는 대략적인 위치만 표시됩니다. 사진의 위치
        정보(EXIF)는 업로드 전에 자동 제거되고, 연락처는 개선 소식 안내 목적으로만
        사용합니다.
      </p>

      {state.error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {state.error}
        </p>
      )}
      {state.ok && (
        <p role="status" className="text-teal-700 mt-2 text-sm font-medium">
          제보가 접수됐습니다. 검토 후 지도에 공개됩니다 — 함께해 주셔서 감사합니다.
        </p>
      )}

      {pending && (
        <p role="status" className="text-ink-soft mt-2 text-sm">
          사진을 올리고 있습니다. 인터넷이 느리면 1분쯤 걸립니다.
        </p>
      )}

      <button
        type="submit"
        disabled={!hydrated || pending || packing}
        className="bg-teal-700 hover:bg-teal-600 mt-4 inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold text-white transition-colors disabled:opacity-50"
      >
        {pending ? '접수 중…' : packing ? '사진 준비 중…' : '위험 지점 제보하기'}
      </button>
    </form>
  )
}
