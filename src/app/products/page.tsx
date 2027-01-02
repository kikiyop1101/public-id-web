import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Link from '@/components/Link'
import { PRODUCTS } from '@/lib/products'
import { getProductMedia } from '@/lib/product-media'
import Container from '@/components/Container'
import ProductTabs from '@/components/ProductTabs'
import ProductSection from '@/components/ProductSection'
import FaqBlock, { type FaqItem } from '@/components/FaqBlock'
import Image from 'next/image'
import ProposalLink, { ProposalConsult } from '@/components/ProposalLink'
import { CONTENT_PROPOSALS } from '@/lib/content-proposals'
import { FREE_SHIPPING_FROM } from '@/lib/pay-products'
import { site } from '@/lib/site'
import { smartstoreUrl, STICKER_FACT, STICKER_PRICE, STICKER_SIZE, STICKERS } from '@/lib/store-stickers'

// 제품 FAQ (2026-09-08 AEO 감사) — 답변엔진이 "가격·설치·차이" 질문에 우리 페이지를 인용하도록.
// 사실 정본 = src/lib/assistant-knowledge.ts(기준가·시공 조건·인증). 협력·제조 기관은 일반화, 가격은 "기준가".
const PRODUCT_FAQ: FaqItem[] = [
  {
    q: '친환경 그래픽 노면표시재는 페인트 도색과 무엇이 다른가요?',
    a: '도료를 칠하는 방식이 아니라, 친환경 라텍스 잉크로 인쇄한 알루미늄 박판을 이형지를 떼고 노면에 붙이는 점착식 스티커입니다(관련 특허받은 제품). 시공이 빠르고, 철거 후 바닥에 끈적임이 남지 않으며, 미끄럼저항 72BPN(FITI)·R10(독일 MPI)으로 서울시 보도포장 기준 평지(40)·완경사(45) 구간을 충족합니다. 인쇄 잉크는 GREENGUARD GOLD(UL 2818) 인증 친환경 라텍스입니다.',
  },
  {
    q: '노면표시재 가격은 얼마인가요?',
    a: '친환경 그래픽 노면표시재는 기준가 132,000원/㎡, 친환경 그래픽 직물시트는 88,000원/㎡입니다. 노란발자국은 전면형 600,000원부터, 우측면형 400,000원부터, 아이타존(승하차 안전구역)은 1,500,000원부터입니다. 모두 부가세 포함입니다. 수량·규격·현장 조건에 따라 달라지므로 정확한 금액은 맞춤 견적으로 안내해 드립니다.',
  },
  {
    q: '문구 스티커를 한 장만 살 수도 있나요?',
    a: `네. ${STICKERS.map((s) => s.name).join('·')} 같은 문구 스티커는 견적 없이 네이버 스마트스토어와 쿠팡에서 한 장부터 주문하실 수 있습니다. ${STICKER_FACT}합니다.`,
  },
  {
    q: '노란발자국은 어디에 설치하는 표시인가요?',
    a: '차도가 아니라 인도(보도) 위, 횡단보도 앞 대기 공간에 붙이는 어린이 보행안전 표시입니다. 아이들이 발자국 위에 서서 신호를 기다리도록 유도해 차도 진입을 막습니다. 상표등록(제40-1257164호) 제품이며, 어린이보호구역·통학로·유치원 앞에 주로 설치됩니다.',
  },
  {
    q: '직접 부착할 수 있나요? 시공 조건은 무엇인가요?',
    a: '기본 4단계(위치 선정 → 부착면 청소 → 이형지를 떼고 부착 → 고무망치로 가장자리부터 두드려 밀착)로 셀프 부착이 가능합니다. 노면이 완전히 마르고 대기·노면 온도가 10℃ 이상이어야 하며, 아스팔트·콘크리트·보도블록에 붙습니다(흙·자갈·탄성포장 불가). 공용도로는 인허가가 필요하고, 혹한기·대면적·차도 시공은 전문 시공팀이 실측부터 진행합니다.',
  },
  {
    q: '시공 후 얼마나 오래 가나요? 관리도 해 주나요?',
    a: '보행은 압착 직후 가능하고 차량 통행은 24~48시간 후를 권장합니다. 내구성은 현장 조건에 따라 6개월에서 1년 이상이며, 안전시설관리 구독을 이용하면 시공 후 1년 동안 정기 점검·보수까지 책임지고 관리합니다. 설치 위치와 관리 이력은 안전관리 지도에서 확인할 수 있습니다.',
  },
  {
    q: '공공기관·학교도 구매할 수 있나요?',
    a: '네. 노란발자국·바닥 표지·현수막 32개 모델은 조달청 벤처나라에서 바로 주문하실 수 있고, 추정가격 2천만 원 이하는 1인 견적 수의계약으로, 사회적경제 상품은 가치장터에서도 구매하실 수 있습니다. 퍼블릭아이디는 인증 사회적기업(제2020-227호)으로 「사회적기업 육성법」 제12조에 따른 공공기관 우선구매 대상이며, 주력 3종(노면표시재·직물시트·홍보판촉물) 모두 직접생산확인을 보유하고 있습니다. 지자체·교육청·공공기관 납품과 시공 실적은 실적 페이지에서 확인하실 수 있습니다.',
  },
]

