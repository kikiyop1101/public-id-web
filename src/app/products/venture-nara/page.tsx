import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import { site } from '@/lib/site'
import Button from '@/components/Button'
import Container from '@/components/Container'
import PhotoHero from '@/components/PhotoHero'
import PublicBuying from '@/components/PublicBuying'
import { ALL_ITEMS, FACTS, PRODUCTS, VENTURE_NARA_URL, vnOrderUrl, vnPrice, type VnGroup, type VnItem } from '@/data/venture-nara'

// 2026-12-10 대표 "A안으로 해주고 … 홈페이지에 게시" — 벤처나라 지정 홍보물 A안(공문 기록형)을 웹 쪽으로 옮긴 페이지.
// 2026-12-23 벤처나라에 32개 모델이 공개돼, 첫 화면을 '사는 길'로 바꾸고 모델마다 벤처나라 주문 화면과 등록가를 붙였다(주소·값 = src/data/venture-nara.ts).

export const metadata: Metadata = pageMeta({
  title: '벤처나라 바로 주문 — 노란발자국·바닥 표지·현수막 32종',
  description:
    '조달청 벤처나라에서 바로 주문하는 퍼블릭아이디 32개 모델. 노란발자국·안전놀이표지·금연구역 노면표지·이미지월·타이벡 현수막의 모델명과 규격, 벤처나라 등록가를 보고 모델마다 주문 화면으로 바로 갑니다.',
  path: '/products/venture-nara',
  markdown: true,
  images: [{ url: '/venture-nara/og.jpg', width: 1080, height: 1350, alt: '조달청 벤처나라제품으로 지정되었습니다 — 퍼블릭아이디' }],
})

const QUOTE_HREF = `/quote?items=${encodeURIComponent('[벤처나라 지정 상품]\n모델명·수량: ')}#apply`
/** 모델마다 그 이름과 규격이 채워진 견적 신청(2026-12-23) */
const PRODUCT_BY_MATERIAL: Record<string, string> = {
  노면표시재: '친환경 그래픽 노면표시재',
  직물시트: '친환경 그래픽 직물시트',
  타이벡: '친환경 홍보판촉물',
}
const modelQuote = (name: string, size: string, code: string) => {
  const group = PRODUCTS.flatMap((p) => p.groups).find((g) => g.items.some((i) => i.code === code))
  const product = group?.key === 'foot' ? '친환경 그래픽 노면표시재 · 노란발자국' : PRODUCT_BY_MATERIAL[group?.material ?? '']
  return `/quote?items=${encodeURIComponent(`[벤처나라 지정 상품 ${code}]\n${name} ${size}\n설치 장소·수량: `)}&product=${encodeURIComponent(product ?? '')}#apply`
}

const ORDER_HELP: [string, React.ReactNode][] = [
  ['로그인 안내창이 먼저 뜨면', '‘아니요’를 누르세요. 상품과 값이 바로 보입니다. 주문하기 단추는 기관 계정으로 로그인하면 켜집니다.'],
  ['휴대폰으로 보고 계시면', '벤처나라가 나라장터 앱 설치 안내로 넘어갑니다. 주문은 PC에서 여시고, 휴대폰에서는 ‘견적 받기’를 눌러 주세요.'],
  [
    '벤처나라에서 직접 찾으시려면',
    <>
      <a
        href={VENTURE_NARA_URL}
        target="_blank"
        rel="noopener noreferrer"
        className="font-semibold text-teal-700 underline underline-offset-4 hover:no-underline"
      >
        벤처나라 첫 화면
      </a>{' '}
      검색칸에 ‘퍼블릭아이디’를 넣으시면 32개 모델이 모두 나옵니다.
    </>,
  ],
]

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'CollectionPage',
  name: '조달청 벤처나라 지정 상품',
  url: `${site.url}/products/venture-nara`,
  description: `조달청 ${FACTS.round} 벤처나라제품으로 지정된 퍼블릭아이디 실사출력인쇄스티커 30종·현수막 2종.`,
  mainEntity: {
    '@type': 'ItemList',
    numberOfItems: ALL_ITEMS.length,
    itemListElement: ALL_ITEMS.map((it, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: `${it.name} ${it.size} (${it.code})`,
      url: vnOrderUrl(it.code),
    })),
  },
}

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '홈', item: site.url },
    { '@type': 'ListItem', position: 2, name: '제품', item: `${site.url}/products` },
    { '@type': 'ListItem', position: 3, name: '벤처나라 지정 상품', item: `${site.url}/products/venture-nara` },
  ],
}

