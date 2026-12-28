'use client'

import { Suspense, useCallback, useEffect, useRef, useState, type ComponentProps } from 'react'
import { useSearchParams } from 'next/navigation'
import LeadForm from '@/components/LeadForm'

// 견적 신청서 — 주소의 ?items=(구성 요약, 사람이 읽는 글)·?product=(관심 제품)를 여기서만 읽는다(2026-12-23).
// 쪽(page.tsx)이 searchParams를 읽으면 /quote 전체가 매번 서버에서 그려져 no-store가 되고 뒤로 가기 저장본도 못 썼다.
// 신청서는 Suspense 밖에 하나만 둔다 — 안에 두면 화면이 깨어날 때 새 신청서로 갈아 끼워져 먼저 적은 글이 지워진다(2026-12-26).
type Props = Omit<ComponentProps<typeof LeadForm>, 'defaultMessage' | 'defaultProduct'>
type Params = { items?: string; product: string }

function ReadParams({ onRead }: { onRead: (p: Params) => void }) {
  const sp = useSearchParams()
  const items = sp.get('items')?.slice(0, 1800) || undefined
  const product = sp.get('product') ?? ''
  useEffect(() => onRead({ items, product }), [items, product, onRead])
  return null
}

export default function QuoteApply(props: Props) {
  const box = useRef<HTMLDivElement | null>(null)
  const [pre, setPre] = useState<Params>({ product: '' })
  const picked = useRef('')
  const onRead = useCallback((next: Params) => {
    if (!next.items) return setPre((p) => ({ product: next.product || p.product, items: p.items })) // 구성 없는 주소로 와도 칸과 관심 제품은 그대로 둔다
    // 구성이 들어올 때마다 앞서 넣어 준 구성 줄만 새 구성으로 바꾸고, 손님이 적거나 고친 줄은 그 아래에 이어 둔다.
    // 합쳐서 1,800자를 넘으면 적은 글은 그대로 두고 구성 쪽을 줄인다.
    const old = new Set(picked.current.split('\n'))
    const area = box.current?.querySelector('textarea')
    const lines = area?.value.split('\n') ?? []
    const typed = lines.filter((line) => !line.trim() || !old.has(line)).join('\n').trim()
    picked.current = typed ? next.items.slice(0, Math.max(0, 1798 - typed.length)) : next.items
    const items = typed ? `${picked.current}\n\n${typed}`.trim() : next.items
    // 칸을 비운 뒤 같은 구성이 다시 오면 key가 그대로라 새로 그려지지 않는다 — 칸에도 직접 넣는다.
    if (area) area.value = items
    setPre({ ...next, items })
  }, [])
  return (
    <div ref={box}>
      <Suspense fallback={null}>
        <ReadParams onRead={onRead} />
      </Suspense>
      <LeadForm {...props} defaultMessage={pre.items} defaultProduct={props.products?.includes(pre.product) ? pre.product : ''} />
    </div>
  )
}
