import type { Metadata } from 'next'
import Image from 'next/image'
import Link from 'next/link'
import { pageMeta } from '@/lib/seo'
import { site } from '@/lib/site'
import PageHero from '@/components/PageHero'
import Container from '@/components/Container'
import PublicBuying from '@/components/PublicBuying'
import { ALL_ITEMS, FACTS, PRODUCTS, VENTURE_NARA_URL, type VnGroup, type VnItem } from '@/data/venture-nara'

// 2026-12-10 대표 "A안으로 해주고 … 홈페이지에 게시" — 벤처나라 지정 홍보물 A안(공문 기록형)을 웹 쪽으로 옮긴 페이지.
// 벤처나라 상품 등록이 끝나면 src/data/venture-nara.ts의 VENTURE_NARA_URL만 채우면 주문 버튼이 나타난다.

export const metadata: Metadata = pageMeta({
  title: '조달청 벤처나라 지정 상품 32종 — 실사출력인쇄스티커·현수막',
  description:
    '조달청 2026년 11월 벤처나라제품으로 지정된 퍼블릭아이디의 실사출력인쇄스티커 30종과 현수막 2종. 노란발자국·안전놀이표지·생활안전 노면표지·이미지월·타이벡 현수막의 모델명과 규격을 확인하세요.',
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

// 모델이 32개라 미리 받기는 끈다(같은 /quote를 주소만 달리해 서른 번 받는다)
function ModelQuote({ it, className }: { it: VnItem; className?: string }) {
  return (
    <Link
      href={modelQuote(it.name, it.size, it.code)}
      prefetch={false}
      aria-label={`${it.name} ${it.size}(${it.code}) 견적 받기`}
      className={`inline-flex min-h-11 items-center text-sm font-semibold text-teal-700 underline underline-offset-4 hover:no-underline ${className ?? ''}`}
    >
      이 모델 견적
    </Link>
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
        <ModelQuote it={it} />
      </figcaption>
    </figure>
  )
}

function GroupHead({ g }: { g: VnGroup }) {
  return (
    <>
      <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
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
                <Link
                  key={c}
                  href={modelQuote(rn, cs, `PI-${r}${c}`)}
                  prefetch={false}
                  aria-label={`${rn} ${cs}(PI-${r}${c}) 견적 받기`}
                  className="relative h-24 overflow-hidden rounded-xl border border-line-strong bg-white transition hover:border-teal-700 sm:h-32"
                >
                  <Image
                    src={`/venture-nara/PI-${r}${c}.jpg`}
                    alt={`${rn} ${cs} PI-${r}${c}`}
                    fill
                    sizes="(max-width: 640px) 30vw, 300px"
                    className="object-contain p-[8%]"
                  />
                </Link>
              ))}
            </div>
          ))}
        </div>
        <p className="mt-4 text-sm text-ink-soft">그림을 누르면 그 모델로 견적을 신청하실 수 있습니다.</p>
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
          <ModelQuote it={it} />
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
      <PageHero
        eyebrow={`${FACTS.round} 벤처창업기업제품 지정`}
        title={
          <>
            조달청 벤처나라제품으로
            <br />
            지정되었습니다
          </>
        }
        description="퍼블릭아이디의 실사출력인쇄스티커와 현수막, 2개 상품 32개 모델이 조달청 벤처나라제품 지정 명단에 올랐습니다."
      />

      {/* 공지 원문 + 지정 사실 */}
      <section className="bg-paper">
        <Container className="grid gap-10 py-20 sm:py-28 lg:grid-cols-[1.45fr_1fr] lg:items-center lg:gap-14">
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
            <dl className="grid grid-cols-2 gap-x-6 lg:grid-cols-1">
              {[
                ['이번 지정', FACTS.total],
                ['퍼블릭아이디', FACTS.ours],
                ['지정기간', `6년 (${FACTS.period})`],
                ['상품 구분', FACTS.category],
              ].map(([k, v]) => (
                <div key={k} className="border-t border-line-input py-4">
                  <dt className="text-sm text-ink-soft">{k}</dt>
                  <dd className="mt-1 text-lg font-bold text-ink">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="mt-6 flex flex-wrap gap-3">
              {VENTURE_NARA_URL ? (
                <>
                  <a
                    href={VENTURE_NARA_URL}
                    target="_blank"
                    rel="noopener"
                    className="bg-arch inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold text-white transition duration-300 hover:brightness-105"
                  >
                    벤처나라에서 바로 주문 ↗
                  </a>
                  <Link
                    href={QUOTE_HREF}
                    className="inline-flex h-12 items-center justify-center rounded-full border border-line-input bg-white/70 px-6 text-[15px] font-semibold text-ink transition hover:border-teal hover:text-teal-700"
                  >
                    견적 받기
                  </Link>
                </>
              ) : (
                <Link
                  href={QUOTE_HREF}
                  className="bg-arch inline-flex h-12 items-center justify-center rounded-full px-6 text-[15px] font-semibold text-white transition duration-300 hover:brightness-105"
                >
                  지정 모델로 견적 받기
                </Link>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="border-t border-line bg-cloud">
        <Container className="py-16 sm:py-20">
          <PublicBuying wide />
        </Container>
      </section>

      {/* 지정된 32개 모델 */}
      <section className="bg-white">
        <Container className="py-20 sm:py-28">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">지정된 32개 모델</h2>
          <p className="mt-4 max-w-2xl leading-relaxed text-ink-soft">
            조달청 물품식별번호를 받은 규격 완제품입니다. 모델명과 규격 그대로 주문할 수 있습니다.
          </p>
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
            모델명과 수량을 알려 주시면 견적을 보내 드립니다. 두 상품 모두 직접생산확인을 받은 품목입니다.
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
