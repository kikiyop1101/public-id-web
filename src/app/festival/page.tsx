import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Image from 'next/image'
import Link from '@/components/Link'
import Button from '@/components/Button'
import Container from '@/components/Container'
import LeadForm from '@/components/LeadForm'
import PhotoHero from '@/components/PhotoHero'
import { FESTIVAL_PROCESS as PROCESS, FESTIVAL_PRODUCTS as PRODUCTS } from '@/lib/festival'

// 축제·전시·행사 제안형 랜딩 (2026-08-27 대표 지시)
// - 퍼블릭아이디 단독 제안 페이지(08-27 대표 재확정 — 콜라보 표기·외부 사진 제거, 자사 자산만).
// - 4대 주축 전부: 노면표시재 · 직물시트 · 친환경 현수막 · 홍보판촉물.
// - store.public-id.co.kr 루트가 이 페이지로 rewrite된다(proxy.ts). 정본 주소는 www/festival.
// - 사진은 전부 자사 시공·제작 실사(/work/cases/*)만 쓴다(2026-12-23 AI 연출 그림을 뺐다). 타이벡 현수막은 실내 용도로만 적는다.

export const metadata: Metadata = pageMeta({
  title: '축제·행사 공간 브랜딩 — 바닥·벽 그래픽',
  description:
    '축제·전시·행사장의 바닥과 벽을 붙였다 떼는 친환경 그래픽으로 홍보 공간으로 바꿉니다. 노면표시재(기준가 132,000원/㎡)·직물시트(88,000원/㎡)·타이벡 현수막·홍보판촉물의 디자인부터 부착 시공·철거까지 한 번에 진행합니다.',
  path: '/festival',
  markdown: true,
  ogDescription:
    '행사장 바닥·벽·배너·굿즈까지 친환경 소재 4종으로. 행사가 끝나면 끈적임 없이 철거됩니다.',
  images: [{ url: '/og/festival.jpg', alt: '축제 공연장 바닥에 붙인 골목공연 안내 포스터' }],
})

const breadcrumbJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: [
    { '@type': 'ListItem', position: 1, name: '홈', item: 'https://www.public-id.co.kr' },
    {
      '@type': 'ListItem',
      position: 2,
      name: '축제·행사',
      item: 'https://www.public-id.co.kr/festival',
    },
  ],
}

// 행사 적용 장면 6종 — 전부 자사 시공 실사(2026-12-23 고해상 사진으로 교체). 폭은 줄마다 7:5 · 5:7 · 6:6
const SCENES = [
  {
    src: '/work/cases/place-playfloor.webp',
    span: 'lg:col-span-7',
    title: '광장 바닥 놀이터',
    desc: '사방치기와 멀리뛰기로 가족 관람객이 발걸음을 멈춥니다.',
  },
  {
    src: '/work/cases/place-alley.webp',
    span: 'lg:col-span-5',
    title: '골목 공연 자리',
    desc: '무대가 없어도 바닥 포스터 한 장이 여기서 공연한다고 알려 줍니다.',
  },
  {
    src: '/work/cases/place-garden.webp',
    span: 'lg:col-span-5',
    title: '관람 동선 안내',
    desc: '전시관과 셔틀버스 타는 곳까지 바닥이 길을 안내합니다.',
  },
  {
    src: '/work/cases/place-bridge.webp',
    span: 'lg:col-span-7',
    title: '걸으면서 노는 길',
    desc: '보행교와 산책로에 칸마다 다른 말풍선과 놀이를 이어 붙입니다.',
  },
  {
    src: '/products/친환경그래픽노면표시재/참조33.jpg',
    span: 'lg:col-span-6',
    title: '무대 앞 바닥',
    desc: '행사 그래픽을 무대 바닥에도 둘러 사진에 함께 찍히게 합니다.',
  },
  {
    src: '/work/cases/place-office.webp',
    span: 'lg:col-span-6',
    title: '기둥과 벽면',
    desc: '행사장 기둥과 벽에 방향 안내를 붙여 접수처까지 잇습니다.',
  },
]

