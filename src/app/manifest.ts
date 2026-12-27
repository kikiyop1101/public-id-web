import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "퍼블릭아이디 — 친환경 노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물 · 우리회사OS",
    short_name: "퍼블릭아이디",
    description:
      "친환경 그래픽 노면표시재·직물시트, 디자인 구독, 친환경 홍보판촉물에서 안전시설 시공·관리와 AI 업무 시스템 우리회사OS까지 — 인증 사회적기업 퍼블릭아이디.",
    start_url: "/",
    display: "browser",
    background_color: "#ffffff",
    theme_color: "#069CBB",
    icons: [
      { src: "/icons/pui-192.png", sizes: "192x192", type: "image/png" },
      { src: "/icons/pui-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
