import Image from "next/image";
import Link from "next/link";
import Container from "@/components/Container";

// 홈 실제 시공 사진 줄 — 옆으로 넘기며 본다. 사진은 전부 자사 시공(2026-12-23 가장자리가 뭉개지던 773px 사진을 고해상으로 바꾸고 축제 자리를 더했다).
// 순서 = 노면표시재 → 직물시트 → 거기서 나온 노란발자국·노란볼라드·행사(대표 확정 12-27 사업 순서).
// 폭은 사진마다 다르다(w) — 같은 칸이 줄지어 서면 목록처럼 읽힌다.
const WORKS = [
  { src: "/work/cases/place-station.webp", title: "엘리베이터까지 이어지는 바닥 안내", place: "역 대합실", w: "sm:w-[400px]", href: "/products#roadmark" },
  { src: "/work/cases/fabric-pillar.webp", title: "기둥에 붙인 역 이름 직물시트", place: "역 승강장", w: "sm:w-[340px]", href: "/products#fabric" },
  { src: "/work/cases/place-footprint.webp", title: "횡단보도 앞 노란발자국", place: "학교 앞 보도", w: "sm:w-[600px]", href: "/products#footprint" },
  { src: "/work/cases/bollard-crossing.webp", title: "노란볼라드 드레스업", place: "어린이보호구역", w: "sm:w-[480px]", href: "/products#bollard" },
  { src: "/work/cases/place-festival.webp", title: "공연 자리를 알리는 바닥 포스터", place: "축제 공연장", w: "sm:w-[540px]", href: "/festival" },
  { src: "/work/cases/place-trail.webp", title: "걸으며 읽는 산책로", place: "공원 산책로", w: "sm:w-[540px]", href: "/products#contents" },
];

export default function ShowcaseStrip() {
  return (
    <section className="overflow-hidden bg-white">
      <Container className="pt-20 sm:pt-28">
        <h2 className="max-w-3xl break-keep text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
          우리는 <span className="text-teal-700">안전과 브랜드</span>를
          <br className="sm:hidden" /> 거리 위에 디자인합니다.
        </h2>
      </Container>
      {/* 가로 스크롤 — 화면 밖으로 살짝 잘리게 두어 더 있다는 것을 보인다 */}
      <div className="mt-10 flex snap-x snap-mandatory gap-4 overflow-x-auto scroll-pl-5 px-5 pb-6 sm:gap-5 sm:scroll-pl-8 sm:px-8 lg:scroll-pl-[max(2rem,calc((100vw-1200px)/2+2rem))] lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))]">
        {WORKS.map((wk) => (
          <Link key={wk.src} href={wk.href} className={`group w-[80vw] shrink-0 snap-start ${wk.w}`}>
            <span className="relative block h-[320px] w-full overflow-hidden rounded-xl bg-cloud sm:h-[430px]">
              <Image
                src={wk.src}
                alt={`${wk.title}, ${wk.place}`}
                fill
                sizes="(max-width: 640px) 110vw, 620px"
                className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
              />
            </span>
            <span className="mt-4 block break-keep font-bold text-ink transition group-hover:text-teal-700">{wk.title}</span>
            <span className="mt-0.5 block text-[15px] text-ink-soft">{wk.place}</span>
          </Link>
        ))}
        {/* 마지막 칸 — 실적 전체로 */}
        <Link
          href="/credibility"
          className="flex h-[320px] w-[60vw] shrink-0 snap-start items-end rounded-xl bg-navy p-7 text-2xl font-extrabold leading-snug text-white transition hover:bg-teal-700 sm:h-[430px] sm:w-[260px]"
        >
          시공 전후와
          <br />
          실적 보기
        </Link>
      </div>
    </section>
  );
}
