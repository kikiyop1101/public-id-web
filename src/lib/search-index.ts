// 사이트 전체 검색 인덱스 (2026-08-26 신설 — 대표: "페이지를 줄이긴 싫고, 찾기 쉽게").
// 2026-11-17 합친 쪽(사업영역·인증·특허·견적 시뮬레이터)은 그 쪽 안의 자리(#)를 가리킨다. 보도자료 = 소식, 소통 게시판은 없앴다.
// 페이지가 늘면 여기 한 줄을 추가한다. keywords에는 방문자가 칠 법한 말(제품명·비표준 표기·용도)을 넣는다.
import { OS_JOB_DETAILS } from "./os-jobs";

export type SearchEntry = {
  label: string;
  href: string;
  group: string;
  desc: string;
  keywords: string;
  external?: boolean;
};

export const SEARCH_INDEX: SearchEntry[] = [
  // 회사소개
  { label: "회사소개", href: "/about", group: "회사소개", desc: "사회적기업 · 산업디자인전문회사 제07691호", keywords: "퍼블릭아이디 소개 연혁 사회적기업 조용민 세종" },
  { label: "사업영역", href: "/about#work", group: "회사소개", desc: "노면표시재 · 직물시트 · 디자인 구독 · 홍보판촉물 · 우리회사OS 등 하는 일 전체", keywords: "사업 서비스 포트폴리오 디자인 영역 웨이파인딩 길찾기 셉테드 CPTED 캠페인 안전시설관리" },
  { label: "사무실 3D 둘러보기", href: "/about#office", group: "회사소개", desc: "세종 사무실을 3D로 걸어 다니며 보기", keywords: "사무실 3d 둘러보기 위치 주소 오시는 길 세종 보람동" },
  { label: "3D 월드", href: "/world", group: "회사소개", desc: "스크롤로 둘러보는 퍼블릭아이디 월드", keywords: "월드 3d 소개 영상 인터랙티브" },
  // 제품
  { label: "제품 전체", href: "/products", group: "제품", desc: "친환경 제품군 5종 — 사진과 기준가", keywords: "제품 카탈로그 가격 기준가" },
  { label: "친환경 그래픽 노면표시재", href: "/products#roadmark", group: "제품", desc: "부착식 알루미늄 스티커 — 관련 특허받은 제품, 72BPN(FITI)·R10(독일 MPI)", keywords: "노면표시 바닥 스티커 그래픽 횡단보도 특허 미끄럼 미끄럼방지 논슬립 학교 앞 주차장 도로 시공 가격 단가" },
  { label: "노란발자국", href: "/products#footprint", group: "제품", desc: "횡단보도 앞 보도의 안심 대기선", keywords: "노란발자국 스쿨존 어린이보호구역 대기선 등굣길" },
  { label: "친환경 그래픽 직물시트", href: "/products#fabric", group: "제품", desc: "벽면·기둥·천장을 덮는 친환경 직물시트", keywords: "직물시트 벽면 래핑 기둥 안내판" },
  { label: "노란볼라드", href: "/products#bollard", group: "제품", desc: "기존 볼라드 직물시트 드레스업 — 2023 굿디자인 선정", keywords: "노란볼라드 볼라드 드레스업 어린이보호구역 스쿨존 gd 굿디자인" },
  { label: "친환경 홍보판촉물", href: "/products#promo", group: "제품", desc: "타이벡 소재 친환경 판촉물", keywords: "판촉물 타이벡 홍보물 굿즈 기념품" },
  { label: "콘텐츠별 제안서 내려받기", href: "/products#contents", group: "제품", desc: "C00 안내서 + 어린이 교통안전·놀이와 건강·안심 거리·공원·행사 공간·건물 안·트릭아트 제안서 PDF", keywords: "제안서 다운로드 내려받기 PDF 자료 콘텐츠 트릭아트 착시 포토존 사회공헌 예산" },
  { label: "축제·행사 바닥·벽 그래픽", href: "/festival", group: "제품", desc: "행사장 바닥·벽·배너 그래픽 — 기준가와 적용 장면, 행사 견적 신청", keywords: "축제 행사 이벤트 박람회 전시 팝업 부스 무대 포토존 동선 안내 바닥 스티커 포스터 현수막 배너 가격 단가 철거" },
  { label: "명화 컬렉션", href: "/products/art-fabric", group: "제품", desc: "명화 132점 — 직물시트·현수막 두 소재로 출력", keywords: "명화 그림 아트 반고흐 모네 클림트 민화 갤러리 직물시트 현수막" },
  { label: "국내외 지도 컬렉션", href: "/products/map-banner", group: "제품", desc: "전도·행정지도·세계지도 — 직물시트·현수막 두 소재로 출력", keywords: "지도 현수막 직물시트 전도 행정지도 세계지도 대동여지도 대형 출력" },
  { label: "벤처나라 바로 주문 · 32종", href: "/products/venture-nara", group: "제품", desc: "조달청 벤처나라에서 주문하는 32개 모델 — 모델명·규격·등록가와 주문 화면", keywords: "벤처나라 바로 주문 구매 조달청 조달 지정 공공구매 실사출력인쇄스티커 현수막 노란발자국 안전놀이표지 금연구역 이미지월 타이벡" },
  { label: "노면표시재 부착 가이드", href: "/guide", group: "제품", desc: "노면표시재 셀프 부착 방법 영상", keywords: "설치 부착 시공 방법 가이드 영상 diy" },
  { label: "맞춤 견적", href: "/quote", group: "제품", desc: "규격·수량을 적어 주시면 담당자가 확인해 견적서를 메일로 보내 드립니다", keywords: "견적 가격 문의 계산 주문" },
  { label: "맞춤 견적 · 기준가 계산", href: "/quote#simulator", group: "제품", desc: "규격·수량 슬라이더로 기준가 합계 즉시 확인 · 예산으로 거꾸로 계산", keywords: "견적 계산기 시뮬레이터 예산 단가 가격 계산 얼마" },
  { label: "우리회사OS (AI 업무 시스템)", href: "/os", group: "우리회사OS", desc: "회사 일 10가지를 우리 회사 방식대로 — 무료 진단·견적시스템 써 보기부터", keywords: "os ai 자동화 업무 견적 수금 마감 돈관리 사람관리 손님응대 소상공인 진단 구축 챗gpt" },
  { label: "우리회사OS 견적시스템 써 보기", href: "/os/demo", group: "우리회사OS", desc: "가입 없이 바로 — 면적·옵션 계산, 견적 3안, 견적서 인쇄, 수금 문자", keywords: "견적 견적서 견적프로그램 견적시스템 데모 3안 거래명세서 수금 문자 면적 단가" },
  { label: "우리회사OS 업데이트 기록", href: "/os#updates", group: "우리회사OS", desc: "상품마다 지금 버전과 날짜, 고친 것", keywords: "업데이트 버전 최신 변경 이력 바뀐 것 고친 것 수정 개선 새 기능 기록" },
  { label: "우리회사OS 3분 무료 진단", href: "/os#scan", group: "우리회사OS", desc: "15문항으로 AI에 먼저 맡길 일 세 가지를 3분 만에", keywords: "진단 무료진단 스캔 자가진단 진단테스트 업무진단 자동화 ai scan 3분" },
  { label: "거래명세서 만들기", href: "/tools/statement", group: "우리회사OS", desc: "주문 글을 붙여 넣으면 거래명세서 한 장 — 가입 없이 PDF 저장, 빈 엑셀·PDF 양식", keywords: "거래명세서 거래명세표 양식 만들기 무료 엑셀 pdf 다운로드 서식 납품서 부가세 계산" },
  { label: "견적서 만들기", href: "/tools/quote", group: "우리회사OS", desc: "품목과 단가를 붙여 넣으면 견적서 한 장 — 가입 없이 PDF 저장, 빈 엑셀·PDF 양식", keywords: "견적서 양식 만들기 무료 엑셀 pdf 다운로드 서식 부가세 유효기간 도장" },
  { label: "우리회사OS 해부도", href: "/os-anatomy/index.html", group: "우리회사OS", desc: "구축본을 입체 그림으로 — 기능 16가지·바탕화면 폴더·기억·보내기 잠금·정해진 시간 일", keywords: "해부도 구조 입체 3d 구축 구축본 기능 비서 든든 캐릭터 설치 바탕화면 폴더 기억 예약" },
  { label: "우리회사OS 견적시스템 해부도", href: "/quote-anatomy/index.html", group: "우리회사OS", desc: "견적시스템을 실제 화면으로 — 관제탑 홈·거래처·견적·품목과 단가표·작업지시·일정·통계, 서류 네 가지, 회사 로고와 색", keywords: "해부도 견적 견적서 견적시스템 화면 단가 단가표 면적 거래명세서 산출내역서 작업지시서 거래처 칸반 수주 로고 색" },
  { label: "퍼블릭아이디OS 해부도", href: "/system-anatomy/index.html", group: "우리회사OS", desc: "우리 회사가 AI 작업 파트너·봇 다섯·자동 작업 187건과 일하는 구조 전체", keywords: "퍼블릭아이디os 퍼블릭아이디 os 해부도 ai 시스템 자동화 봇 에이전트 관제탑 클로드 claude 구조 입체 3d 일하는 방식" },
  // 2026-12-04 우리회사OS 10가지 일 상세페이지 — 이름·한 줄·고민 문구는 os-jobs.ts 자료 그대로
  ...OS_JOB_DETAILS.map((j): SearchEntry => ({
    label: `우리회사OS ${j.name}`,
    href: `/os/jobs/${j.slug}`,
    group: "우리회사OS",
    desc: j.line,
    keywords: j.pains.join(" "),
  })),
  // 구독
  { label: "구독 서비스", href: "/subscribe", group: "구독 서비스", desc: "디자인 구독(홈페이지 제작 포함) · 안전시설관리 구독", keywords: "구독 정기 멤버십 디자인구독 홈페이지 홈페이지제작" },
  { label: "안전시설관리 구독", href: "/subscribe#safety", group: "구독 서비스", desc: "연 4,000,000원부터 · 시공 후 1년 정기 점검과 보수", keywords: "안전 시설 관리 구독 값 가격 요금 400만원 점검 보수 유지보수 노란발자국 노란볼라드" },
  { label: "디자인 시스템", href: "/design", group: "구독 서비스", desc: "색 하나 바꾸면 전부 바뀌는 정본 — 체험 데모·문서 전체", keywords: "마스코트 웹툰 로고 브랜드 디자인시스템 캐릭터 토큰 정본" },
  { label: "안전관리 지도", href: "/safety-map", group: "구독 서비스", desc: "세종을 3D로 걸어 보고 시공한 안전시설의 위치와 관리 상태 확인", keywords: "안전지도 시설관리 지도 관리구독 발주처 3D 세종 입체 전후" },
  { label: "안전 리포트 · 제보", href: "/safety-report", group: "체험·참여", desc: "노란발자국·노란볼라드 등 통학로 위험 지점 제보", keywords: "제보 신고 노란발자국 노란볼라드 통학로 스쿨존 안전리포트 캠페인" },
  { label: "노란발자국 캠페인 (게임)", href: "/campaign-game", group: "체험·참여", desc: "횡단보도 앞 인도에 노란발자국을 붙이고 가로등·볼라드를 직물시트로 꾸미는 3D 캠페인 체험", keywords: "게임 캠페인 노란발자국 노란볼라드 직물시트 고무망치 봉사 학교 기업 통학로 스쿨존 3D" },
  { label: "숨은 위험 찾기 (게임)", href: "/safety-game", group: "체험·참여", desc: "스쿨존·아파트·공장 장면에서 60초 안에 위험 8곳 찾기 — 안전 교육용", keywords: "게임 위험찾기 숨은그림 안전교육 스쿨존 통학로 아파트 공장 산업안전 놀이 퀴즈" },
  { label: "우리 동네 안전 점수", href: "/safety-score", group: "체험·참여", desc: "통학로 8개 항목 2분 자가진단 — 점수·등급·처방", keywords: "안전점수 진단 자가진단 통학로 스쿨존 점검 체크리스트 어린이보호구역 테스트" },
  { label: "웹툰 — 우산 도둑", href: "/webtoon", group: "체험·참여", desc: "퍼블릭아이디 웹툰 1호 10컷 전편", keywords: "웹툰 만화 우산도둑 디자인구독 캐릭터" },
  // 실적·인증
  { label: "실적", href: "/credibility", group: "실적·인증", desc: "같은 자리 시공 전후와 장소별 시공 사진, 함께한 고객사", keywords: "실적 레퍼런스 사례 시공사진 시공전후 전후사진 포트폴리오 학교앞 역 청사 광장 산책로" },
  { label: "인증·특허", href: "/credibility#credentials", group: "실적·인증", desc: "KIDP·사회적기업·GD 인증과 특허·성적서", keywords: "인증 특허 성적서 kidp gd 사회적기업 증빙" },
  { label: "결재에 붙일 서류", href: "/credibility#documents", group: "실적·인증", desc: "제안서 PDF 내려받기와 증서·성적서 사본 요청", keywords: "서류 결재 제안서 pdf 사업자등록증 통장사본 시험성적서 직접생산확인증명서 인증서 특허증 회사소개서" },
  // 소식
  { label: "소식 · 보도자료", href: "/news", group: "소식", desc: "보도자료와 활동 소식 전체", keywords: "뉴스 소식 활동 보도자료 언론 프레스 기사 press" },
  { label: "기업 블로그", href: "/blog", group: "소식", desc: "퍼블릭아이디의 이야기와 현장 소식", keywords: "블로그 글 이야기 현장" },
  { label: "영상관", href: "/videos", group: "소식", desc: "제품·구독 시리즈 설명영상(2~7분) + 1분 쇼츠 — 안전점검·노면표시재·디자인 구독·우리회사OS", keywords: "영상 유튜브 동영상 쇼츠 롱폼 설명영상 영상관 스쿨존 노면표시재 디자인구독" },
  { label: "이용약관·환불정책", href: "/terms", group: "회사소개", desc: "상품·우리회사OS 구매 약관과 배송·교환·반품·환불 규정", keywords: "이용약관 약관 환불 환불정책 청약철회 취소 결제 반품 규정" },
  { label: "상담·견적 문의", href: "/contact", group: "회사소개", desc: "상담·견적 문의 — 영업일 기준 빠른 회신", keywords: "문의 상담 연락 전화 이메일 컨택" },
  // 스토어(외부)
  { label: "문구 스티커 한 장부터 사기", href: "/products#stickers", group: "스토어", desc: "단차주의·계단주의·미끄럼주의 등 600×100mm 한 장 12,000원", keywords: "단차주의 계단주의 미끄럼주의 추락주의 신발장 뛰지마시오 금연 금연구역 흡연구역 지게차 바닥스티커 스티커 한장 낱장 낱개 구매 사기 논슬립 스토어 쿠팡 택배 발빠짐 손잡이 방화셔터" },
  { label: "네이버 스마트스토어", href: "https://smartstore.naver.com/public-id", group: "스토어", desc: "네이버에서 바로 구매", keywords: "스마트스토어 네이버 구매 쇼핑", external: true },
  { label: "네이버 블로그", href: "https://blog.naver.com/public-id", group: "소식", desc: "네이버 블로그 최신 글", keywords: "네이버 블로그", external: true },
];

// 2026-12-04 우리회사OS 줄은 "구독 서비스"가 아니라 제 이름 묶음으로(구독 상품이 아니다) · 문의 = 회사소개 · 네이버 블로그 = 소식
export const SEARCH_GROUPS = ["회사소개", "제품", "우리회사OS", "구독 서비스", "체험·참여", "실적·인증", "소식", "스토어"];