// 골라서 출력하는 두 갈래 — 그림은 각 컬렉션에 실린 실제 작품·지도(public/archive)
const LINEUP = [
  {
    href: '/products/art-fabric',
    name: '명화 컬렉션',
    desc: '반 고흐·모네·클림트와 한국 민화까지, 저작권이 풀린 명화 132점.',
    cta: '작품 고르기',
    imgs: [
      { src: '/archive/art/436535.jpg', w: 520, h: 414, alt: '반 고흐의 사이프러스가 있는 밀밭' },
      { src: '/archive/art/61379.jpg', w: 420, h: 516, alt: '모네의 양산을 든 여인' },
      { src: '/archive/art/74796.jpg', w: 520, h: 417, alt: '모네의 수련 연못과 다리' },
    ],
  },
  {
    href: '/products/map-banner',
    name: '국내외 지도 컬렉션',
    desc: '대한민국 전도와 시군 행정지도, 세계지도와 대동여지도까지.',
    cta: '지도 고르기',
    imgs: [
      { src: '/archive/maps/ngii-kmap120-ko.jpg', w: 458, h: 640, alt: '대한민국 전도' },
      { src: '/archive/maps/ne2-world-shaded.jpg', w: 520, h: 420, alt: '음영을 넣은 세계지도' },
      { src: '/archive/maps/nmk-daedong-1.jpg', w: 446, h: 640, alt: '대동여지도 표지' },
    ],
  },
]

export const metadata: Metadata = pageMeta({
  title: '제품 5종 — 친환경 노면표시재·노란발자국 외',
  description:
    '학교 앞 노면표시와 어린이보호구역 볼라드, 벽면 그래픽까지. 부착식 노면표시재(기준가 132,000원/㎡)·노란발자국·직물시트(88,000원/㎡)·노란볼라드·홍보판촉물을 현장 사진과 기준가로 보여 드립니다.',
  path: '/products',
  markdown: true,
  images: [{ url: '/og/products.jpg', alt: '학교 앞 횡단보도 앞 보도에 붙인 노란발자국과 노란 띠' }],
})

// 공개 기준가(부가세 포함, 정본=assistant-knowledge.ts) — 있는 제품만 Offer 기재
const BASE_PRICES: Partial<Record<string, string>> = {
  roadmark: '132000',
  fabric: '88000',
}

// 노란발자국은 ㎡ 단가가 아니라 형태별 "부터" 기준가(위 FAQ: 우측면형 400,000원부터 · 전면형 600,000원부터)
const FROM_PRICES: Partial<Record<string, { lowPrice: string; offerCount: number }>> = {
  footprint: { lowPrice: '400000', offerCount: 2 },
}

// 붙일 자리로 고르는 입구(2026-12-23). 사진은 세로 3:4로 미리 잘라 둔 -tall 판(2026-12-31, 화면에서 잘라 쓰니 휴대폰이 안 보이는 부분까지 받았다) — 제품 이름을 몰라도 장소 사진으로 들어간다
const PLACES = [
  { img: 'place-footprint', place: '학교 앞 보도', to: '노란발자국', href: '#footprint' },
  { img: 'place-curb', place: '주차장과 연석', to: '노면표시재', href: '#roadmark' },
  { img: 'place-office', place: '역·청사의 벽과 기둥', to: '직물시트', href: '#fabric' },
  { img: 'place-trail', place: '공원과 산책길', to: '콘텐츠 제안서', href: '#contents' },
  { img: 'place-festival', place: '축제와 행사장', to: '축제·행사 안내', href: '/festival' },
]

