// 우리회사OS 10가지 일 — 상세페이지(/os/jobs/<slug>) 자료. 2026-12-04 대표 "상세페이지를 좀 더 보기 좋게 … 설명도 더욱 간결하면서 보는사람이 이해하기 쉽게".
// 이름·한 줄은 src/lib/os-lineup.ts(OS_JOBS)와 같다. 사실 출처 = 볼트 Agent/관리본부/PI-OS/배포판/우리회사OS-10종-정본.json · 홍보 정본 os-promo-canon.md.
// 예시(example)는 실제로 나온 결과물만 쓴다(가상의 가게 자료) — 지어서 채우지 않는다. 이 파일은 볼트 Agent/관리본부/우리회사OS/_만드는-도구/홈페이지-일-상세/gen_os_jobs_ts.py가 만든다(글 원본 = 같은 폴더 jobs.json).

export type OsJobExample = {
  in_label: string
  in_text: string
  out_label: string
  out_kind: '글' | '문자' | '표' | '목록' | '화면'
  out_text?: string
  out_rows?: string[][]
  check?: string
}

export type OsJobImage = { src: string; alt: string; w: number; h: number; kind: 'paper' | 'phone' | 'wide' }

export type OsJobFilm = { src: string; poster: string; alt: string }

export type OsJobDetail = {
  slug: string
  name: string
  line: string
  /** 약속 한 문장 — 줄바꿈(\n) 포함, 두 줄 이내 */
  title: string
  sub: string
  /** 사장님이 한마디 — 첫 화면의 말풍선 */
  ask: string
  /** 한마디에 덧붙인 자료 한 줄 */
  ask_detail: string
  pains: string[]
  outputs: { name: string; line: string }[]
  example: Partial<OsJobExample>
  /** 실제 화면이 있는 일만 */
  images: OsJobImage[]
  /** 실제로 나온 결과물 그림(가상 회사 자료, 900×1000) */
  results: { src: string; name: string }[]
  /** 첫 화면의 짧은 루프 영상(연출 장면 · AI 생성) — 없으면 null */
  film: OsJobFilm | null
  /** '사장님 확인' 도장을 찍는가 — 업무진단은 확인할 결과물이 아니라 진단 화면이라 찍지 않는다 */
  stamp: boolean
  /** 이 일만 따로 사는 묶음의 구매 주소(판매 중일 때만) */
  store: string | null
  paths: { free: string | null; quote: boolean; build: boolean }
  related: string[]
  faq: { q: string; a: string }[]
}

