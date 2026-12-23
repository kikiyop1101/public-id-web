// 우리회사OS 10가지 일 — 상세페이지(/os/jobs/<slug>) 자료. 2026-12-04 대표 "상세페이지를 좀 더 보기 좋게 … 설명도 더욱 간결하면서 보는사람이 이해하기 쉽게".
// 이름·한 줄은 src/lib/os-lineup.ts(OS_JOBS)와 같다. 사실 출처 = 볼트 Agent/관리본부/PI-OS/배포판/우리회사OS-10종-정본.json · 홍보 정본 os-promo-canon.md.
// 이 파일은 볼트 Agent/관리본부/우리회사OS/_만드는-도구/홈페이지-일-상세/gen_os_jobs_ts.py가 만든다 — 글 = 같은 폴더 jobs.json · 결과 그림과 시키는 말 = results.py(지금 파는 묶음을 실제로 돌려 찍음) · 도구 이름과 값 = 묶음 목록·10종 정본.

/** 첫 화면의 탭 하나 — 도구 이름 · 시키는 말 · 실제로 나온 결과(가상의 회사 자료). pc = 1280×1120, phone = 780×960, full = 결과 전체 */
export type OsJobStage = { name: string; ask: string; detail: string; pc: string; phone: string; full: string; line: string }

export type OsJobFilm = { src: string; poster: string; alt: string }

export type OsJobDetail = {
  slug: string
  name: string
  line: string
  /** 약속 한 문장 — 줄바꿈(\n) 포함, 두 줄 이내 */
  title: string
  sub: string
  /** 사장님이 한마디(첫 탭의 말) — /os 목록과 첫 화면이 같이 쓴다 */
  ask: string
  /** 사람이 확인할 것 한 줄 */
  check: string
  stage: OsJobStage[]
  /** 따로 사는 묶음에 든 도구 전부 */
  tools: { name: string; line: string }[]
  /** 따로 사는 묶음값(부가세 포함) */
  price: number
  /** 하지 않는 것 */
  nots: string[]
  pains: string[]
  /** 첫 화면의 짧은 루프 영상(연출 장면 · AI 생성) — 없으면 null */
  film: OsJobFilm | null
  /** 이 일만 따로 사는 묶음의 구매 주소(판매 중일 때만) */
  store: string | null
  paths: { free: string | null; quote: boolean; build: boolean }
  related: string[]
  faq: { q: string; a: string }[]
}

