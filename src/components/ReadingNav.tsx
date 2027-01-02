import Link from "@/components/Link";
import Container from "@/components/Container";
import { cn } from "@/lib/cn";

// 읽을거리 네 곳(보도자료·블로그·질문 답변·영상관)을 잇는 안내 줄 — 2026-12-04 홈페이지 전체 정리(영역 C).
// 네 화면 머리(PageHero) 바로 아래에 같은 줄을 두고, 지금 화면 칸만 굵게(aria-current) 표시한다.
// 칸 나눔은 가는 선만 쓴다 — 휴대폰 2×2, PC 한 줄 4칸.
const READING = [
  { href: "/news", name: "보도자료", desc: "안전 정책·사고 소식과 점검 지점" },
  { href: "/blog", name: "블로그", desc: "제품을 어디에 어떻게 붙이는지" },
  { href: "/answers", name: "질문 답변", desc: "발주 전 자주 묻는 질문" },
  { href: "/videos", name: "영상관", desc: "설명영상과 1분 쇼츠" },
] as const;

export type ReadingHref = (typeof READING)[number]["href"];

// 칸마다 선·여백 — [칸 테두리, 링크 왼쪽 여백]
const CELL: [string, string][] = [
  ["border-b lg:border-b-0", "pl-0"],
  ["border-b border-l lg:border-b-0", "pl-4 lg:pl-6"],
  ["lg:border-l", "pl-0 lg:pl-6"],
  ["border-l", "pl-4 lg:pl-6"],
];

export default function ReadingNav({ current }: { current: ReadingHref }) {
  return (
    <nav aria-label="읽을거리" className="border-b border-line bg-white">
      <Container>
        <ul className="grid grid-cols-2 lg:grid-cols-4">
          {READING.map((r, i) => {
            const on = r.href === current;
            return (
              <li key={r.href} className={cn("border-line", CELL[i][0])}>
                <Link
                  href={r.href}
                  aria-current={on ? "page" : undefined}
                  className={cn("group block break-keep py-4 pr-4 lg:pr-6", CELL[i][1])}
                >
                  <span
                    className={cn(
                      "block text-[15px] text-ink transition group-hover:text-teal-700",
                      on ? "font-extrabold" : "font-semibold",
                    )}
                  >
                    {r.name}
                  </span>
                  <span className={cn("mt-1 block text-sm leading-snug", on ? "text-ink" : "text-ink-soft")}>
                    {r.desc}
                  </span>
                </Link>
              </li>
            );
          })}
        </ul>
      </Container>
    </nav>
  );
}
