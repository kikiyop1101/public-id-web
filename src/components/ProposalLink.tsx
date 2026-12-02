"use client";

import Link from "next/link";
import { track } from "@vercel/analytics";
import type { ReactNode } from "react";
import { readUtm } from "@/lib/utm";

// 콘텐츠별 제안서(/products#contents) 내려받기·상담 요청 클릭 계측(2026-12-03).
// 새 수집 수단 없이 이미 쓰는 Vercel Analytics 커스텀 이벤트에 얹는다 — 입력 칸·쿠키 없음.
//   proposal_download { code, ref, utm }   proposal_consult { code, ref, utm }
// utm = 첫 방문 꼬리표(lib/utm, 30일), ref = 이 클릭 때 document.referrer의 호스트(없으면 "(direct)").
function refHost(): string {
  try {
    return document.referrer ? new URL(document.referrer).hostname : "(direct)";
  } catch {
    return "(direct)";
  }
}

type Props = {
  kind: "download" | "consult";
  code: string;
  href: string;
  className?: string;
  ariaLabel?: string;
  downloadName?: string;
  children: ReactNode;
};

export default function ProposalLink({ kind, code, href, className, ariaLabel, downloadName, children }: Props) {
  const onClick = () => track(`proposal_${kind}`, { code, ref: refHost(), utm: readUtm() || "(none)" });
  if (kind === "download") {
    return (
      <a href={href} download={downloadName} className={className} aria-label={ariaLabel} onClick={onClick}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={className} aria-label={ariaLabel} onClick={onClick}>
      {children}
    </Link>
  );
}
