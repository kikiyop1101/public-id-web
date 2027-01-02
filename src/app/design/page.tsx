import type { Metadata } from "next";
import Image from "next/image";
import Link from "@/components/Link";
import { pageMeta } from "@/lib/seo";
import { site } from "@/lib/site";
import Container from "@/components/Container";
import Button from "@/components/Button";
import BrandStill from "@/components/BrandStill";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import stats from "@/data/design-stats.json";

export const metadata: Metadata = pageMeta({
  title: "디자인 시스템 — 색 하나로 한 벌 바꿔 보기",
  description:
    "명함부터 배너, 안내판, 홈페이지까지 한 벌로 맞춘 실물 장면에서 색을 바꿔 보세요. 퍼블릭아이디가 직접 만들어 쓰는 디자인 시스템을 귀사의 것으로 만들어 드리는 디자인 구독을 안내합니다.",
  path: "/design",
  images: [{ url: "/og/design.jpg", alt: "같은 색과 무늬로 맞춘 명함·제안서·배너·안내판·휴대폰 화면" }],
});

// 2026-12-23 다시 지음 — 글 카드 셋·숫자 칸 넷·납작한 데모 대신, 실물 한 벌이 색을 갈아입는 장면이 첫 화면이다.
// 숫자는 손으로 적지 않는다: src/data/design-stats.json(볼트 디자인 시스템의 build/sync-docs.mjs가 쓴다).

const problems = [
  {
    q: "“로고 최신 파일이 어디 있죠?”",
    a: "부서마다, 업체마다 로고와 색이 다릅니다. 자료를 찾는 시간부터 비용입니다.",
  },
  {
    q: "“지난번 현수막이랑 색이 달라요.”",
    a: "매번 새로 맞추다 보면 같은 회사가 만든 것인데도 다른 회사처럼 보입니다.",
  },
  {
    q: "“업체 바뀌니 처음부터 다시래요.”",
    a: "규칙이 문서로 없으면 담당자나 업체가 바뀔 때마다 처음으로 돌아갑니다.",
  },
];

const COVERS = [
  ["c01", "어린이 교통안전"],
  ["c04", "공원·산책길"],
  ["c05", "행사·문화 공간"],
  ["c06", "건물 안·계단"],
] as const;

