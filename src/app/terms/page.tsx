import type { Metadata } from "next";
import Link from "next/link";
import type { ReactNode } from "react";
import { pageMeta } from "@/lib/seo";
import PageHero from "@/components/PageHero";
import Container from "@/components/Container";
import BreadcrumbLd from "@/components/BreadcrumbLd";
import { site } from "@/lib/site";

export const metadata: Metadata = pageMeta({
  title: "이용약관",
  description:
    "주식회사 퍼블릭아이디 이용약관 — 우리회사OS 구매 신청과 결제, 서비스 제공, 청약철회와 환불, 분쟁 해결.",
  path: "/terms",
});

// 시행일 — 머리 라벨과 부칙이 같은 값을 쓴다
const EFFECTIVE = "2026년 12월 21일";

const L = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="text-teal-700 underline underline-offset-2">
    {children}
  </Link>
);

type Body = ReactNode | ReactNode[];
// 제8조(청약철회와 환불)는 #refund 로 바로 닿는다(푸터 '환불정책' 링크·결제 화면 동의문)
const articles: { id: string; h: string; body: Body[]; plain?: boolean }[] = [
  {
    id: "a1",
    h: "제1조 (목적)",
    body: [
      "이 약관은 주식회사 퍼블릭아이디(이하 '회사')가 운영하는 홈페이지(www.public-id.co.kr)에서 제공하는 서비스를 이용자가 구매·이용할 때 필요한 회사와 이용자의 권리, 의무, 책임과 그 밖의 필요한 사항을 정하는 것을 목적으로 합니다.",
    ],
  },
  {
    id: "a2",
    h: "제2조 (정의)",
    body: [
      [
        "'회사'란 주식회사 퍼블릭아이디를 말합니다.",
        "'이용자'란 이 약관에 따라 회사가 제공하는 서비스를 구매하거나 이용하는 사람 또는 사업자를 말합니다.",
        "'서비스'란 회사가 이 홈페이지에서 판매하는 우리회사OS 견적시스템 구축과 연 이용료 등을 말합니다.",
      ],
    ],
  },
  {
    id: "a3",
    h: "제3조 (약관의 게시와 변경)",
    body: [
      [
        "회사는 이 약관을 이용자가 쉽게 볼 수 있도록 홈페이지 하단에 게시합니다.",
        "회사는 관계 법령을 어기지 않는 범위에서 이 약관을 고칠 수 있습니다.",
        "약관을 고칠 때에는 시행일 7일 전부터 홈페이지에 공지합니다. 다만 이용자에게 불리하게 고칠 때에는 시행일 30일 전부터 공지합니다.",
      ],
    ],
  },
  {
    id: "a4",
    h: "제4조 (서비스 내용과 가격)",
    body: [
      [
        "서비스의 내용은 각 상품 쪽에 적은 내용과 같습니다.",
        "서비스의 가격은 각 상품 쪽에 표시한 가격이며, 부가가치세를 포함한 금액입니다.",
      ],
    ],
  },
  {
    id: "a5",
    h: "제5조 (구매 신청과 계약 성립)",
    body: [
      [
        "이용자는 구매 화면에서 구매하시는 분의 정보를 적고 이 약관과 환불 규정에 동의한 뒤 결제를 진행하여 서비스를 신청합니다.",
        "회사와 이용자 사이의 계약은 결제가 완료된 때 성립합니다. 가상계좌처럼 입금이 필요한 결제수단은 입금이 확인된 때 성립합니다.",
      ],
    ],
  },
  {
    id: "a6",
    h: "제6조 (결제 방법)",
    body: [
      [
        "이용자는 신용·체크카드, 계좌이체, 가상계좌 등 구매 화면에서 제공하는 결제수단으로 대금을 낼 수 있습니다.",
        "결제는 전자결제대행사인 주식회사 토스페이먼츠를 통해 처리됩니다. 회사는 카드번호 등 결제수단 정보를 저장하지 않습니다.",
      ],
    ],
  },
  {
    id: "a7",
    h: "제7조 (서비스 제공)",
    body: [
      "서비스는 상담, 회사 자료(견적서 양식·단가표·로고·도장) 전달, 설치, 교육의 순서로 제공합니다.",
      "결제가 확인되면 담당자가 연락해 회사 자료를 받고 설치·교육 일정을 정합니다. 이용 기간은 설치를 마친 날부터 1년이며, 2년차부터는 연 이용료를 내면 이어서 씁니다.",
      "견적시스템 구축에는 교육과 3회의 수정이 포함됩니다.",
    ],
  },
  {
    id: "refund",
    h: "제8조 (청약철회와 환불)",
    plain: true,
    body: [
      [
        "(가) 결제일부터 7일 안이고 설치 작업(회사 자료 반영)을 시작하기 전이면 청약을 철회할 수 있으며, 회사는 결제 금액 전액을 환불합니다.",
        "(나) 설치 작업을 시작한 뒤 취소하면 회사는 이미 진행한 작업 내역을 이용자에게 알려 드리고, 결제 금액에서 그만큼을 뺀 금액을 환불합니다.",
        "(다) 설치와 교육을 마친 뒤에는 이용자의 회사에 맞춰 만든 서비스이므로 청약철회가 제한됩니다. 다만 서비스의 내용이 표시·광고나 계약 내용과 다르게 제공된 경우에는 서비스를 제공받은 날부터 3개월 안, 그 사실을 안 날 또는 알 수 있었던 날부터 30일 안에 청약을 철회할 수 있습니다(「전자상거래 등에서의 소비자보호에 관한 법률」 제17조 제3항의 취지).",
        "(라) 연 이용료는 결제 후 7일 안에 취소하면 전액 환불합니다. 그 뒤에 해지하면 남은 개월 수만큼 월 단위로 계산해 환불합니다.",
        "(마) 환불은 카드로 결제한 경우 카드 승인 취소로 처리합니다. 계좌이체·가상계좌로 결제한 경우에는 이용자의 계좌로 환불 요청을 받은 날부터 3영업일 안에 돌려 드립니다.",
        <>
          (바) 청약철회와 환불 문의는 전화 {site.tel}, 메일 {site.email}로 하실 수 있습니다.
        </>,
      ],
    ],
  },
  {
    id: "a9",
    h: "제9조 (회사의 의무)",
    body: [
      [
        "회사는 관계 법령과 이 약관이 금지하는 행위를 하지 않으며, 약관에서 정한 서비스를 성실히 제공합니다.",
        "회사는 이용자의 개인정보를 보호하기 위해 개인정보처리방침에 따라 안전하게 관리합니다.",
        <>이용자의 불만과 문의는 전화 {site.tel}, 메일 {site.email}로 받아 성실히 처리합니다.</>,
      ],
    ],
  },
  {
    id: "a10",
    h: "제10조 (이용자의 의무)",
    body: [
      [
        "이용자는 구매 신청과 결제 때 사실과 다른 정보를 적거나 다른 사람의 정보와 결제수단을 쓰지 않습니다.",
        "이용자는 회사에 넘기는 자료(견적서 양식·단가표·로고·도장 등)를 쓸 정당한 권한이 있어야 합니다.",
        "이용자는 관계 법령과 이 약관을 지킵니다.",
      ],
    ],
  },
  {
    id: "a11",
    h: "제11조 (개인정보 보호)",
    body: [
      <>
        회사는 구매 신청과 결제 과정에서 알게 된 개인정보를 <L href="/privacy">개인정보처리방침</L>에 따라 처리합니다.
      </>,
    ],
  },
  {
    id: "a12",
    h: "제12조 (분쟁 해결)",
    body: [
      [
        "회사와 이용자 사이에 분쟁이 생기면 서로 협의하여 해결하도록 노력합니다.",
        "협의로 해결되지 않으면 소비자는 공정거래위원회나 한국소비자원에 분쟁조정을 신청할 수 있습니다.",
        "그래도 해결되지 않아 소송을 내는 경우에는 회사 본점 소재지를 관할하는 법원을 관할 법원으로 합니다.",
      ],
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <BreadcrumbLd trail={[{ name: "이용약관", path: "/terms" }]} />
      <PageHero
        eyebrow={`${EFFECTIVE} 시행`}
        title="이용약관"
        description="주식회사 퍼블릭아이디가 홈페이지에서 판매하는 서비스의 구매와 이용, 환불에 관한 약속입니다."
      />

      <section className="py-20 sm:py-28">
        <Container>
          <div className="mx-auto max-w-3xl break-keep">
            <nav aria-label="조항 목차" className="mb-12 rounded-2xl border border-line bg-white/70 p-6">
              <ul className="grid gap-x-6 gap-y-1 text-sm sm:grid-cols-2">
                {[...articles.map((a) => ({ id: a.id, h: a.h })), { id: "addendum", h: "부칙" }].map((a) => (
                  <li key={a.id}>
                    <a href={`#${a.id}`} className="inline-flex min-h-9 items-center text-ink-soft transition hover:text-teal-700">
                      {a.h}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="space-y-10">
              {articles.map((a) => (
                <div key={a.id}>
                  <h2 id={a.id} className="scroll-mt-24 text-lg font-bold text-ink">
                    {a.h}
                  </h2>
                  {a.body.map((b, i) =>
                    Array.isArray(b) ? (
                      <ul
                        key={i}
                        className={`mt-3 space-y-2 text-sm leading-relaxed text-ink-soft ${a.plain ? "" : "list-decimal pl-5"}`}
                      >
                        {b.map((li, j) => (
                          <li key={j}>{li}</li>
                        ))}
                      </ul>
                    ) : (
                      <p key={i} className="mt-3 text-sm leading-relaxed text-ink-soft">
                        {b}
                      </p>
                    ),
                  )}
                </div>
              ))}

              <div>
                <h2 id="addendum" className="scroll-mt-24 text-lg font-bold text-ink">
                  부칙
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-soft">이 약관은 {EFFECTIVE}부터 시행합니다.</p>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
