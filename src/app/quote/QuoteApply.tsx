'use client'

import { Suspense, type ComponentProps } from 'react'
import { useSearchParams } from 'next/navigation'
import LeadForm from '@/components/LeadForm'

// 견적 신청서 — 주소의 ?items=(구성 요약, 사람이 읽는 글)·?product=(관심 제품)를 여기서만 읽는다(2026-12-23).
// 쪽(page.tsx)이 searchParams를 읽으면 /quote 전체가 매번 서버에서 그려져 no-store가 되고 뒤로 가기 저장본도 못 썼다.
type Props = Omit<ComponentProps<typeof LeadForm>, 'defaultMessage' | 'defaultProduct'>

function Prefilled(props: Props) {
  const sp = useSearchParams()
  const items = sp.get('items')?.slice(0, 1800) || undefined
  const product = sp.get('product') ?? ''
  return <LeadForm {...props} defaultMessage={items} defaultProduct={props.products?.includes(product) ? product : ''} />
}

export default function QuoteApply(props: Props) {
  return (
    <Suspense fallback={<LeadForm {...props} />}>
      <Prefilled {...props} />
    </Suspense>
  )
}
