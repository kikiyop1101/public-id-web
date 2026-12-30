import LightHero from "@/components/light/home/LightHero";
import { credibility as c } from "@/lib/credibility";
import { headline } from "@/lib/news";

// 2026-12-31 첫 화면을 코드로 지은 3D 밤 광장으로(대표 12-31 "저 코드를 활용해서 어울리게 우리 메인화면을 바꿔줘" · 아치 창 영상은 그대로 "좋아").
//  · 로고의 다리(아치)가 빛으로 서고 그 창에서 실제 시공 영상이 돈다. 앞에서는 우리 일 여섯 가지가 확정 순서(12-27)로 빛에서 세워진다.
//  · 내리면 아치를 지나 시공 영상이 화면을 채우고, 그다음부터 지금의 종이 화면이다(빛 = 디자인, 영상 = 실제 현장).
//  · 되돌리기 = git 태그 home-before-light-2026-12-31 의 이 파일과 page.tsx.
export default function Hero() {
  return <LightHero news={headline ? { slug: headline.slug, title: headline.title } : null} count={{ clients: c.totalClients, projects: c.totalProjects, public: Math.round(c.segmentMix[0].pct) }} />;
}
