import type { OsJobStage } from '@/lib/os-jobs'
import OwnerCheck from './OwnerCheck'

// 첫 화면의 '말하면 → 나온다' 무대(2026-12-23) — 도구 이름 탭 · 사장님이 한마디 · 실제로 나온 종이 한 장.
// 이 쪽에 처음 온 사람이 0~3초 만에 나가던 것을, 말풍선과 결과물을 첫 화면으로 올려 바로 보이게 했다.
// 탭은 자바스크립트 없이 라디오 + :has()(ProofSection과 같은 방식). 가린 탭의 그림은 눌렀을 때 받는다(loading="lazy").
const PANEL = [
  'group-has-[#job-r-0:checked]/job:block',
  'group-has-[#job-r-1:checked]/job:block',
  'group-has-[#job-r-2:checked]/job:block',
  'group-has-[#job-r-3:checked]/job:block',
  'group-has-[#job-r-4:checked]/job:block',
  'group-has-[#job-r-5:checked]/job:block',
]

export default function JobStage({ stage }: { stage: OsJobStage[] }) {
  return (
    <div className="group/job -mx-5 sm:mx-0">
      <div role="radiogroup" aria-label="이 일에 든 것" className="flex overflow-x-auto whitespace-nowrap px-5 [scrollbar-width:none] sm:px-1">
        {stage.map((s, i) => (
          <label
            key={s.name}
            htmlFor={`job-r-${i}`}
            className="text-ink-soft hover:text-ink has-[:checked]:border-teal-700 has-[:checked]:text-ink relative mr-5 inline-flex h-11 flex-none cursor-pointer items-center border-b-[3px] border-transparent text-[15px] font-medium transition-colors has-[:checked]:font-bold has-[:focus-visible]:outline has-[:focus-visible]:outline-2 has-[:focus-visible]:-outline-offset-2 has-[:focus-visible]:outline-teal-700 sm:mr-6 sm:h-12"
          >
            <input type="radio" name="job-stage" id={`job-r-${i}`} defaultChecked={i === 0} className="sr-only" />
            {s.name}
          </label>
        ))}
      </div>

      <div className="bg-navy overflow-hidden sm:rounded-3xl">
        {stage.map((s, i) => (
          <div key={s.name} className={`hidden px-5 pt-5 sm:px-8 sm:pt-7 ${PANEL[i]}`}>
            <div className="sm:flex sm:items-start sm:gap-4">
              <p className="hidden pt-3 text-[13px] text-white/70 sm:block sm:w-[5.5em] sm:flex-none">이렇게 말하면</p>
              <div className="bg-teal-700 w-fit max-w-[34em] rounded-[18px] rounded-bl-[4px] px-5 py-3.5">
                <p className="break-keep text-[17px] font-bold leading-[1.4] text-white sm:text-[19px]">{s.ask}</p>
                {s.detail && <p className="mt-1 break-keep text-[13px] leading-[1.5] text-white/80">{s.detail}</p>}
              </div>
            </div>
            <div className="mt-4 sm:mt-5 sm:flex sm:gap-4">
              <div className="hidden pb-7 pt-1 sm:flex sm:w-[5.5em] sm:flex-none sm:flex-col sm:justify-between">
                <p className="break-keep text-[13px] text-white/70">이것이 나옵니다</p>
                <OwnerCheck />
              </div>
              <a href={s.full} target="_blank" rel="noopener noreferrer" className="relative block min-w-0 flex-1 overflow-hidden rounded-t-[10px] bg-white">
                <picture>
                  <source media="(min-width: 640px)" srcSet={s.pc} width={1280} height={1120} />
                  <img
                    src={s.phone}
                    width={780}
                    height={960}
                    alt={`우리회사OS가 만든 ${s.name} 결과(가상의 회사 자료)`}
                    className="h-auto w-full"
                    {...(i === 0 ? { fetchPriority: 'high' as const } : { loading: 'lazy' as const })}
                  />
                </picture>
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-white via-white/80 to-transparent" />
                <span className="border-line text-ink absolute bottom-4 left-4 inline-flex h-10 items-center rounded-full border bg-white/95 px-4 text-[13.5px] font-semibold shadow-sm">
                  전체 보기
                </span>
              </a>
            </div>
          </div>
        ))}
      </div>

      <div className="px-5 sm:px-1">
        {stage.map((s, i) => (
          <p key={s.name} className={`text-ink mt-4 hidden break-keep text-[15px] leading-relaxed ${PANEL[i]}`}>
            {s.line}. <span className="text-ink-soft">가상의 회사 자료로 실제로 돌려 본 결과입니다.</span>
          </p>
        ))}
      </div>
    </div>
  )
}
