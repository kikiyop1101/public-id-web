import { site } from '@/lib/site'

type Post = { logNo: number; titleWithInspectMessage: string; thumbnailUrl?: string }

const LIST = 'https://m.blog.naver.com/api/blogs/public-id/post-list?categoryNo=41&itemCount=3&page=1'
const TAB = `${site.blog.replace('blog.naver.com/', 'blog.naver.com/PostList.naver?blogId=')}&categoryNo=41`
const FILM = `${site.designShare}/2026-12-26/two-wheels/`

// 2026-12-26 대표 "홈페이지-레퍼런스페이지-블로그가 자연스럽게 연결되서 사람들이 눌러보면서" — 영상 한 편(레퍼런스 사이트)과
// 네이버 블로그 '우리회사OS' 탭의 최신 글 셋. 글 목록을 못 읽으면 영상만 남긴다.
export default async function OsReadMore({ h2, wrap }: { h2: string; wrap: string }) {
  let posts: Post[] = []
  try {
    const res = await fetch(LIST, {
      headers: { 'User-Agent': 'Mozilla/5.0', Referer: 'https://m.blog.naver.com/public-id' },
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5000), // 답이 없으면 끊고 영상만 남긴다 — 빌드가 여기서 멈추지 않게
    })
    if (res.ok) posts = ((await res.json()).result?.items ?? []).slice(0, 3)
  } catch {}

  return (
    <section id="read" className="cv-defer scroll-mt-24">
      <div className={wrap}>
        <h2 className={h2}>왜 만들었는지, 어떻게 쓰는지</h2>
        <div className={`mt-10 grid gap-x-10 gap-y-12 ${posts.length ? 'lg:grid-cols-[7fr_5fr]' : ''}`}>
          <a href={FILM} target="_blank" rel="noopener" className="group block">
            <span className="relative block aspect-video overflow-hidden rounded-2xl bg-navy">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/os/one-line.webp"
                alt="바닥에서 시작한 다섯 색 줄이 벽과 옥상을 지나 회사 앞까지 이어진 장면"
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.02]"
              />
              <span aria-hidden className="absolute bottom-5 left-5 grid h-14 w-14 place-items-center rounded-full bg-white shadow-lg">
                <span className="ml-1 border-y-[9px] border-l-[15px] border-y-transparent border-l-[#0b4453]" />
              </span>
            </span>
            <span className="text-ink mt-5 block break-keep text-xl font-bold leading-snug group-hover:text-teal-700">
              디자인회사가 우리회사OS까지 지은 까닭
            </span>
            <span className="text-ink-soft mt-2 block break-keep text-[15px] leading-relaxed">
              바닥에서 시작한 일이 벽과 책상을 지나 회사 안까지 이어지는 모습을 1분 13초 영상에 담았습니다.
            </span>
          </a>
          {posts.length ? (
            <div>
              <ul className="border-line-strong border-t">
                {posts.map((p) => (
                  <li key={p.logNo} className="border-line border-b">
                    <a
                      href={`${site.blog}/${p.logNo}`}
                      target="_blank"
                      rel="noopener"
                      className="group flex items-center gap-5 py-5"
                    >
                      <span className="text-ink min-w-0 flex-1 break-keep text-base font-bold leading-snug group-hover:text-teal-700">
                        {p.titleWithInspectMessage}
                      </span>
                      {p.thumbnailUrl ? (
                        // eslint-disable-next-line @next/next/no-img-element
                        <img
                          src={`${p.thumbnailUrl}?type=w800`}
                          alt=""
                          loading="lazy"
                          decoding="async"
                          referrerPolicy="no-referrer"
                          className="border-line h-24 w-24 shrink-0 rounded-xl border object-cover"
                        />
                      ) : null}
                    </a>
                  </li>
                ))}
              </ul>
              <a
                href={TAB}
                target="_blank"
                rel="noopener"
                className="text-teal-700 mt-5 inline-flex min-h-10 items-center text-[15px] font-semibold underline underline-offset-4 hover:no-underline"
              >
                블로그에서 우리회사OS 글 모두 보기
              </a>
            </div>
          ) : null}
        </div>
      </div>
    </section>
  )
}
