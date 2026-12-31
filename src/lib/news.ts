// 소식·보도자료 콘텐츠 — 데이터 정본은 src/content/news.json (배열, 최신이 맨 앞).
// 2026-09-08 대표 지시: 홈페이지 소식 탭을 윤결이 주 3건 자동 게시한다(리서치 포함).
//   게시 파이프라인 = 시스템\Agent\콘텐츠본부\보도자료\publisher\news_publish.py (검증→JSON 선두 삽입→빌드→커밋→push).
//   게시물에 날짜는 넣지 않는다(대표 확정 2026-09-08 — 종전 "연도까지만"도 폐지). 정렬 = 배열 순서.
// 사실은 정본(BRAND_CONSTANTS) 준수. 본문은 플레인 텍스트(마크다운 굵게 없음). "### "로 시작하는 문단은 소제목으로 렌더.
import data from "@/content/news.json";
import { PRODUCTS, type Product } from "@/lib/products";
import { thisYear } from "@/lib/year";

export type NewsItem = {
  slug: string;
  /** 기계 메타(JSON-LD·sitemap)용 ISO 날짜 — 화면엔 표시하지 않는다(대표 09-08·09-12). */
  datePublished?: string;
  dateModified?: string;
  title: string;
  subtitle: string;
  summary: string;
  body: string[];
  /** 게시물 종류 — 없으면 보도자료 */
  kind?: "보도자료" | "소식";
  /** true면 목록·사이트맵·상세·검색에서 뺀다(주소는 404). 원본은 JSON에 남긴다 — 대표 12-19 보임 입찰 건. */
  hidden?: boolean;
  /** 홈 첫 화면 '새 소식' 줄에 이 날짜까지 먼저 세우는 글(ISO 날짜) — 우리 회사 소식이 보도자료에 밀리지 않게(2026-12-23) */
  pinUntil?: string;
  /** 자사 실제 시공 사진(09-24 대표 지시 "너무 AI만") — after = 몇 번째 문단 뒤(0부터) */
  photos?: NewsPhoto[];
};

export type NewsPhoto = { src: string; w: number; h: number; caption: string; after: number; screen?: boolean }; // screen = 시공 현장이 아닌 화면·결과물 그림

// 화면에 날짜를 내지 않아, 해가 바뀌면 지난 글의 '올해·내년'이 틀린 말이 된다 — 그때부터 쓴 해로 바꿔 보여 준다(2026-12-31). 원문(JSON)은 그대로.
function datedWords(n: NewsItem): NewsItem {
  const y = Number(n.datePublished?.slice(0, 4));
  if (!y || y >= thisYear()) return n;
  const fix = (s: string) =>
    s.replace(/(올해|내년|지난해|작년)(는|를|가|와)?/g, (_, w: string, p = "") => `${y + (w === "올해" ? 0 : w === "내년" ? 1 : -1)}년${{ 는: "은", 를: "을", 가: "이", 와: "과" }[p as string] ?? ""}`).replace(/(?<!년 )연말까지/g, `${y}년 말까지`);
  return { ...n, title: fix(n.title), subtitle: fix(n.subtitle), summary: fix(n.summary), body: n.body.map(fix) };
}

export const news: NewsItem[] = (data as NewsItem[]).filter((n) => !n.hidden).map(datedWords);

/** 홈 첫 화면 '새 소식' 한 줄 — 기한이 남은 고정 글, 없으면 맨 앞 글. 소식을 올릴 때마다(주 3회) 다시 빌드되며 정해진다. */
export const headline: NewsItem | undefined =
  news.find((n) => n.pinUntil && n.pinUntil >= new Date(Date.now() + 9 * 3600e3).toISOString().slice(0, 10)) ?? news[0];

export function getNews(slug: string): NewsItem | undefined {
  return news.find((n) => n.slug === slug);
}

/** 글이 다루는 제품 — 검색으로 글에 바로 들어온 손님이 제품과 값으로 갈 길. 우리회사OS·보임 글과 제품이 아닌 글은 없음. */
export function newsProduct(n: NewsItem): Product | undefined {
  if (/^(sme-ai|boim|our-company-os)-/.test(n.slug)) return undefined;
  const head = `${n.title} ${n.subtitle}`;
  const id = /노란발자국/.test(head + n.summary) || /스쿨존|통학로|어린이보호구역|학교 앞|횡단보도/.test(head)
    ? "footprint"
    : /직물시트/.test(head)
      ? "fabric"
      : /노면표시|바닥/.test(head)
        ? "roadmark"
        : undefined;
  return PRODUCTS.find((p) => p.id === id);
}

export function newsKind(n: NewsItem): string {
  return n.kind ?? "보도자료";
}
