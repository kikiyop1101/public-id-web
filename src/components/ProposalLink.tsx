"use client";

import { useSyncExternalStore } from "react";
import Link from "@/components/Link";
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

// 내려받은 제안서를 기억해 격자 아래 상담 버튼 하나에 그 이름을 채운다(2026-12-23 — 카드마다 있던 상담 버튼은 12-04에 하나로 줄였다).
// 이 브라우저에만 남고(최근 3편), 서버로는 상담을 보낼 때 문의 내용으로만 간다.
const SEEN_KEY = "pi_proposals";
const SEEN_EVENT = "pi:proposal";

function remember(name: string) {
  try {
    const prev = readSeen().split("|").filter((x) => x && x !== name);
    localStorage.setItem(SEEN_KEY, [name, ...prev].slice(0, 3).join("|"));
    window.dispatchEvent(new Event(SEEN_EVENT));
  } catch {
    // 저장소 차단 — 버튼은 기본 글자 그대로
  }
}
function readSeen(): string {
  try {
    return localStorage.getItem(SEEN_KEY) ?? "";
  } catch {
    return "";
  }
}
function subscribeSeen(cb: () => void) {
  window.addEventListener(SEEN_EVENT, cb);
  return () => window.removeEventListener(SEEN_EVENT, cb);
}

export function ProposalConsult({ className }: { className?: string }) {
  const seen = useSyncExternalStore(subscribeSeen, readSeen, () => "").split("|").filter(Boolean);
  const msg = seen.length
    ? `[제안서 상담] ${seen.join(", ")} 제안서를 보고 상담을 요청드립니다.\n설치 장소·예산(대략): `
    : "[콘텐츠별 제안서 상담] 제안서를 보고 상담을 요청드립니다.\n관심 콘텐츠·장소·예산(대략): ";
  return (
    <ProposalLink kind="consult" code={seen[0]?.slice(0, 3) ?? "ALL"} href={`/contact?msg=${encodeURIComponent(msg)}`} className={className}>
      {seen.length ? `${seen[0]} 보고 상담 요청` : "제안서 보고 상담 요청"}
    </ProposalLink>
  );
}

type Props = {
  kind: "download" | "consult";
  code: string;
  /** 내려받기일 때 기억할 제안서 이름(예: 'C01 어린이 교통안전') */
  title?: string;
  href: string;
  className?: string;
  ariaLabel?: string;
  downloadName?: string;
  children: ReactNode;
};

export default function ProposalLink({ kind, code, title, href, className, ariaLabel, downloadName, children }: Props) {
  const onClick = () => {
    track(`proposal_${kind}`, { code, ref: refHost(), utm: readUtm() || "(none)" });
    if (kind === "download" && title) remember(`${code} ${title}`);
  };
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
