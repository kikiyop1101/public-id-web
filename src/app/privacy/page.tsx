import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import { site } from "@/lib/site";
import BreadcrumbLd from "@/components/BreadcrumbLd";

export const metadata: Metadata = pageMeta({
  title: "개인정보처리방침",
  description:
    "주식회사 퍼블릭아이디 개인정보처리방침 — 수집 항목, 이용 목적, 보유 기간, 처리 위탁, 국외 이전, 쿠키, 정보주체의 권리.",
  path: "/privacy",
});

// 시행일 — 머리 라벨과 맨 아래 고지 두 곳이 같은 값을 쓴다(개정 때 여기 하나만 바꾼다)
const EFFECTIVE = "2027년 1월 2일";
const OFFICER_H = "11. 개인정보 보호책임자";

const sections: { h: string; body: (string | string[])[] }[] = [
  {
    h: "1. 수집하는 개인정보 항목 및 수집 방법",
    body: [
      "회사는 다음과 같이 최소한의 개인정보를 수집합니다.",
      [
        "문의하기 양식: 이름(회사명), 이메일, 연락처(선택), 문의 내용, 현장 사진(선택 — 사진의 위치 정보는 올리기 전에 자동으로 지웁니다)",
        "구독·견적 신청 양식: 이름(담당자명), 이메일, 기관·회사명(선택), 연락처(선택), 관심 제품(선택), 요청 내용, 견적 신청의 현장 사진(선택 — 사진의 위치 정보는 올리기 전에 자동으로 지웁니다)",
        "우리 학교 앞 안전 리포트 제보: 현장 사진(사진의 위치 정보는 올리기 전에 자동으로 지웁니다), 위험 유형과 설명, 위치(지도 핀 좌표 또는 위치 설명), 이름·별명(선택), 이메일·연락처(선택)",
        "온라인 결제(우리회사OS·상품 구매): 구매자 이름(또는 회사명), 연락처, 이메일, 상품 구매 시 받는 분 이름·연락처·배송지 주소(우편번호·주소·상세주소), 주문·결제 내역(상품, 금액, 결제수단, 주문번호, 승인 시각). 카드번호 등 결제수단 정보는 결제대행사가 직접 처리하며 회사는 저장하지 않습니다",
        "AI 도우미: 이용자가 입력한 대화·고민 내용",
        "제안 메일 열람 확인: 회사가 보낸 제안 메일을 열었는지, 메일 속 제안서 링크에 접속했는지(메일별 식별값, 브라우저 정보)",
        "자동 수집: 접속 기록, IP 주소, 브라우저 정보, 유입 경로, 쿠키와 이용 행태 정보(방문한 페이지, 머문 시간 등)",
      ],
      "개인정보는 이용자가 양식에 직접 입력해 제출할 때와 사이트를 이용하는 과정에서 자동으로 수집됩니다.",
    ],
  },
  {
    h: "2. 개인정보의 이용 목적",
    body: [
      [
        "문의 접수 및 상담, 구독·견적 신청 접수와 회신 등 요청 사항 처리",
        "우리회사OS·상품 구매의 대금 결제, 서비스 제공(설치·교육 일정 안내)과 상품 배송, 청약철회·교환·반품·환불 처리",
        "안전 리포트 제보 검토와 지도 게시(공개 지도에는 대략적인 위치만 표시), 개선 소식 안내",
        "AI 도우미 답변 생성 및 서비스 품질 개선",
        "제안 메일 발송 결과 확인",
        "서비스 운영 통계 분석 및 보안(부정 이용 방지)",
      ],
    ],
  },
  {
    h: "3. 개인정보의 보유 및 이용 기간",
    body: [
      "수집 목적이 달성되면 지체 없이 파기합니다. 다만 관계 법령(전자상거래법)에 따라 계약 또는 청약철회에 관한 기록과 대금결제 및 서비스 제공에 관한 기록은 5년간, 소비자 불만 및 분쟁 처리에 관한 기록은 3년간 보관합니다.",
    ],
  },
  {
    h: "4. 개인정보의 제3자 제공",
    body: [
      "회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 다만 법령에 근거한 요청이 있는 경우는 예외로 합니다.",
    ],
  },
  {
    h: "5. 개인정보 처리의 위탁",
    body: [
      "서비스 운영을 위해 다음 업무를 외부 전문 업체에 위탁하고 있으며, 위탁 계약 시 개인정보 보호 관련 법규 준수를 요구하고 있습니다.",
      [
        "웹사이트 호스팅과 방문 통계: Vercel Inc.",
        "데이터베이스·파일 저장(문의·신청 내용과 현장 사진, 온라인 결제 주문서, 제보 내용과 사진): Supabase Inc.",
        "문의·신청·제보 접수 메일 전송: Web3Forms(운영사 Web3Creative)",
        "전자결제 대행(우리회사OS·상품 구매 결제 처리): 주식회사 토스페이먼츠",
        "상품 배송(받는 분 이름·연락처·배송지 전달): 로젠택배",
        "AI 도우미 응답 처리: Anthropic PBC (입력한 대화 내용 처리)",
        "지도 표시와 주소·장소 찾기(안전관리 지도의 찾기 칸에 적은 말 처리): 주식회사 카카오",
        "방문·이용 통계 분석: Google LLC(Google Analytics 4)",
        "담당자 접수 알림 전달(신청·제보): Telegram Messenger Inc.(메신저 알림)",
        "문의 접수 자동 처리(내용 분류와 응대 준비): Hostinger International Ltd.(회사 업무 자동화 서버 호스팅), OpenAI OpCo, LLC(AI 처리 — 보조·예비로 Anthropic PBC, Groq LLC, OpenRouter, Inc.)",
      ],
    ],
  },
  {
    h: "6. 개인정보의 국외 이전",
    body: [
      "위 5번의 위탁 업체 중 주식회사 토스페이먼츠(국내 사업자)를 뺀 나머지는 국외 사업자이므로, 「개인정보 보호법」 제28조의8에 따라 이전 내용을 다음과 같이 알립니다. 개인정보는 이용자가 양식을 제출하거나 사이트를 이용하는 시점에 암호화된 통신(HTTPS)으로 전송됩니다.",
      [
        "Vercel Inc.(미국 사업자, 서버 처리는 호주 시드니 지역, 문의 privacy@vercel.com): 접속 기록, 양식에 입력한 내용과 올린 사진 — 웹사이트 호스팅과 서버 처리",
        "Supabase Inc.(호주 시드니 소재 클라우드 서버, 문의 privacy@supabase.com): 문의·신청 내용과 현장 사진, 온라인 결제 주문서(이름·연락처·이메일·배송지), 제보 내용과 사진 — 저장·보관",
        "Anthropic PBC(미국, 문의 privacy@anthropic.com): AI 도우미에 입력한 내용 — 답변 생성",
        "Google LLC(미국, 문의 googlekrsupport@google.com): 쿠키, 방문한 페이지와 머문 시간 등 이용 행태 정보(IP 주소는 일부를 가려 처리) — 방문 통계 분석",
        "Web3Forms(운영사 Web3Creative, 인도 소재 — Amazon Web Services 등 여러 지역의 클라우드 서버에서 처리, 문의 support@web3forms.com): 문의·신청에 입력한 이름, 연락처, 내용과 안전 리포트 제보의 이름·위치·내용 — 접수 메일 전송(사업자 방침상 제출 내용은 최대 3년 뒤 자동 삭제)",
        "Telegram Messenger Inc.(서버 소재 국가는 사업자가 공개하지 않음, 문의 절차 https://telegram.org/privacy): 신청·제보 접수 알림에 담긴 이름, 연락처, 내용 — 담당자 알림",
        "Hostinger International Ltd.(말레이시아 쿠알라룸푸르 소재 서버, 문의 gdpr@hostinger.com): 문의 양식에 입력한 이름, 연락처, 내용 — 회사 업무 자동화 서버 운영",
        "OpenAI OpCo, LLC(미국, 문의 privacy@openai.com): 문의 양식에 입력한 이름, 연락처, 내용 — 문의 분류와 응대 준비. 보조·예비 처리에는 Anthropic PBC(위와 같음), Groq LLC(미국, 문의 privacy@groq.com), OpenRouter, Inc.(미국, 문의 privacy@openrouter.ai)를 함께 씁니다",
      ],
      "이전받는 자의 보유·이용 기간은 회사의 보유 기간(위 3번)과 각 사업자의 방침에 따릅니다.",
      `국외 이전을 원하지 않으시면 온라인 양식과 AI 도우미를 이용하지 않고 전화(${site.tel}) 또는 이메일(${site.email})로 문의하실 수 있습니다. 이 경우 온라인 접수와 AI 도우미 기능은 이용하실 수 없습니다.`,
    ],
  },
  {
    h: "7. 쿠키 등 자동 수집 장치의 설치·운영 및 거부",
    body: [
      "회사는 방문 통계를 내기 위해 쿠키와 브라우저 저장소를 사용합니다.",
      [
        "Google Analytics 4: 방문한 페이지, 머문 시간, 누른 버튼 등을 쿠키로 집계합니다(IP 주소는 일부를 가려 처리).",
        "Vercel Analytics: 쿠키 없이 방문한 페이지, 머문 시간 구간, 누른 상담·구매 버튼과 유입 경로를 집계합니다.",
        "브라우저 저장소: 유입 경로(처음 들어온 링크의 꼬리표, 30일 보관), 위험 찾기 게임 기록, 안전 점수 진단 결과를 저장합니다. 게임 기록과 진단 결과는 이용자의 브라우저에만 남고 서버로 보내지 않습니다.",
      ],
      "브라우저 설정에서 쿠키 저장을 거부하거나 삭제할 수 있고, Google Analytics는 Google이 제공하는 차단 부가 기능(https://tools.google.com/dlpage/gaoptout)으로 거부할 수 있습니다. 거부하셔도 사이트 이용에는 제한이 없습니다.",
    ],
  },
  {
    h: "8. 정보주체의 권리와 행사 방법",
    body: [
      "이용자와 법정대리인은 언제든지 개인정보에 대한 열람, 정정, 삭제, 처리정지를 요구할 수 있습니다. 아래 연락처로 요청하시면 지체 없이 조치합니다.",
    ],
  },
  {
    h: "9. 개인정보의 파기 절차 및 방법",
    body: [
      "보유 기간이 경과하거나 처리 목적이 달성된 개인정보는 전자적 파일 형태의 경우 복구할 수 없는 방법으로 영구 삭제하고, 그 밖의 기록물은 분쇄 또는 소각하여 파기합니다.",
    ],
  },
  {
    h: "10. 개인정보의 안전성 확보 조치",
    body: [
      [
        "개인정보 접근 권한의 최소화",
        "통신 구간 암호화(HTTPS) 적용",
        "접속 기록 보관 및 점검",
      ],
    ],
  },
];

