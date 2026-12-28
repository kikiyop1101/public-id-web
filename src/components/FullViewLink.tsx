"use client";

import { useCallback, useEffect, useRef, useState, type MouseEvent, type ReactNode } from "react";
import { createPortal, flushSync } from "react-dom";
import { track } from "@vercel/analytics";

// 같은 사이트의 정적 쪽(public/ai-note 강의 자료 · public/office 사무실 3D)을 이 페이지 위에 화면 가득 띄운다 — 2026-12-10 대표
// "다운받는구조보다 그걸 html로 만들어서 눌럿을때 해당 페이지가 전체창으로 뜨게". 누른 순간에만 iframe을 넣어 페이지 무게는 그대로.
// 컴퓨터·안드로이드 = 브라우저 전체 화면(Esc로 닫힘) · 아이폰 = 전체 화면 기능이 없어 화면 가득 덮고 '닫기'로.
// 휴대폰 세로(700px 이하)에선 강의 자료가 위아래로 읽는 배치라 안내 글을 띄우지 않는다(2026-12-21, 태블릿 세로만).
// 가운데 클릭·Ctrl 클릭은 href 그대로 새 탭. 띄우는 경로는 next.config.ts가 같은 사이트 iframe을 허용한다(/ai-note·/office).
// 덮개는 body로 뺀다(portal) — 놓이는 칸(.cv-defer)이 paint 격리라 fixed 자식이 그 칸 안에 갇힌다(globals.css 주석).
type Props = { href: string; label: ReactNode; title: string; className?: string; hint?: string };

export default function FullViewLink({ href, label, title, className, hint }: Props) {
  const [open, setOpen] = useState(false);
  const box = useRef<HTMLDivElement>(null);
  const trigger = useRef<HTMLAnchorElement>(null);

  const close = useCallback(() => {
    if (document.fullscreenElement) document.exitFullscreen().catch(() => {});
    setOpen(false);
    trigger.current?.focus();
  }, []);

  const onClick = (e: MouseEvent<HTMLAnchorElement>) => {
    if (e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    e.preventDefault();
    flushSync(() => setOpen(true));
    box.current?.requestFullscreen?.().catch(() => {});
    track("full_view_open", { href });
  };

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onFs = () => {
      if (!document.fullscreenElement) close(); // Esc로 전체 화면을 나오면 덮개도 닫는다
    };
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    document.addEventListener("fullscreenchange", onFs);
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      document.removeEventListener("fullscreenchange", onFs);
      document.removeEventListener("keydown", onKey);
    };
  }, [open, close]);

  return (
    <>
      <a ref={trigger} href={href} onClick={onClick} className={className}>
        {label}
      </a>
      {open
        ? createPortal(
            // 위치는 style로 — globals.css의 body > * {position:relative; z-index:1}(레이어 밖)이 Tailwind fixed·z를 덮는다
            <div
              ref={box}
              role="dialog"
              aria-modal="true"
              aria-label={title}
              style={{ position: "fixed", inset: 0, zIndex: 100 }}
              className="bg-[#0b1a21]"
            >
              <iframe
                src={href}
                title={title}
                className="h-full w-full border-0"
                onLoad={(e) => e.currentTarget.contentWindow?.focus()}
              />
              <button
                type="button"
                onClick={close}
                className="text-ink absolute right-3 top-3 h-10 rounded-full bg-white/90 px-4 text-sm font-semibold hover:bg-white"
              >
                닫기
              </button>
              {hint ? (
                <p className="pointer-events-none absolute inset-x-0 bottom-5 hidden break-keep px-6 text-center text-[13px] leading-relaxed text-white/75 min-[701px]:portrait:block">
                  {hint}
                </p>
              ) : null}
            </div>,
            document.body,
          )
        : null}
    </>
  );
}
