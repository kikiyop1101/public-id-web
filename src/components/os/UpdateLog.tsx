import Link from '@/components/Link'
import { osJobBySlug } from '@/lib/os-jobs'
import { OS_UPDATES } from '@/lib/os-updates'

// /os#updates — 상품마다 한 줄(지금 버전 · 날짜 · 가장 최근에 바뀐 것), 누르면 그 상품의 지난 기록 전부(2026-12-24).
// 접힌 기록도 HTML에 남아 검색 로봇이 읽는다. 최근에 고친 상품이 위로, 날짜가 같으면 10가지 일이 먼저.
const ROWS = [...OS_UPDATES.filter((p) => osJobBySlug(p.slug)), ...OS_UPDATES.filter((p) => !osJobBySlug(p.slug))].sort((a, b) =>
  b.releases[0].date.localeCompare(a.releases[0].date),
)
// 휴대폰에서 자주 묻는 질문이 멀어지지 않게 처음에는 다섯 줄만
const PHONE_ROWS = 5

/** 최근에 고친 날 다섯 — 처음 판매한 버전(맨 끝)은 빼고, 앞 날짜와 같은 해·달은 줄여 쓴다: "2026년 12월 23일, 11일, 7일" */
const DAYS = [...new Map(OS_UPDATES.flatMap((p) => p.releases.slice(0, -1)).map((r) => [r.date, r.dateText]))].sort((a, b) => b[0].localeCompare(a[0]))
export const UPDATE_DAYS = DAYS.slice(0, 5)
  .map(([date, text], i) => (date.slice(0, 7) === DAYS[i - 1]?.[0].slice(0, 7) ? text.split(' ')[2] : text))
  .join(', ')

const COLS = 'sm:grid-cols-[6.5rem_11.5rem_1fr_1.25rem] sm:gap-x-6'

export default function UpdateLog() {
  return (
    <div>
      <p className={`text-ink-soft hidden pb-2.5 text-sm sm:grid ${COLS}`}>
        <span>상품</span>
        <span>지금 버전</span>
        <span>가장 최근에 바뀐 것</span>
      </p>
      <div className="border-line-strong border-t">
        <input type="checkbox" id="updates-all" className="peer sr-only sm:hidden" />
        {ROWS.map(({ slug, name, releases }, row) => (
          <details key={slug} className={`group border-line border-b ${row < PHONE_ROWS ? '' : 'max-sm:hidden max-sm:peer-checked:block'}`}>
            <summary className={`grid cursor-pointer list-none grid-cols-[1fr_auto_1.25rem] items-baseline gap-x-3 gap-y-0.5 py-3 sm:py-3.5 ${COLS} [&::-webkit-details-marker]:hidden`}>
              <b className="text-ink group-hover:text-teal-700 text-base font-bold">{name}</b>
              <span className="text-ink-soft text-sm sm:text-[15px]">
                <b className="text-ink font-bold sm:inline-block sm:w-11">{releases[0].version}</b>
                <span className="sm:hidden"> · </span>
                {releases[0].dateText}
              </span>
              <span className="text-ink-soft order-last col-span-3 line-clamp-1 break-keep text-[15px] leading-relaxed group-open:line-clamp-none sm:order-none sm:col-span-1 sm:line-clamp-none">
                {releases[0].changes[0]}
              </span>
              <svg viewBox="0 0 24 24" className="text-teal-700 h-5 w-5 self-center transition-transform group-open:rotate-180 sm:self-start" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            {/* 첫 줄은 위 한 줄에 이미 있으니 그 아래로 나머지를 잇고, 지난 버전이 뒤따른다 */}
            <div className="space-y-6 pb-6 sm:pl-32 sm:pr-11">
              {releases.map((r, i) => (
                <div key={r.version} className="sm:grid sm:grid-cols-[11.5rem_1fr] sm:gap-x-6">
                  {i > 0 && (
                    <p className="text-ink-soft mb-1.5 text-[15px] sm:mb-0">
                      <b className="text-ink font-bold sm:inline-block sm:w-11">{r.version}</b>
                      <span className="sm:hidden"> · </span>
                      {r.dateText}
                    </p>
                  )}
                  <ul className="text-ink-soft space-y-2 text-[15px] leading-relaxed sm:col-start-2">
                    {r.changes.slice(i ? 0 : 1).map((c) => (
                      <li key={c} className="break-keep">
                        {c}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
              {osJobBySlug(slug) && (
                <Link
                  href={`/os/jobs/${slug}`}
                  className="text-teal-700 inline-flex min-h-11 items-center text-[15px] font-semibold underline underline-offset-4 hover:no-underline sm:ml-52"
                >
                  {name} 자세히 보기
                </Link>
              )}
            </div>
          </details>
        ))}
        <label
          htmlFor="updates-all"
          className="text-teal-700 peer-focus-visible:outline-teal-700 inline-flex min-h-12 cursor-pointer items-center text-[15px] font-semibold underline underline-offset-4 peer-checked:hidden peer-focus-visible:outline-2 sm:hidden"
        >
          나머지 상품 {ROWS.length - PHONE_ROWS}가지 보기
        </label>
      </div>
    </div>
  )
}
