import Link from '@/components/Link'
import { OS_JOB_DETAILS } from '@/lib/os-jobs'

// 10가지 일 이동 줄 — 지금 일은 굵게 + 청록 밑줄. 좁은 화면에서는 가로로 밀어 본다.
export default function JobRail({ current }: { current: string }) {
  return (
    <nav aria-label="우리회사OS 10가지 일" className="mt-14">
      <p className="text-ink-soft text-sm">10가지 일</p>
      <ul className="border-line mt-2 flex overflow-x-auto border-b whitespace-nowrap">
        {OS_JOB_DETAILS.map((j) => {
          const on = j.slug === current
          return (
            <li key={j.slug} className="mr-6 flex-none">
              <Link
                href={`/os/jobs/${j.slug}`}
                aria-current={on ? 'page' : undefined}
                className={`inline-flex h-12 items-center border-b-2 text-[15px] ${
                  on
                    ? 'text-ink border-teal-700 font-bold'
                    : 'text-ink-soft hover:text-ink border-transparent'
                }`}
              >
                {j.name}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
