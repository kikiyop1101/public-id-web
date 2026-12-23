// 서버용 사이트 검색 — /search 페이지·/md/search(에이전트용 마크다운)·WebMCP가 같은 결과를 쓴다(2026-10-08 엑사 구조 대조).
// 헤더 검색창(SearchDialog)은 첫 번들을 가볍게 두려고 SEARCH_INDEX만 쓰고, 여기는 서버에서 소식·질문 답변까지 함께 찾는다.
import { SEARCH_INDEX } from "@/lib/search-index";
import { answers } from "@/lib/answers";
import { news } from "@/lib/news";
import { osJobBySlug } from "@/lib/os-jobs";
import { OS_UPDATES } from "@/lib/os-updates";

export type SiteHit = { label: string; href: string; group: string; desc: string; external?: boolean };

// 우리회사OS 업데이트 기록의 글도 찾는다("대체공휴일" → 사람관리) — 일마다 있는 쪽에, 그런 쪽이 없는 상품은 /os#updates에
const updateText = (href: string) =>
  OS_UPDATES.filter((p) => href === (osJobBySlug(p.slug) ? `/os/jobs/${p.slug}` : "/os#updates"))
    .flatMap((p) => p.releases.flatMap((r) => r.changes))
    .join(" ");

const DOCS: (SiteHit & { hay: string })[] = [
  ...SEARCH_INDEX.map((e) => ({ ...e, hay: `${e.label} ${e.desc} ${e.keywords} ${e.group} ${updateText(e.href)}` })),
  ...answers.map((a) => ({
    label: a.question,
    href: `/answers/${a.slug}`,
    group: "질문 답변",
    desc: a.description,
    hay: `${a.question} ${a.description}`,
  })),
  ...news.map((n) => ({
    label: n.title,
    href: `/news/${n.slug}`,
    group: "소식",
    desc: n.subtitle,
    hay: `${n.title} ${n.subtitle} ${n.summary}`,
  })),
];

/** 헤더 검색과 같은 규칙 — 낱말별 AND, 띄어쓰기 무시. 라벨에 걸리면 앞으로. */
export function searchSite(q: string, limit = 12): SiteHit[] {
  const query = q.trim().toLowerCase().slice(0, 60);
  if (!query) return [];
  const tokens = query.split(/\s+/).filter(Boolean);
  const scored: { hit: SiteHit; score: number }[] = [];
  for (const d of DOCS) {
    const hay = d.hay.toLowerCase();
    const compact = hay.replace(/\s+/g, "");
    if (!tokens.every((t) => hay.includes(t) || compact.includes(t))) continue;
    const label = d.label.toLowerCase();
    // 소식은 제목에 낱말이 많아 제품을 밀어낸다 — 제품·안내·답변 뒤에 둔다
    const score = d.group === "소식" ? -1 : tokens.filter((t) => label.includes(t)).length;
    scored.push({ hit: { label: d.label, href: d.href, group: d.group, desc: d.desc, external: d.external }, score });
  }
  return scored
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map((s) => s.hit);
}
