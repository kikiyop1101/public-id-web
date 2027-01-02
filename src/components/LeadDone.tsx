"use client";

import { useEffect, useRef } from "react";
import Link from "@/components/Link";
import LeadPhotoStatus, { type LeadPhotos } from "@/components/LeadPhotoStatus";
import { site } from "@/lib/site";

// 접수 완료 화면 — 견적·구독 신청(LeadForm)과 문의(ContactForm)가 같이 쓴다(2026-12-23).
// 종전에는 '접수됐습니다' 한 줄뿐이라 무엇을 보냈고 다음에 무슨 일이 있는지 알 수 없었다.
// 회신 시간은 지키지 못할 수 있어 적지 않는다.
const BTN =
  "inline-flex min-h-12 items-center justify-center rounded-full border border-line bg-white px-5 text-[15px] font-semibold text-ink transition hover:border-teal hover:text-teal-700";

export default function LeadDone({ email, phone, product, message, photos }: { email: string; phone?: string; product?: string; message?: string; photos?: LeadPhotos }) {
  const ref = useRef<HTMLDivElement>(null);
  // 폼이 사라지면 포커스가 날아가고 긴 폼 아래쪽을 보고 있던 화면이 엉뚱한 곳에 남는다 — 완료 칸으로 옮긴다.
  useEffect(() => {
    ref.current?.focus({ preventScroll: true });
    ref.current?.scrollIntoView({ block: "start" });
  }, []);
  const lines = (message ?? "").split("\n").map((l) => l.trim()).filter(Boolean);

  return (
    <div
      ref={ref}
      tabIndex={-1}
      role="status"
      aria-live="polite"
      className="scroll-mt-28 rounded-3xl border border-line bg-white p-6 shadow-sm outline-none sm:p-10"
    >
      <div className="flex items-center gap-4">
        <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-arch text-white">
          <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h3 className="text-2xl font-extrabold tracking-tight text-ink">접수됐습니다</h3>
      </div>

      {photos && <LeadPhotoStatus {...photos} />}

      {(product || lines.length > 0) && (
        <div className="mt-7 rounded-2xl border border-line bg-paper px-5 py-4">
          <p className="text-sm font-semibold text-ink-soft">보내신 내용</p>
          {product && <p className="mt-1.5 break-keep font-bold text-ink">{product}</p>}
          {lines.length > 0 && (
            <p className="mt-1.5 whitespace-pre-line break-keep text-sm leading-relaxed text-ink">
              {lines.slice(0, 3).join("\n")}
              {lines.length > 3 && <span className="text-ink-soft">{`\n그 밖에 ${lines.length - 3}줄`}</span>}
            </p>
          )}
        </div>
      )}

      <dl className="mt-7 border-t border-line">
        {[
          ["확인", "담당자가 보내신 내용을 읽고 규격·조건을 살핍니다."],
          ["회신", `${email}로 답을 드립니다. 보이지 않으면 스팸 메일함도 확인해 주세요.`],
          ...(phone ? [["통화", "더 여쭐 것이 있으면 적어 주신 번호로 전화드립니다."]] : []),
        ].map(([t, d]) => (
          <div key={t} className="grid grid-cols-[3.5rem_1fr] gap-3 border-b border-line py-3.5 text-[15px]">
            <dt className="font-bold text-teal-700">{t}</dt>
            <dd className="min-w-0 break-keep leading-relaxed text-ink [overflow-wrap:anywhere]">{d}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-7 text-sm font-semibold text-ink">급하시면 바로 연락해 주세요</p>
      <div className="mt-3 flex flex-wrap gap-2">
        <a href={`tel:${site.tel}`} className={BTN}>
          전화 {site.tel}
        </a>
        <a href={site.kakao} target="_blank" rel="noopener noreferrer" className={BTN}>
          카카오톡 채널
        </a>
        <Link href="/products#contents" className={BTN}>
          제안서 보기
        </Link>
      </div>
    </div>
  );
}