export const OS_JOB_DETAILS: OsJobDetail[] = [
  // 예시 출처: PI-Kits\PI-Scan-Template\진단\예시-답변.md 견적서 작성 항목 · PI-OS\배포판\우리회사OS-업무진단-지시문.md §2 주의
  {
    "slug": "scan",
    "name": "업무진단",
    "line": "우리 회사에서 AI에 맡길 일의 순서",
    "title": "무엇부터 AI에 맡길지,\n순서를 정해 드립니다",
    "sub": "반복 업무를 적으시면 업무마다 점수를 매겨, AI에 맡길 순서를 리포트로 만듭니다.",
    "ask": "우리 회사는 AI에 뭐부터 맡기면 좋을까?",
    "ask_detail": "홈페이지 무료 진단 · 15문항에 답합니다 · 문서, 홍보, 손님 응대, 영업, 자료 정리",
    "pains": [
      "무엇을 AI에 맡길지 모릅니다",
      "영상만 보다 하루가 갑니다",
      "직원을 설득할 근거가 없습니다"
    ],
    "outputs": [
      {
        "name": "영역별 점수",
        "line": "문서·홍보·응대·영업·자료 정리 다섯 영역"
      },
      {
        "name": "먼저 맡길 3가지",
        "line": "점수가 높은 영역부터 순서대로"
      },
      {
        "name": "맞는 일 안내",
        "line": "그 순서에 맞는 우리회사OS 일"
      }
    ],
    "example": {
      "in_label": "적은 업무",
      "in_text": "업무: 견적서 작성\n주당 시간: 3.5 · 규칙성: 상 · 자료 위치: 파일 · 실수 비용: 높음\n메모: 단가표는 엑셀에 있음. 금액 실수가 무섭다.",
      "out_label": "진단 결과",
      "out_kind": "화면",
      "out_text": "홈페이지 3분 진단의 결과 화면",
      "check": "결과는 내 화면에만 나옵니다. 로그인이나 정보 입력이 없습니다."
    },
    "images": [
      {
        "src": "/os/scan-report-1.webp",
        "alt": "3분 무료 진단의 결과 화면 — 점수와 영역별 위임 여지",
        "w": 780,
        "h": 1560,
        "kind": "phone"
      },
      {
        "src": "/os/scan-report-2.webp",
        "alt": "3분 무료 진단의 결과 화면 — 먼저 맡길 세 가지",
        "w": 780,
        "h": 1560,
        "kind": "phone"
      },
      {
        "src": "/os/scan-report-3.webp",
        "alt": "3분 무료 진단의 결과 화면 — 그 순서에 맞는 우리회사OS 일",
        "w": 780,
        "h": 1560,
        "kind": "phone"
      }
    ],
    "results": [],
    "film": {
      "src": "/os/film/scan-v4.mp4",
      "poster": "/os/film/scan-v4.webp",
      "alt": "책상 앞에 앉은 사장님이 휴대폰에 대고 묻고, 답을 읽으며 고개를 끄덕인다"
    },
    "stamp": false,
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
        "a": "업무진단에 함께 든 AI 직원 점검으로 챗봇 답을 시험 질문 30개로 채점하고, 챗봇에 준 지침서에서 강조어·되풀이 지시·서로 부딪히는 줄·날짜가 지난 줄을 찾아 고쳐 쓸 초안을 만듭니다."
      }
    ]
  },
  // 예시 출처: PI-OS\배포판\우리회사OS-견적청구-지시문.md 예시 요청 1(금액 부분 제외) · 처리 범위와 제한
  {
    "slug": "quote",
    "name": "견적청구",
    "line": "견적 3안부터 명세서·계약서 확인·수금 문자까지",
    "title": "견적 3안에서 수금 문자까지\n한 흐름으로 이어집니다",
    "sub": "상담 내용을 적으시면 A·B·C 세 가지 견적이 나옵니다. 보내는 것은 사장님이 직접 하십니다.",
    "ask": "하늘상사 상담실 바닥 시공 견적서 만들어 줘.",
    "ask_detail": "친환경 바닥 필름 1,200×900mm · 야간 시공 · 부자재 3식",
    "pains": [
      "견적서 한 장에 반나절이 갑니다",
      "면적·옵션 계산을 손으로 합니다",
      "입금 독촉 문자를 자꾸 미룹니다"
    ],
    "outputs": [
      {
        "name": "견적 3안",
        "line": "A·B·C 안을 한 번에 비교"
      },
      {
        "name": "거래명세서",
        "line": "납품한 내역으로 바로 작성"
      },
      {
        "name": "계약서 사전 점검",
        "line": "빠진 조항과 조심할 문장을 짚음"
      },
      {
        "name": "수금 문자",
        "line": "지난 날수에 맞춰 말투를 달리"
      }
    ],
    "example": {
      "in_label": "상담 메모",
      "in_text": "현수막 제작 견적 3안 만들어 주세요. 고객 OO고등학교, 현수막 3m x 1m 5장, 배너 거치대 3개, 설치 1식.",
      "out_label": "견적서와 수금 문자",
      "out_kind": "화면",
      "out_text": "견적시스템이 만든 견적서와 수금 문자 화면",
      "check": "단가를 모르는 품목은 빈칸으로 두고, 견적서를 보내는 것은 사장님이 직접 하십니다."
    },
    "images": [
      {
        "src": "/os/demo-sheet.webp",
        "alt": "견적시스템이 만든 견적서 A4 한 장(예시 데이터)",
        "w": 1200,
        "h": 1697,
        "kind": "paper"
      },
      {
        "src": "/os/demo-m-sms-2.webp",
        "alt": "휴대폰에서 본 수금 문자 화면(예시 데이터)",
        "w": 780,
        "h": 1102,
        "kind": "phone"
      }
    ],
    "results": [
      {
        "src": "/os/result/quote-1-v1.webp",
        "name": "견적서"
      },
      {
        "src": "/os/result/quote-2-v1.webp",
        "name": "거래명세서"
      },
      {
        "src": "/os/result/quote-3-v1.webp",
        "name": "계약서 사전 점검표"
      },
      {
        "src": "/os/result/quote-4-v1.webp",
        "name": "수금 정리표"
      }
    ],
    "film": {
      "src": "/os/film/quote-v4.mp4",
      "poster": "/os/film/quote-v4.webp",
      "alt": "바닥재 견본을 펼쳐 둔 시공 사장님이 휴대폰에 견적을 부탁하고, 답을 보며 웃는다"
    },
    "stamp": true,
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
  // 예시 출처: PI-Kits\PI-Margin-Template\마진\예시-상품.csv · 마진\예시\마진리포트.html
  {
    "slug": "money",
    "name": "돈관리",
    "line": "이번 달 마감, 90일 잔액, 새는 고정비, 남는 장사인지",
    "title": "월말 마감도 90일 잔액도\n붙여 넣은 숫자로 계산합니다",
    "sub": "통장 내역이나 매출표를 붙여 넣으시면 됩니다. 계산은 줄마다 풀어서 보여 드립니다.",
    "ask": "이 상품들, 팔면 남는지 봐 줘.",
    "ask_detail": "스마트폰 거치대 · 판매가 9,900 · 매입원가 6,500 · 수수료율 15% · 배송비 2,500",
    "pains": [
      "월말마다 숫자를 맞춥니다",
      "팔수록 손해인 품목을 모릅니다",
      "급여날 잔액이 걱정됩니다"
    ],
    "outputs": [
      {
        "name": "월말 마감표",
        "line": "매출·비용·미수금·증빙 빠진 곳"
      },
      {
        "name": "90일 잔액 달력",
        "line": "돈이 모자라는 날을 미리 짚음"
      },
      {
        "name": "새는 고정비",
        "line": "반복 결제와 올라간 요금"
      },
      {
        "name": "마진 계산",
        "line": "팔수록 손해인 상품을 찾음"
      }
    ],
    "example": {
      "in_label": "상품 표",
      "in_text": "스마트폰 거치대: 판매가 9,900 · 매입원가 6,500 · 수수료율 15% · 배송비 2,500\n에코백: 판매가 8,000 · 매입원가 5,000 · 수수료율 10% · 배송비 2,500",
      "out_label": "마진 리포트",
      "out_kind": "표",
      "out_rows": [
        [
          "상품",
          "판매가(원)",
          "마진율",
          "상태"
        ],
        [
          "스마트폰 거치대",
          "9,900",
          "-5.9%",
          "역마진"
        ],
        [
          "에코백",
          "8,000",
          "-3.8%",
          "역마진"
        ],
        [
          "캐릭터 키링",
          "7,000",
          "0.7%",
          "주의"
        ],
        [
          "스테인리스 텀블러",
          "15,000",
          "18.7%",
          "양호"
        ]
      ],
      "check": "가격은 자동으로 바꾸지 않습니다. 가격을 정하는 것은 사장님입니다."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/money-1-v1.webp",
        "name": "90일 자금 전망"
      },
      {
        "src": "/os/result/money-2-v1.webp",
        "name": "월말 마감표"
      },
      {
        "src": "/os/result/money-3-v1.webp",
        "name": "새는 고정비 목록"
      }
    ],
    "film": {
      "src": "/os/film/money-v4.mp4",
      "poster": "/os/film/money-v4.webp",
      "alt": "가게 카운터에서 장부를 편 사장님이 휴대폰에 묻고, 답을 읽으며 안도한다"
    },
    "stamp": true,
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
  // 예시 출처: PI-OS\배포판\우리회사OS-사람관리-지시문.md 예시 요청 1 · 시험 기록 사례 1
  {
    "slug": "people",
    "name": "사람관리",
    "line": "채용 공고, 알바 근태·주휴수당, 인수인계",
    "title": "채용 공고부터 인수인계까지\n서류로 정리합니다",
    "sub": "채용 공고문, 알바 근태·주휴수당 계산, 인수인계서를 만듭니다. 공고의 차별 소지 표현은 경고합니다.",
    "ask": "카페 알바 이번 주 주휴수당 계산해 줘.",
    "ask_detail": "김하늘 월·수·금 10:00~15:30 · 박민준 화·목·토·일 12:00~17:00 · 휴게 30분",
    "pains": [
      "주휴수당 계산이 헷갈립니다",
      "공고에 쓰면 안 되는 말이 걱정입니다",
      "그만두면 업무가 함께 사라집니다"
    ],
    "outputs": [
      {
        "name": "채용 공고",
        "line": "차별 소지 표현이 있으면 경고"
      },
      {
        "name": "면접 질문",
        "line": "공고에 맞춘 질문지"
      },
      {
        "name": "주휴수당 표",
        "line": "알바별 근무시간과 주휴 계산"
      },
      {
        "name": "인수인계서",
        "line": "2주 일정과 확인표까지"
      }
    ],
    "example": {
      "in_label": "근무 기록",
      "in_text": "카페 알바 이번 주 주휴수당 계산해줘. 김하늘 시급 10,500, 월·수·금 10:00~15:30 휴게 30분, 박민준 시급 10,320, 화·목·토·일 12:00~17:00 휴게 30분. 상시 4명이야.",
      "out_label": "주휴수당 표",
      "out_kind": "표",
      "out_rows": [
        [
          "이름",
          "근무시간",
          "기본급(원)",
          "주휴수당(원)"
        ],
        [
          "김하늘",
          "15.00시간",
          "157,500",
          "31,500"
        ],
        [
          "박민준",
          "18.00시간",
          "185,760",
          "37,152"
        ]
      ],
      "check": "노무 자문이 아닙니다. 최종 지급액은 노무사나 고용노동부(1350)에서 확인하세요."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/people-1-v1.webp",
        "name": "임금명세서"
      },
      {
        "src": "/os/result/people-2-v1.webp",
        "name": "채용 공고"
      },
      {
        "src": "/os/result/people-3-v1.webp",
        "name": "첫 2주 일정표"
      }
    ],
    "film": {
      "src": "/os/film/people-v4.mp4",
      "poster": "/os/film/people-v4.webp",
      "alt": "카페 사장님이 빈 근무표를 보며 휴대폰에 말하고, 답을 확인하며 고개를 끄덕인다"
    },
    "stamp": true,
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
        "a": "4대보험·소득세·가산수당 금액은 계산하지 않습니다."
      }
    ]
  },
  // 예시 출처: PI-Kits\PI-Review-Template\리뷰\예시-답글초안.csv 2행 (입력 = 예시-리뷰.csv 2행)
  {
    "slug": "customer",
    "name": "손님응대",
    "line": "리뷰 답글·문의 답변·예약 문자를 가게 말투로",
    "title": "리뷰 답글과 예약 문자,\n가게 말투로 먼저 써 둡니다",
    "sub": "사장님은 읽고 확인만 하시면 됩니다. 별점이 낮은 리뷰는 자동으로 쓰지 않고 사장님께 넘깁니다.",
    "ask": "오늘 들어온 리뷰에 답글 써 줘.",
    "ask_detail": "별점 5 · 김민지 — 배송도 빠르고 포장이 꼼꼼해서 좋았어요. 재구매 의사 있습니다.",
    "pains": [
      "리뷰 답글이 밀립니다",
      "같은 문의에 매번 다시 씁니다",
      "예약 확인 문자를 한 통씩 보냅니다"
    ],
    "outputs": [
      {
        "name": "리뷰 답글 초안",
        "line": "별점과 내용에 맞춰 가게 말투로"
      },
      {
        "name": "문의 답변",
        "line": "자주 오는 질문에 바로 쓸 답"
      },
      {
        "name": "예약 확인 문자",
        "line": "예약 확인과 전날 알림"
      },
      {
        "name": "재방문 문자",
        "line": "한동안 안 오신 손님께"
      }
    ],
    "example": {
      "in_label": "들어온 리뷰",
      "in_text": "별점 5 · 프리미엄 원두 세트 · 김민지\n\"배송도 빠르고 포장이 꼼꼼해서 좋았어요. 재구매 의사 있습니다.\"",
      "out_label": "답글 초안",
      "out_kind": "글",
      "out_text": "김민지 고객님, 정성 어린 리뷰 남겨 주셔서 감사합니다. 「프리미엄 원두 세트」를 좋게 봐주셔서 기쁩니다. 다음에도 같은 마음으로 준비하겠습니다.",
      "check": "별점 1~2 리뷰는 자동으로 쓰지 않고 사장님께 넘깁니다."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/customer-1-v1.webp",
        "name": "리뷰 답글"
      },
      {
        "src": "/os/result/customer-2-v1.webp",
        "name": "예약 문자"
      }
    ],
    "film": {
      "src": "/os/film/customer-v4.mp4",
      "poster": "/os/film/customer-v4.webp",
      "alt": "원두 가게 포장대에서 사장님이 휴대폰에 말하고, 답을 읽으며 웃는다"
    },
    "stamp": true,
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
  // 예시 출처: PI-Kits\PI-Shorts-Template\대본\예시-대본.md 컷 연출표(컷·타임코드·대사/장면 3칸)
  {
    "slug": "content",
    "name": "홍보콘텐츠",
    "line": "블로그·쇼츠 대본·SNS 글·상세페이지를 도구별로",
    "title": "주제를 정하면\n글과 대본 틀이 나옵니다",
    "sub": "블로그 원고·쇼츠 대본·SNS 카피·상세페이지를 도구별로 만듭니다. 글은 사장님이 승인한 뒤에만 올라갑니다.",
    "ask": "소금빵으로 쇼츠 대본 써 줘.",
    "ask_detail": "대상 근처 직장인 · 매일 아침 8시, 갓 구운 소금빵",
    "pains": [
      "SNS를 3일 하고 멈췄습니다",
      "글 하나에 시간이 너무 듭니다",
      "다음 소재가 떠오르지 않습니다"
    ],
    "outputs": [
      {
        "name": "블로그 원고",
        "line": "검색에 걸리는 제목과 소제목"
      },
      {
        "name": "쇼츠 대본",
        "line": "첫마디·본문·끝말과 촬영 순서"
      },
      {
        "name": "SNS 게시글",
        "line": "주제에 맞춘 짧은 글"
      },
      {
        "name": "상세페이지 글",
        "line": "특징·사용법·자주 묻는 질문"
      }
    ],
    "example": {
      "in_label": "주제 메모",
      "in_text": "주제: 매일 아침 소금빵\n대상: 근처 직장인\n핵심 메시지: 매일 아침 8시, 갓 구운 소금빵\n장면: 오븐에서 막 꺼낸 소금빵 · 겉은 바삭하고 속은 쫄깃한 단면 · 줄 서서 기다리는 손님들",
      "out_label": "쇼츠 촬영 순서(본문과 끝말)",
      "out_kind": "표",
      "out_rows": [
        [
          "시간",
          "대사·장면"
        ],
        [
          "0:04~0:11",
          "오전 8시, 오븐에서 막 꺼낸 소금빵 클로즈업"
        ],
        [
          "0:11~0:18",
          "겉은 바삭하고 속은 쫄깃한 단면"
        ],
        [
          "0:18~0:25",
          "줄 서서 기다리는 손님들"
        ],
        [
          "0:25~0:30",
          "매일 아침 8시, 갓 구운 소금빵, 지금 바로 만나보세요."
        ]
      ],
      "check": "촬영과 올리기는 사장님이 직접 하십니다. 글은 사장님이 확인하고 승인한 뒤에만 올라갑니다."
    },
    "images": [],
    "results": [],
    "film": {
      "src": "/os/film/content-v4.mp4",
      "poster": "/os/film/content-v4.webp",
      "alt": "빵집 사장님이 갓 구운 소금빵 앞에서 휴대폰에 말하고, 답을 보며 웃는다"
    },
    "stamp": true,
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
  // 예시 출처: PI-Kits\PI-Minutes-Template\회의\예시-회의.txt 9·5·11행 → 예시-회의록.md 실행 항목 표
  {
    "slug": "docs",
    "name": "회사문서",
    "line": "회사 소개서·공지문·가격표·회의록",
    "title": "소개서도 공지문도 회의록도\n필요한 한 장을 만듭니다",
    "sub": "적어 주신 내용으로 문서를 만듭니다. 보내거나 붙이는 것은 사장님이 직접 하십니다.",
    "ask": "오늘 회의에서 나온 할 일 정리해 줘.",
    "ask_detail": "회의 메모를 그대로 붙여 넣습니다",
    "pains": [
      "회사 소개서가 늘 미뤄집니다",
      "휴무 공지 한 장에 시간이 듭니다",
      "회의만 하고 남는 게 없습니다"
    ],
    "outputs": [
      {
        "name": "회사 소개서",
        "line": "A4 한 장으로 정리"
      },
      {
        "name": "공지문",
        "line": "휴무·가격 변경·이벤트 안내"
      },
      {
        "name": "가격표·메뉴판",
        "line": "인쇄해서 붙일 수 있게"
      },
      {
        "name": "회의록",
        "line": "결정·할 일·후속 메일까지"
      }
    ],
    "example": {
      "in_label": "회의 메모",
      "in_text": "박서준: [할일 @이수현 ~2026-08-13] 밀린 리뷰 답글 초안을 오늘 중 작성해 주세요.\n김민지: [할일 @박서준 ~2026-08-14] 재입고 발주서를 작성해 공유해 주세요.\n김민지: [할일 @김민지] 홈페이지 배송 안내 문구를 다음 회의 전까지 검토해 주세요.",
      "out_label": "실행 항목",
      "out_kind": "표",
      "out_rows": [
        [
          "내용",
          "담당자",
          "기한"
        ],
        [
          "밀린 리뷰 답글 초안을 오늘 중 작성해 주세요.",
          "이수현",
          "2026-08-13"
        ],
        [
          "재입고 발주서를 작성해 공유해 주세요.",
          "박서준",
          "2026-08-14"
        ],
        [
          "홈페이지 배송 안내 문구를 다음 회의 전까지 검토해 주세요.",
          "김민지",
          "미정"
        ]
      ],
      "check": "후속 메일은 초안까지만 만듭니다. 보내는 것은 사장님이 하십니다."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/docs-1-v1.webp",
        "name": "회사 소개서"
      },
      {
        "src": "/os/result/docs-2-v1.webp",
        "name": "휴무 안내문"
      },
      {
        "src": "/os/result/docs-3-v1.webp",
        "name": "메뉴판"
      },
      {
        "src": "/os/result/docs-4-v1.webp",
        "name": "회의록"
      }
    ],
    "film": {
      "src": "/os/film/docs-v4.mp4",
      "poster": "/os/film/docs-v4.webp",
      "alt": "회의를 마친 대표가 공책을 보며 휴대폰에 말하고, 답을 확인한다"
    },
    "stamp": true,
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
  // 예시 출처: PI-Kits\PI-Stock-Template\재고\예시-재고.csv 2·3행 · 재고\예시\발주리포트.html
  {
    "slug": "stock",
    "name": "재고발주",
    "line": "지금 재고, 발주할 때, 반품이 느는 이유",
    "title": "발주할 품목부터\n한눈에 보입니다",
    "sub": "재고 표를 넣으시면 발주할 품목을 긴급·발주 필요·여유로 나눠 보여 줍니다. 알림은 보내지 않습니다.",
    "ask": "뭐부터 주문해야 하는지 알려 줘.",
    "ask_detail": "친환경 스티커 소형 · 현재고 5 · 하루 평균 판매 10 · 입고까지 3일",
    "pains": [
      "품절된 뒤에야 알게 됩니다",
      "창고에 얼마나 있는지 모릅니다",
      "반품이 왜 느는지 모릅니다"
    ],
    "outputs": [
      {
        "name": "현재고 현황",
        "line": "입출고로 지금 재고를 계산"
      },
      {
        "name": "발주 시점",
        "line": "바닥나는 품목부터 긴급·발주 필요·여유로 나눔"
      },
      {
        "name": "장기 재고",
        "line": "오래 안 나가는 품목 찾기"
      },
      {
        "name": "반품 원인",
        "line": "반품 사유 상위와 고칠 점"
      }
    ],
    "example": {
      "in_label": "재고 표",
      "in_text": "친환경 스티커 소형: 현재고 5 · 하루 평균 판매 10 · 입고까지 3일\n반사테이프 10m: 현재고 20 · 하루 평균 판매 8 · 입고까지 5일",
      "out_label": "발주 리포트",
      "out_kind": "표",
      "out_rows": [
        [
          "품목",
          "현재고",
          "상태",
          "제안 발주량"
        ],
        [
          "친환경 스티커 소형",
          "5",
          "긴급",
          "70"
        ],
        [
          "반사테이프 10m",
          "20",
          "긴급",
          "76"
        ],
        [
          "라바콘 이동식",
          "40",
          "발주 필요",
          "44"
        ],
        [
          "현장 안전조끼",
          "200",
          "여유",
          "0"
        ]
      ],
      "check": "발주는 하지 않습니다. 정하고 누르는 것은 사장님입니다."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/stock-1-v1.webp",
        "name": "오늘 주문할 것"
      },
      {
        "src": "/os/result/stock-2-v1.webp",
        "name": "재고대장"
      },
      {
        "src": "/os/result/stock-3-v1.webp",
        "name": "반품 사유 정리"
      }
    ],
    "film": {
      "src": "/os/film/stock-v4.mp4",
      "poster": "/os/film/stock-v4.webp",
      "alt": "창고 선반의 빈 칸 앞에서 사장님이 휴대폰에 묻고, 답을 보며 고개를 끄덕인다"
    },
    "stamp": true,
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
  // 예시 출처: PI-Kits\PI-Lead-Template\발굴\예시-후보.csv 2·3·4·5행 · 설정\발굴-설정.md
  {
    "slug": "leads",
    "name": "일감찾기",
    "line": "뉴스에서 영업할 곳 후보, 지원사업 신청 자격 판정",
    "title": "영업할 곳을 모를 때\n후보부터 찾아 옵니다",
    "sub": "구글 뉴스에서 영업할 곳 후보를 점수순으로 정리하고 지원사업 신청 자격을 판정합니다. 입찰 공고는 모으지 않습니다.",
    "ask": "소상공인 지원사업 소식에서 영업할 곳 찾아 줘.",
    "ask_detail": "검색어 소상공인 지원사업, 지역 상권 활성화 · 신호 낱말 추진·공모·예산·설치",
    "pains": [
      "영업할 곳의 소식을 따로 찾아야 합니다",
      "우리도 지원사업 대상인지 모릅니다",
      "영업할 곳을 못 찾겠습니다"
    ],
    "outputs": [
      {
        "name": "후보 기사 목록",
        "line": "검색어에 맞는 뉴스를 신호 점수순으로"
      },
      {
        "name": "지원사업 판정",
        "line": "도구에 든 4개 사업의 신청 자격 확인"
      },
      {
        "name": "신청서 골격",
        "line": "적격 후보의 초안 틀"
      }
    ],
    "example": {
      "in_label": "찾을 조건",
      "in_text": "검색어: 소상공인 지원사업, 지역 상권 활성화\n신호 키워드: 추진, 공모, 예산, 설치, 조성, 확대\n제외 키워드: 폐지, 취소",
      "out_label": "후보 목록",
      "out_kind": "표",
      "out_rows": [
        [
          "제목",
          "매체",
          "점수"
        ],
        [
          "OO시, 소상공인 지원사업 추진…예산 편성 확정",
          "안전정책일보",
          "25"
        ],
        [
          "골목 환경 조성 공모 선정",
          "지역종합뉴스",
          "20"
        ],
        [
          "지역 상권 활성화 거점 설치 착수",
          "교육행정신문",
          "15"
        ],
        [
          "지역 축제 개최 소식",
          "문화소식",
          "0"
        ]
      ],
      "check": "후보를 찾아 정리까지만 합니다. 연락은 사장님이 직접 하십니다."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/leads-1-v1.webp",
        "name": "지원사업 판정"
      },
      {
        "src": "/os/result/leads-2-v1.webp",
        "name": "신청서 골격"
      }
    ],
    "film": {
      "src": "/os/film/leads-v4.mp4",
      "poster": "/os/film/leads-v4.webp",
      "alt": "창밖 동네를 바라보던 사장님이 휴대폰에 말하고, 답을 읽는다"
    },
    "stamp": true,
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
  // 예시 출처: PI-Kits\PI-Brief-Template\브리핑\예시-브리핑.txt (입력 = 데이터\예시-일정.csv 2·3행, 예시-할일.csv 1·2·3행) · 메일 규칙 = PI-Mail-Template\README.md
  {
    "slug": "assistant",
    "name": "사장비서",
    "line": "아침 3분 브리핑과 메일 정리",
    "title": "아침에 열면 오늘 할 일이\n한 장으로 정리돼 있습니다",
    "sub": "할 일과 일정, 받은 메일을 모아 순서를 잡아 드립니다. 메일은 답장 초안까지만 만듭니다.",
    "ask": "오늘 뭐부터 하면 돼?",
    "ask_detail": "일정 2건 · 할 일 3건 · 받은 메일",
    "pains": [
      "아침마다 뭐부터 할지 고민합니다",
      "급한 메일을 놓칩니다",
      "같은 답장을 매번 새로 씁니다"
    ],
    "outputs": [
      {
        "name": "아침 브리핑",
        "line": "오늘 일정과 마감, 늦어진 일"
      },
      {
        "name": "메일 분류",
        "line": "급한 메일·견적 요청·광고 구분"
      },
      {
        "name": "답장 초안",
        "line": "메일 종류에 맞춰 초안 작성"
      },
      {
        "name": "한곳에서 부르기",
        "line": "다른 일도 여기서 시킵니다"
      }
    ],
    "example": {
      "in_label": "할 일과 일정",
      "in_text": "일정: 2026-08-11 10:00 주간 회의 · 15:00 거래처 미팅\n할 일: 재입고 발주서 작성(마감 08-08, 박서준) · 리뷰 답글 작성(마감 08-10, 이수현) · 홈페이지 배송문구 검토(마감 08-11, 김민지)",
      "out_label": "아침 브리핑",
      "out_kind": "글",
      "out_text": "우리 회사 아침 브리핑 — 2026-08-11(화)\n\n■ 오늘 일정 (2건)\n- 10:00 주간 회의\n- 15:00 거래처 미팅\n\n■ 오늘 마감 할일 (1건)\n- 홈페이지 배송문구 검토 (담당: 김민지)\n\n■ 지연 경보 (2건)\n- 재입고 발주서 작성 (담당: 박서준, 마감: 2026-08-08)\n- 리뷰 답글 작성 (담당: 이수현, 마감: 2026-08-10)",
      "check": "메일은 답장 초안까지만 만들고, 보내는 것은 사장님이 하십니다."
    },
    "images": [],
    "results": [
      {
        "src": "/os/result/assistant-1-v1.webp",
        "name": "아침에 볼 할 일"
      },
      {
        "src": "/os/result/assistant-2-v1.webp",
        "name": "답장 초안"
      }
    ],
    "film": {
      "src": "/os/film/assistant-v4.mp4",
      "poster": "/os/film/assistant-v4.webp",
      "alt": "아침 책상에서 커피를 든 사장님이 휴대폰에 묻고, 답을 보며 웃는다"
    },
    "stamp": true,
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
