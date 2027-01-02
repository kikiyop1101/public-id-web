// 안전관리지도 위쪽 3D(public/safety-map-3d, 같은 사이트 iframe)와 주고받는 말. 짓는 곳 = 볼트 Agent\콘텐츠본부\3D-안전지도
export const MAP3D_SRC = "/safety-map-3d/index.html";

// 3D가 있는 네모(세종 행정중심복합도시, 가장자리 250m 안쪽). 넓히면 3D의 data/build.py 범위와 함께 고친다
const BOX = { s: 36.4567, n: 36.5481, w: 127.2206, e: 127.332 };
export const in3d = (lat: number, lng: number) =>
  lat > BOX.s && lat < BOX.n && lng > BOX.w && lng < BOX.e;

export type LatLng = { lat: number; lng: number };
export type Spot = LatLng & { label: string; sub?: string };

// 홈페이지 → 3D
export type To3d =
  | { t: "show"; ids: string[] | null } // 거른 시설만 핀으로(null = 모두)
  | { t: "coords"; at: Record<string, LatLng> } // 주소별 좌표 — 배치가 없는 새 자리에 핀을 세울 때 쓴다
  | { t: "select"; id: string | null }
  | ({ t: "goto" } & Spot)
  | { t: "full"; on: boolean };

// 3D → 홈페이지
export type From3d =
  | { t: "ready" }
  | { t: "fail" }
  | { t: "select"; id: string | null }
  | { t: "range"; ok: boolean } // 찾은 자리가 3D 안인지
  | ({ t: "moved"; box: [[number, number], [number, number]] | null } & LatLng);
