"use client";

import Link from "@/components/Link";
import type { ReactNode } from "react";
import { gaEvent, leadEvent } from "@/lib/lead-event";
import type { DocKind } from "@/lib/doc-sheet";

/** 우리회사OS로 넘어가는 길 — 이 누름 수가 이 도구를 키울지 접을지 정하는 숫자다 */
export function OsLink({ tool, className, children }: { tool: DocKind; className?: string; children: ReactNode }) {
  return (
    <Link href="/os#quote-system" className={className} onClick={() => leadEvent("tool_to_os", { tool })}>
      {children}
    </Link>
  );
}

export function FormLink({ tool, href, file, children }: { tool: DocKind; href: string; file: string; children: ReactNode }) {
  return (
    <a href={href} download={file} className="font-semibold text-teal-700 underline underline-offset-4 hover:no-underline" onClick={() => gaEvent("tool_form", { tool, file: href })}>
      {children}
    </a>
  );
}
