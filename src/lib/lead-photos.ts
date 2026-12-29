import type { SupabaseClient } from '@supabase/supabase-js'

// 문의·견적 신청에 붙은 현장 사진 — 비공개 저장소 lead-photos 의 <신청 id>/<번호>.jpg (서버 전용, 2026-12-29).
// leads 표에 칸을 늘리지 않고 신청 id 폴더로 찾는다. 신청을 지우면 사진도 같이 지운다(admin/actions deleteLead).
export const LEAD_PHOTO_BUCKET = 'lead-photos'

/** 그 신청에 붙은 사진 경로. 저장소를 못 읽으면 null(없는 것과 구분한다). */
export async function leadPhotoPaths(db: SupabaseClient, id: string): Promise<string[] | null> {
  const { data, error } = await db.storage.from(LEAD_PHOTO_BUCKET).list(id)
  if (error) {
    console.error('lead photos list failed:', error.message)
    return null
  }
  return data.map((file) => `${id}/${file.name}`)
}