function Thumb({ it, sizes }: { it: VnItem; sizes: string }) {
  const tone = it.dark ? 'bg-[#3a3a3a] border-[#3a3a3a]' : 'bg-white border-line-strong'
  return (
    <div className={`relative aspect-square overflow-hidden rounded-2xl border ${tone}`}>
      <Image
        src={it.img}
        alt={`${it.name} ${it.size}`}
        fill
        sizes={sizes}
        className={it.dark || it.photo ? 'object-cover' : 'object-contain p-[7%]'}
      />
    </div>
  )
}

/** 값 + 벤처나라 주문 화면 + 견적. 모델이 32개라 견적 미리 받기는 끈다(같은 /quote를 주소만 달리해 서른 번 받는다) */
function ModelBuy({ it }: { it: VnItem }) {
  const label = `${it.name} ${it.size}(${it.code})`
  return (
    <>
      <p className="mt-1.5 text-ink">
        <span className="num text-lg font-bold">{vnPrice(it.code)}</span>원
      </p>
      <p className="flex flex-wrap gap-x-4 text-[15px] font-semibold">
        <a
          href={vnOrderUrl(it.code)}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${label} 벤처나라에서 주문(새 창)`}
          className="inline-flex min-h-11 items-center text-teal-700 underline underline-offset-4 hover:no-underline"
        >
          벤처나라 주문
        </a>
        <Link
          href={modelQuote(it.name, it.size, it.code)}
          prefetch={false}
          aria-label={`${label} 견적 받기`}
          className="inline-flex min-h-11 items-center font-normal text-ink-soft underline-offset-4 hover:underline"
        >
          견적 받기
        </Link>
      </p>
    </>
  )
}

function Tile({ it }: { it: VnItem }) {
  return (
    <figure>
      <Thumb it={it} sizes="(max-width: 640px) 50vw, 270px" />
      <figcaption className="mt-3">
        <p className="font-bold text-ink">{it.name}</p>
        <p className="mt-0.5 text-sm text-ink-soft">
          {it.size} <span className="whitespace-nowrap text-teal-700">{it.code}</span>
        </p>
        <ModelBuy it={it} />
      </figcaption>
    </figure>
  )
}

function GroupHead({ g }: { g: VnGroup }) {
  return (
    <>
      <div id={g.key} className="scroll-mt-28 flex flex-wrap items-baseline gap-x-3 gap-y-1">
        <h3 className="text-xl font-extrabold tracking-tight text-ink sm:text-2xl">{g.title}</h3>
        <span className="text-sm text-ink-soft">
          {g.material} · {g.items.length}종
        </span>
      </div>
      <p className="mt-1 text-sm text-ink-soft">{g.note}</p>
    </>
  )
}

function Group({ g }: { g: VnGroup }) {
  if (g.matrix) {
    const { rows, cols } = g.matrix
    return (
      <div className="mt-14">
        <GroupHead g={g} />
        <div className="mt-6 grid grid-cols-3 gap-3 sm:grid-cols-[180px_repeat(3,1fr)] sm:gap-4">
          <div className="hidden sm:block" />
          {cols.map(([, cs]) => (
            <p key={cs} className="text-xs text-ink-soft sm:text-sm">
              {cs}
            </p>
          ))}
          {rows.map(([r, rn]) => (
            <div key={r} className="contents">
              <p className="col-span-3 mt-2 font-bold text-ink sm:col-span-1 sm:mt-0 sm:self-center">
                {rn}
                <span className="ml-2 text-sm font-normal text-teal-700 sm:ml-0 sm:block">PI-{r}</span>
              </p>
              {cols.map(([c, cs]) => (
                <a
                  key={c}
                  href={vnOrderUrl(`PI-${r}${c}`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${rn} ${cs}(PI-${r}${c}) 벤처나라에서 주문(새 창)`}
                  className="group block"
                >
                  <span className="relative block h-24 overflow-hidden rounded-xl border border-line-strong bg-white transition group-hover:border-teal-700 sm:h-32">
                    <Image
                      src={`/venture-nara/PI-${r}${c}.jpg`}
                      alt={`${rn} ${cs} PI-${r}${c}`}
                      fill
                      sizes="(max-width: 640px) 30vw, 300px"
                      className="object-contain p-[8%]"
                    />
                  </span>
                  <span className="mt-1.5 block text-[15px] text-ink">
                    <span className="num font-bold">{vnPrice(`PI-${r}${c}`)}</span>원
                  </span>
                </a>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">그림을 누르면 그 모델의 벤처나라 주문 화면이 열립니다.</p>
      </div>
    )
  }
  if (g.items.length === 1) {
    const it = g.items[0]
    return (
      <div className="mt-14 grid grid-cols-[120px_1fr] items-center gap-6 sm:grid-cols-[240px_1fr] sm:gap-8">
        <Thumb it={it} sizes="240px" />
        <div>
          <GroupHead g={g} />
          <p className="mt-3 text-sm text-ink-soft">
            {it.size} <span className="block whitespace-nowrap text-teal-700 sm:inline">{it.code}</span>
          </p>
          <ModelBuy it={it} />
        </div>
      </div>
    )
  }
  const cols = g.items.length === 2 ? 'grid-cols-2' : g.items.length === 3 ? 'grid-cols-2 sm:grid-cols-3' : 'grid-cols-2 sm:grid-cols-4'
  return (
    <div className="mt-14">
      <GroupHead g={g} />
      <div className={`mt-6 grid gap-x-4 gap-y-8 ${cols}`}>
        {g.items.map((it) => (
          <Tile key={it.code} it={it} />
        ))}
      </div>
    </div>
  )
}