const COUPANG = site.stores.find((s) => s.label === '쿠팡')

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name: '퍼블릭아이디 친환경 제품군',
  itemListElement: PRODUCTS.map((p, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    item: {
      // 공개 기준가가 없는 품목(노란볼라드·홍보판촉물 — 맞춤 견적)은 Service로 낸다.
      // Product는 offers·review·aggregateRating 중 하나가 필수라 값 없는 Product는 검색엔진에서 오류 항목이 된다(2026-11-04 task H5).
      '@type': BASE_PRICES[p.id] || FROM_PRICES[p.id] ? 'Product' : 'Service',
      name: p.name,
      description: p.summary,
      url: `https://www.public-id.co.kr${p.anchor}`,
      image: `https://www.public-id.co.kr${p.hero.src}`,
      brand: { '@type': 'Brand', name: '퍼블릭아이디' },
      ...(BASE_PRICES[p.id]
        ? {
            offers: {
              '@type': 'Offer',
              url: 'https://www.public-id.co.kr/quote',
              priceCurrency: 'KRW',
              price: BASE_PRICES[p.id],
              priceSpecification: {
                '@type': 'UnitPriceSpecification',
                price: BASE_PRICES[p.id],
                priceCurrency: 'KRW',
                unitText: '㎡',
              },
              availability: 'https://schema.org/InStock',
              seller: { '@id': 'https://www.public-id.co.kr/#organization' },
            },
          }
        : FROM_PRICES[p.id]
          ? {
              offers: {
                '@type': 'AggregateOffer',
                url: 'https://www.public-id.co.kr/quote',
                priceCurrency: 'KRW',
                lowPrice: FROM_PRICES[p.id]!.lowPrice,
                offerCount: FROM_PRICES[p.id]!.offerCount,
                availability: 'https://schema.org/InStock',
                seller: { '@id': 'https://www.public-id.co.kr/#organization' },
              },
            }
          : {}),
    },
  })),
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.public-id.co.kr' },
    { '@type': 'ListItem', position: 2, name: '제품', item: 'https://www.public-id.co.kr/products' },
  ],
}

