import Image from "next/image";
import Link from "@/components/Link";
import { site } from "@/lib/site";

// 2026-12-31 첫 화면과 짝이 되는 마지막 장면: 같은 밤 광장의 빛의 아치. 글은 아치 안에, 단추는 젖은 바닥에 비친 빛 위에 놓는다.
// (종전 = 라임→청록 띠에 네이비 글자. 그림은 첫 화면과 같은 3D를 찍은 것 — 다시 찍는 법은 components/light/README.md)
export default function ContactCTA() {
  return (
    <section className="cv-defer relative isolate flex h-[620px] flex-col items-center overflow-hidden bg-[#02090d] text-center text-white lg:h-[760px]">
      <Image src="/light/close-wide.webp" alt="" fill sizes="100vw" className="-z-10 hidden object-cover object-center sm:block" />
      <Image src="/light/close-tall.webp" alt="" fill sizes="100vw" className="-z-10 object-cover object-center sm:hidden" />
      <div className="absolute inset-x-0 top-[41%] flex flex-col items-center px-5 sm:top-[33%] lg:top-[34%]">
        <h2 className="break-keep text-[21px] font-extrabold leading-[1.35] tracking-tight sm:text-3xl lg:text-[44px] lg:leading-[1.25]">
          회사 일도, 브랜드도,
          <br />
          거리의 안전도
          <br />
          상담 한 번이면 시작됩니다
        </h2>
      </div>
      <div className="absolute inset-x-0 bottom-9 flex flex-col items-center gap-5 px-5 lg:bottom-12">
        <p className="max-w-2xl break-keep text-[15px] text-white/90 [text-shadow:0_0_16px_rgb(2_9_13)] sm:text-base">
          상담은 무료입니다. 문의를 남겨주시면 영업일 기준 빠르게 답변드립니다.
        </p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          <Link href="/contact" className="inline-flex h-14 items-center justify-center rounded-full bg-white px-7 font-bold text-navy transition hover:bg-teal-100">
            상담·견적 문의
          </Link>
          <a href={`tel:${site.tel}`} className="inline-flex h-14 items-center justify-center rounded-full border border-white/60 bg-[#02141b]/70 px-7 font-semibold text-white transition hover:border-white hover:bg-[#063a48]">
            전화 {site.tel}
          </a>
        </div>
      </div>
    </section>
  );
}
