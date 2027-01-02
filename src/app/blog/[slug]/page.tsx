import type { Metadata } from 'next'
import type { ReactNode } from 'react'
import { pageMeta } from '@/lib/seo'
import LiteYouTube from '@/components/LiteYouTube'
import Image from 'next/image'
import Link from '@/components/Link'
import { notFound } from 'next/navigation'
import { coverAsIs, coverOf, getPostBySlug } from '@/lib/blog'
import BreadcrumbLd from '@/components/BreadcrumbLd'
import Button from '@/components/Button'

export const revalidate = 600
// 빈 목록 = 처음 열릴 때 그려 두고 10분마다 새로 본다
export const generateStaticParams = async () => []

// 본문은 플레인 텍스트다. 유튜브 주소만 있는 줄은 파사드 영상으로, 그 밖의 http(s) 주소는 링크로 바꾼다.
const YOUTUBE_LINE =
  /^https?:\/\/(?:(?:www\.|m\.)?youtube\.com\/watch\?(?:\S*?&)?v=|youtu\.be\/)([\w-]{11})\S*$/
const URL_IN_TEXT = /https?:\/\/[^\s<>"']+/g
// "제품 더 보기: https://www.public-id.co.kr/products"처럼 '라벨: 우리 사이트 주소'만 있는 줄은
// 주소 글자 대신 라벨을 사이트 안 링크로 보인다(2026-12-04 — 본문 글자는 그대로, 보이는 방식만).
const SELF_LINK_LINE = /^([^:：]{1,30})[:：]\s*https?:\/\/(?:www\.)?public-id\.co\.kr(\/\S*)?$/
// 닫은 화면 주소는 링크로 만들지 않고 글자로 둔다 — /board(소통 게시판)는 2026-11-17에 닫혀 /contact로 301된다(2026-12-05)
const RETIRED_URL = /^https?:\/\/(?:www\.)?public-id\.co\.kr\/board\b/

function linkify(text: string, keyPrefix: string): ReactNode[] {
  const out: ReactNode[] = []
  let last = 0
  for (const m of text.matchAll(URL_IN_TEXT)) {
    const url = m[0].replace(/[.,!?)\]]+$/, '')
    if (RETIRED_URL.test(url)) continue
    const start = m.index
    if (start > last) out.push(text.slice(last, start))
    out.push(
      <a
        key={`${keyPrefix}-${start}`}
        href={url}
        target="_blank"
        rel="noopener noreferrer"
        className="break-all text-teal-700 underline underline-offset-2"
      >
        {url}
      </a>,
    )
    last = start + url.length
  }
  if (last < text.length) out.push(text.slice(last))
  return out
}