export default function DesignPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "디자인 시스템", path: "/design" }]} />

      {/* 첫 화면 — 실물 한 벌이 색을 갈아입는다 */}
      <section className="relative lg:h-[clamp(720px,50vw,940px)]">
        <Container className="relative z-10 pb-9 pt-12 sm:pt-16 lg:pointer-events-none lg:flex lg:h-full lg:items-center lg:py-0">
          <div className="lg:pointer-events-auto lg:max-w-[520px]">
            <h1 className="text-[36px] font-extrabold leading-[1.16] tracking-tight text-ink sm:text-5xl lg:text-[50px]">
              디자인이 흔들리지
              <br />
              않는 회사를 만듭니다
            </h1>
            <p className="mt-6 max-w-[430px] text-lg leading-relaxed text-ink-soft lg:text-ink">
              색과 글꼴, 무늬의 규칙을 먼저 정하고 명함부터 배너, 안내판, 홈페이지까지 거기서 꺼내 만듭니다. 단추를 눌러 색을 바꿔 보세요.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href={`/contact?msg=${encodeURIComponent("[디자인 구독 상담] ")}`} size="lg">
                디자인 구독 문의
              </Button>
              <Link href="/subscribe" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
                구독 내용 보기
              </Link>
            </div>
          </div>
        </Container>
        <BrandStill />
      </section>

      {/* 우리 브랜드가 실제로 놓인 자리 — 사진 넷은 실물, 하나는 지금 이 홈페이지 */}
      <section className="bg-white">
        <Container className="py-20 sm:py-28">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">저희부터 이렇게 씁니다</h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              시공 조끼와 전시 탁자, 홈페이지와 유튜브 쇼츠, 제안서 표지까지 퍼블릭아이디의 색과 글꼴은 하나입니다.
            </p>
          </div>
          <ul className="mt-12 grid grid-cols-2 gap-x-4 gap-y-8 lg:grid-cols-12 lg:gap-x-5">
            <Place className="lg:col-span-4 lg:row-span-2" ratio="aspect-[2/3] lg:aspect-auto lg:h-[662px]" src="/design/at-crew.webp" alt="등에 퍼블릭아이디 로고가 있는 조끼를 입고 안내판을 붙이는 작업자" sizes="(min-width: 1024px) 380px, 50vw" name="시공 조끼" />
            <Place className="order-3 col-span-2 lg:order-none lg:col-span-4" ratio="aspect-[4/3] lg:aspect-auto lg:h-[298px]" src="/work/cases/goods-exhibit.webp" alt="퍼블릭아이디 로고가 크게 인쇄된 탁자 위에 놓인 타이벡 가방과 파우치" sizes="(min-width: 1024px) 480px, 110vw" name="전시 탁자와 굿즈" />
            <Place className="lg:col-span-4 lg:row-span-2" ratio="aspect-[2/3] lg:aspect-auto lg:h-[662px]" src="/design/at-short.webp" alt="위쪽에 퍼블릭아이디 로고와 같은 글꼴을 쓴 유튜브 쇼츠 화면" sizes="(min-width: 1024px) 400px, 50vw" name="유튜브 쇼츠" />
            <Place className="order-4 col-span-2 lg:order-none lg:col-span-4" ratio="aspect-[16/10] lg:aspect-auto lg:h-[298px]" src="/design/at-home-3.webp" alt="밤의 광장에 빛으로 선 아치가 있는 퍼블릭아이디 홈페이지 첫 화면" sizes="(min-width: 1024px) 480px, 110vw" name="홈페이지" top />
          </ul>
          <div className="mt-8 overflow-hidden rounded-xl bg-navy lg:mt-10">
            <div className="grid items-end gap-8 pt-10 lg:grid-cols-12 lg:pt-12">
              <div className="px-6 lg:col-span-4 lg:self-center lg:px-10 lg:pb-12">
                <h3 className="text-xl font-extrabold text-white sm:text-2xl">제안서도 한 틀에서</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-white/75">
                  주제가 바뀌면 사진과 강조색만 바뀌고, 글자 자리와 로고 자리는 그대로입니다.
                </p>
                <Link href="/products#contents" className="mt-4 inline-flex min-h-11 items-center font-semibold text-teal-100 transition hover:text-white">
                  제안서 내려받기
                </Link>
              </div>
              <ul className="-mb-8 flex gap-4 overflow-x-auto px-6 pb-0 [scrollbar-width:none] lg:col-span-8 lg:-mb-10 lg:gap-5 lg:pl-0 lg:pr-10">
                {COVERS.map(([k, name]) => (
                  <li key={k} className="w-[38vw] max-w-[190px] shrink-0 lg:w-auto lg:max-w-none lg:flex-1">
                    <Image src={`/proposals/contents/${k}.webp`} alt={`${name} 제안서 표지`} width={420} height={594} sizes="(min-width: 1024px) 180px, 38vw" className="w-full rounded-md shadow-[0_16px_30px_-10px_rgba(0,0,0,.6)]" />
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Container>
      </section>

      {/* 이런 말이 나온다면 */}
      <section>
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-12">
          <h2 className="text-3xl font-extrabold leading-[1.25] tracking-tight text-ink sm:text-4xl lg:col-span-5">
            회사에서 이런 말이
            <br />
            나온다면
          </h2>
          <ul className="divide-y divide-line border-t border-line lg:col-span-7">
            {problems.map((p) => (
              <li key={p.q} className="py-6">
                <h3 className="text-xl font-bold text-ink">{p.q}</h3>
                <p className="mt-2 leading-relaxed text-ink-soft">{p.a}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 문서 — 숫자는 디자인 시스템이 스스로 센 값 */}
      <section className="bg-white">
        <Container className="grid gap-x-10 gap-y-6 py-16 sm:py-20 lg:grid-cols-12 lg:items-center">
          <p className="text-xl font-semibold leading-relaxed text-ink sm:text-2xl lg:col-span-8">
            지금 저희가 쓰는 디자인 시스템은 색, 글꼴, 간격 규칙 <b className="num text-teal-700">{stats.tokens}개</b>, 화면 부품{" "}
            <b className="num text-teal-700">{stats.components}종</b>, 문서 <b className="num text-teal-700">{stats.pages}쪽</b>입니다. 누구나 보고 따라 쓰도록 열어 두었습니다.
          </p>
          <div className="flex flex-wrap gap-x-6 gap-y-2 lg:col-span-4 lg:justify-end">
            <Button href="/design-docs/index.html" variant="outline" external>
              문서 열기
            </Button>
            <a href={site.designShare} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
              시안 레퍼런스
            </a>
          </div>
        </Container>
      </section>

      {/* 디자인 구독 */}
      <section>
        <Container className="flex flex-col gap-8 py-20 sm:py-24 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <h2 className="text-3xl font-extrabold leading-[1.25] tracking-tight text-ink sm:text-4xl">
              이 체계를 귀사의 것으로
              <br />
              만들어 드립니다
            </h2>
            <p className="mt-4 text-lg leading-relaxed text-ink-soft">
              귀사의 색과 글꼴, 규칙을 함께 정하고, 매월 필요한 디자인을 그 규칙에서 꺼내 드리는 구독입니다.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={`/contact?msg=${encodeURIComponent("[디자인 구독 상담] ")}`}>디자인 구독 문의</Button>
            <Button href="/subscribe" variant="navy">
              구독 서비스 보기
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}

function Place({ src, alt, name, ratio, sizes, className, top }: { src: string; alt: string; name: string; ratio: string; sizes: string; className?: string; top?: boolean }) {
  return (
    <li className={className}>
      <div className={`relative overflow-hidden rounded-xl bg-cloud ${ratio}`}>
        <Image src={src} alt={alt} fill sizes={sizes} className={`object-cover ${top ? "object-left-top" : ""}`} />
      </div>
      <p className="mt-3 text-[15px] font-semibold text-ink">{name}</p>
    </li>
  );
}
