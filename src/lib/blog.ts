import { createPublicClient } from '@/lib/supabase/server'
import { boolOr, isRaw, parseRow, parseRows, text, textOrNull } from '@/lib/rows'

export type BlogListItem = {
  slug: string
  title: string
  cover_image: string | null
  created_at: string
}

export type BlogPost = BlogListItem & { body: string }

/** 관리자 목록용 행 — 공개 목록과 달리 id·게시여부까지 본다. */
export type BlogAdminRow = {
  id: string
  title: string
  slug: string
  cover_image: string | null
  published: boolean
  created_at: string
}

export function parseBlogListItem(raw: unknown): BlogListItem | null {
  if (!isRaw(raw)) return null
  const slug = text(raw, 'slug')
  const title = text(raw, 'title')
  const created_at = text(raw, 'created_at')
  if (slug === undefined || title === undefined || created_at === undefined) return null
  return { slug, title, cover_image: textOrNull(raw, 'cover_image'), created_at }
}

export function parseBlogPost(raw: unknown): BlogPost | null {
  const item = parseBlogListItem(raw)
  if (item === null || !isRaw(raw)) return null
  const body = text(raw, 'body')
  if (body === undefined) return null
  return { ...item, body }
}

export function parseBlogAdminRow(raw: unknown): BlogAdminRow | null {
  const item = parseBlogListItem(raw)
  if (item === null || !isRaw(raw)) return null
  const id = text(raw, 'id')
  if (id === undefined) return null
  return { ...item, id, published: boolOr(raw, 'published', false) }
}

// 대표 그림 없이 올린 초기 글 넷 — 주제에 맞는 자사 사진을 붙인다(2026-12-23)
const EARLY_COVERS: Record<string, string> = {
  'mrbsjj69-f9n0': '/work/cases/fabric-crew.webp',
  'mrbshgy9-x55o': '/design/still-crop.webp',
  'mrbsedud-9d8r': '/work/cases/place-police.webp',
  'mr9e2fj2-jg9l': '/work/cases/goods-exhibit.webp',
}
export const coverOf = (p: BlogListItem): string => p.cover_image ?? EARLY_COVERS[p.slug] ?? '/work/cases/place-playfloor.webp'
/** 우리 저장소 밖의 그림 주소(postimg 등)는 next.config의 remotePatterns에 없어 줄여 보낼 수 없다 — 원본 그대로 보낸다 */
export const coverAsIs = (p: BlogListItem): boolean => /^https?:/.test(coverOf(p)) && !coverOf(p).includes('.supabase.co/storage/v1/object/public/blog/')

// 게시된 자체 블로그 글 목록(최신순). RLS로 published=true만 반환.
export async function getPublishedPosts(): Promise<BlogListItem[]> {
  const supabase = createPublicClient()
  const result = await supabase
    .from('blog_posts')
    .select('slug, title, cover_image, created_at')
    .eq('published', true)
    .order('created_at', { ascending: false })
  // 실패를 빈 목록·404로 구우면 10분 동안 그대로 나간다 — 던지면 앞서 구운 화면이 남는다
  // 빌드 때는 앞서 구운 화면이 없어 던지면 배포 전체가 멈춘다 — 빈 목록으로 두고 10분 뒤 다시 읽는다
  if (result.error && process.env.NEXT_PHASE !== 'phase-production-build') throw new Error(`blog_posts 조회 실패: ${result.error.message}`)
  return parseRows('blog_posts', result, parseBlogListItem)
}

// slug로 글 하나. 없거나 미게시면 null.
export async function getPostBySlug(slug: string): Promise<BlogPost | null> {
  const supabase = createPublicClient()
  const result = await supabase
    .from('blog_posts')
    .select('slug, title, cover_image, created_at, body')
    .eq('slug', slug)
    .eq('published', true)
    .single()
  if (result.error && result.error.code !== 'PGRST116') throw new Error(`blog_posts 조회 실패: ${result.error.message}`)
  return parseRow('blog_posts', result, parseBlogPost)
}
