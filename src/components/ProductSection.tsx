import Image from 'next/image'
import Link from '@/components/Link'
import type { Product } from '@/lib/products'
import { placesOf } from '@/lib/credibility'
import type { ProductMedia } from '@/lib/product-media'
import BeforeAfter from '@/components/BeforeAfter'
import ProductGallery from '@/components/ProductGallery'
import LazyVideo from '@/components/LazyVideo'

// 공공기관용 — 이 제품의 벤처나라 모델이 모인 자리(/products/venture-nara 의 #갈래)
const VENTURE_GROUP: Partial<Record<string, string>> = { roadmark: 'play', footprint: 'foot', fabric: 'wall', promo: 'tyvek' }

// 제품 한 섹션: 현장 대표 사진 + 설명 + (접어 둔) 단면 구조 + 사례 갤러리.
// 2026-12-23 — 흰 도식 영상이 맨 앞을 차지하던 자리에 실제 시공 사진을 세우고, 도식은 '단면 구조 보기'로 옮겼다.
export default function ProductSection({
  product,
  media,
  index,
}: {
  product: Product
  media: ProductMedia
  index: number
}) {
  const reversed = index % 2 === 1
  const { main, gallery } = media
  const places = placesOf(product.id)

  return (
    <section id={product.id} className="border-line scroll-mt-32 border-b">
      <div className="mx-auto max-w-[1200px] px-5 py-16 sm:px-8 sm:py-24">
        <div className="grid items-center gap-8 lg:grid-cols-12 lg:gap-12">
          <div className={`lg:col-span-7 ${reversed ? 'lg:order-2' : ''}`}>
            {product.id === 'bollard' ? (
              // 노란볼라드는 '있던 볼라드에 입힌다'가 핵심이라 전후 비교를 대표로 놓는다
              <BeforeAfter
                before="/work/cases/ba-bollard-before.webp"
                after="/work/cases/ba-bollard-after.webp"
                alt="초등학교 정문 앞 볼라드"
                sizes="(min-width: 1024px) 660px, (min-resolution: 2.5dppx) 70vw, 100vw"
                className="aspect-[3/2]"
              />
            ) : (
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-cloud">
                <Image
                  src={product.hero.src}
                  alt={`${product.name} — ${product.hero.alt}`}
                  fill
                  sizes="(min-width: 1024px) 660px, (min-resolution: 2.5dppx) 70vw, 100vw"
                  className="object-cover"
                />
              </div>
            )}
          </div>

          <div className={`lg:col-span-5 ${reversed ? 'lg:order-1' : ''}`}>
            <h2 className="text-ink text-[28px] font-extrabold leading-[1.25] tracking-tight sm:text-4xl">
              {product.name}
            </h2>
            <p className="text-ink-soft mt-4 text-[17px] leading-relaxed">{product.summary}</p>
            <ul className="border-line divide-line mt-6 divide-y border-y">
              {product.points.map((point) => (
                <li key={point.text} className={`text-ink py-2.5 text-[15px] ${point.strong ? 'font-bold' : ''}`}>
                  {point.text}
                </li>
              ))}
            </ul>
            {product.basePrice && (
              <p className="text-ink mt-5 text-[15px] font-semibold leading-relaxed">{product.basePrice}</p>
            )}
            {/* 다음 행동 — GNB가 /products#<id>로 바로 내려주므로 섹션마다 견적으로 잇는다(2026-09-27 동선 점검).
                2026-12-04 정리: 보조 '문의하기'는 뺐다 — 일반 문의는 머리 메뉴 '상담·견적'과 페이지 끝이 맡는다. */}
            <Link
              href={`/quote?items=${encodeURIComponent(`[${product.name}]\n설치 장소·규격·수량: `)}&product=${encodeURIComponent(product.name)}#apply`}
              className="bg-teal-700 hover:bg-teal mt-6 inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold text-white transition"
            >
              이 제품 견적 받기
            </Link>
            {VENTURE_GROUP[product.id] && (
              <Link
                href={`/products/venture-nara#${VENTURE_GROUP[product.id]}`}
                className="link-underline mt-6 ml-5 inline-flex min-h-11 items-center align-top font-semibold text-teal-700"
              >
                벤처나라로 주문
              </Link>
            )}
          </div>
        </div>

        {main && (
          <details className="group/cut border-line mt-10 border-y">
            <summary className="text-ink hover:text-teal-700 flex min-h-14 cursor-pointer list-none items-center justify-between gap-4 text-[17px] font-semibold [&::-webkit-details-marker]:hidden">
              단면 구조 보기
              <svg aria-hidden viewBox="0 0 24 24" className="h-5 w-5 shrink-0 transition-transform duration-300 group-open/cut:rotate-180" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="m6 9 6 6 6-6" />
              </svg>
            </summary>
            {/* 구조 도식은 잘리면 안 되므로 16:9 + contain */}
            <div className="border-line relative mx-auto mb-8 mt-2 aspect-video w-full max-w-3xl overflow-hidden rounded-2xl border bg-white">
              {main.kind === 'video' ? (
                <LazyVideo
                  sources={[
                    ...(main.webm ? [{ src: main.webm, type: 'video/webm' }] : []),
                    ...(main.mp4 ? [{ src: main.mp4, type: 'video/mp4' }] : []),
                  ]}
                  poster={main.poster ?? main.fallbackImage}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Image
                  src={main.src}
                  alt={`${product.name} 단면 구조`}
                  width={800}
                  height={450}
                  sizes="(min-width: 768px) 768px, 100vw"
                  unoptimized={main.src.toLowerCase().endsWith('.gif')}
                  className="h-full w-full object-contain"
                />
              )}
              {/* 구조분석 자료 보호 — 우클릭이 이미지가 아닌 이 레이어에 닿게 해 저장 메뉴를 차단 */}
              <div aria-hidden className="absolute inset-0" />
            </div>
          </details>
        )}

        <ProductGallery cases={product.cases} items={gallery} productName={product.name} />

        {places.length > 0 && (
          <div className="mt-8 flex flex-wrap items-center gap-x-5 text-[15px]">
            <p className="text-ink w-full font-semibold sm:w-auto">이 제품을 붙인 현장</p>
            {places.map((p) => (
              <Link key={p.id} href={`/credibility#${p.id}`} className="inline-flex min-h-11 items-center font-semibold text-teal-700 underline decoration-teal-700/30 underline-offset-4 transition hover:decoration-teal-700">
                {p.label}
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
