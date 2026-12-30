import type { SupabaseClient } from '@supabase/supabase-js'

/** 제보 폴더(reports/<제보 id>/)에 있는 사진 경로 모두 — 행에 적히지 않은 실패한 시도의 사진까지. 저장소를 못 읽으면 null. */
export async function reportPhotoPaths(db: SupabaseClient, id: string): Promise<string[] | null> {
  const { data, error } = await db.storage.from('reports').list(id)
  if (error) {
    console.error('report photos list failed:', error.message)
    return null
  }
  return data.map((file) => `${id}/${file.name}`)
}
