import type { SupabaseClient } from '@supabase/supabase-js'

// 온라인 주문서 = leads 표의 한 줄(새 표를 두지 않는다). id = 주문번호 끝의 UUID, utm 칸이 주문 단계다.
//   결제 전  = utm order:pending  · status closed(신청 감시기·메일 비서는 status=new만 읽으므로 아직 아무 데도 뜨지 않는다)
//   승인 중 = utm order:approving · status new — 토스에 승인을 부르기 직전에 올린다. 도중에 서버가 멈추거나 승인 여부를 모르면
//             이대로 남아 감시기·관리자 화면에 뜬다(돈이 빠져나갔을 수 있어 지우지 않는다). 토스가 거절하면 결제 전으로 되돌린다.
//   승인됨  = utm order:approved · status new → 회사 알림이 나가면 contacted. 알림이 빠지면 new로 남아
//             관리자 화면·신청 감시기(볼트 watchdog, 30분마다)가 신청과 똑같이 집어 올린다.
export const ORDER_PENDING = 'order:pending'
export const ORDER_APPROVING = 'order:approving'
export const ORDER_APPROVED = 'order:approved'

/** 승인을 부른 적 없는 주문서는 하루가 지나면 지운다 — 연락처·주소를 까닭 없이 들고 있지 않는다. */
export async function purgeUnpaidOrders(db: SupabaseClient): Promise<void> {
  const dayAgo = new Date(Date.now() - 86_400_000).toISOString()
  const { error } = await db.from('leads').delete().eq('utm', ORDER_PENDING).lt('created_at', dayAgo).abortSignal(AbortSignal.timeout(6000))
  if (error) console.error('unpaid order purge failed:', error.message)
}