export default function PrivacyPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "개인정보처리방침", path: "/privacy" }]} />
      {/* 2026-12-04 제목 위 라벨이 제목을 되풀이했다 → 그 자리에 시행일. 본문 앞에 조항 목차(본문 글자는 그대로) */}
      <PageHero
        eyebrow={`${EFFECTIVE} 시행`}
        title="개인정보처리방침"
        description="주식회사 퍼블릭아이디는 이용자의 개인정보를 소중히 다루며, 관계 법령을 준수합니다."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl">
            <nav aria-label="조항 목차" className="mb-12 rounded-2xl border border-line bg-white/70 p-6">
              <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {[...sections.map((s) => s.h), OFFICER_H].map((h, i) => (
                  <li key={h}>
                    <a href={`#p${i + 1}`} className="inline-flex min-h-9 items-center text-ink-soft transition hover:text-teal-700">
                      {h}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
            <div className="space-y-10">
              {sections.map((s, si) => (
                <div key={s.h}>
                  <h2 id={`p${si + 1}`} className="scroll-mt-24 text-lg font-bold text-ink">{s.h}</h2>
                  {s.body.map((b, i) =>
                    Array.isArray(b) ? (
                      <ul
                        key={i}
                        className="mt-3 list-disc space-y-1.5 pl-5 text-sm leading-relaxed text-ink-soft"
                      >
                        {b.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    ) : (
                      <p
                        key={i}
                        className="mt-3 text-sm leading-relaxed text-ink-soft"
                      >
                        {b}
                      </p>
                    ),
                  )}
                </div>
              ))}

              <div className="rounded-3xl border border-line bg-cloud/50 p-8">
                <h2 id={`p${sections.length + 1}`} className="scroll-mt-24 text-lg font-bold text-ink">
                  {OFFICER_H}
                </h2>
                <dl className="mt-4 space-y-1.5 text-sm leading-relaxed text-ink-soft">
                  <div>
                    <dt className="inline font-medium text-ink">책임자: </dt>
                    <dd className="inline">{site.ceo} (대표)</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-ink">이메일: </dt>
                    <dd className="inline">{site.email}</dd>
                  </div>
                  <div>
                    <dt className="inline font-medium text-ink">전화: </dt>
                    <dd className="inline">{site.tel}</dd>
                  </div>
                </dl>
                <p className="mt-4 text-sm leading-relaxed text-ink-soft">
                  본 방침은 {EFFECTIVE}부터 시행됩니다(이전 방침 시행일:
                  2026년 12월 31일, 2026년 12월 29일, 2026년 12월 23일, 2026년 12월 22일, 2026년 12월 21일, 2026년 11월 18일, 2026년 11월 5일, 2026년 9월 30일, 2026년 7월 24일).
                  2027년 1월 2일 개정에서 안전관리 지도의 주소·장소 찾기(주식회사 카카오)를 적었습니다. 2026년 12월 31일 개정에서 방문 통계(Vercel Analytics)가 누른 상담·구매 버튼과 유입 경로도 집계한다는 설명을 더했습니다. 2026년 12월 29일 개정에서 문의·견적 신청에 붙이는 현장 사진(선택) 항목과 그 저장을 더했습니다. 2026년 12월 23일 개정에서 화면 이용 분석 도구(Microsoft Clarity)를 떼고 그 위탁과 국외 이전을 뺐으며, 온라인 결제 주문서를 저장하는 곳을 적었습니다. 2026년 12월 22일 개정에서 상품 구매에 필요한 배송지 항목과 배송 위탁(로젠택배)을 더했습니다. 2026년 12월 21일 개정에서 우리회사OS 온라인 결제를 위해 구매 정보 항목과
                  전자결제 대행(주식회사 토스페이먼츠) 위탁을 더했습니다. 2026년 11월 18일
                  개정에서 소통 게시판 운영을 끝내고 관련 항목을 뺐습니다. 게시판에 남아 있던 글과
                  답글은 삭제했고, 백업 사본은 8주 안에 차례로 지워집니다. 내용이 변경되는 경우 본
                  페이지를 통해 고지합니다.
                </p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
