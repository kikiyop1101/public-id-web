// 콘텐츠별 제안서 C00~C07 내려받기(/products#contents) — 2026-12-02 대표 "만든것들을 다운받을 수 있도록 우리 홈페이지에 맞는 페이지에 넣어주고".
// 원본 = 볼트 Agent\PI정본\회사소개서-제안서_2026\콘텐츠별-제안서\발송용\(가벼운 판). 다시 뽑으면 public/proposals/contents/ 의 PDF·표지(webp)와 쪽 수·용량을 같이 바꾼다.
export type ContentProposal = {
  code: string; title: string; desc: string; color: string; ink: string
  file: string; name: string; thumb: string; pages: number; mb: number
}

export const CONTENT_PROPOSALS: ContentProposal[] = [
  {"code": "C00", "title": "콘텐츠 안내서", "desc": "일곱 콘텐츠를 한 장에 — 메뉴·동네 지도·부서별 추천·콘텐츠별 예산표", "color": "#8FD3E0", "ink": "#0F172A", "file": "/proposals/contents/c00-guide.pdf", "name": "C00_콘텐츠안내서(2026.12).pdf", "thumb": "/proposals/contents/c00.webp", "pages": 6, "mb": 1.3},
  {"code": "C01", "title": "어린이 교통안전", "desc": "노란발자국·노란볼라드로 학교 앞에 멈춰 서는 자리를", "color": "#FFD200", "ink": "#0F172A", "file": "/proposals/contents/c01-school-zone.pdf", "name": "C01_어린이교통안전_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c01.webp", "pages": 10, "mb": 2.0},
  {"code": "C02", "title": "놀이와 건강", "desc": "안전놀이표지 11종·걷기운동·운동 스테이션", "color": "#8CC63F", "ink": "#0F172A", "file": "/proposals/contents/c02-play-health.pdf", "name": "C02_놀이와건강_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c02.webp", "pages": 10, "mb": 1.5},
  {"code": "C03", "title": "안심 거리", "desc": "범죄예방 노면표지·생활질서 바닥 표지·주정차금지 연석 띠", "color": "#3D5A98", "ink": "#FFFFFF", "file": "/proposals/contents/c03-safe-street.pdf", "name": "C03_안심거리_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c03.webp", "pages": 10, "mb": 1.4},
  {"code": "C04", "title": "공원·산책길", "desc": "공원 바닥 지도·이정표·한 줄 운동 코스 등 공원 안내 10종", "color": "#2E9E6A", "ink": "#FFFFFF", "file": "/proposals/contents/c04-park-trail.pdf", "name": "C04_공원산책길_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c04.webp", "pages": 10, "mb": 1.4},
  {"code": "C05", "title": "행사·문화 공간", "desc": "바닥 포토존 10종·꽃길·스탬프 랠리·친환경 현수막", "color": "#E07A3F", "ink": "#FFFFFF", "file": "/proposals/contents/c05-event-space.pdf", "name": "C05_행사문화공간_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c05.webp", "pages": 10, "mb": 1.7},
  {"code": "C06", "title": "건물 안·계단", "desc": "생활안전 바닥 표지·현관·계단 그래픽 8종·청사 길찾기", "color": "#069CBB", "ink": "#FFFFFF", "file": "/proposals/contents/c06-indoor-stairs.pdf", "name": "C06_건물안계단_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c06.webp", "pages": 11, "mb": 1.7},
  {"code": "C07", "title": "트릭아트", "desc": "찍는 자리에서 보면 바닥이 열리는 착시 포토존 20장면", "color": "#8E6CF0", "ink": "#FFFFFF", "file": "/proposals/contents/c07-trick-art.pdf", "name": "C07_트릭아트_콘텐츠제안서(2026.12).pdf", "thumb": "/proposals/contents/c07.webp", "pages": 10, "mb": 1.9},
]
