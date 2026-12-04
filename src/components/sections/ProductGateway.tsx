import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";

// 2026-08-25 홈 리디자인 — 참조: notion(대형 타이포 리스트). 홈에서 갈래는 딱 셋.
// 2026-08-26 업그레이드 — 리스트가 비어 보인다(대표 08-26 "정리 안 된 느낌"):
// 행마다 실물 썸네일을 붙이고, 아래에 공통 진행 단계를 한 줄로 깔아
// "다음에 무슨 일이 일어나는지"(B2G 리서치 권고)를 보여준다.
// 2026-09-30 순서 = 우리회사OS → 디자인 구독 → 제품·시공(09-17 재편: 주종목 우리회사OS). 2026-12-04 키트 47종 → 10가지 일 개편.
const GATES = [
  {
    href: "/os",
    label: "우리회사OS",
    // 2026-12-04 'AI-OS'는 보는 사람이 쓰는 말이 아니라 /os 제목(회사 일 10가지)과 같은 말로
    desc: "회사 일 10가지를 우리 회사 방식대로 AI에 맡깁니다 — 3분 무료 진단·견적시스템 써 보기",
    // 2026-11-17 네이비 바탕에 'OS' 글자뿐이던 칸 → 실제 화면(주종목이 셋 중 가장 빈약해 보였다)
    img: "/os/layer1-sheet.webp",
    imgAlt: "우리회사OS 회사 기록을 한곳에 모은 화면(예시 데이터)",
    imgFit: "top" as const,
  },
  {
    href: "/subscribe",
    label: "디자인 구독",
    desc: "홈페이지 제작 · 전용 마스코트 · 매월 웹툰 · 디자인 시스템 — Basic 연 110만\u00a0원부터",
    img: "/mascot/pui-wave.png",
    imgAlt: "디자인 구독의 얼굴, 마스코트 퍼이",
    imgFit: "contain" as const,
  },
  {
    href: "/products",
    label: "제품 · 시공",
    desc: "노면표시 · 안전표지 · 직물시트 · 명화/지도 출력 — 시공 후 1년 관리까지",
    img: "/products/친환경그래픽노면표시재-노란발자국/참조01.jpg",
    imgAlt: "등굣길 횡단보도 앞 노란발자국 위에 서 있는 아이들",
    imgFit: "cover" as const,
  },
];

const STEPS = ["상담·진단", "디자인", "제작·시공", "관리·리포트"];

export default function ProductGateway() {
  return (
    <section className="bg-paper">
      <Container className="py-20 sm:py-28">
        <h2 className="max-w-3xl break-keep text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
          필요한 것부터,
          <br />셋 중 하나에서 시작하세요.
        </h2>
        {/* 2026-09-03 lg+ 에서 행이 헤더 아래 16px 계단으로 겹쳐 쌓인다(.stack-card, design.md §5 스크롤 연동 ②) — 모바일은 일반 리스트 */}
        <ul className="mt-10 divide-y divide-line border-y border-line">
          {GATES.map((g, i) => (
            <li
              key={g.href}
              className="stack-card"
              style={{ "--i": i } as CSSProperties}
            >
              <Link
                href={g.href}
                className="group flex items-center gap-5 py-6 sm:gap-8 sm:py-7 lg:py-9"
              >
                <span className="relative block h-20 w-28 shrink-0 overflow-hidden rounded-xl border border-line bg-white sm:h-24 sm:w-36 lg:h-28 lg:w-44">
                  <Image
                    src={g.img}
                    alt={g.imgAlt}
                    fill
                    sizes="(min-width: 1024px) 176px, 144px"
                    className={
                      g.imgFit === "contain"
                        ? "bg-teal-100 object-contain p-2 transition duration-500 group-hover:scale-[1.05]"
                        : g.imgFit === "top"
                          ? "object-cover object-left-top transition duration-500 group-hover:scale-[1.05]"
                          : "object-cover transition duration-500 group-hover:scale-[1.05]"
                    }
                  />
                </span>
                {/* 2026-10-16 설명을 제목 바로 아래로 — 오른쪽 끝 정렬은 가운데가 비고 "Basic 연/110만 원부터"가 쪼개졌다(taste-skill 실측) */}
                <span className="flex min-w-0 flex-1 flex-col gap-1.5 sm:gap-2">
                  <span className="text-xl font-extrabold tracking-tight text-ink transition group-hover:text-teal-700 sm:text-3xl">
                    {g.label}
                  </span>
                  <span className="max-w-2xl break-keep text-sm text-ink-soft sm:text-base">
                    {g.desc}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        {/* 공통 진행 단계 — 어느 갈래든 상담부터 관리까지 한 팀이 맡는다 */}
        <div className="mt-8 flex flex-wrap items-center gap-x-2 gap-y-2 text-sm text-ink-soft">
          <span className="mr-2 font-semibold text-navy">진행은 이렇게 —</span>
          {STEPS.map((s, i) => (
            <span key={s} className="flex items-center gap-2">
              <span className="font-medium text-ink">
                {s}
              </span>
              {i < STEPS.length - 1 && (
                <span aria-hidden className="text-line-input">
                  →
                </span>
              )}
            </span>
          ))}
        </div>
      </Container>
    </section>
  );
}
