import { relayToHermes } from '@/lib/hermes-relay'
import { LEAD_KINDS, type LeadRecord } from '@/lib/leads'

// 구독·견적 접수 알림(서버 측 = 헤르메스 웹훅 → 라온 → 대표). 보내기·서명·오류 기록은 hermes-relay.ts 하나가 맡는다.
// 정본 수신 경로는 /admin 리드 목록이고 이것은 보조 알림 — 저장이 실패한 신청은 이 알림이 갔는지로 접수 여부를 가린다.
// 이메일 알림은 서버에서 못 보낸다 — Web3Forms 무료 플랜이 서버측 호출을 거부(실측 2026-08-05
// "This method is not allowed. Use our API in client side"). 브라우저(LeadForm)에서 접수 성공 후 발사한다.
export async function notifyLead(lead: LeadRecord): Promise<boolean> {
  return relayToHermes({
    name: `[${LEAD_KINDS[lead.kind]}] ${lead.name}${lead.org ? ` · ${lead.org}` : ''}`,
    contact: [lead.email, lead.phone].filter(Boolean).join(' · '),
    message: [lead.product ? `관심 제품: ${lead.product}` : '', lead.message ?? ''].filter(Boolean).join('\n'),
    source: 'public-id.co.kr 구독·견적 신청',
  })
}
