import Link from 'next/link'
import { VENTURE_NARA_URL } from '@/data/venture-nara'
import { cn } from '@/lib/cn'
import { site } from '@/lib/site'

// 공공기관이 사는 방법 한 묶음 — 맞춤 견적(/quote)과 벤처나라 쪽이 같이 쓴다(2026-12-23).
// 사실 = assistant-knowledge.ts '절대 규칙'(수의계약 줄)·BRAND_CONSTANTS 직접생산확인. 사회적기업이라고 수의계약 한도가 늘지 않으니 그렇게 쓰지 않는다.
const LINK = 'font-semibold text-teal-700 underline underline-offset-4 hover:no-underline'
const ESTORE = site.stores.find((s) => s.href.includes('sepp.or.kr'))

export default function PublicBuying({ className, wide }: { className?: string; wide?: boolean }) {
  const rows: [string, React.ReactNode][] = [
    ['1인 견적 수의계약', '추정가격 2천만 원 이하면 견적서 한 장으로 계약하실 수 있습니다.'],
    [
      '벤처나라',
      VENTURE_NARA_URL ? (
        <>등록이 끝난 품목은 <a href={VENTURE_NARA_URL} target="_blank" rel="noopener" className={LINK}>벤처나라에서 바로 주문</a>하실 수 있습니다.</>
      ) : (
        <>실사출력인쇄스티커 30종과 현수막 2종이 <Link href="/products/venture-nara" className={LINK}>벤처나라제품으로 지정</Link>됐습니다. 모델명으로 견적을 드립니다.</>
      ),
    ],
    ['가치장터', <>사회적경제 상품 몰 <a key="e" href={ESTORE?.href} target="_blank" rel="noopener noreferrer" className={LINK}>e-store 36.5</a>에서도 구매하실 수 있습니다.</>],
    ['직접생산확인', '노면표시재·직물시트·홍보판촉물 세 품목 모두 갖고 있습니다.'],
    ['우선구매 실적', '인증 사회적기업(제2020-227호) 구매로 기관 실적에 반영됩니다.'],
    ['함께 보내는 서류', '사업자등록증, 통장 사본, 시험성적서, 직접생산확인증명서. 신청서에서 고르시면 견적서와 함께 준비합니다.'],
  ]
  return (
    <section aria-labelledby="public-buying" className={className}>
      <h2 id="public-buying" className={cn('break-keep font-extrabold tracking-tight text-ink', wide ? 'text-3xl sm:text-4xl' : 'text-xl')}>
        공공기관은 이렇게 구매합니다
      </h2>
      <dl className={cn('border-line border-t', wide ? 'mt-8 grid gap-x-12 md:grid-cols-2' : 'mt-4')}>
        {rows.map(([t, d]) => (
          <div key={t} className={cn('border-line grid gap-x-4 gap-y-1 border-b py-4', wide ? 'sm:grid-cols-[9rem_1fr]' : 'sm:grid-cols-[8.5rem_1fr]')}>
            <dt className="break-keep text-[15px] font-bold text-ink">{t}</dt>
            <dd className="break-keep text-[15px] leading-relaxed text-ink-soft">{d}</dd>
          </div>
        ))}
      </dl>
    </section>
  )
}
