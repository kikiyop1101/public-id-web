import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export const INPUT =
  "h-11 w-full min-w-0 rounded-xl border border-line-input bg-white px-3 text-base text-ink placeholder:text-[#8a969c] focus:border-teal-700 focus:ring-1 focus:ring-teal-700 focus-visible:rounded-xl! focus-visible:outline-none! xl:text-[15px]";
/** 글자만 있는 버튼 — 보이는 건 글자, 누르는 자리는 44px */
export const TEXT_BTN =
  "inline-flex min-h-11 items-center text-[15px] font-semibold text-teal-700 underline underline-offset-4 hover:no-underline";
export const PILL =
  "inline-flex h-11 max-w-full items-center rounded-full border border-line-input bg-white px-4 text-[14px] font-semibold text-ink transition hover:border-teal-700 hover:text-teal-700";

export function Field({ label, className, children }: { label: string; className?: string; children: ReactNode }) {
  return (
    <label className={cn("block min-w-0", className)}>
      <span className="mb-1.5 block text-[14px] font-semibold text-ink">{label}</span>
      {children}
    </label>
  );
}

export function TextField({ label, className, ...props }: { label: string } & ComponentProps<"input">) {
  return (
    <Field label={label} className={className}>
      <input type="text" autoComplete="off" {...props} className={INPUT} />
    </Field>
  );
}

/** 입력 구역 — 가는 선으로만 나눈다 */
export function Part({ id, title, aside, children }: { id: string; title: string; aside?: ReactNode; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={`${id}-h`} className="scroll-mt-24 border-t border-line py-7 first:border-t-0">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-x-4 gap-y-1">
        <h2 id={`${id}-h`} className="text-xl font-bold tracking-tight text-ink">
          {title}
        </h2>
        {aside}
      </div>
      {children}
    </section>
  );
}

export function More({ label, open, children }: { label: string; open?: boolean; children: ReactNode }) {
  return (
    <details className="group mt-3" open={open}>
      <summary className="inline-flex min-h-11 cursor-pointer list-none items-center gap-1.5 text-[15px] font-semibold text-teal-700 [&::-webkit-details-marker]:hidden">
        {label}
        <svg className="h-4 w-4 transition-transform group-open:rotate-180" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
          <path d="m6 9 6 6 6-6" />
        </svg>
      </summary>
      <div className="pt-2">{children}</div>
    </details>
  );
}
