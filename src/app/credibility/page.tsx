import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "@/components/Link";
import { pageMeta } from "@/lib/seo";
import Container from "@/components/Container";
import Button from "@/components/Button";
import PhotoHero from "@/components/PhotoHero";
import Reveal from "@/components/Reveal";
import BeforeAfter from "@/components/BeforeAfter";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import ProposalLink from "@/components/ProposalLink";
import SwipeRow from "@/components/SwipeRow";
import { beforeAfter, certShots, clients, credentialGroups, credibility as c, crewShots, documents, placeShots, requestDocs } from "@/lib/credibility";
import { PRODUCTS, type Product } from "@/lib/products";

// 2026-12-23 다시 지음 — 숫자 카드·성장 곡선·비중 카드뿐이던 쪽을 '같은 자리 전후 → 장소별 시공 → 붙이는 사람들 → 숫자 한 줄 → 인증' 순서로.
// 사진은 전부 우리 시공 사진(목록·고른 기준 = lib/credibility.ts). 글은 장소의 종류만 말하고 연도·발주처는 쓰지 않는다.
export const metadata: Metadata = pageMeta({
  title: "실적·인증 — 시공실적·고객사와 특허·인증",
  description:
    "학교 앞 노면표시, 볼라드, 청사 안내, 역 바닥, 축제 골목까지 직접 만들어 붙인 자리를 전후 사진으로 보여 드립니다. 누적 960여 건, 거래처 278곳 가운데 129곳이 공공기관·지자체입니다.",
  path: "/credibility",
  markdown: true,
  images: [{ url: "/og/credibility.jpg", alt: "초등학교 앞 볼라드에 노란 직물시트를 감싸 붙이는 퍼블릭아이디 작업자의 손" }],
});

// 붙이는 사람들 — 두 장을 더하면 본문 폭에 딱 맞는다(사진 비율에 가깝게 나눈 몫)
const CREW_W = [0.53, 0.47, 0.57, 0.43];

// 장소 사진 격자 — 데스크톱은 줄마다 폭이 다르고(7:5 · 4:4:4 · 5:7 · 4:4:4), 휴대폰은 큰 사진 하나 뒤에 작은 사진 둘
const SPAN = [
  "lg:col-span-7", "lg:col-span-5",
  "lg:col-span-4", "lg:col-span-4", "lg:col-span-4",
  "lg:col-span-5", "lg:col-span-7",
  "lg:col-span-4", "lg:col-span-4", "lg:col-span-4",
];
const TALL = new Set([0, 1, 5, 6]);

/** 그 현장에 쓴 제품 — 이름을 누르면 제품 설명으로 간다 */
function Made({ id }: { id: Product["id"] }) {
  const p = PRODUCTS.find((x) => x.id === id)!;
  return (
    <p className="text-[15px] text-ink-soft">
      쓴 제품{" "}
      <Link href={p.anchor} className="relative z-10 inline-flex min-h-11 items-center font-semibold text-ink underline decoration-line-input underline-offset-4 transition hover:text-teal-700 hover:decoration-teal-700">
        {p.short}
      </Link>
    </p>
  );
}

const [lead, ...restPairs] = beforeAfter;