export default function ProductsPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />
      {/* 첫 화면 — 제목 아래에서 바로 '붙일 자리'를 고른다 */}
      <section>
        <Container className="pb-12 pt-12 sm:pb-16 sm:pt-16">
          <div className="grid gap-x-10 gap-y-5 lg:grid-cols-12 lg:items-end">
            <h1 className="text-[40px] font-extrabold leading-[1.14] tracking-tight text-ink sm:text-5xl lg:col-span-7 lg:text-[58px]">
              친환경 소재로 만드는
              <br />
              다섯 가지 제품
            </h1>
            <p className="max-w-xl text-lg leading-relaxed text-ink-soft lg:col-span-5 lg:pb-2">
              관련 특허받은 부착식 노면표시재부터 직물시트와 홍보판촉물까지, 현장 사진과 기준가를 그대로 보여 드립니다. 붙일 자리를 고르시면 맞는 제품으로 갑니다.
            </p>
          </div>
          <ul className="-mx-5 mt-9 flex snap-x scroll-px-5 gap-3 overflow-x-auto px-5 pb-2 sm:-mx-8 sm:scroll-px-8 sm:px-8 lg:mx-0 lg:mt-12 lg:grid lg:grid-cols-5 lg:gap-4 lg:overflow-visible lg:px-0">
            {PLACES.map((p, i) => (
              <li key={p.place} className="w-[44vw] shrink-0 snap-start sm:w-[30vw] lg:w-auto">
                <Link href={p.href} className="group block">
                  <span className="relative block aspect-[3/4] overflow-hidden rounded-xl bg-cloud">
                    <Image
                      src={`/work/cases/${p.img}-tall.webp`}
                      alt={`${p.place}에 붙인 시공 사진`}
                      fill
                      priority={i < 2}
                      fetchPriority={i < 2 ? 'high' : 'auto'}
                      sizes="(min-width: 1024px) 215px, (min-width: 640px) 30vw, (min-resolution: 2.5dppx) 31vw, 44vw"
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.04]"
                    />
                  </span>
                  <span className="mt-3.5 block text-[17px] font-bold leading-snug text-ink">{p.place}</span>
                  <span className="mt-1 block text-[15px] font-semibold text-teal-700 underline-offset-4 group-hover:underline">{p.to}</span>
                </Link>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 공공기관이 사는 길 한 줄(2026-12-23) — 벤처나라 32개 모델 공개에 맞춰, 아래쪽 카드 속에 있던 것을 제품 앞으로 올렸다 */}
      <section aria-labelledby="buy-public" className="border-y border-line bg-white">
        <Container className="grid gap-x-12 gap-y-6 py-10 sm:py-12 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-7">
            <h2 id="buy-public" className="text-2xl font-extrabold tracking-tight text-ink sm:text-[28px]">
              공공기관은 벤처나라에서 바로 주문하세요
            </h2>
            <p className="mt-2.5 max-w-xl leading-relaxed text-ink-soft">
              노란발자국, 놀이 바닥 표지, 금연구역 표지, 이미지월, 현수막 32개 모델이 조달청 벤처나라에 올라 있습니다. 수의계약과 가치장터로도 구매하실 수 있습니다.
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-x-6 gap-y-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/products/venture-nara#models"
              className="inline-flex h-12 items-center justify-center rounded-full bg-teal-700 px-6 text-[15px] font-semibold text-white transition hover:bg-teal"
            >
              모델 고르고 주문하기
            </Link>
            <Link href="/quote#public-buying" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
              다른 구매 방법
            </Link>
          </div>
        </Container>
      </section>

      {/* 한 장부터 사는 문구 스티커(2026-12-23) — 두 가게에서 실제로 가장 많이 팔리는 것인데 이 쪽에는 ㎡ 값과 견적 길만 있었다 */}
      <section id="stickers" aria-labelledby="stickers-title" className="scroll-mt-24">
        <Container className="grid gap-x-12 gap-y-9 py-16 sm:py-20 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 id="stickers-title" className="text-3xl font-extrabold leading-[1.2] tracking-tight text-ink sm:text-4xl">
              한 장부터 사는
              <br />
              문구 스티커
            </h2>
            <p className="mt-4 max-w-md leading-relaxed text-ink-soft">
              {STICKER_SIZE} 한 장에 <strong className="font-bold text-ink">{STICKER_PRICE.toLocaleString('ko-KR')}원</strong>(부가세 포함)입니다. 견적 없이 스토어에서 바로 주문하시면 5영업일 안에
              택배로 보내고, {FREE_SHIPPING_FROM.toLocaleString('ko-KR')}원부터는 배송비가 없습니다.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href={smartstoreUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center justify-center rounded-full bg-teal-700 px-6 text-[15px] font-semibold text-white transition hover:bg-teal"
              >
                스마트스토어에서 모두 보기
              </a>
              <a href={COUPANG?.href} target="_blank" rel="noopener noreferrer" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
                쿠팡에서 사기
              </a>
            </div>
          </div>
          <ul className="grid gap-x-6 gap-y-6 sm:grid-cols-2 lg:col-span-8">
            {STICKERS.map((s) => (
              <li key={s.no}>
                <a href={smartstoreUrl(s.no)} target="_blank" rel="noopener noreferrer" className="group block">
                  <span className="block overflow-hidden rounded-[3px] shadow-[0_1px_2px_rgba(15,31,45,.18),0_8px_18px_-8px_rgba(15,31,45,.28)] transition duration-300 ease-out group-hover:-translate-y-0.5">
                    <Image src={`/products/stickers/${s.img}.webp`} alt={`${s.name} 바닥 스티커 도안`} width={900} height={150} sizes="(min-width: 1024px) 370px, (min-width: 640px) 46vw, 92vw" className="block w-full" />
                  </span>
                  <span className="mt-2.5 flex flex-wrap items-baseline gap-x-2.5 text-[15px]">
                    <span className="font-bold text-ink underline-offset-4 group-hover:underline">{s.name}</span>
                    <span className="text-ink-soft">{s.place}</span>
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <ProductTabs />

      {PRODUCTS.map((product, index) => (
        <ProductSection
          key={product.id}
          product={product}
          media={getProductMedia(product.folder)}
          index={index}
        />
      ))}

      {/* 골라서 출력 — 명화·지도(2026-08-25 신설) / 3D 디오라마(11-26) / 벤처나라 지정(12-10).
          2026-12-23: 글자뿐이던 카드 넷을 작품·지도·동네 그림으로 바꾸고 한 구역으로 모았다 */}
      <section className="bg-white">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-28">
          <h2 className="text-ink text-3xl font-extrabold leading-[1.2] tracking-tight sm:text-4xl">골라서 출력하는 라인업</h2>
          <p className="text-ink-soft mt-4 max-w-2xl text-lg leading-relaxed">
            작품이나 지역을 고르시면 친환경 직물시트나 타이벡 현수막에 폭 1,200mm로 출력해 드립니다.
          </p>
          <div className="mt-10 grid gap-x-10 gap-y-12 lg:grid-cols-2">
            {LINEUP.map((l) => (
              <Link key={l.href} href={l.href} className="group block">
                <span className="flex h-[190px] gap-2 overflow-hidden rounded-xl sm:h-[280px] sm:gap-3">
                  {l.imgs.map((im) => (
                    <span key={im.src} className="relative block h-full min-w-0 overflow-hidden" style={{ flex: `${im.w / im.h} 1 0` }}>
                      <Image src={im.src} alt={im.alt} fill sizes="(min-width: 1024px) 300px, 45vw" className="scale-[1.08] object-cover transition duration-700 ease-out group-hover:scale-[1.12]" />
                    </span>
                  ))}
                </span>
                <h3 className="text-ink mt-5 text-xl font-bold">{l.name}</h3>
                <p className="text-ink-soft mt-1.5 leading-relaxed">{l.desc}</p>
                <span className="mt-2 inline-flex min-h-8 items-center font-semibold text-teal-700 underline-offset-4 group-hover:underline">{l.cta}</span>
              </Link>
            ))}
          </div>

          <div className="border-line mt-16 grid gap-8 border-t pt-12 lg:grid-cols-12 lg:items-center lg:gap-12">
            <a href="/diorama" className="group relative block aspect-[1200/630] overflow-hidden rounded-xl bg-cloud lg:col-span-7">
              <Image src="/diorama-3d/og.jpg" alt="노면표시재와 직물시트 품목이 실제 크기로 놓인 3D 동네" fill sizes="(min-width: 1024px) 660px, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]" />
            </a>
            <div className="lg:col-span-5">
              <h3 className="text-ink text-2xl font-extrabold leading-snug tracking-tight">
                판매 품목 74가지를 놓아 본
                <br />
                3D 동네
              </h3>
              <p className="text-ink-soft mt-3 leading-relaxed">
                노면표시재와 직물시트가 학교 앞·주차장·골목에 실제 크기로 놓여 있습니다. 돌려 보고 눌러 보세요.
              </p>
              <a href="/diorama" className="link-underline mt-3 inline-flex min-h-11 items-center font-semibold text-teal-700">
                3D 동네 열기
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* 콘텐츠별 제안서 C00~C07 내려받기 — 2026-12-02 대표 "만든것들을 다운받을 수 있도록 우리 홈페이지에 맞는 페이지에 넣어주고" */}
      <section id="contents" className="scroll-mt-24 border-t border-line bg-cloud/60">
        <div className="mx-auto max-w-[1200px] px-5 py-20 sm:px-8 sm:py-24">
          <h2 className="text-ink text-2xl font-extrabold tracking-tight sm:text-3xl">
            필요한 콘텐츠만 골라 제안서를 내려받으세요
          </h2>
          <p className="text-ink-soft mt-3 max-w-2xl leading-relaxed">
            학교 앞·놀이·골목·공원·행사 공간·건물 안·트릭아트 — 판매 중인 제품을 일곱 가지 콘텐츠로
            나눴습니다. 맨 앞 안내서에 콘텐츠별 기준가와 예산 예시가 있고, 가용 예산을 알려 주시면
            콘텐츠를 배분한 맞춤안으로 다시 제안드립니다.
          </p>
          <ul className="mt-10 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
            {CONTENT_PROPOSALS.map((c, i) => (
              <li
                key={c.code}
                className={`flex flex-col overflow-hidden rounded-2xl border bg-white ${i === 0 ? 'border-teal ring-1 ring-teal' : 'border-line'}`}
              >
                <ProposalLink
                  kind="download"
                  code={c.code}
                  title={c.title}
                  href={c.file}
                  downloadName={c.name}
                  className="group block bg-[#e9eeef] p-3 sm:p-4"
                  ariaLabel={`${c.code} ${c.title} 제안서 PDF 내려받기`}
                >
                  <Image
                    src={c.thumb}
                    alt={`${c.code} ${c.title} 제안서 표지`}
                    width={480}
                    height={679}
                    sizes="(min-width: 1024px) 260px, 45vw"
                    className="mx-auto w-full rounded-md shadow-sm transition duration-300"
                  />
                </ProposalLink>
                <div className="flex flex-1 flex-col p-4 sm:p-5">
                  <span
                    className="font-display inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-xs font-extrabold"
                    style={{ background: c.color, color: c.ink }}
                  >
                    {c.code}
                  </span>
                  <p className="text-ink mt-2 text-base font-bold sm:text-lg">{c.title}</p>
                  <p className="text-ink-soft mt-1 text-[13px] leading-relaxed sm:text-sm">{c.desc}</p>
                  <ProposalLink
                    kind="download"
                    code={c.code}
                  title={c.title}
                    href={c.file}
                    downloadName={c.name}
                    className="mt-auto flex flex-col items-start gap-0.5 pt-4 text-sm font-semibold text-teal-700 hover:text-teal sm:flex-row sm:items-center sm:justify-between sm:gap-2"
                  >
                    <span className="whitespace-nowrap">PDF 내려받기</span>
                    <span className="text-ink-soft whitespace-nowrap text-xs font-normal">
                      {c.pages}쪽 · {c.mb.toFixed(1)}MB
                    </span>
                  </ProposalLink>
                </div>
              </li>
            ))}
          </ul>
          {/* 2026-12-04 정리: 카드마다 있던 '이 제안서로 상담 요청'(8개)을 격자 아래 하나로 */}
          <ProposalConsult className="mt-8 inline-flex min-h-11 items-center justify-center rounded-full bg-teal-700 px-6 py-2 text-center text-sm font-semibold text-white transition hover:bg-teal" />
          <p className="text-ink-soft mt-6 text-xs leading-relaxed">
            제안서의 금액은 부가세 포함 기준가이며, 정확한 견적은 현장·수량에 맞춰 안내드립니다. 표지의
            로고 칸은 받으시는 기업·기관 로고를 넣는 자리입니다.
          </p>
        </div>
      </section>

      <FaqBlock
        title="제품에 대해 자주 묻는 질문"
        intro="가격·설치 조건·차이점처럼 문의 전에 가장 많이 확인하시는 내용을 모았습니다."
        items={PRODUCT_FAQ}
        className="bg-white border-t border-line"
      />

      {/* 견적·구독으로 잇는 최종 CTA */}
      <section className="bg-cloud">
        <div className="mx-auto flex max-w-[1200px] flex-col gap-7 px-5 py-20 sm:px-8 lg:flex-row lg:items-end lg:justify-between">
          <div>
            <h2 className="text-ink text-3xl font-extrabold leading-[1.25] tracking-tight sm:text-4xl">우리 공간에는 얼마나 들까요?</h2>
            <p className="text-ink-soft mt-4 max-w-xl text-lg leading-relaxed">
              설치 장소·규격·수량을 알려주시면 맞춤 견적으로 회신드립니다. 시공 후 관리까지 원하시면 구독을 함께 살펴보세요.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              href="/quote"
              className="bg-arch inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold text-white transition duration-300 hover:brightness-105"
            >
              맞춤 견적 받기
            </Link>
            <Link
              href="/subscribe"
              className="hover:bg-teal inline-flex h-12 items-center justify-center rounded-full bg-navy px-6 text-[15px] font-semibold text-white transition"
            >
              구독 알아보기
            </Link>
          </div>
        </div>
      </section>
    </>
  )
}
