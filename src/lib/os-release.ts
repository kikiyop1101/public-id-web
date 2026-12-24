// 우리회사OS 업데이트 기록에서 뽑아 쓰는 값 — 자료는 os-updates.ts(볼트에서 만든 파일) 하나다.
// /os·/os/jobs 화면·JSON-LD·에이전트용 마크다운·사이트맵·사이트 검색·상담 도우미가 같이 읽는다. 번호와 날짜를 다른 곳에 손으로 적지 않는다.
import { OS_UPDATES, osUpdatesBySlug, type OsRelease } from './os-updates'

/** 상품을 가리지 않고 가장 최근에 낸 버전 */
export const OS_LAST_RELEASE: OsRelease = OS_UPDATES.map((p) => p.releases[0]).reduce((a, b) => (b.date > a.date ? b : a))

/** 그 상품의 지금 버전 */
export const osRelease = (slug: string) => osUpdatesBySlug(slug)!.releases[0]

/** 번호 읽는 법 — 화면과 마크다운이 같이 쓴다 */
export const OS_RELEASE_NOTE =
  '가운데 수가 오르면 새 기능, 끝 수가 오르면 고친 곳입니다. 번호는 판매를 시작한 날부터의 기록을 2026년 12월 24일에 정리하며 붙였습니다.'

/** 사신 분께 새 버전을 드리는 기간과 방법(2026-12-24 대표 결정) — 화면·마크다운·래피드 상품 글이 같은 문장을 쓴다 */
export const OS_BUYER_NOTE = '우리회사OS를 사신 분께는 구매하신 날부터 1년 동안, 새 버전이 나오면 메일로 보내 드립니다.'

/** SoftwareApplication JSON-LD에 붙이는 세 칸 */
export function osReleaseLd(slug: string) {
  const r = osRelease(slug)
  return { softwareVersion: r.version, dateModified: r.date, releaseNotes: r.changes.join(' ') }
}
