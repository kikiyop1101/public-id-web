import Link from "@/components/Link";
import Container from "@/components/Container";
import { headline, news, newsKind } from "@/lib/news";

// 2026-08-26 신설 — 홈에 최신 소식 노출(리서치 권고: 최신 활동은 "살아있는 회사" 신호이자
// 네이버 유입 보강). 정적 news 데이터만 사용해 실패 지점이 없다. 슬림 리스트 1개 섹션.
// 2026-09-08: 날짜 표기 폐지(대표 확정) — 연도 자리에 게시물 종류(보도자료)를 보여 주고 개별 페이지로 링크.
// 2026-12-04: 맨 앞 글은 히어로 '새 소식' 줄(Hero.tsx headline)에 이미 있어 빼고 다음 세 편을 보여 준다.
export default function NewsStrip() {
  const latest = news.filter((n) => n !== headline).slice(0, 3);
  return (
    <section className="cv-defer bg-white">
      <Container className="py-20 sm:py-28">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="break-keep text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
              퍼블릭아이디 소식
            </h2>
          </div>
          <div className="flex flex-wrap gap-x-5 text-sm font-semibold">
            <Link href="/news" className="inline-flex min-h-11 items-center text-teal-700 transition hover:text-teal">
              소식 전체 보기
            </Link>
            <Link href="/blog" className="inline-flex min-h-11 items-center text-teal-700 transition hover:text-teal">
              블로그
            </Link>
          </div>
        </div>
        <ul className="mt-8 divide-y divide-line border-y border-line">
          {latest.map((n) => (
            <li key={n.slug}>
              <Link
                href={`/news/${n.slug}`}
                className="group flex flex-col gap-1 py-5 sm:flex-row sm:items-baseline sm:gap-6"
              >
                <span className="shrink-0 text-sm font-semibold tracking-normal text-teal-700">
                  {newsKind(n)}
                </span>
                <span className="min-w-0">
                  <span className="block break-keep font-bold text-ink transition group-hover:text-teal-700">
                    {n.title}
                  </span>
                  <span className="mt-1 block break-keep text-sm leading-relaxed text-ink-soft sm:line-clamp-1">
                    {n.summary}
                  </span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
