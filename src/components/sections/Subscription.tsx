import type { ReactNode } from "react";
import Image from "next/image";
import Link from "@/components/Link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import { SAFETY_CARE } from "@/lib/subscribe";

// /subscribe 본문 — 두 구독. 2026-12-23 아이콘 목록이 든 긴 상자 둘 → 받는 것을 그림으로 보여 주는 두 구역.
// 디자인 시스템 설명·색 바꾸기 체험은 /design 한 곳에 둔다(2026-12-04 정리). 구독 값은 아래 플랜(Pricing)이 정본이다.

const designBullets = [
  "로고·컬러·폰트 가이드",
  "SNS·홍보물 템플릿",
  "디자인 원본 파일(PDF, JPG, PNG)",
  "상표 등록 가능한 캐릭터",
  "간단 인쇄물·사인물 제작 가이드",
  "우리회사OS (Basic 3가지 일, Standard 5가지 일)",
];

const safetyFeatures = [
  { title: "노란발자국 · 노면표시", desc: "어린이보호구역과 횡단보도의 안전표시를 직접 제작하고 시공합니다." },
  { title: "노란볼라드", desc: "새로 세우지 않고, 있던 볼라드에 노란 직물시트를 감싸 눈에 잘 띄게 합니다." },
  { title: "정기 점검 · 교체", desc: "마모와 손상을 주기적으로 살피고 유지보수합니다." },
  { title: "안전 디자인 제안", desc: "CPTED와 길찾기 안내처럼 현장에 맞는 공공디자인을 제안합니다." },
  { title: "3D 안전관리 지도", desc: "제작·설치·시공을 함께 맡기시면 담당 구역 가로세로 4km 한 곳을 걸어 다니는 3D 지도로 만들어 드립니다. 도시 전체는 협의합니다." },
];

const safetyPrices = [
  { k: "친환경 그래픽 노면표시재", v: "132,000원/㎡" },
  { k: "노란발자국 전면형", v: "600,000원부터" },
  { k: "노란발자국 우측면형", v: "400,000원부터" },
  { k: "친환경 그래픽 직물시트(노란볼라드)", v: "88,000원/㎡" },
];

