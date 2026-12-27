import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";
import Button from "@/components/Button";

// 홈에서 갈래는 딱 셋(2026-08-25). 순서 = 우리회사OS → 디자인 구독 → 제품·시공(주종목 먼저, 2026-09-30).
// 2026-12-28 아래 두 칸은 제품·시공 → 디자인 구독(대표 확정 12-27 사업 순서). 큰 칸(우리회사OS)은 대표가 따로 정한 화면이라 그대로.
// 2026-12-23 똑같은 줄 셋 → 첫 갈래를 전체 폭으로 키우고 바로 써 보는 단추를 달았다. 나머지 둘은 큰 그림 두 칸.
// 그림: OS = 실제 화면(예시 데이터)과 견적서, 디자인 구독 = 우리 브랜드 한 벌 정물, 제품·시공 = 실제 시공 사진.
const GATES = [
  {
    href: "/products",
    label: "제품 · 시공",
    desc: "바닥에 붙이는 노면표시재와 벽을 바꾸는 직물시트, 친환경 홍보판촉물. 디자인부터 부착까지 맡고, 구독하시면 시공 후 1년 동안 관리합니다.",
    img: "/work/cases/place-playfloor.webp",
    imgAlt: "상가 광장 바닥에 붙인 사방치기와 멀리뛰기 그래픽 노면표시재",
    pos: "object-[50%_70%]",
    sizes: "(min-width: 640px) 580px, 100vw",
  },
  {
    href: "/subscribe",
    label: "디자인 구독",
    desc: "홈페이지 제작, 전용 마스코트, 매월 웹툰과 디자인 시스템. Basic 연 110만\u00a0원부터입니다.",
    img: "/design/still-crop.webp",
    imgAlt: "같은 색과 무늬로 맞춘 명함, 제안서, 배너, 안내판과 휴대폰 화면",
    pos: "object-[50%_0%]",
    sizes: "(min-width: 640px) 580px, 100vw",
  },
];

export default function ProductGateway() {
  return (
    <section className="bg-paper">
      <Container className="py-20 sm:py-28">
        <h2 className="max-w-3xl break-keep text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
          필요한 것부터,
          <br />셋 중 하나에서 시작하세요.
        </h2>

        <div className="mt-10 overflow-hidden rounded-2xl bg-navy lg:grid lg:min-h-[470px] lg:grid-cols-12">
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

        <ul className="mt-5 grid gap-5 sm:grid-cols-2">
          {GATES.map((g) => (
            <li key={g.href}>
              <Link href={g.href} className="group flex h-full flex-col overflow-hidden rounded-2xl bg-white">
                <span className="relative block aspect-[16/11] overflow-hidden bg-cloud">
                  <Image src={g.img} alt={g.imgAlt} fill sizes={g.sizes} className={`object-cover ${g.pos} transition duration-700 ease-out group-hover:scale-[1.03]`} />
                </span>
                <span className="flex flex-1 flex-col px-6 pb-7 pt-6 sm:px-8 sm:pb-8">
                  <span className="text-2xl font-extrabold tracking-tight text-ink transition group-hover:text-teal-700 sm:text-[28px]">{g.label}</span>
                  <span className="mt-2 max-w-md break-keep leading-relaxed text-ink-soft">{g.desc}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
