import type { SupabaseClient } from '@supabase/supabase-js'

// 온라인 주문서 = leads 표의 한 줄(새 표를 두지 않는다). id = 주문번호 끝의 UUID, utm 칸이 주문 단계다.
//   결제 전  = utm order:pending  · status closed(신청 감시기·메일 비서는 status=new만 읽으므로 아직 아무 데도 뜨지 않는다)
//   승인됨  = utm order:approved · status new → 회사 알림이 나가면 contacted. 알림이 빠지면 new로 남아
//             관리자 화면·신청 감시기(볼트 watchdog, 30분마다)가 신청과 똑같이 집어 올린다.
export const ORDER_PENDING = 'order:pending'
export const ORDER_APPROVED = 'order:approved'

/** 결제를 마치지 않은 주문서는 하루가 지나면 지운다 — 연락처·주소를 까닭 없이 들고 있지 않는다. */
export async function purgeUnpaidOrders(db: SupabaseClient): Promise<void> {
  const dayAgo = new Date(Date.now() - 86_400_000).toISOString()
  const { error } = await db.from('leads').delete().eq('utm', ORDER_PENDING).lt('created_at', dayAgo)
  if (error) console.error('unpaid order purge failed:', error.message)
}
