'use client'

import { useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { track } from '@vercel/analytics'
import { won, wonHangul, type EstimateResult, type InstallMode } from '@/lib/estimate'
import { site } from '@/lib/site'

// 기준가 산출서(A4) — 계산한 구성을 그 자리에서 종이 한 장으로 본다·저장한다(2026-12-23).
// 정식 견적서가 아니라 공개 기준가로 계산한 산출 내역이다(도장·견적번호·유효기간을 넣지 않는다). 적은 기관명·건명은 서버로 보내지 않는다.
// 인쇄 = 화면 미리보기와 같은 <Paper>를 body 바로 아래에 한 벌 더 두고, 인쇄할 때만 그것만 보이게 한다(globals.css .est-print).

const today = () => {
  const d = new Date()
  return { text: `${d.getFullYear()}년 ${d.getMonth() + 1}월 ${d.getDate()}일`, file: `${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}` }
}

const TH = 'border border-[#b9c4c9] bg-[#eef3f4] px-[2.2mm] py-[1.7mm] text-left font-bold whitespace-nowrap'
const TD = 'border border-[#b9c4c9] px-[2.2mm] py-[1.7mm]'

function Paper({ result, install, org, title, date }: { result: EstimateResult; install: InstallMode; org: string; title: string; date: string }) {
  const supply = Math.round(result.total / 1.1)
  const hasFrom = result.lines.some((l) => l.from)
  return (
    <div className="est-paper flex h-[297mm] w-[210mm] flex-col bg-white px-[16mm] pb-[13mm] text-[10.5pt] leading-[1.5] tracking-normal text-[#111] [print-color-adjust:exact]">
      <div className="-mx-[16mm] h-[3mm] shrink-0 bg-arch" />
      <div className="mt-[9mm] flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/logo.png" alt={site.name} width={480} height={142} className="h-[9mm] w-auto" />
        <p className="text-[9.5pt] text-[#4b565c]">작성일 {date}</p>
      </div>

      <h2 className="mt-[11mm] text-[24pt] font-extrabold leading-none tracking-[-0.02em] text-navy">기준가 산출서</h2>
      <p className="mt-[3mm] text-[10pt] text-[#4b565c]">공개 기준가로 계산한 자재비 내역입니다. 정식 견적서가 아닙니다.</p>

      <div className="mt-[8mm] grid grid-cols-[1fr_1.25fr] gap-[5mm] text-[9.5pt]">
        <table className="w-full border-collapse self-start">
          <tbody>
            <tr><th className={`${TH} w-[20mm]`}>받는 곳</th><td className={TD}>{org ? `${org} 귀중` : ' '}</td></tr>
            <tr><th className={TH}>건명</th><td className={TD}>{title || ' '}</td></tr>
            <tr><th className={TH}>시공</th><td className={TD}>{install === 'pro' ? '전문 시공 요청(시공비 별도)' : '셀프 부착(자재만)'}</td></tr>
          </tbody>
        </table>
        <table className="w-full border-collapse">
          <tbody>
            <tr><th className={`${TH} w-[22mm]`}>공급처</th><td className={TD}>{site.legalName} (대표 {site.ceo})</td></tr>
            <tr><th className={TH}>사업자번호</th><td className={TD}>{site.bizRegNo}</td></tr>
            <tr><th className={TH}>주소</th><td className={TD}>{site.address.replace('\n', ' ')}</td></tr>
            <tr><th className={TH}>연락처</th><td className={TD}>{site.tel} · {site.email}</td></tr>
          </tbody>
        </table>
      </div>

      <div className="mt-[7mm] flex items-baseline justify-between gap-[4mm] border-y-[0.6mm] border-navy py-[3.4mm]">
        <span className="text-[11pt] font-bold">자재비 합계 {wonHangul(result.total)}</span>
        <span className="text-right">
          <b className="text-[17pt] font-extrabold tabular-nums tracking-[-0.02em]">{won(result.total)}{hasFrom && '~'}</b>
          <span className="ml-[2mm] text-[9pt] text-[#4b565c]">부가세 포함</span>
        </span>
      </div>

      <table className="mt-[6mm] w-full border-collapse text-[9.5pt]">
        <thead>
          <tr>
            {['품목', '규격', '수량', '단가', '금액'].map((h, i) => (
              <th key={h} className={`${TH} ${i > 1 ? 'text-right' : ''}`}>{h}</th>
            ))}
          </tr>
        </thead>
        <tbody className="tabular-nums">
          {result.lines.map((l) => (
            <tr key={l.id}>
              <td className={`${TD} font-semibold`}>{l.label}</td>
              <td className={TD}>{l.detail}</td>
              <td className={`${TD} whitespace-nowrap text-right`}>{l.qty.toLocaleString('ko-KR')}{l.unit}</td>
              <td className={`${TD} whitespace-nowrap text-right`}>{won(l.unitPrice)}{l.from && '~'}</td>
              <td className={`${TD} whitespace-nowrap text-right font-semibold`}>{won(l.subtotal)}{l.from && '~'}</td>
            </tr>
          ))}
        </tbody>
        <tfoot className="tabular-nums">
          <tr><th colSpan={4} className={`${TH} text-right font-normal`}>공급가액</th><td className={`${TD} whitespace-nowrap text-right`}>{won(supply)}</td></tr>
          <tr><th colSpan={4} className={`${TH} text-right font-normal`}>부가세</th><td className={`${TD} whitespace-nowrap text-right`}>{won(result.total - supply)}</td></tr>
          <tr><th colSpan={4} className={`${TH} text-right`}>자재비 합계</th><td className={`${TD} whitespace-nowrap text-right font-extrabold`}>{won(result.total)}{hasFrom && '~'}</td></tr>
        </tfoot>
      </table>

      <div className="mt-[7mm] text-[9.5pt]">
        <p className="font-bold">함께 봐 주세요</p>
        <ul className="mt-[1.5mm] list-disc space-y-[0.8mm] pl-[4.5mm] text-[#333]">
          <li>단가와 금액은 모두 부가세 포함 기준가입니다. 규격·수량·현장 조건에 따라 달라집니다.</li>
          {install === 'pro'
            ? <li>시공비·출장비와 디자인비는 별도이며 위 합계에 들어 있지 않습니다. 현장 확인 뒤 산정합니다.</li>
            : <li>자재만 받아 직접 붙이는 구성입니다. 디자인비는 별도입니다.</li>}
          {hasFrom && <li>‘~’가 붙은 품목은 그 금액부터 시작하는 기준가입니다.</li>}
          <li>정식 견적서는 담당자 확인 뒤 보내 드립니다.</li>
        </ul>
      </div>

      <div className="mt-auto flex items-end justify-between gap-[6mm] border-t border-[#b9c4c9] pt-[4mm] text-[9pt] text-[#4b565c]">
        <p>
          견적 신청 <b className="text-navy">www.public-id.co.kr/quote</b>
          <br />
          전화 {site.tel} · 메일 {site.email}
        </p>
        <p className="text-right">인증 사회적기업 · 산업디자인전문회사</p>
      </div>
    </div>
  )
}

export default function EstimateSheet({ result, install, onClose }: { result: EstimateResult; install: InstallMode; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null)
  const frame = useRef<HTMLDivElement>(null)
  const [org, setOrg] = useState('')
  const [title, setTitle] = useState('')
  const [scale, setScale] = useState(0.4)
  const [date] = useState(today)

  useEffect(() => {
    dialog.current?.showModal()
    const el = frame.current
    if (!el) return
    const ro = new ResizeObserver(() => setScale(el.clientWidth / ((210 / 25.4) * 96)))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const print = () => {
    track('estimate_sheet', { total_band: result.band })
    // 저장 창의 파일 이름은 문서 제목을 따른다
    const old = document.title
    document.title = `퍼블릭아이디_기준가산출서_${date.file}`
    window.addEventListener('afterprint', () => { document.title = old }, { once: true })
    window.print()
  }

  const paper = <Paper result={result} install={install} org={org.trim()} title={title.trim()} date={date.text} />
  const field = 'h-11 w-full rounded-xl border border-line bg-white px-3 text-base text-ink outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 sm:text-sm'

  return (
    <>
      <dialog
        ref={dialog}
        onClose={onClose}
        onClick={(e) => e.target === dialog.current && dialog.current.close()}
        aria-labelledby="est-sheet-title"
        className="m-auto max-h-[94dvh] w-[min(1040px,calc(100vw-1.5rem))] max-w-none overflow-hidden rounded-3xl bg-white p-0 text-ink shadow-md backdrop:bg-navy/60"
      >
        <div className="grid max-h-[94dvh] overflow-y-auto lg:grid-cols-[1fr_330px] lg:overflow-hidden">
          <div className="order-2 bg-paper p-4 sm:p-8 lg:order-1 lg:max-h-[94dvh] lg:overflow-y-auto">
            <div ref={frame} className="relative mx-auto aspect-[210/297] w-full max-w-[600px] overflow-hidden shadow-md">
              <div className="absolute left-0 top-0 origin-top-left" style={{ transform: `scale(${scale})` }}>{paper}</div>
            </div>
          </div>
          <div className="order-1 flex flex-col p-5 sm:p-7 lg:order-2">
            <div className="flex items-start justify-between gap-3">
              <h2 id="est-sheet-title" className="text-xl font-extrabold tracking-tight">기준가 산출서</h2>
              <button type="button" onClick={() => dialog.current?.close()} aria-label="닫기" className="-mr-2 -mt-2 inline-flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-paper">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true"><path d="M18 6 6 18M6 6l12 12" /></svg>
              </button>
            </div>
            <p className="mt-2 break-keep text-sm leading-relaxed text-ink-soft">
              내부 검토나 예산안에 붙이실 수 있게 A4 한 장으로 정리했습니다. 정식 견적서는 신청하시면 담당자가 확인해 보내 드립니다.
            </p>
            <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <label className="block text-sm font-medium">
                <span className="mb-1.5 block">받는 곳 <span className="font-normal text-ink-soft">(선택)</span></span>
                <input value={org} onChange={(e) => setOrg(e.target.value)} maxLength={24} placeholder="○○시청 교통과" className={field} />
              </label>
              <label className="block text-sm font-medium">
                <span className="mb-1.5 block">건명 <span className="font-normal text-ink-soft">(선택)</span></span>
                <input value={title} onChange={(e) => setTitle(e.target.value)} maxLength={34} placeholder="○○초 앞 보행안전 표시" className={field} />
              </label>
            </div>
            <button type="button" onClick={print} className="mt-5 inline-flex h-12 items-center justify-center rounded-full bg-arch px-6 text-[15px] font-semibold text-white transition hover:brightness-105">
              PDF로 저장 · 인쇄
            </button>
            <p className="mt-3 break-keep text-xs leading-relaxed text-ink-soft">
              열리는 인쇄 창에서 대상을 ‘PDF로 저장’으로 고르면 파일이 됩니다. 카카오톡·네이버 앱 안에서는 창이 열리지 않을 수 있으니 크롬이나 사파리로 열어 주세요. 적으신 내용은 이 화면에만 쓰이고 저장되지 않습니다.
            </p>
          </div>
        </div>
      </dialog>
      {createPortal(<div className="est-print" aria-hidden="true"><style>{'@page { size: A4; margin: 0; }'}</style>{paper}</div>, document.body)}
    </>
  )
}