function renderBody(body: string, title: string): ReactNode[] {
  const blocks: ReactNode[] = []
  let buf: string[] = []
  let links: { label: string; href: string }[] = []
  const flushLinks = () => {
    if (links.length) {
      const key = `l${blocks.length}`
      blocks.push(
        <p key={key} className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
          {/* 견적 링크는 버튼으로, 나머지는 글줄 링크로 */}
          {[...links].sort((a, b) => Number(b.href.startsWith('/quote')) - Number(a.href.startsWith('/quote'))).map((l) =>
            l.href.startsWith('/quote') ? (
              <Button key={`${l.label}-${l.href}`} href={l.href}>
                {l.label}
              </Button>
            ) : (
              <Link
                key={`${l.label}-${l.href}`}
                href={l.href}
                className="inline-flex min-h-11 items-center font-semibold text-teal-700 underline underline-offset-4 hover:text-teal"
              >
                {l.label}
              </Link>
            ),
          )}
        </p>,
      )
    }
    links = []
  }
  const flush = () => {
    // 영상 앞뒤의 빈 줄은 영상 여백이 대신한다
    while (buf.length && buf[0].trim() === '') buf.shift()
    while (buf.length && buf[buf.length - 1].trim() === '') buf.pop()
    if (buf.length) {
      const key = `t${blocks.length}`
      blocks.push(
        <div key={key} className="whitespace-pre-wrap">
          {linkify(buf.join('\n'), key)}
        </div>,
      )
    }
    buf = []
  }
  for (const line of body.split(/\r?\n/)) {
    const self = line.trim().match(SELF_LINK_LINE)
    if (self && !/^\/board\b/.test(self[2] ?? '')) {
      flush()
      links.push({ label: self[1].trim(), href: (self[2] ?? '/').replace(/[.,!?)\]]+$/, '') || '/' })
      continue
    }
    flushLinks()
    const head = line.match(/^■\s*(.+)$/)
    if (head) {
      flush()
      blocks.push(
        <h2 key={`h${blocks.length}`} className="mb-3 mt-12 break-keep text-2xl font-extrabold tracking-tight text-ink">
          {head[1]}
        </h2>,
      )
      continue
    }
    const yt = line.trim().match(YOUTUBE_LINE)
    if (yt) {
      flush()
      blocks.push(
        <LiteYouTube key={`v${blocks.length}`} id={yt[1]} title={title} place="blog" className="my-6" />,
      )
    } else {
      buf.push(line)
    }
  }
  flush()
  flushLinks()
  return blocks
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) return {}
  const description = post.body.replace(/\s+/g, ' ').trim().slice(0, 150)
  return pageMeta({
    title: post.title,
    description,
    path: `/blog/${post.slug}`,
    ogType: 'article',
    ...(post.cover_image ? { images: [{ url: post.cover_image, alt: post.title }] } : {}),
  })
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const post = await getPostBySlug(slug)
  if (!post) notFound()

  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: post.title,
    datePublished: post.created_at,
    mainEntityOfPage: `https://www.public-id.co.kr/blog/${post.slug}`,
    image: post.cover_image ?? 'https://www.public-id.co.kr/og.png',
    author: {
      '@type': 'Organization',
      '@id': 'https://www.public-id.co.kr/#organization',
      name: '퍼블릭아이디',
      url: 'https://www.public-id.co.kr',
    },
    publisher: { '@id': 'https://www.public-id.co.kr/#organization' },
  }

  return (
    <article className="mx-auto max-w-3xl px-5 py-16">
      <BreadcrumbLd
        trail={[
          { name: '기업 블로그', path: '/blog' },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c'),
        }}
      />
      <Link href="/blog" className="text-teal-700 text-sm hover:underline">
        블로그 목록
      </Link>

      <h1 className="mt-5 break-keep text-[32px] font-extrabold leading-[1.25] tracking-tight text-ink sm:text-[42px]">{post.title}</h1>
      <time
        dateTime={post.created_at}
        className="text-ink-soft mt-4 block text-[15px]"
      >
        {new Date(post.created_at).toLocaleDateString('ko-KR', {
          year: 'numeric',
          month: 'long',
          day: 'numeric',
        })}
      </time>

      <span className="relative mt-8 block aspect-[4/3] overflow-hidden rounded-xl bg-cloud">
        <Image src={coverOf(post)} unoptimized={coverAsIs(post)} alt="" fill priority fetchPriority="high" sizes="(min-width: 768px) 728px, (min-resolution: 2.5dppx) 70vw, 100vw" className="object-cover" />
      </span>

      <div className="mt-10 text-[17px] leading-[1.8] text-ink">{renderBody(post.body, post.title)}</div>

      {/* 꼬리 — 소식 글과 같은 틀: 다음 행동 하나 + 목록으로(2026-12-04 홈페이지 전체 정리).
          본문 끝에 견적 링크가 이미 있으면 같은 링크가 잇달아 나오지 않게 꼬리 버튼은 뺀다(2026-12-05) */}
      <div className="border-line mt-12 border-t pt-8">
        {!/public-id\.co\.kr\/quote/.test(post.body) && (
          <Button href="/quote" variant="teal" className="mb-6">
            맞춤 견적 받기
          </Button>
        )}
        <p>
          <Link href="/blog" className="text-teal-700 text-sm hover:underline">
            블로그 목록
          </Link>
        </p>
      </div>
    </article>
  )
}