export default function VentureNaraPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c') }}
      />
      <PhotoHero
        title={
          <>
            벤처나라에서
            <br />
            바로 주문하세요
          </>
        }
        description="노란발자국, 놀이 바닥 표지, 금연구역 표지, 타이벡 현수막까지 32개 모델이 조달청 벤처나라에 올라 있습니다. 모델을 고르시면 그 상품의 벤처나라 주문 화면이 열립니다."
        src="/work/cases/place-footprint.webp"
        alt="횡단보도 앞 보도에 붙인 노란발자국과 노란 정지선"
        position="50% 80%"
      >
        <Button href="#models">모델 고르고 주문하기</Button>
        <a href="#how" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
          주문 화면 여는 법
        </a>
      </PhotoHero>

      {/* 공지 원문 + 지정 사실 */}
      <section className="bg-paper">
        <Container className="grid gap-10 py-14 sm:py-20 lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-14">
          <figure className="rounded-2xl border border-line-strong bg-white p-3 shadow-sm sm:p-4">
            <div
              className="relative"
              style={{
                maskImage: 'linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)',
                WebkitMaskImage: 'linear-gradient(180deg,transparent 0,#000 14%,#000 86%,transparent 100%)',
              }}
            >
              <Image
                src="/venture-nara/notice-rows.jpg"
                alt="조달청 벤처나라제품 지정 상품 목록 12번 주식회사 퍼블릭아이디 — 실사출력인쇄스티커, 현수막"
                width={1600}
                height={647}
                sizes="(max-width: 1024px) 100vw, 680px"
                className="h-auto w-full"
              />
              <div aria-hidden className="absolute inset-x-0 top-[28.2%] h-[48.6%] rounded-lg border-[3px] border-teal-700" />
            </div>
            <figcaption className="mt-3 text-sm text-ink-soft">
              조달청 공지 「2026년 11월 벤처나라제품 지정 결과」 붙임 지정 상품 목록 12번
            </figcaption>
          </figure>
          <div>
            <h2 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">조달청 벤처나라제품으로 지정되었습니다</h2>
            <dl className="mt-6 grid grid-cols-2 gap-x-6">
              {[
                ['이번 지정', FACTS.total],
                ['퍼블릭아이디', FACTS.ours],
                ['지정기간', FACTS.period],
                ['상품 구분', FACTS.category],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line-input py-4">
                  <dt className="text-sm text-ink-soft">{k}</dt>
                  <dd className="mt-1 text-lg font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cloud">
        <Container className="py-16 sm:py-20">
          <PublicBuying wide />
        </Container>
      </section>

      {/* 지정된 32개 모델 */}
      <section id="models" className="scroll-mt-16 bg-white">
        <Container className="py-20 sm:py-28">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">모델 32개와 값</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
            조달청 물품식별번호를 받은 규격 완제품입니다. 값은 벤처나라 등록가(부가세 포함)이고, 부착 시공이 필요하면 시공비를 따로 안내합니다.
          </p>
          {/* 로그인 안내창·휴대폰 앱 안내에서 손님이 돌아서지 않게(2026-12-23 실제로 열어 보고 넣음) */}
          <dl id="how" className="scroll-mt-28 mt-8 grid gap-x-10 gap-y-5 rounded-2xl border border-line bg-cloud p-6 sm:p-7 md:grid-cols-3">
            {ORDER_HELP.map(([t, d]) => (
              <div key={t}>
                <dt className="font-bold text-ink">{t}</dt>
                <dd className="mt-1.5 text-[15px] leading-relaxed text-ink-soft">{d}</dd>
              </div>
            ))}
          </dl>
          <nav aria-label="모델 갈래" className="mt-7 flex flex-wrap gap-2">
            {PRODUCTS.flatMap((p) => p.groups).map((g) => (
              <a
                key={g.key}
                href={`#${g.key}`}
                className="inline-flex min-h-11 items-center rounded-full border border-line-input bg-white px-4 text-[15px] font-semibold text-ink transition hover:border-teal hover:text-teal-700"
              >
                {g.title}
              </a>
            ))}
          </nav>
          {PRODUCTS.map((p) => (
            <div key={p.key} className="mt-20 first-of-type:mt-14">
              <div className="grid gap-4 border-b border-line-input pb-6 lg:grid-cols-[1fr_1.3fr] lg:items-end lg:gap-10">
                <h3 className="text-2xl font-extrabold tracking-tight text-ink sm:text-3xl">
                  {p.name} {p.count}
                  <span className="mt-2 block text-base font-semibold tracking-normal text-teal-700">{p.split}</span>
                </h3>
                <p className="leading-relaxed text-ink-soft">{p.desc}</p>
              </div>
              {p.groups.map((g) => (
                <Group key={g.key} g={g} />
              ))}
            </div>
          ))}
        </Container>
      </section>

      {/* 문의 */}
      <section className="bg-navy text-white">
        <Container className="py-20 sm:py-24">
          <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">구매·견적 문의</h2>
          <p className="mt-4 max-w-xl text-white/75">
            규격을 바꾸거나 시공까지 맡기시려면 모델명과 수량, 붙일 자리를 알려 주세요. 두 상품 모두 직접생산확인을 받은 품목입니다.
          </p>
          <dl className="mt-10 grid gap-6 sm:grid-cols-3">
            <div>
              <dt className="text-sm text-white/60">전화</dt>
              <dd className="mt-1 text-xl font-bold">
                <a href={`tel:${site.tel}`} className="hover:text-teal-100">
                  {site.tel}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">메일</dt>
              <dd className="mt-1 text-xl font-bold">
                <a href={`mailto:${site.email}`} className="hover:text-teal-100">
                  {site.email}
                </a>
              </dd>
            </div>
            <div>
              <dt className="text-sm text-white/60">견적</dt>
              <dd className="mt-1 text-xl font-bold">
                <Link href={QUOTE_HREF} className="hover:text-teal-100">
                  온라인 견적 신청
                </Link>
              </dd>
            </div>
          </dl>
        </Container>
      </section>
    </>
  )
}
