import type { ReactNode } from "react";
import Image from "next/image";

// 사진 크기 지정의 (min-resolution: 2.5dppx) 70vw = 화소가 3배인 휴대폰에도 2배 그림을 보낸다(눈으로 차이가 없고 용량은 절반, 2026-12-31). 다른 사진 자리도 같다.
// 시공 사진이 화면 오른쪽 끝까지 나가는 첫 화면(2026-12-23) — 실적·축제 쪽이 같이 쓴다. 휴대폰은 글 아래에 사진이 가로로 꽉 찬다.
export default function PhotoHero({
  title,
  description,
  src,
  alt,
  position = "50% 50%",
  children,
}: {
  title: ReactNode;
  description: ReactNode;
  src: string;
  alt: string;
  /** 잘려도 남을 자리(object-position) */
  position?: string;
  /** 버튼 줄 */
  children: ReactNode;
}) {
  return (
    <section className="relative">
      <div className="mx-auto grid w-full max-w-[1200px] px-5 sm:px-8 lg:min-h-[640px] lg:grid-cols-12 lg:items-center">
        <div className="pb-9 pt-12 sm:pt-16 lg:col-span-5 lg:py-20 lg:pr-6">
          <h1 className="text-[40px] font-extrabold leading-[1.14] tracking-tight text-ink sm:text-5xl lg:text-[54px]">{title}</h1>
          <p className="mt-6 max-w-md text-lg leading-relaxed text-ink-soft">{description}</p>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">{children}</div>
        </div>
      </div>
      <div className="relative aspect-[4/3] w-full sm:aspect-[16/9] lg:absolute lg:inset-y-0 lg:left-[max(45%,calc(50%-72px))] lg:right-0 lg:aspect-auto lg:w-auto">
        <Image src={src} alt={alt} fill priority fetchPriority="high" sizes="(min-width: 1024px) 56vw, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover" style={{ objectPosition: position }} />
      </div>
    </section>
  );
}
