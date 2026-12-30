import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";
import HeroAsk from "@/components/HeroAsk";

// 2026-12-31 첫 화면의 빛의 다리를 이어받아, 주력 넷을 '아치 네 개가 이어진 다리'로 세운다(그 아래가 거기서 나온 여섯, 그다음 우리회사OS).
//  순서 = 대표 확정 12-27. 종전(12-23~12-30)은 큰 칸(우리회사OS) + 제품·시공 / 디자인 구독 두 칸이었다. 우리회사OS 큰 칸은 대표가 따로 정한 화면이라 그대로 쓴다.
//  질문창(HeroAsk, 10-08)은 첫 화면에서 여기 제목 옆으로 옮겼다. 창의 사진은 모두 실제 시공·제작 사진(디자인 구독만 우리 브랜드 한 벌 그림).
const ARCHES = [
  { href: "/products#roadmark", name: "노면표시재", desc: "바닥에 붙이는 친환경 그래픽. 통학로와 광장, 역까지 붙입니다.", note: "기준가 132,000원/㎡", img: "/work/cases/place-playfloor.webp", alt: "상가 광장 바닥에 붙인 사방치기와 멀리뛰기 그래픽 노면표시재", pos: "50% 78%" },
  { href: "/products#fabric", name: "직물시트", desc: "기둥과 벽, 천장에 붙이는 친환경 원단 시트. 붙이고 떼기 쉽습니다.", note: "기준가 88,000원/㎡", img: "/work/cases/fabric-pillar.webp", alt: "승강장 기둥에 붙인 오송역 역명 직물시트", pos: "46% 50%" },
  { href: "/subscribe", name: "디자인 구독", desc: "홈페이지와 마스코트, 매월 웹툰과 디자인 시스템을 이어 갑니다.", note: "Basic 연 1,100,000원", img: "/design/still-crop.webp", alt: "같은 색과 무늬로 맞춘 명함, 제안서, 배너, 안내판과 휴대폰 화면", pos: "42% 30%" },
  { href: "/products#promo", name: "홍보판촉물", desc: "타이벡 가방과 파우치, 탁상용 배너. 캠페인에 맞춰 만듭니다.", note: "맞춤 견적", img: "/work/cases/goods-bag.webp", alt: "끈으로 여미는 타이벡 안감 손가방", pos: "56% 50%" },
];
const MORE = [
  { name: "안전시설관리 구독", href: "/subscribe" },
  { name: "노란발자국", href: "/products#footprint" },
  { name: "노란볼라드", href: "/products#bollard" },
  { name: "웨이파인딩", href: "/about#work" },
  { name: "셉테드", href: "/about#work" },
  { name: "캠페인", href: "/campaign-game" },
];

export default function ProductGateway() {
  return (
    <section className="bg-paper">
      <Container className="py-20 sm:py-28">
        <div className="grid gap-8 lg:grid-cols-[1fr_minmax(0,34rem)] lg:items-end">
          <h2 className="break-keep text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-[44px]">
            네 가지로 시작해
            <br />거리와 회사를 바꿉니다.
          </h2>
          <HeroAsk />
        </div>

        {/* 다리: 아치 넷이 한 줄로 이어지고 라임에서 청록까지 색이 한 번에 흐른다 */}
        <ul className="mt-14 grid grid-cols-2 gap-x-3 gap-y-10 sm:mt-16 lg:grid-cols-4 lg:gap-x-0">
          {ARCHES.map((a, i) => (
            <li key={a.name} className="min-w-0">
              <Link href={a.href} className="group block">
                <span className="block rounded-t-full px-[7%] pt-[7%] transition duration-300 group-hover:brightness-110" style={{ backgroundImage: "linear-gradient(90deg, #cada1f, #7cc63f 42%, #069cbb)", backgroundSize: "400% 100%", backgroundPosition: `${(i / 3) * 100}% 0` }}>
                  <span className="relative block aspect-[4/5] overflow-hidden rounded-t-full bg-navy">
                    <Image src={a.img} alt={a.alt} fill sizes="(min-width: 1024px) 260px, 46vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]" style={{ objectPosition: a.pos }} />
                  </span>
                </span>
                <span className="mt-5 block pr-3 lg:px-3">
                  <span className="block text-xl font-extrabold tracking-tight text-ink transition group-hover:text-teal-700 sm:text-[26px]">{a.name}</span>
                  <span className="mt-1.5 block break-keep text-[15px] leading-relaxed text-ink-soft sm:text-base">{a.desc}</span>
                  <span className="mt-2 block text-[15px] font-semibold text-ink">{a.note}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-6 text-sm text-ink-soft lg:px-3">값은 부가세를 포함한 기준가이고, 수량과 현장 조건에 따라 달라집니다.</p>

        <div className="mt-12 flex flex-col gap-3 border-t border-line pt-7 lg:flex-row lg:items-center lg:gap-8">
          <h3 className="shrink-0 text-lg font-bold text-ink">여기서 나온 일</h3>
          <ul className="flex flex-wrap gap-x-7 gap-y-1">
            {MORE.map((m) => (
              <li key={m.name}>
                <Link href={m.href} className="inline-flex min-h-11 items-center text-lg font-semibold text-teal-700 underline decoration-teal/30 underline-offset-[6px] transition hover:text-teal hover:decoration-teal">{m.name}</Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-14 overflow-hidden rounded-2xl bg-navy lg:grid lg:min-h-[470px] lg:grid-cols-12">
          <div className="flex flex-col justify-center px-6 pb-2 pt-10 sm:px-10 lg:col-span-5 lg:py-14 lg:pl-14 lg:pr-0">
            <h3 className="text-3xl font-extrabold tracking-tight text-white sm:text-[40px]">
              <Link href="/os" className="transition hover:text-teal-100">
                우리회사OS
              </Link>
            </h3>
            <p className="mt-4 max-w-md break-keep text-lg leading-relaxed text-white/80">
              견적부터 수금, 마감까지 회사 일 10가지를 우리 회사 방식대로 AI에 맡깁니다.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
              <Button href="/os/demo" variant="light">
                견적시스템 써 보기
              </Button>
              <Link href="/os" className="inline-flex min-h-11 items-center font-semibold text-white underline decoration-white/40 underline-offset-[6px] transition hover:decoration-white">
                <span className="sr-only">우리회사OS </span>자세히 보기
              </Link>
            </div>
          </div>
          <div className="relative mt-8 h-[270px] sm:h-[380px] lg:col-span-7 lg:mt-0 lg:h-auto">
            <div className="absolute left-6 top-0 w-[620px] overflow-hidden rounded-xl ring-1 ring-white/20 shadow-[0_30px_60px_-20px_rgba(0,0,0,.6)] sm:left-10 sm:w-[760px] lg:left-12 lg:top-14 lg:w-[800px]">
              <Image src="/os/layer1-sheet.webp" alt="회사 기록을 한곳에 모은 우리회사OS 화면(예시 데이터)" width={1600} height={1146} sizes="800px" className="w-full" />
            </div>
            <div className="absolute bottom-[-46px] right-5 w-[148px] rotate-[2.5deg] overflow-hidden rounded-[3px] shadow-[0_18px_40px_-10px_rgba(0,0,0,.65)] sm:right-12 sm:w-[210px] lg:bottom-[-70px] lg:right-12 lg:w-[250px]">
              <Image src="/os/demo2-sheet.webp" alt="우리회사OS가 만든 견적서(예시 업체)" width={1200} height={1698} sizes="250px" className="w-full" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
