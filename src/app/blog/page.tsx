import { Suspense } from 'react'
import type { Metadata } from 'next'
import { pageMeta } from '@/lib/seo'
import Image from 'next/image'
import Link from '@/components/Link'
import Container from '@/components/Container'
import { coverAsIs, coverOf, getPublishedPosts } from '@/lib/blog'
import NaverBlogFeed from '@/components/NaverBlogFeed'
import PageHero from '@/components/PageHero'
import BreadcrumbLd from '@/components/BreadcrumbLd'
import ReadingNav from '@/components/ReadingNav'

export const metadata: Metadata = pageMeta({
  title: '기업 블로그 — 현장 소식과 이야기',
  description:
    '퍼블릭아이디 기업 블로그입니다. 친환경 그래픽 노면표시재·노란발자국 시공 현장, 디자인 구독과 우리회사OS 이야기를 전합니다.',
  path: '/blog',
})

export const revalidate = 600 // 새 글은 관리자 저장 때 바로, 밖에서 넣은 글은 10분 안에

export default async function BlogPage() {
  const posts = await getPublishedPosts()

  return (
    <>
      <BreadcrumbLd trail={[{ name: '기업 블로그', path: '/blog' }]} />
      {/* 2026-11-17 다른 쪽과 같은 머리로. 공개 화면에 있던 '글쓰기'(관리자 화면 진입) 버튼은 뺐다 — 글은 /admin 에서 쓴다 */}
      {/* 2026-12-04 설명을 소식(보도자료)과 다른 말로 — 여기 글은 제품·구독 쓰임새를 풀어 쓴 글이다 */}
      <PageHero
        eyebrow="블로그"
        title="기업 블로그"
        description="제품과 구독을 어디에 어떻게 쓰는지 사례와 함께 풀어 쓴 글입니다."
      />
      <ReadingNav current="/blog" />
      <Container className="py-12 sm:py-16">
        {posts.length === 0 ? (
          <p className="py-8 text-ink-soft">아직 등록된 글이 없습니다.</p>
        ) : (
          // 첫 글은 크게, 나머지는 데스크톱 3칸 · 휴대폰은 작은 그림 옆에 제목(2026-12-23 제목만 있던 목록)
          <ul className="grid gap-x-6 gap-y-5 sm:grid-cols-2 sm:gap-y-12 lg:grid-cols-3">
            {posts.map((post, i) => (
              <li key={post.slug} className={i === 0 ? 'mb-3 sm:col-span-full sm:mb-0' : ''}>
                <Link
                  href={`/blog/${post.slug}`}
                  className={i === 0 ? 'group grid items-center gap-5 lg:grid-cols-12 lg:gap-10' : 'group flex items-center gap-4 sm:block'}
                >
                  <span
                    className={
                      i === 0
                        ? 'relative block aspect-[4/3] overflow-hidden rounded-xl bg-cloud sm:aspect-[16/9] lg:col-span-8'
                        : 'relative block h-24 w-28 shrink-0 overflow-hidden rounded-lg bg-cloud sm:aspect-square sm:h-auto sm:w-full sm:rounded-xl'
                    }
                  >
                    <Image
                      src={coverOf(post)}
                      unoptimized={coverAsIs(post)}
                      alt=""
                      fill
                      priority={i === 0} fetchPriority={i === 0 ? 'high' : 'auto'}
                      sizes={i === 0 ? '(min-width: 1024px) 760px, (min-resolution: 2.5dppx) 54vw, 100vw' : '(min-width: 1024px) 380px, (min-width: 640px) 50vw, 180px'}
                      className="object-cover transition duration-700 ease-out group-hover:scale-[1.03]"
                    />
                  </span>
                  <h2
                    className={
                      i === 0
                        ? 'break-keep text-2xl font-extrabold leading-snug tracking-tight text-ink transition group-hover:text-teal-700 sm:text-3xl lg:col-span-4'
                        : 'break-keep font-bold leading-snug text-ink transition group-hover:text-teal-700 sm:mt-4 sm:text-lg'
                    }
                  >
                    {post.title}
                  </h2>
                </Link>
              </li>
            ))}
          </ul>
        )}

      <Suspense fallback={null}>
        <NaverBlogFeed />
      </Suspense>
      </Container>
    </>
  )
}