export default function CredibilityPage() {
  const [pub, biz, etc] = c.segmentMix;
  const mix = [
    { ...pub, color: "bg-navy", names: clients[0].names },
    { ...biz, color: "bg-teal", names: clients[2].names },
    { ...etc, color: "bg-line-input", names: clients[1].names },
  ];
  return (
    <>
      <BreadcrumbLd trail={[{ name: "실적·인증", path: "/credibility" }]} />

      <PhotoHero
        title={
          <>
            붙인 자리가
            <br />
            저희 실적입니다
          </>
        }
        description="디자인하고, 만들어서, 현장에 붙이는 데까지 합니다. 학교 앞 보도와 청사 로비, 역 바닥과 축제 골목에서 찍은 사진으로 보여 드립니다."
        src="/work/cases/crew-bollard.webp"
        alt="퍼블릭아이디 조끼를 입은 작업자 둘이 초등학교 앞 볼라드에 노란 어린이보호구역 직물시트를 감싸 붙이는 모습"
        position="50% 40%"
      >
        <Button href="#places" size="lg">장소별 시공 보기</Button>
        <Link href="#credentials" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
          특허·인증 보기
        </Link>
      </PhotoHero>

      {/* 숫자는 카드가 아니라 한 문장으로 */}
      <section className="border-b border-line">
        <Container className="py-12 sm:py-16">
          <p className="max-w-4xl text-2xl font-medium leading-[1.55] tracking-tight text-ink-soft sm:text-[32px] sm:leading-[1.5]">
            {c.period.replace("–", "년부터 ")}년까지 <strong className="font-extrabold text-ink">{c.totalProjects}건</strong>을 끝냈습니다. 거래처{" "}
            <strong className="font-extrabold text-ink">{c.totalClients}곳</strong> 가운데{" "}
            <strong className="font-extrabold text-ink">{c.publicOrgs}곳이 공공기관과 지자체</strong>이고, 네 곳 중 한 곳은 일을 다시 맡겼습니다.
          </p>
          <p className="mt-4 text-sm text-ink-soft">실제 실행 이력을 센 숫자이고, 재거래율은 {c.repeatRatePct}%입니다.</p>
        </Container>
      </section>

      {/* 같은 자리, 전과 후 */}
      <section className="py-20 sm:py-28">
        <Container>
          <div id={lead.name} className="grid scroll-mt-24 gap-6 lg:grid-cols-12 lg:items-end lg:gap-10">
            <BeforeAfter before={lead.before} after={lead.after} alt={lead.title} className="aspect-[3/2] lg:col-span-8" />
            <div className="lg:col-span-4 lg:pb-2">
              <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
                같은 자리를
                <br />
                밀어서 비교해 보세요
              </h2>
              <p className="mt-6 text-lg font-bold text-ink">{lead.title}</p>
              <p className="mt-1.5 leading-relaxed text-ink-soft">{lead.desc}</p>
              <Made id={lead.made} />
            </div>
          </div>
          <div className="mt-12 grid gap-10 sm:mt-14 md:grid-cols-2">
            {restPairs.map((p) => (
              <div key={p.name} id={p.name} className="scroll-mt-24">
                <BeforeAfter before={p.before} after={p.after} alt={p.title} sizes="(min-width: 768px) 560px, (min-resolution: 2.5dppx) 70vw, 100vw" className="aspect-[3/2]" />
                <h3 className="mt-5 text-lg font-bold text-ink">{p.title}</h3>
                <p className="mt-1.5 leading-relaxed text-ink-soft">{p.desc}</p>
                <Made id={p.made} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 장소별 시공 — 사진마다 그 장소가 적힌 견적 신청서로 */}
      <section id="places" className="scroll-mt-20 pb-20 sm:pb-28">
        <Container>
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">어디에 붙였는지 보시면 빠릅니다</h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              비슷한 장소를 고르시면 장소 이름이 적힌 신청서가 열립니다. 제품 이름을 누르시면 제품 설명으로 갑니다.
            </p>
          </div>
          <ul className="mt-10 grid grid-cols-2 gap-x-3 gap-y-8 sm:gap-x-5 lg:grid-cols-12 lg:gap-y-12">
            {placeShots.map((p, i) => {
              const wide = i === 0 || i === 3 || i === 6 || i === 9;
              return (
                <li key={p.img} id={p.img} className={`group relative scroll-mt-24 ${wide ? "col-span-2" : ""} ${SPAN[i]}`}>
                    <div className={`relative overflow-hidden rounded-xl bg-cloud ${wide ? "aspect-[4/3]" : "aspect-square"} lg:aspect-auto ${TALL.has(i) ? "lg:h-[430px]" : "lg:h-[290px]"}`}>
                      <Image
                        src={p.src}
                        alt={`${p.place} — ${p.what}`}
                        fill
                        sizes={`(min-width: 1024px) ${TALL.has(i) ? 680 : 390}px, ${wide ? "(min-resolution: 2.5dppx) 70vw, 100vw" : "64vw"}`}
                        className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                      />
                    </div>
                    <h3 className="mt-3.5 text-[17px] font-bold leading-snug text-ink sm:text-lg">{p.place}</h3>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{p.what}</p>
                    {p.made && <Made id={p.made} />}
                    {/* 견적 링크가 카드 전체를 덮고(after), 제품 이름만 그 위에 따로 눌린다 */}
                    <Link href={p.quote} className={`inline-flex min-h-7 items-center text-[15px] font-semibold text-teal-700 underline-offset-4 after:absolute after:inset-0 group-hover:underline ${p.made ? "" : "mt-1.5"}`}>
                      이런 현장 견적 받기
                    </Link>
                </li>
              );
            })}
          </ul>
        </Container>
      </section>

      {/* 붙이는 사람들 — 옆으로 넘기는 필름 */}
      <section className="bg-navy py-20 text-white sm:py-24">
        <Container>
          <h2 className="max-w-xl text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl">붙이는 일까지 저희가 갑니다</h2>
        </Container>
        <SwipeRow dark label="시공하는 모습 사진" className="mt-10">
          {crewShots.map((s, i) => (
            <figure key={s.src} style={{ "--w": CREW_W[i % 4] } as CSSProperties} className="shrink-0 snap-center sm:w-[calc((100%-20px)*var(--w))] sm:snap-start">
              <Image src={s.src} alt={s.alt} width={s.w} height={s.h} sizes="(min-width: 640px) 620px, 80vw" className="h-[250px] w-auto max-w-none rounded-xl object-cover sm:h-[430px] sm:w-full" />
              <figcaption className="mt-3.5 text-[17px] text-white/85">{s.cap}</figcaption>
            </figure>
          ))}
        </SwipeRow>
      </section>

      {/* 누구와 — 비중 막대 하나에 이름을 이어 붙였다 */}
      <section className="py-20 sm:py-28">
        <Container>
          <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">함께한 곳</h2>
          <div aria-hidden className="mt-9 flex h-4 gap-1 overflow-hidden rounded-full">
            {mix.map((m) => (
              <div key={m.label} className={m.color} style={{ width: `${m.pct}%` }} />
            ))}
          </div>
          <dl className="mt-7 grid gap-8 md:grid-cols-[1.5fr_1fr_1fr] md:gap-10">
            {mix.map((m) => (
              <div key={m.label}>
                <dt className="flex items-center gap-2.5 text-lg font-bold text-ink">
                  <span aria-hidden className={`h-3 w-3 rounded-full ${m.color}`} />
                  {m.label} {Math.round(m.pct)}%
                </dt>
                <dd className="mt-2 leading-relaxed text-ink-soft">{m.names}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-14 grid gap-6 border-t border-line pt-10 md:grid-cols-[1fr_2.1fr] md:gap-10">
            <h3 className="text-xl font-bold text-ink">무엇을 만들었나</h3>
            <ul className="space-y-4">
              {c.lineDistribution.map((r) => (
                <li key={r.label} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 sm:grid-cols-[17rem_1fr_3.5rem]">
                  <span className="text-ink">{r.label}</span>
                  <span className="order-last col-span-2 h-1.5 overflow-hidden rounded-full bg-ink/[0.06] sm:order-none sm:col-span-1">
                    <span className="block h-full rounded-full bg-teal-700" style={{ width: `${(r.pct / 31) * 100}%` }} />
                  </span>
                  <span className="text-right font-semibold tabular-nums text-ink">{r.pct}%</span>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 인증·특허 — 증서 사본 넉 장 아래에 줄 목록 3단 */}
      <section id="credentials" className="scroll-mt-20 border-t border-line bg-cloud/50 py-20 sm:py-28">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
                특허와 인증도
                <br />
                갖추고 있습니다
              </h2>
              <p className="mt-5 max-w-md text-lg leading-relaxed text-ink-soft">
                입찰이나 결재에 붙일 증서 사본과 시험성적서는 아래에서 고르시면 메일로 보내 드립니다.
              </p>
              <Link href="#documents" className="link-underline mt-2 inline-flex min-h-11 items-center font-semibold text-teal-700">
                결재에 붙일 서류 보기
              </Link>
            </div>
            <Reveal className="lg:col-span-7">
              <ul className="grid grid-cols-4 gap-2.5 sm:gap-5">
                {certShots.map((s, i) => (
                  <li key={s.src} className={i % 2 ? "translate-y-5" : ""}>
                    <Image src={s.src} alt={s.alt} width={560} height={s.h} sizes="(min-width: 1024px) 160px, 24vw" className="aspect-[1/1.41] w-full rounded-[3px] bg-white object-cover shadow-md" />
                    <p className="mt-2.5 text-[13px] leading-snug text-ink-soft sm:text-sm">{s.cap}</p>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
          <div className="mt-16 grid gap-x-10 gap-y-12 md:grid-cols-3">
            {credentialGroups.map((g) => (
              <div key={g.label}>
                <h3 className="text-lg font-bold text-ink">{g.label}</h3>
                <ul className="mt-4 divide-y divide-line border-y border-line">
                  {g.items.map((it) => (
                    <li key={it.t} className="py-4">
                      <p className="font-semibold leading-snug text-ink">{it.t}</p>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{it.d}</p>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* 결재에 붙일 서류 — 바로 받는 것과, 원본을 올리지 않아 요청받는 것 */}
      <section id="documents" className="scroll-mt-20 border-t border-line py-20 sm:py-28">
        <Container>
          <h2 className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">결재에 붙일 서류</h2>
          <div className="mt-10 grid gap-x-16 gap-y-14 lg:grid-cols-2">
            <div>
              <h3 className="text-lg font-bold text-ink">바로 받으실 수 있습니다</h3>
              <ul className="mt-4 divide-y divide-line border-y border-line">
                {documents.map((d) => (
                  <li key={d.code} className="py-5">
                    <p className="font-semibold leading-snug text-ink">{d.title}</p>
                    <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{d.desc}</p>
                    <ProposalLink kind="download" code={d.code} href={d.file} downloadName={d.name} ariaLabel={`${d.title} PDF 내려받기`} className="mt-1 inline-flex min-h-11 items-center gap-2.5 text-[15px] font-semibold text-teal-700 underline-offset-4 hover:underline">
                      PDF 내려받기
                      <span className="font-normal text-ink-soft">{d.pages}쪽 · {d.mb.toFixed(1)}MB</span>
                    </ProposalLink>
                  </li>
                ))}
                <li className="py-5">
                  <p className="font-semibold leading-snug text-ink">기준가 산출서</p>
                  <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">
                    규격과 수량을 넣으면 공개 기준가로 계산한 내역이 A4 PDF로 나옵니다. 예산안에 붙이기 좋고, 정식 견적서는 따로 신청하시면 됩니다.
                  </p>
                  <Link href="/quote#simulator" className="mt-1 inline-flex min-h-11 items-center text-[15px] font-semibold text-teal-700 underline-offset-4 hover:underline">
                    산출서 만들기
                  </Link>
                </li>
              </ul>
            </div>
            <form action="/contact">
              <h3 className="text-lg font-bold text-ink">요청하시면 메일로 보내 드립니다</h3>
              <fieldset className="mt-4 border-t border-line pt-5">
                <legend className="sr-only">필요한 서류</legend>
                <p className="text-[15px] leading-relaxed text-ink-soft">필요한 서류를 고르시면 문의 양식에 적힌 채로 열립니다.</p>
                {/* 하나도 안 골라도 문의 양식이 서류 요청으로 열리게 */}
                <input type="hidden" name="doc" value="" />
                <div className="mt-4 flex flex-wrap gap-2">
                  {requestDocs.map((d) => (
                    <label key={d} className="flex min-h-11 cursor-pointer items-center gap-2 rounded-full border border-line bg-white px-3.5 text-sm text-ink transition has-[:checked]:border-teal-700 has-[:checked]:bg-teal-100 has-[:checked]:font-semibold has-[:checked]:text-teal-700 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-teal/40">
                      <input type="checkbox" name="doc" value={d} className="accent-teal-700 h-4 w-4 outline-none" />
                      {d}
                    </label>
                  ))}
                </div>
              </fieldset>
              <button type="submit" className="mt-6 inline-flex h-12 items-center justify-center rounded-full bg-teal-700 px-6 text-[15px] font-semibold text-white transition hover:bg-teal">
                서류 요청하기
              </button>
            </form>
          </div>
        </Container>
      </section>

      <section className="border-t border-line py-20 sm:py-24">
        <Container className="flex flex-col gap-8 lg:flex-row lg:items-end lg:justify-between">
          <p className="max-w-2xl text-3xl font-extrabold leading-[1.25] tracking-tight text-ink sm:text-4xl">
            붙이실 자리 사진 한 장이면
            <br />
            이야기를 시작할 수 있습니다
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href="/quote#apply" size="lg">견적 받기</Button>
            <Button href="/contact" size="lg" variant="outline">상담·문의</Button>
          </div>
        </Container>
      </section>
    </>
  );
}