export default function Subscription() {
  return (
    <>
      <section id="design" className="scroll-mt-20 bg-white">
        <Container className="py-20 sm:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-[40px]">디자인 구독</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              디자인 팀 없이도 매달 새로운 브랜드 콘텐츠를 받아 보세요. 소상공인과 중소기업에 권합니다.
            </p>
          </div>

          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-9 lg:grid-cols-12 lg:gap-x-5 lg:gap-y-12">
            <Item className="col-span-2 lg:col-span-7" title="홈페이지 제작" desc="디자인 시스템과 구독으로 받는 마스코트·로고·템플릿으로 홈페이지까지 만들어 드립니다.">
              <Image src="/design/at-home-3.webp" alt="퍼블릭아이디 홈페이지 첫 화면" fill sizes="(min-width: 1024px) 680px, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover object-left-top" />
            </Item>
            <Item className="col-span-2 lg:col-span-5" title="전용 마스코트" desc="우리 회사만의 캐릭터를 만들어 어디에나 씁니다.">
              <Image src="/mascot/pui-wave.png" alt="손을 흔드는 퍼블릭아이디 마스코트 퍼이" fill sizes="(min-width: 1024px) 480px, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover object-[50%_20%]" />
            </Item>
            <Item small className="lg:col-span-4" title="매월 웹툰" desc="브랜드 이야기를 담은 웹툰을 한 달에 한 편 받습니다." href="/webtoon" cta="1호 읽어 보기">
              <Image src="/webtoon/umbrella/07.webp" alt="우산 아래 상자 안에서 잠든 고양이를 그린 웹툰 한 컷" fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover" />
            </Item>
            <Item small className="lg:col-span-4" title="SNS 광고 이미지" desc="인스타그램·쓰레드용 이미지를 요청하시면 월 1회 만듭니다. 비율은 1:1, 9:16, 16:9입니다.">
              <Image src="/design/at-short.webp" alt="세로 비율로 만든 SNS 화면" fill sizes="(min-width: 1024px) 380px, 50vw" className="object-cover object-[50%_12%]" />
            </Item>
            <Item small className="col-span-2 lg:col-span-4" title="디자인 시스템" desc="로고부터 현수막까지 21개 항목을 한 벌로 맞춥니다." href="/design" cta="색을 바꿔 보기">
              <Image src="/design/still-eco.webp" alt="초록으로 색을 바꾼 배너, 제안서, 명함과 안내판 한 벌(예시 이름 가나다숲학교)" fill sizes="(min-width: 1024px) 760px, 200vw" className="object-cover object-[92%_50%]" />
            </Item>
          </ul>

          <div className="mt-14 grid gap-10 border-t border-line pt-10 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <h3 className="text-lg font-bold text-ink">함께 드리는 것</h3>
              <ul className="mt-4 grid gap-x-10 text-[15px] leading-relaxed text-ink-soft sm:grid-cols-2">
                {designBullets.map((b) => (
                  <li key={b} className="border-b border-line py-2.5">
                    {b}
                  </li>
                ))}
              </ul>
            </div>
            <div className="lg:col-span-5">
              <Button href="#pricing">구독 플랜 보기</Button>
              <p className="mt-6 text-[15px] leading-relaxed text-ink">
                디자인 시스템만 따로 만들면 <b className="num whitespace-nowrap">3,500,000원</b>입니다. 안내서 70~80쪽이고 확정까지 약 15일 걸립니다.
              </p>
              <p className="mt-2 text-sm leading-relaxed text-ink-soft">
                부가세 포함 기준가입니다. 사회적경제 기업(사회적기업·협동조합·마을기업·자활기업)은 할인해 드리며, 정확한 견적은 문의해 주세요.
              </p>
            </div>
          </div>
        </Container>
      </section>

      {/* 안전시설관리 구독 — /guide·/safety-map이 #safety로 잇는다 */}
      <section id="safety" className="relative scroll-mt-20 bg-navy text-white lg:min-h-[820px]">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:left-0 lg:aspect-auto lg:w-[46%]">
          <Image src="/work/cases/crew-bollard.webp" alt="작업자 둘이 초등학교 앞 볼라드에 노란 직물시트를 감싸 붙이는 모습" fill sizes="(min-width: 1024px) 46vw, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover object-[52%_40%]" />
        </div>
        <Container className="lg:grid lg:grid-cols-12">
          <div className="py-14 sm:py-16 lg:col-span-6 lg:col-start-7 lg:py-24">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-[40px]">안전시설관리 구독</h2>
            <p className="mt-4 max-w-lg text-lg leading-relaxed text-white/80">
              노면표시와 안전표지를 시공부터 정기 관리까지 한 번에 맡으세요. 관공서와 학교, 비영리단체에 권합니다.
            </p>
            <div className="mt-8">
              <p className="text-sm text-white/70">안전시설관리 구독 1년</p>
              <p className="num mt-1 text-[32px] font-extrabold leading-tight tracking-tight sm:text-[40px]">{SAFETY_CARE.price}</p>
              <p className="mt-2 text-[15px] text-white/75">{SAFETY_CARE.terms}</p>
            </div>
            <ul className="mt-9 divide-y divide-white/15 border-y border-white/15">
              {safetyFeatures.map((f) => (
                <li key={f.title} className="py-4 sm:grid sm:grid-cols-[170px_1fr] sm:gap-6">
                  <h3 className="font-bold">{f.title}</h3>
                  <p className="mt-1 text-[15px] leading-relaxed text-white/75 sm:mt-0">{f.desc}</p>
                </li>
              ))}
            </ul>
            <h3 className="mt-9 font-bold">제품 값(구독과 따로)</h3>
            <dl className="mt-4 grid gap-x-10 gap-y-5 sm:grid-cols-2">
              {safetyPrices.map((p) => (
                <div key={p.k}>
                  <dt className="text-sm text-white/70">{p.k}</dt>
                  <dd className="num mt-0.5 text-xl font-bold">{p.v}</dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 text-sm leading-relaxed text-white/70">
              제품 값은 부가세 포함 기준가이고 현장 실측·시공비는 별도입니다. 구독하시면 시공 후 1년 동안 정기 점검과 보수를 맡습니다. 지자체 우선구매도 가능합니다.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={`/contact?msg=${encodeURIComponent("[안전시설관리 구독 문의] ")}`} variant="light">
                안전시설관리 구독 문의
              </Button>
              <Link href="/safety-map" className="link-underline inline-flex min-h-11 items-center font-semibold text-white">
                세종 3D 지도 걸어 보기
              </Link>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}

function Item({ title, desc, href, cta, small, className, children }: { title: string; desc: string; href?: string; cta?: string; small?: boolean; className?: string; children: ReactNode }) {
  return (
    <li className={className}>
      <div className={`relative overflow-hidden rounded-xl bg-cloud ${small ? "aspect-square lg:aspect-[5/4]" : "aspect-[6/5] lg:aspect-auto lg:h-[420px]"}`}>{children}</div>
      <h3 className="mt-4 text-lg font-bold text-ink">{title}</h3>
      <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{desc}</p>
      {href && (
        <Link href={href} className="link-underline mt-1 inline-flex min-h-11 items-center text-[15px] font-semibold text-teal-700">
          {cta}
        </Link>
      )}
    </li>
  );
}
