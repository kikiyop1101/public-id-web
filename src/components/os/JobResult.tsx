import Image from 'next/image'
import type { OsJobDetail } from '@/lib/os-jobs'
import OwnerCheck from './OwnerCheck'

// '돌아오는 것' — 결과물을 종이·표·휴대폰 화면으로 실물처럼 보여 준다. 문구는 전부 os-jobs.ts 자료에서 읽는다.
const PAPER = 'border-line-strong rounded-[14px] border bg-white shadow-[0_1px_2px_rgba(15,23,42,.06)]'
const PHONE_FRAME = 'border-line-strong rounded-[40px] border bg-white p-2.5'

const isNum = (s: string) => /^[-+]?\d[\d,]*(\.\d+)?%?$/.test(s.trim())

function Foot({ note }: { note: string }) {
  return (
    <div className="flex min-h-[52px] items-end px-5 pb-4 sm:min-h-[60px] sm:px-8">
      <p className="text-ink-soft text-[13px]">{note}</p>
    </div>
  )
}

function Head({ label }: { label: string }) {
  return (
    <div className="border-line border-b px-5 py-3.5 sm:px-8">
      <p className="text-ink-soft text-sm">{label}</p>
    </div>
  )
}

function Stamp() {
  return (
    <span className="absolute -bottom-4 right-4 sm:right-6">
      <OwnerCheck />
    </span>
  )
}

function Table({ rows }: { rows: string[][] }) {
  const [head, ...body] = rows
  const cols = head.length
  const right = head.map((_, c) => body.length > 0 && body.every((r) => isNum(r[c] ?? '')))
  const statusCol = head.findIndex((h) => h === '상태')
  const wide = cols >= 4 // 칸이 4개 이상이면 줄을 바꾸지 않고 표만 가로로 민다
  const cell = (c: number) =>
    `${right[c] ? 'text-right tabular-nums' : 'text-left'} ${wide ? 'whitespace-nowrap' : ''} ${c === cols - 1 ? '' : 'pr-5 sm:pr-8'}`
  return (
    <div className="overflow-x-auto px-5 pb-1 pt-4 sm:px-8 sm:pt-5">
      <table className="w-full border-collapse break-keep">
        <thead>
          <tr className="border-ink border-b-2">
            {head.map((h, c) => (
              <th key={c} scope="col" className={`text-ink-soft pb-2.5 text-[13px] font-bold ${cell(c)}`}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody className="text-ink text-sm sm:text-base">
          {body.map((r, i) => (
            <tr key={i} className={i === body.length - 1 ? '' : 'border-line border-b'}>
              {r.map((v, c) => (
                <td key={c} className={`py-3.5 align-top leading-[1.55] ${cell(c)} ${v.length <= 14 ? 'whitespace-nowrap' : ''} ${c === statusCol ? 'font-bold' : ''}`}>
                  {v}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Screens({ job }: { job: OsJobDetail }) {
  const ex = job.example
  const paper = job.images.find((i) => i.kind === 'paper')
  const phones = job.images.filter((i) => i.kind === 'phone')
  const solo = job.slug === 'scan'
  const phoneBox = (img: (typeof phones)[number], sizes: string) => (
    <div className="relative w-full overflow-hidden rounded-[30px]" style={{ aspectRatio: String(Math.max(img.w / img.h, 0.5)) }}>
      <Image src={img.src} alt={img.alt} width={img.w} height={img.h} sizes={sizes} className="h-full w-full object-cover object-top" />
    </div>
  )
  return (
    <div>
      {ex.out_label && <p className="text-ink-soft border-line border-b pb-3 text-sm">{ex.out_label}</p>}
      {paper && phones[0] ? (
        <div className="mt-6 flex flex-col items-center gap-6 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
          <div
            className={`${PAPER} relative w-full max-w-[420px] overflow-hidden sm:w-[60%] sm:max-w-none`}
            style={{ aspectRatio: `${paper.w} / ${Math.round(paper.h * 0.8)}` }}
          >
            <Image
              src={paper.src}
              alt={paper.alt}
              width={paper.w}
              height={paper.h}
              sizes="(min-width: 1024px) 460px, 420px"
              className="h-full w-full object-cover object-top"
            />
          </div>
          <div className={`${PHONE_FRAME} w-[220px] flex-none sm:w-[36%]`}>{phoneBox(phones[0], '(min-width: 1024px) 280px, 220px')}</div>
        </div>
      ) : (
        phones.length > 0 && (
          <div className={`mt-6 flex items-start ${phones.length > 1 ? 'justify-between sm:justify-start sm:gap-[8%]' : ''}`}>
            {phones.map((p) => (
              <div key={p.src} className={`${PHONE_FRAME} ${phones.length > 1 ? 'w-[48%] sm:w-[46%]' : 'w-[260px] max-w-full sm:w-[280px]'}`}>
                {phoneBox(p, '(min-width: 1024px) 300px, 180px')}
              </div>
            ))}
          </div>
        )
      )}
      <div className="mt-6 flex items-center justify-between gap-4">
        <p className="text-ink-soft text-[13px]">{solo ? '실제 진단 화면' : '예시 · 가상의 가게'}</p>
        {job.stamp && <OwnerCheck />}
      </div>
    </div>
  )
}

export default function JobResult({ job }: { job: OsJobDetail }) {
  const ex = job.example
  if (ex.out_kind === '화면') return <Screens job={job} />

  const rows = ex.out_kind === '표' || ex.out_kind === '목록' ? ex.out_rows : undefined
  return (
    <div className="relative isolate before:absolute before:inset-0 before:-z-10 before:translate-x-[6px] before:translate-y-[6px] before:-rotate-[1.6deg] before:rounded-[14px] before:border before:border-line-strong before:bg-white">
    <div className={`${PAPER} relative`}>
      <Head label={ex.out_label ?? ''} />
      {rows && rows.length > 0 ? (
        <Table rows={rows} />
      ) : (
        <p className="text-ink break-keep whitespace-pre-line px-5 py-5 text-[17px] leading-[1.8] sm:px-8 sm:py-7 sm:text-[19px]">
          {ex.out_text}
        </p>
      )}
      <Foot note="예시 · 가상의 가게" />
      {job.stamp && <Stamp />}
    </div>
    </div>
  )
}
