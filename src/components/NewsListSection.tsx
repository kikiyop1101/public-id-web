"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "@/components/Link";
import Container from "@/components/Container";

// 소식(/news) 목록. 2026-11-17 '전체 소식 / 보도자료' 탭을 없앴다 — 게시물이 전부 보도자료라 두 탭이 같은 목록이었다
// (/press → /news 301). 게시물엔 날짜가 없다(대표 확정 09-08), 순서 = 최신순.
// 2026-12-04 홈페이지 전체 정리: 50건이 한 줄로 2만 px이라 최근 10건만 보이고 '더 보기'로 10건씩 푼다.
//  · 숨은 글도 링크는 HTML에 그대로 둔다(hidden 속성) — 검색 로봇이 전부 읽는다.
//  · 카드는 제목+부제만, 카드 전체가 링크. 같은 라벨('보도자료')·요약·'전문 읽기'·목록 끝 회사 소개 상자는 뺐다(글 한 편 화면에 있음).
// 2026-12-23 흰 상자 줄 → 시공 사진이 붙은 줄 목록(사진 없는 글은 글만).
export type NewsCard = { slug: string; title: string; subtitle: string; photo?: string };

const STEP = 10;

export default function NewsListSection({ items }: { items: NewsCard[] }) {
  const [shown, setShown] = useState(STEP);

  // 옛 주소 /news#<slug>로 들어온 글이 숨은 자리에 있으면 그 글까지 펼친다.
  useEffect(() => {
    const slug = decodeURIComponent(window.location.hash.slice(1));
    const idx = slug ? items.findIndex((n) => n.slug === slug) : -1;
    if (idx < STEP) return;
    const id = requestAnimationFrame(() => {
      setShown(Math.ceil((idx + 1) / STEP) * STEP);
      requestAnimationFrame(() => document.getElementById(slug)?.scrollIntoView());
    });
    return () => cancelAnimationFrame(id);
  }, [items]);

  const rest = items.length - shown;

  return (
    <section className="py-14 sm:py-20">
      <Container>
        <div>
          {items.length === 0 ? (
            <p className="rounded-3xl border border-line bg-white p-8 text-sm text-ink-soft">
              아직 올라온 글이 없습니다.
            </p>
          ) : (
            <ul className="divide-y divide-line border-y border-line">
              {items.map((n, i) => (
                <li key={n.slug} id={n.slug} hidden={i >= shown} className="scroll-mt-24">
                  <Link
                    href={`/news/${n.slug}`}
                    className="group grid grid-cols-[1fr_104px] items-center gap-5 py-6 sm:grid-cols-[1fr_240px] sm:gap-12 sm:py-8"
                  >
                    <span className={n.photo ? "" : "col-span-2 max-w-3xl"}>
                      <h2 className="break-keep text-lg font-extrabold leading-[1.35] tracking-tight text-ink transition group-hover:text-teal-700 sm:text-2xl">
                        {n.title}
                      </h2>
                      <span className="mt-2 line-clamp-2 break-keep text-[15px] leading-relaxed text-ink-soft sm:line-clamp-none sm:max-w-2xl">{n.subtitle}</span>
                    </span>
                    {n.photo && (
                      <span className="relative block aspect-square overflow-hidden rounded-lg bg-cloud sm:aspect-[3/2]">
                        <Image src={n.photo} alt="" fill sizes="(min-width: 640px) 240px, 160px" className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]" />
                      </span>
                    )}
                  </Link>
                </li>
              ))}
            </ul>
          )}

          {rest > 0 ? (
            <div className="mt-10 flex justify-center">
              <button
                type="button"
                onClick={() => setShown((s) => s + STEP)}
                className="inline-flex h-12 items-center justify-center rounded-full border border-line bg-white px-6 text-[15px] font-semibold text-ink transition hover:border-teal hover:text-teal-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700 focus-visible:ring-offset-2"
              >
                지난 보도자료 {Math.min(STEP, rest)}건 더 보기
              </button>
            </div>
          ) : null}
        </div>
      </Container>
    </section>
  );
}