export default function FestivalPage() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, '\\u003c'),
        }}
      />

      <PhotoHero
        title={
          <>
            축제의 바닥과
            <br />
            벽이 가장 큰
            <br />
            홍보 공간입니다
          </>
        }
        description="행사장 바닥·계단·벽면에 붙이는 친환경 그래픽입니다. 도색이 아니라 부착식이라 행사가 끝나면 끈적임 없이 떼어 냅니다. 디자인부터 제작·부착 시공·철거까지 퍼블릭아이디가 맡습니다."
        src="/work/cases/place-festival.webp"
        alt="축제 공연장 나무 바닥에 붙인 골목공연 안내 포스터"
        position="58% 100%"
      >
        <Button href="#apply" size="lg">행사 견적·상담 신청</Button>
        <Link href="#scenes" className="link-underline inline-flex min-h-11 items-center font-semibold text-teal-700">
          적용 장면 보기
        </Link>
      </PhotoHero>

      {/* 페인포인트 — 행사 담당자가 겪는 3가지 */}
      <section className="bg-white">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[1fr_1.3fr]">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                행사 홍보물, 이런 고민
                <br />
                해보셨을 겁니다
              </h2>
            </div>
            <ul className="divide-y divide-line">
              {[
                {
                  t: '현수막·배너는 행사가 끝나면 전부 폐기물이 됩니다',
                  d: '설치비를 들인 홍보물이 며칠 뒤 쓰레기가 되고, 처리 비용과 환경 부담까지 남습니다.',
                },
                {
                  t: '바닥에 뭔가 하고 싶어도 도색은 부담스럽습니다',
                  d: '페인트 도색은 원상복구가 어려워 장소 승인부터 막힙니다. 붙였다 떼는 방식이면 이야기가 달라집니다.',
                },
                {
                  t: '안내 인력을 늘려도 동선은 정리되지 않습니다',
                  d: '관람객의 시선은 손에 든 휴대폰과 바닥을 향합니다. 바닥 사인이 가장 확실한 안내판입니다.',
                },
              ].map((item) => (
                <li key={item.t} className="py-6 first:pt-0 last:pb-0">
                  <h3 className="text-lg font-bold text-ink">{item.t}</h3>
                  <p className="mt-2 text-[15px] leading-relaxed text-ink-soft">{item.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      {/* 해법 — 4대 주축 제품 */}
      <section className="bg-cloud/50">
        <Container className="py-20 sm:py-28">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            행사에 쓰는 친환경 소재 4종
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            바닥·벽·배너·굿즈까지 한 디자인 언어로 맞춰 행사 전체의 인상을 통일합니다.
            부착형은 행사 일정에 맞춰 붙이고, 끝나면 깔끔하게 떼어냅니다.
          </p>

          {PRODUCTS.map((p, i) => (
            <div
              key={p.name}
              className={`grid items-center gap-10 lg:grid-cols-2 ${i === 0 ? 'mt-12' : 'mt-14'}`}
            >
              <figure className={i % 2 === 1 ? 'lg:order-last' : ''}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-2xl bg-cloud">
                  <Image src={p.img} alt={p.alt} fill sizes="(min-width: 1024px) 560px, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover" />
                </div>
              </figure>
              <div>
                <h3 className="text-2xl font-extrabold tracking-tight text-ink">
                  {p.name}
                  <span className="mt-1 block text-lg font-semibold text-teal-700">{p.where}</span>
                </h3>
                <ul className="mt-5 space-y-3 text-[15px] leading-relaxed text-ink-soft">
                  {p.points.map((point) => (
                    <li key={point}>{point}</li>
                  ))}
                </ul>
                <p className="mt-5 text-lg font-bold text-ink">
                  <span className="num">{p.price}</span>
                  <span className="ml-2 text-sm font-normal text-ink-soft">{p.priceNote}</span>
                </p>
              </div>
            </div>
          ))}
        </Container>
      </section>

      {/* 적용 장면 6종 */}
      <section id="scenes" className="bg-white">
        <Container className="py-20 sm:py-28">
          <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
            행사장에서 이렇게 쓰입니다
          </h2>
          <p className="mt-5 max-w-2xl text-lg leading-relaxed text-ink-soft">
            전부 퍼블릭아이디의 실제 시공 사진입니다. 우리 행사에 맞는 장면을 골라
            문의에 적어주시면 그 기준으로 견적을 드립니다.
          </p>
          <ul className="mt-12 grid gap-x-5 gap-y-10 sm:grid-cols-2 lg:grid-cols-12">
            {SCENES.map((scene) => (
              <li key={scene.title} className={scene.span}>
                <div className="relative aspect-[4/3] overflow-hidden rounded-xl bg-cloud lg:aspect-auto lg:h-[390px]">
                  <Image
                    src={scene.src}
                    alt={`${scene.title} — ${scene.desc}`}
                    fill
                    sizes="(min-width: 1024px) 660px, (min-width: 640px) 50vw, (min-resolution: 2.5dppx) 70vw, 100vw"
                    className="object-cover"
                  />
                </div>
                <h3 className="mt-4 text-lg font-bold text-ink">{scene.title}</h3>
                <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{scene.desc}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      {/* 진행 순서 */}
      <section className="bg-cloud/50">
        <Container className="py-20 sm:py-28">
          <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
            <div>
              <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
                행사 일정에 맞춰
                <br />
                다섯 단계로 진행합니다
              </h2>
              <ol className="mt-8">
                {PROCESS.map((p, i) => (
                  <li key={p.step} className="relative flex gap-5 pb-8 last:pb-0">
                    {i < PROCESS.length - 1 && (
                      <span
                        aria-hidden
                        className="absolute left-[15px] top-8 h-full w-px bg-line"
                      />
                    )}
                    <span className="num relative z-10 flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal-700 text-sm font-bold text-white">
                      {i + 1}
                    </span>
                    <div>
                      <h3 className="text-lg font-bold text-ink">{p.step}</h3>
                      <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{p.desc}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
            <figure className="self-center">
              <Image
                src="/work/cases/crew-handdeck.webp"
                alt="보행교 바닥에 가위바위보 놀이 그래픽과 흰 선을 손으로 눌러 붙이는 모습"
                width={1160}
                height={656}
                sizes="(min-width: 1024px) 560px, (min-resolution: 2.5dppx) 70vw, 100vw"
                className="w-full rounded-2xl"
              />
              <figcaption className="mt-3 text-sm text-ink-soft">축제가 열리기 전, 보행교 바닥 놀이터를 붙이는 날</figcaption>
            </figure>
          </div>
        </Container>
      </section>

      {/* 신뢰 밴드 */}
      <section className="bg-navy">
        <Container className="py-20 sm:py-28">
          {/* 2026-12-04 제목이 첫 화면 문장('디자인부터 … 한 번에 진행합니다')과 겹쳐 버튼 이름에 맞춤 */}
          <h2 className="max-w-3xl text-3xl font-extrabold tracking-tight text-white sm:text-4xl">
            인증과 실적
          </h2>
          <ul className="mt-10 max-w-3xl divide-y divide-white/15">
            {[
              '사회적기업 · 산업디자인전문회사 제07691호 — 행사 아이덴티티 디자인을 직접 합니다.',
              '관련 특허받은 친환경 그래픽 노면표시재와 직물시트·타이벡 현수막·홍보판촉물까지 소재를 자체 보유합니다.',
              '노란발자국·노란볼라드(2023 굿디자인 선정) 등 전국 공공공간 시공 실적을 보유하고 있습니다.',
            ].map((line) => (
              <li key={line} className="py-5 text-[15px] leading-relaxed text-white/80 first:pt-0 last:pb-0">
                {line}
              </li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="/credibility" variant="light">
              실적·인증 보기
            </Button>
          </div>
        </Container>
      </section>

      {/* 견적 신청 */}
      <section id="apply" className="bg-white">
        <Container className="py-20 sm:py-28">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="text-3xl font-extrabold tracking-tight text-ink sm:text-4xl">
              행사 견적·상담 신청
            </h2>
            <p className="mt-5 text-lg leading-relaxed text-ink-soft">
              행사명·기간·장소·필요 면적(㎡)을 적어주시면 확인 후 빠르게 회신드립니다.
              전화 상담은{' '}
              <a href="tel:070-4150-1172" className="whitespace-nowrap font-semibold text-teal-700">
                070-4150-1172
              </a>
              로 연락주세요.
            </p>
          </div>
          <div className="mx-auto mt-10 max-w-2xl">
            <LeadForm
              kinds={[{ value: 'festival', label: '축제·행사 견적' }]}
              products={[
                '친환경 그래픽 노면표시재(바닥)',
                '친환경 그래픽 직물시트(벽면·부스)',
                '친환경 현수막(실내 무대·배너)',
                '친환경 홍보판촉물(굿즈)',
                '패키지(복수 품목)',
              ]}
              messagePlaceholder="예) ○○문화재단 가을 축제 / 10월 10~12일 / 야외 광장 / 포토존·동선 안내 바닥 그래픽 필요, 약 50㎡"
              submitLabel="견적 요청 보내기"
            />
          </div>
        </Container>
      </section>
    </>
  )
}