export const OS_JOB_DETAILS: OsJobDetail[] = [
  {
    "slug": "scan",
    "name": "업무진단",
    "line": "우리 회사에서 AI에 맡길 일의 순서",
    "title": "무엇부터 AI에 맡길지,\n순서를 정해 드립니다",
    "sub": "되풀이하는 일을 서너 가지만 말씀하시면 일마다 점수를 매겨 맡길 순서를 정합니다. 점수는 도구가 늘 같은 규칙으로 계산합니다.",
    "ask": "뭐부터 AI한테 맡겨야 해?",
    "check": "오늘 바로 시켜 볼 첫 일까지 알려 드립니다.",
    "stage": [
      {
        "name": "업무진단",
        "ask": "뭐부터 AI한테 맡겨야 해?",
        "detail": "매일 견적서 1시간, 현장 사진 정리 30분, 블로그 글 일주일에 3시간, 근태 한 달에 4시간",
        "pc": "/os/result/scan-1-pc-v5.webp",
        "phone": "/os/result/scan-1-m-v5.webp",
        "full": "/os/result/scan-1-full-v5.webp",
        "line": "되풀이하는 일마다 점수를 매겨 AI에 맡길 순서를 정합니다"
      },
      {
        "name": "회사설명서",
        "ask": "우리 회사 규칙 정리해 줘",
        "detail": "",
        "pc": "/os/result/scan-2-pc-v5.webp",
        "phone": "/os/result/scan-2-m-v5.webp",
        "full": "/os/result/scan-2-full-v5.webp",
        "line": "회사 규칙과 말투를 AI가 매번 읽는 설명서로 정리합니다"
      },
      {
        "name": "AI직원점검",
        "ask": "우리 챗봇 제대로 답하나 봐 줘",
        "detail": "",
        "pc": "/os/result/scan-3-pc-v5.webp",
        "phone": "/os/result/scan-3-m-v5.webp",
        "full": "/os/result/scan-3-full-v5.webp",
        "line": "시험 질문 30개 안팎을 만들고, 챗봇이 한 답을 넣으시면 값, 환불, 개인정보에서 틀린 곳을 찾습니다"
      }
    ],
    "tools": [
      {
        "name": "업무진단",
        "line": "되풀이하는 일마다 점수를 매겨 AI에 맡길 순서를 정합니다"
      },
      {
        "name": "회사설명서",
        "line": "회사 규칙과 말투를 AI가 매번 읽는 설명서로 정리합니다"
      },
      {
        "name": "AI직원점검",
        "line": "시험 질문 30개 안팎을 만들고, 챗봇이 한 답을 넣으시면 값, 환불, 개인정보에서 틀린 곳을 찾습니다"
      }
    ],
    "price": 300000,
    "nots": [
      "자동화를 대신 구축해 주지 않습니다. 맡길 순서를 정하는 데까지입니다",
      "챗봇에 접속하거나 챗봇 설정을 바꾸지 않습니다",
      "회사 규칙을 스스로 정하지 않습니다. 정하는 것은 사람입니다"
    ],
    "pains": [
      "무엇을 AI에 맡길지 모릅니다",
      "영상만 보다 하루가 갑니다",
      "직원을 설득할 근거가 없습니다"
    ],
    "film": {
      "src": "/os/film/scan-v4.mp4",
      "poster": "/os/film/scan-v4.webp",
      "alt": "책상 앞에 앉은 사장님이 휴대폰에 대고 묻고, 답을 읽으며 고개를 끄덕인다"
    },
    "store": "https://www.latpeed.com/products/8rhcp",
    "paths": {
      "free": "/os#scan",
      "quote": false,
      "build": true
    },
    "related": [
      "customer",
      "quote",
      "money"
    ],
    "faq": [
      {
        "q": "로그인이 필요한가요?",
        "a": "로그인이나 정보 입력이 없습니다."
      },
      {
        "q": "이미 챗봇을 쓰고 있는데요?",
        "a": "업무진단에 함께 든 AI 직원 점검으로 챗봇 답을 시험 질문 30개 안팎으로 채점하고, 챗봇에 준 지침서에서 강조어·되풀이 지시·서로 부딪히는 줄·날짜가 지난 줄을 찾아 고쳐 쓸 초안을 만듭니다."
      }
    ]
  },
  {
    "slug": "quote",
    "name": "견적청구",
    "line": "견적 3안부터 명세서, 계약서 확인, 수금 문자까지",
    "title": "들은 내용만 말하면\n견적서 한 장이 나옵니다",
    "sub": "명세서와 청구서, 입금 확인, 수금 문자까지 이어집니다. 비교해서 보여 드릴 때는 세 가지 안으로도 나눠 드립니다.",
    "ask": "박 사장님 견적서 만들어 줘",
    "check": "합계와 부가세는 도구가 계산합니다. 보내는 것은 사장님이 직접 하십니다.",
    "stage": [
      {
        "name": "견적서",
        "ask": "박 사장님 견적서 만들어 줘",
        "detail": "테이블 4개 280,000원, 벤치 2개 190,000원, 바 의자 6개 95,000원, 배송·설치 150,000원",
        "pc": "/os/result/quote-1-pc-v5.webp",
        "phone": "/os/result/quote-1-m-v5.webp",
        "full": "/os/result/quote-1-full-v5.webp",
        "line": "들은 내용으로 바로 보낼 견적서를 만듭니다. 비교할 때는 세 가지 안으로 나눕니다"
      },
      {
        "name": "거래명세서",
        "ask": "거래명세서 만들어 줘",
        "detail": "8월에 납품한 목록",
        "pc": "/os/result/quote-2-pc-v5.webp",
        "phone": "/os/result/quote-2-m-v5.webp",
        "full": "/os/result/quote-2-full-v5.webp",
        "line": "납품한 기록으로 거래처마다 거래명세서를 만듭니다"
      },
      {
        "name": "계약서점검",
        "ask": "이 계약서 봐 줘",
        "detail": "받은 계약서 파일",
        "pc": "/os/result/quote-3-pc-v5.webp",
        "phone": "/os/result/quote-3-m-v5.webp",
        "full": "/os/result/quote-3-full-v5.webp",
        "line": "받은 계약서에서 빠진 조항과 불리할 수 있는 문장을 서명 전에 찾습니다"
      },
      {
        "name": "청구서와 입금확인",
        "ask": "청구서 만들어 줘",
        "detail": "납품 건과 통장 내역",
        "pc": "/os/result/quote-4-pc-v5.webp",
        "phone": "/os/result/quote-4-m-v5.webp",
        "full": "/os/result/quote-4-full-v5.webp",
        "line": "청구서를 만들고 통장 내역과 맞춰 덜 들어온 돈을 찾습니다"
      },
      {
        "name": "수금문자",
        "ask": "돈 안 준 데 문자 써 줘",
        "detail": "받을 돈 목록",
        "pc": "/os/result/quote-5-pc-v5.webp",
        "phone": "/os/result/quote-5-m-v5.webp",
        "full": "/os/result/quote-5-full-v5.webp",
        "line": "밀린 날수에 맞춘 문자와 오늘 연락할 순서를 만듭니다"
      }
    ],
    "tools": [
      {
        "name": "견적서",
        "line": "들은 내용으로 바로 보낼 견적서를 만듭니다. 비교할 때는 세 가지 안으로 나눕니다"
      },
      {
        "name": "거래명세서",
        "line": "납품한 기록으로 거래처마다 거래명세서를 만듭니다"
      },
      {
        "name": "계약서점검",
        "line": "받은 계약서에서 빠진 조항과 불리할 수 있는 문장을 서명 전에 찾습니다"
      },
      {
        "name": "청구서와 입금확인",
        "line": "청구서를 만들고 통장 내역과 맞춰 덜 들어온 돈을 찾습니다"
      },
      {
        "name": "수금문자",
        "line": "밀린 날수에 맞춘 문자와 오늘 연락할 순서를 만듭니다"
      }
    ],
    "price": 750000,
    "nots": [
      "견적서·명세서·문자를 대신 보내지 않습니다. 보내는 것은 사장님이 직접 합니다",
      "단가를 지어내지 않습니다. 모르는 값은 여쭤봅니다",
      "법률 자문이 아닙니다. 계약서 최종 판단은 변호사에게 받으세요",
      "세금계산서를 발행하지 않습니다. 홈택스에서 직접 하십니다"
    ],
    "pains": [
      "견적서 한 장에 반나절이 갑니다",
      "면적·옵션 계산을 손으로 합니다",
      "입금 독촉 문자를 자꾸 미룹니다"
    ],
    "film": {
      "src": "/os/film/quote-v4.mp4",
      "poster": "/os/film/quote-v4.webp",
      "alt": "바닥재 견본을 펼쳐 둔 시공 사장님이 휴대폰에 견적을 부탁하고, 답을 보며 웃는다"
    },
    "store": "https://www.latpeed.com/products/GWXB-",
    "paths": {
      "free": "/os/demo",
      "quote": true,
      "build": true
    },
    "related": [
      "money",
      "stock",
      "assistant"
    ],
    "faq": [
      {
        "q": "세금계산서도 발행해 주나요?",
        "a": "세금계산서 발행과 문자·메일 발송은 하지 않습니다. 보내는 것은 직접 하십니다."
      }
    ]
  },
  {
    "slug": "money",
    "name": "돈관리",
    "line": "이번 달 마감, 90일 잔액, 새는 고정비, 남는 장사인지",
    "title": "언제 돈이 모자랄지\n미리 알려 드립니다",
    "sub": "통장 잔액과 나갈 돈, 들어올 돈만 말씀하시면 90일치를 하루씩 계산합니다. 월말 마감과 마진, 새는 구독료도 봅니다.",
    "ask": "언제 돈이 모자라?",
    "check": "가장 적게 남는 날과 금액을 먼저 말해 줍니다. 대출이나 투자는 권하지 않습니다.",
    "stage": [
      {
        "name": "자금달력",
        "ask": "언제 돈이 모자라?",
        "detail": "통장 120만 원, 월세 5일 220만 원, 급여 10일 390만 원, 카드 매출 하루 30만 원쯤",
        "pc": "/os/result/money-1-pc-v5.webp",
        "phone": "/os/result/money-1-m-v5.webp",
        "full": "/os/result/money-1-full-v5.webp",
        "line": "통장 잔액과 들어올 돈, 나갈 돈으로 90일 동안 돈이 모자라는 날을 찾습니다"
      },
      {
        "name": "월말마감",
        "ask": "이번 달 얼마 벌었어?",
        "detail": "7월 매출과 지출",
        "pc": "/os/result/money-2-pc-v5.webp",
        "phone": "/os/result/money-2-m-v5.webp",
        "full": "/os/result/money-2-full-v5.webp",
        "line": "한 달 매출과 비용을 마감 보고서 한 장으로 정리합니다"
      },
      {
        "name": "마진계산",
        "ask": "이거 팔면 얼마 남아?",
        "detail": "상품 값과 원가, 수수료",
        "pc": "/os/result/money-3-pc-v5.webp",
        "phone": "/os/result/money-3-m-v5.webp",
        "full": "/os/result/money-3-full-v5.webp",
        "line": "상품마다 팔아서 남는 돈과 밑지지 않는 값을 계산합니다"
      },
      {
        "name": "고정비점검",
        "ask": "매달 뭐가 빠져나가는지 봐 줘",
        "detail": "카드와 통장 내역",
        "pc": "/os/result/money-4-pc-v5.webp",
        "phone": "/os/result/money-4-m-v5.webp",
        "full": "/os/result/money-4-full-v5.webp",
        "line": "카드와 통장 내역에서 매달 새는 구독료와 고정비를 찾습니다"
      },
      {
        "name": "증빙정리",
        "ask": "부가세 신고 자료 정리해 줘",
        "detail": "받은 영수증과 세금계산서",
        "pc": "/os/result/money-5-pc-v5.webp",
        "phone": "/os/result/money-5-m-v5.webp",
        "full": "/os/result/money-5-full-v5.webp",
        "line": "부가세 신고 전에 빠진 증빙을 찾습니다"
      }
    ],
    "tools": [
      {
        "name": "월말마감",
        "line": "한 달 매출과 비용을 마감 보고서 한 장으로 정리합니다"
      },
      {
        "name": "자금달력",
        "line": "통장 잔액과 들어올 돈, 나갈 돈으로 90일 동안 돈이 모자라는 날을 찾습니다"
      },
      {
        "name": "고정비점검",
        "line": "카드와 통장 내역에서 매달 새는 구독료와 고정비를 찾습니다"
      },
      {
        "name": "증빙정리",
        "line": "부가세 신고 전에 빠진 증빙을 찾습니다"
      },
      {
        "name": "마진계산",
        "line": "상품마다 팔아서 남는 돈과 밑지지 않는 값을 계산합니다"
      },
      {
        "name": "엑셀합치기",
        "line": "달마다 나뉜 엑셀 파일을 한 장으로 합칩니다"
      }
    ],
    "price": 670000,
    "nots": [
      "은행·카드사·홈택스에 접속하지 않습니다. 내려받은 파일을 넣습니다",
      "세무 신고나 기장을 대신하지 않습니다. 세무사와 확인하세요",
      "가격을 자동으로 바꾸지 않습니다. 가격을 정하는 것은 사장님입니다",
      "이체·결제·해지를 대신하지 않습니다"
    ],
    "pains": [
      "월말마다 숫자를 맞춥니다",
      "팔수록 손해인 품목을 모릅니다",
      "급여날 잔액이 걱정됩니다"
    ],
    "film": {
      "src": "/os/film/money-v4.mp4",
      "poster": "/os/film/money-v4.webp",
      "alt": "가게 카운터에서 장부를 편 사장님이 휴대폰에 묻고, 답을 읽으며 안도한다"
    },
    "store": "https://www.latpeed.com/products/1WlfB",
    "paths": {
      "free": null,
      "quote": true,
      "build": true
    },
    "related": [
      "quote",
      "stock",
      "customer"
    ],
    "faq": [
      {
        "q": "세무 신고도 해 주나요?",
        "a": "세무 자문이나 신고 대행은 아닙니다. 점검할 곳만 짚어 드립니다."
      }
    ]
  },
  {
    "slug": "people",
    "name": "사람관리",
    "line": "채용 공고, 알바 근태·주휴수당, 인수인계",
    "title": "알바 급여와 주휴수당,\n명세서까지 나옵니다",
    "sub": "근무 요일과 시간, 시급만 말씀하시면 됩니다. 채용공고와 면접 질문, 인수인계서도 함께 들어 있습니다.",
    "ask": "알바 급여 계산해 줘. 주휴수당 줘야 돼?",
    "check": "4대보험과 소득세는 계산하지 않습니다. 애매한 법 판단은 고용노동부 1350으로 안내합니다.",
    "stage": [
      {
        "name": "알바급여",
        "ask": "알바 급여 계산해 줘. 주휴수당 줘야 돼?",
        "detail": "민지 월화수목 10~15시, 준호 토일 12~18시, 시급 10,500원",
        "pc": "/os/result/people-1-pc-v5.webp",
        "phone": "/os/result/people-1-m-v5.webp",
        "full": "/os/result/people-1-full-v5.webp",
        "line": "일한 시간으로 주휴수당까지 계산해 임금명세서를 만듭니다"
      },
      {
        "name": "채용",
        "ask": "알바 구하는 글 써 줘",
        "detail": "하는 일과 시간, 시급",
        "pc": "/os/result/people-2-pc-v5.webp",
        "phone": "/os/result/people-2-m-v5.webp",
        "full": "/os/result/people-2-full-v5.webp",
        "line": "채용 공고와 면접 질문을 쓰고 지원서를 표로 정리합니다"
      },
      {
        "name": "인수인계",
        "ask": "그만두는 직원 인수인계서 만들어 줘",
        "detail": "맡던 일 목록",
        "pc": "/os/result/people-3-pc-v5.webp",
        "phone": "/os/result/people-3-m-v5.webp",
        "full": "/os/result/people-3-full-v5.webp",
        "line": "인수인계서와 새 직원의 첫 2주 일정표를 만듭니다"
      }
    ],
    "tools": [
      {
        "name": "채용",
        "line": "채용 공고와 면접 질문을 쓰고 지원서를 표로 정리합니다"
      },
      {
        "name": "알바급여",
        "line": "일한 시간으로 주휴수당까지 계산해 임금명세서를 만듭니다"
      },
      {
        "name": "인수인계",
        "line": "인수인계서와 새 직원의 첫 2주 일정표를 만듭니다"
      }
    ],
    "price": 450000,
    "nots": [
      "채용 사이트에 올리거나 지원자를 합격·불합격으로 정하지 않습니다",
      "4대보험과 소득세는 계산하지 않습니다",
      "노무 자문이 아닙니다. 최종 지급액은 노무사나 고용노동부 1350에서 확인하세요",
      "급여 이체와 명세서 발송을 하지 않습니다"
    ],
    "pains": [
      "주휴수당 계산이 헷갈립니다",
      "공고에 쓰면 안 되는 말이 걱정입니다",
      "그만두면 업무가 함께 사라집니다"
    ],
    "film": {
      "src": "/os/film/people-v4.mp4",
      "poster": "/os/film/people-v4.webp",
      "alt": "카페 사장님이 빈 근무표를 보며 휴대폰에 말하고, 답을 확인하며 고개를 끄덕인다"
    },
    "store": "https://www.latpeed.com/products/SJiMY",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "customer",
      "docs"
    ],
    "faq": [
      {
        "q": "4대보험도 계산해 주나요?",
        "a": "4대보험과 소득세는 계산하지 않습니다. 직원 5명 이상인 가게의 연장·야간·휴일 가산수당은 계산합니다."
      }
    ]
  },
  {
    "slug": "customer",
    "name": "손님응대",
    "line": "리뷰 답글·문의 답변·예약 문자를 가게 말투로",
    "title": "리뷰 답글과 예약 문자,\n가게 말투로 먼저 써 둡니다",
    "sub": "읽어 보고 복사해서 붙이시면 됩니다. 별점 낮은 리뷰는 사장님이 먼저 보시도록 맨 위에 따로 모아 드립니다.",
    "ask": "리뷰 답글 달아 줘. 말투는 푸근하게",
    "check": "해 드릴 조치는 사장님이 정하신 것만 씁니다. 답글과 문자를 올리고 보내는 것은 사장님이 하십니다.",
    "stage": [
      {
        "name": "리뷰답글",
        "ask": "리뷰 답글 달아 줘. 말투는 푸근하게",
        "detail": "별 5 물회 시원해요 · 별 2 40분 기다렸고 머리카락이 나왔어요 · 별 4 주차가 힘들어요",
        "pc": "/os/result/customer-1-pc-v5.webp",
        "phone": "/os/result/customer-1-m-v5.webp",
        "full": "/os/result/customer-1-full-v5.webp",
        "line": "리뷰마다 답글을 쓰고 별점 낮은 리뷰는 맨 위에 모읍니다"
      },
      {
        "name": "문의답변",
        "ask": "카톡 온 거 답해 줘",
        "detail": "자주 오는 문의 목록",
        "pc": "/os/result/customer-2-pc-v5.webp",
        "phone": "/os/result/customer-2-m-v5.webp",
        "full": "/os/result/customer-2-full-v5.webp",
        "line": "자주 오는 문의에 답변 초안을 씁니다"
      },
      {
        "name": "고객문자",
        "ask": "예약 확인 문자 써 줘",
        "detail": "",
        "pc": "/os/result/customer-3-pc-v5.webp",
        "phone": "/os/result/customer-3-m-v5.webp",
        "full": "/os/result/customer-3-full-v5.webp",
        "line": "예약 확인, 감사, 후기 부탁 같은 문자를 상황마다 세 가지로 씁니다"
      },
      {
        "name": "예약관리",
        "ask": "예약 정리해 줘",
        "detail": "이번 주 예약 목록",
        "pc": "/os/result/customer-4-pc-v5.webp",
        "phone": "/os/result/customer-4-m-v5.webp",
        "full": "/os/result/customer-4-full-v5.webp",
        "line": "예약 목록으로 확인 문자와 일주일 일정표를 만듭니다"
      },
      {
        "name": "재방문문자",
        "ask": "안 온 지 오래된 손님 찾아 줘",
        "detail": "다녀간 손님 기록",
        "pc": "/os/result/customer-5-pc-v5.webp",
        "phone": "/os/result/customer-5-m-v5.webp",
        "full": "/os/result/customer-5-full-v5.webp",
        "line": "올 때가 지난 단골을 찾고 보낼 문자를 씁니다"
      },
      {
        "name": "성적통지문",
        "ask": "성적표 만들어 줘",
        "detail": "8월 월말평가 점수",
        "pc": "/os/result/customer-6-pc-v5.webp",
        "phone": "/os/result/customer-6-m-v5.webp",
        "full": "/os/result/customer-6-full-v5.webp",
        "line": "시험 성적으로 학생마다 통지문과 학부모 문자를 만듭니다"
      }
    ],
    "tools": [
      {
        "name": "리뷰답글",
        "line": "리뷰마다 답글을 쓰고 별점 낮은 리뷰는 맨 위에 모읍니다"
      },
      {
        "name": "문의답변",
        "line": "자주 오는 문의에 답변 초안을 씁니다"
      },
      {
        "name": "고객문자",
        "line": "예약 확인, 감사, 후기 부탁 같은 문자를 상황마다 세 가지로 씁니다"
      },
      {
        "name": "예약관리",
        "line": "예약 목록으로 확인 문자와 일주일 일정표를 만듭니다"
      },
      {
        "name": "재방문문자",
        "line": "올 때가 지난 단골을 찾고 보낼 문자를 씁니다"
      },
      {
        "name": "성적통지문",
        "line": "시험 성적으로 학생마다 통지문과 학부모 문자를 만듭니다"
      }
    ],
    "price": 480000,
    "nots": [
      "답글과 문자를 대신 올리거나 보내지 않습니다. 사장님이 직접 합니다",
      "리뷰와 문의를 자동으로 가져오지 않습니다. 파일을 넣습니다",
      "별점 낮은 리뷰에 보상이나 조치를 마음대로 약속하지 않습니다. 사장님이 정하신 것만 씁니다",
      "광고성 문자의 수신 동의를 대신 받아 주지 않습니다"
    ],
    "pains": [
      "리뷰 답글이 밀립니다",
      "같은 문의에 매번 다시 씁니다",
      "예약 확인 문자를 한 통씩 보냅니다"
    ],
    "film": {
      "src": "/os/film/customer-v4.mp4",
      "poster": "/os/film/customer-v4.webp",
      "alt": "원두 가게 포장대에서 사장님이 휴대폰에 말하고, 답을 읽으며 웃는다"
    },
    "store": "https://www.latpeed.com/products/SwOwc",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "docs",
      "content",
      "money"
    ],
    "faq": [
      {
        "q": "답글을 대신 올려 주나요?",
        "a": "초안까지만 만듭니다. 올리는 것은 사장님이 하십니다."
      }
    ]
  },
  {
    "slug": "content",
    "name": "홍보콘텐츠",
    "line": "블로그·쇼츠 대본·SNS 글·상세페이지를 도구별로",
    "title": "주제만 말하면\n올릴 글이 나옵니다",
    "sub": "인스타 카드 그림과 블로그 글, 쇼츠 대본, 상품 상세페이지를 만듭니다. 지나친 광고 표현과 빠진 자료는 도구가 잡아냅니다.",
    "ask": "인스타 카드 글 써 줘",
    "check": "빵 사진은 AI로 만든 예시 장면이고, 실제로는 사장님이 찍은 사진을 넣습니다. 네이버 블로그에 올리는 것은 사장님이 하십니다.",
    "stage": [
      {
        "name": "SNS글",
        "ask": "인스타 카드 글 써 줘",
        "detail": "소금빵 3천 원, 아침 8시와 낮 12시에 구워요. 집에서 어떻게 데우냐고 자주들 물어보세요",
        "pc": "/os/result/content-1-pc-v5.webp",
        "phone": "/os/result/content-1-m-v5.webp",
        "full": "/os/result/content-1-full-v5.webp",
        "line": "인스타그램 카드와 스레드, 유튜브 쇼츠에 올릴 글을 채널마다 다르게 씁니다. 빵 사진은 AI로 만든 예시이고 실제로는 찍으신 사진을 넣습니다"
      },
      {
        "name": "블로그",
        "ask": "'초등 영어 파닉스 언제까지' 블로그 글 하나 써 줘",
        "detail": "공주에 있는 교습소, 원장 14년, 겨울방학 특강 1월 5일 시작",
        "pc": "/os/result/content-2-pc-v5.webp",
        "phone": "/os/result/content-2-m-v5.webp",
        "full": "/os/result/content-2-full-v5.webp",
        "line": "네이버에 바로 붙일 블로그 글을 제목부터 사진 자리까지 씁니다"
      },
      {
        "name": "쇼츠대본",
        "ask": "쇼츠 대본 써 줘",
        "detail": "아침 8시에 나오는 소금빵, 근처로 출근하는 직장인이 봤으면 좋겠어요",
        "pc": "/os/result/content-3-pc-v5.webp",
        "phone": "/os/result/content-3-m-v5.webp",
        "full": "/os/result/content-3-full-v5.webp",
        "line": "컷마다 화면, 할 말, 화면 글씨를 나눈 촬영용 콘티와 자막을 만듭니다"
      },
      {
        "name": "상세페이지",
        "ask": "상세페이지 만들어 줘",
        "detail": "드립백 커피 30개입 24,900원, 사진 네 장",
        "pc": "/os/result/content-4-pc-v5.webp",
        "phone": "/os/result/content-4-m-v5.webp",
        "full": "/os/result/content-4-full-v5.webp",
        "line": "상품 이야기와 사진으로 스마트스토어에 올릴 상세페이지 그림을 만듭니다. 커피 사진은 AI로 만든 예시이고 실제로는 찍으신 사진을 넣습니다"
      }
    ],
    "tools": [
      {
        "name": "SNS글",
        "line": "인스타그램 카드와 스레드, 유튜브 쇼츠에 올릴 글을 채널마다 다르게 씁니다"
      },
      {
        "name": "블로그",
        "line": "네이버에 바로 붙일 블로그 글을 제목부터 사진 자리까지 씁니다"
      },
      {
        "name": "쇼츠대본",
        "line": "컷마다 화면, 할 말, 화면 글씨를 나눈 촬영용 콘티와 자막을 만듭니다"
      },
      {
        "name": "상세페이지",
        "line": "상품 이야기와 사진으로 스마트스토어에 올릴 상세페이지 그림을 만듭니다"
      }
    ],
    "price": 920000,
    "nots": [
      "사장님 승인 없이는 아무것도 올리지 않습니다",
      "영상을 촬영·편집하지 않습니다. 대본과 촬영 순서까지입니다",
      "블로그에 자동으로 올리지 않습니다",
      "사진을 만들어 주지 않습니다. 찍으신 사진을 넣습니다"
    ],
    "pains": [
      "SNS를 3일 하고 멈췄습니다",
      "글 하나에 시간이 너무 듭니다",
      "다음 소재가 떠오르지 않습니다"
    ],
    "film": {
      "src": "/os/film/content-v4.mp4",
      "poster": "/os/film/content-v4.webp",
      "alt": "빵집 사장님이 갓 구운 소금빵 앞에서 휴대폰에 말하고, 답을 보며 웃는다"
    },
    "store": "https://www.latpeed.com/products/DW3Ph",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "customer",
      "docs",
      "money"
    ],
    "faq": [
      {
        "q": "영상까지 만들어 주나요?",
        "a": "촬영·편집은 하지 않습니다. 대본과 촬영 순서까지 만듭니다."
      },
      {
        "q": "SNS에 자동으로 올려 주나요?",
        "a": "인스타그램·쓰레드·유튜브 쇼츠 게시는 사장님 계정을 연결하는 설정이 먼저 필요합니다. 네이버 블로그·티스토리는 글 작성까지만 하고 게시는 직접 붙여넣습니다."
      }
    ]
  },
  {
    "slug": "docs",
    "name": "회사문서",
    "line": "회사 소개서·공지문·가격표·회의록",
    "title": "말 한마디면\n붙이고 보낼 한 장이 나옵니다",
    "sub": "적어 주신 내용으로 안내문과 메뉴판, 회사 소개서, 회의록을 만듭니다. 요일과 날짜는 도구가 맞춰 봅니다.",
    "ask": "설 연휴 안내문 만들어서 문에 붙일 거야",
    "check": "인쇄하면 A4 한 장입니다. 붙이고 보내는 것은 사장님이 하십니다.",
    "stage": [
      {
        "name": "안내문",
        "ask": "설 연휴 안내문 만들어서 문에 붙일 거야",
        "detail": "2027년 2월 6일부터 8일까지 쉬고 9일 11시에 문 열어",
        "pc": "/os/result/docs-1-pc-v5.webp",
        "phone": "/os/result/docs-1-m-v5.webp",
        "full": "/os/result/docs-1-full-v5.webp",
        "line": "쉬는 날, 값 변경, 행사 안내문을 A4 한 장으로 만듭니다"
      },
      {
        "name": "가격표",
        "ask": "메뉴판 만들어 줘",
        "detail": "메뉴와 값",
        "pc": "/os/result/docs-2-pc-v5.webp",
        "phone": "/os/result/docs-2-m-v5.webp",
        "full": "/os/result/docs-2-full-v5.webp",
        "line": "메뉴판과 가격표를 인쇄할 수 있게 만듭니다"
      },
      {
        "name": "회사소개서",
        "ask": "회사 소개서 만들어 줘",
        "detail": "하는 일과 연락처",
        "pc": "/os/result/docs-3-pc-v5.webp",
        "phone": "/os/result/docs-3-m-v5.webp",
        "full": "/os/result/docs-3-full-v5.webp",
        "line": "우리 회사 소개서를 A4 한 장으로 만듭니다"
      },
      {
        "name": "회의록",
        "ask": "회의록 정리해 줘",
        "detail": "회의 녹취",
        "pc": "/os/result/docs-4-pc-v5.webp",
        "phone": "/os/result/docs-4-m-v5.webp",
        "full": "/os/result/docs-4-full-v5.webp",
        "line": "회의 녹취로 회의록과 할 일, 보낼 메일을 만듭니다"
      }
    ],
    "tools": [
      {
        "name": "회사소개서",
        "line": "우리 회사 소개서를 A4 한 장으로 만듭니다"
      },
      {
        "name": "안내문",
        "line": "쉬는 날, 값 변경, 행사 안내문을 A4 한 장으로 만듭니다"
      },
      {
        "name": "가격표",
        "line": "메뉴판과 가격표를 인쇄할 수 있게 만듭니다"
      },
      {
        "name": "회의록",
        "line": "회의 녹취로 회의록과 할 일, 보낼 메일을 만듭니다"
      }
    ],
    "price": 140000,
    "nots": [
      "없는 내용을 지어 쓰지 않습니다. 말씀하신 내용으로 만듭니다",
      "어디에도 자동으로 보내거나 올리지 않습니다",
      "회의를 녹음하거나 글로 옮기지 않습니다",
      "사진과 로고를 편집하는 도구가 아닙니다"
    ],
    "pains": [
      "회사 소개서가 늘 미뤄집니다",
      "휴무 공지 한 장에 시간이 듭니다",
      "회의만 하고 남는 게 없습니다"
    ],
    "film": {
      "src": "/os/film/docs-v4.mp4",
      "poster": "/os/film/docs-v4.webp",
      "alt": "회의를 마친 대표가 공책을 보며 휴대폰에 말하고, 답을 확인한다"
    },
    "store": "https://www.latpeed.com/products/oq0UK",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "customer",
      "money",
      "people"
    ],
    "faq": []
  },
  {
    "slug": "stock",
    "name": "재고발주",
    "line": "지금 재고, 발주할 때, 반품이 느는 이유",
    "title": "발주할 품목부터\n한눈에 보입니다",
    "sub": "지금 재고와 요즘 나간 양, 주문하면 걸리는 날만 말씀하시면 품목마다 주문할 날과 수량을 계산합니다.",
    "ask": "뭘 언제 얼마나 시켜야 해?",
    "check": "물건이 오기 전에 떨어질 품목부터 알려 줍니다. 주문은 사장님이 직접 하십니다.",
    "stage": [
      {
        "name": "발주시점",
        "ask": "뭘 언제 얼마나 시켜야 해?",
        "detail": "박스 A형 420개, 30일에 900개 나감, 주문하면 5일 · 종이완충재 18묶음, 30일에 90묶음, 10일",
        "pc": "/os/result/stock-1-pc-v5.webp",
        "phone": "/os/result/stock-1-m-v5.webp",
        "full": "/os/result/stock-1-full-v5.webp",
        "line": "지금 재고와 나가는 빠르기로 언제 몇 개를 시킬지 계산합니다"
      },
      {
        "name": "재고대장",
        "ask": "재고 장부 만들어 줘",
        "detail": "들어오고 나간 기록",
        "pc": "/os/result/stock-2-pc-v5.webp",
        "phone": "/os/result/stock-2-m-v5.webp",
        "full": "/os/result/stock-2-full-v5.webp",
        "line": "들어오고 나간 기록으로 재고 장부와 오래 묵은 물건을 봅니다"
      },
      {
        "name": "반품분석",
        "ask": "왜 이렇게 반품이 많아?",
        "detail": "반품 사유 목록",
        "pc": "/os/result/stock-3-pc-v5.webp",
        "phone": "/os/result/stock-3-m-v5.webp",
        "full": "/os/result/stock-3-full-v5.webp",
        "line": "반품이 많은 까닭과 먼저 고칠 것을 찾습니다"
      }
    ],
    "tools": [
      {
        "name": "발주시점",
        "line": "지금 재고와 나가는 빠르기로 언제 몇 개를 시킬지 계산합니다"
      },
      {
        "name": "재고대장",
        "line": "들어오고 나간 기록으로 재고 장부와 오래 묵은 물건을 봅니다"
      },
      {
        "name": "반품분석",
        "line": "반품이 많은 까닭과 먼저 고칠 것을 찾습니다"
      }
    ],
    "price": 380000,
    "nots": [
      "자동으로 발주하지 않습니다. 정하고 누르는 것은 사장님입니다",
      "판매 데이터를 자동으로 가져오지 않습니다",
      "수요를 예측하지 않습니다. 정해진 계산식으로만 계산합니다",
      "반품 승인과 환불 처리를 하지 않습니다"
    ],
    "pains": [
      "품절된 뒤에야 알게 됩니다",
      "창고에 얼마나 있는지 모릅니다",
      "반품이 왜 느는지 모릅니다"
    ],
    "film": {
      "src": "/os/film/stock-v4.mp4",
      "poster": "/os/film/stock-v4.webp",
      "alt": "창고 선반의 빈 칸 앞에서 사장님이 휴대폰에 묻고, 답을 보며 고개를 끄덕인다"
    },
    "store": "https://www.latpeed.com/products/RciCc",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "quote",
      "money"
    ],
    "faq": [
      {
        "q": "반품 원인도 알 수 있나요?",
        "a": "반품 사유를 나눠서 많은 원인부터 알려 드립니다."
      }
    ]
  },
  {
    "slug": "leads",
    "name": "일감찾기",
    "line": "뉴스에서 영업할 곳 후보, 지원사업 신청 자격 판정",
    "title": "받을 만한 지원사업과\n영업할 곳을 찾아 옵니다",
    "sub": "지원사업은 우리 회사 조건과 맞춰 보고 신청서 초안까지 씁니다. 영업할 곳은 뉴스에서 예산이 움직이는 기관을 찾습니다.",
    "ask": "우리가 신청할 만한 지원사업 뭐 있어?",
    "check": "들어 있는 전국 사업 4개와 맞춰 보고, 지역 공고는 AI가 웹에서 더 찾습니다. 선정을 약속하지 않습니다.",
    "stage": [
      {
        "name": "지원사업",
        "ask": "우리가 신청할 만한 지원사업 뭐 있어?",
        "detail": "대전 식품제조업, 직원 4명, 작년 매출 3억 2천",
        "pc": "/os/result/leads-1-pc-v5.webp",
        "phone": "/os/result/leads-1-m-v5.webp",
        "full": "/os/result/leads-1-full-v5.webp",
        "line": "지원사업이 우리 회사에 맞는지 따지고 신청서 초안을 씁니다"
      },
      {
        "name": "신청서 초안",
        "ask": "신청서 초안 써 줘",
        "detail": "고른 사업 하나와 지금 겪는 문제",
        "pc": "/os/result/leads-2-pc-v5.webp",
        "phone": "/os/result/leads-2-m-v5.webp",
        "full": "/os/result/leads-2-full-v5.webp",
        "line": "지원사업이 우리 회사에 맞는지 따지고 신청서 초안을 씁니다"
      },
      {
        "name": "영업처찾기",
        "ask": "영업할 데 찾아 줘",
        "detail": "찾는 지역과 업종",
        "pc": "/os/result/leads-3-pc-v5.webp",
        "phone": "/os/result/leads-3-m-v5.webp",
        "full": "/os/result/leads-3-full-v5.webp",
        "line": "뉴스에서 영업할 만한 기관과 업체를 찾아 순서를 매깁니다"
      }
    ],
    "tools": [
      {
        "name": "영업처찾기",
        "line": "뉴스에서 영업할 만한 기관과 업체를 찾아 순서를 매깁니다"
      },
      {
        "name": "지원사업",
        "line": "지원사업이 우리 회사에 맞는지 따지고 신청서 초안을 씁니다"
      }
    ],
    "price": 400000,
    "nots": [
      "나라장터 같은 입찰 공고는 모으지 않습니다",
      "기관에 자동으로 연락하지 않습니다. 연락은 사장님이 직접 합니다",
      "선정을 보장하지 않습니다. 최종 요건은 공고 원문으로 확인하세요",
      "신청서를 대신 제출하지 않습니다. 초안까지입니다",
      "연락처를 지어내지 않습니다"
    ],
    "pains": [
      "영업할 곳의 소식을 따로 찾아야 합니다",
      "우리도 지원사업 대상인지 모릅니다",
      "영업할 곳을 못 찾겠습니다"
    ],
    "film": {
      "src": "/os/film/leads-v4.mp4",
      "poster": "/os/film/leads-v4.webp",
      "alt": "창밖 동네를 바라보던 사장님이 휴대폰에 말하고, 답을 읽는다"
    },
    "store": "https://www.latpeed.com/products/Byfz-",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "quote",
      "docs",
      "assistant"
    ],
    "faq": [
      {
        "q": "지원사업에 선정되나요?",
        "a": "선정을 보장하지 않습니다. 최종 요건은 공고 원문으로 확인하셔야 합니다."
      },
      {
        "q": "입찰 공고도 모아 주나요?",
        "a": "입찰 공고는 모으지 않습니다. 구글 뉴스 기사 제목에서 영업할 곳 후보를 찾습니다."
      }
    ]
  },
  {
    "slug": "assistant",
    "name": "사장비서",
    "line": "아침 3분 브리핑과 메일 정리",
    "title": "메일도 할 일도\n급한 순서로 정리해 둡니다",
    "sub": "받은 메일을 급한 순서로 나누고 답장 초안까지 씁니다. 아침에는 할 일과 약속을 한 장으로 정리합니다.",
    "ask": "오늘 온 메일 정리해 줘. 답장은 뭐라고 해?",
    "check": "날짜나 값처럼 사장님만 아는 것은 약속하지 않고 빈칸으로 둡니다. 보내는 것은 사장님이 하십니다.",
    "stage": [
      {
        "name": "메일정리",
        "ask": "오늘 온 메일 정리해 줘. 답장은 뭐라고 해?",
        "detail": "간판 불이 안 들어온다는 메일, 현수막 견적 문의, 명함 재주문, 요금 연체 안내",
        "pc": "/os/result/assistant-1-pc-v5.webp",
        "phone": "/os/result/assistant-1-m-v5.webp",
        "full": "/os/result/assistant-1-full-v5.webp",
        "line": "받은 메일을 급한 순서로 나누고 답장 초안을 씁니다"
      },
      {
        "name": "아침브리핑",
        "ask": "오늘 뭐 해야 돼?",
        "detail": "할 일과 약속, 마감",
        "pc": "/os/result/assistant-2-pc-v5.webp",
        "phone": "/os/result/assistant-2-m-v5.webp",
        "full": "/os/result/assistant-2-full-v5.webp",
        "line": "오늘 할 일과 놓치면 안 되는 것을 아침마다 한 장으로 만듭니다"
      }
    ],
    "tools": [
      {
        "name": "아침브리핑",
        "line": "오늘 할 일과 놓치면 안 되는 것을 아침마다 한 장으로 만듭니다"
      },
      {
        "name": "메일정리",
        "line": "받은 메일을 급한 순서로 나누고 답장 초안을 씁니다"
      }
    ],
    "price": 160000,
    "nots": [
      "메일을 대신 보내지 않습니다. 답장 초안까지입니다",
      "메일함에 접속해 자동으로 가져오지 않습니다",
      "따로 설정하지 않으면 아무 데도 전송하지 않습니다"
    ],
    "pains": [
      "아침마다 뭐부터 할지 고민합니다",
      "급한 메일을 놓칩니다",
      "같은 답장을 매번 새로 씁니다"
    ],
    "film": {
      "src": "/os/film/assistant-v4.mp4",
      "poster": "/os/film/assistant-v4.webp",
      "alt": "아침 책상에서 커피를 든 사장님이 휴대폰에 묻고, 답을 보며 웃는다"
    },
    "store": "https://www.latpeed.com/products/H0X2X",
    "paths": {
      "free": null,
      "quote": false,
      "build": true
    },
    "related": [
      "quote",
      "money"
    ],
    "faq": [
      {
        "q": "메일을 대신 보내 주나요?",
        "a": "답장 초안까지만 만듭니다. 보내는 것은 사장님이 하십니다."
      }
    ]
  },
]

// 견적시스템 구매 주소(판매 중일 때만)
export const OS_QUOTE_STORE: string | null = "https://www.latpeed.com/products/PtgU0"

export const osJobBySlug = (slug: string) => OS_JOB_DETAILS.find((j) => j.slug === slug)
