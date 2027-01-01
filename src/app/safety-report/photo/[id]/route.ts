import { createAdminClient } from '@/lib/supabase/admin'

// 제보 사진 — 열 때마다 승인 여부를 다시 보고 1분짜리 주소로 넘긴다. 반려·삭제하면 퍼진 주소도 바로 닫힌다.
export async function GET(_request: Request, { params }: { params: Promise<{ id: string }> }) {
  const { id } = await params
  const supabase = createAdminClient()
  const { data: report } = await supabase.from('reports').select('photos').eq('id', id).eq('status', 'approved').maybeSingle()
  const path = (report?.photos as string[] | null)?.[0]
  const signed = path ? (await supabase.storage.from('reports').createSignedUrl(path, 60)).data : null
  if (!signed) return new Response(null, { status: 404 })
  return new Response(null, { status: 302, headers: { Location: signed.signedUrl, 'Cache-Control': 'no-store' } })
}
