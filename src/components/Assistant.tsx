"use client";

import Link from "@/components/Link";
import { useEffect, useRef, useState } from "react";
import { whenShown } from "@/lib/when-shown";

type Msg = { role: "user" | "assistant"; content: string };

const GREETING: Msg = {
  role: "assistant",
  content:
    "안녕하세요! 퍼블릭아이디 도우미예요. 바닥 노면표시와 벽면 직물시트, 디자인 구독, 홍보판촉물, 우리회사OS까지 맞는 것과 대략 견적을 알려드릴게요.",
};

// 처음 열었을 때 누르면 바로 묻는 질문(2026-12-23 — 빈 입력칸만 있어 무엇을 물을지 막막했다)
const STARTERS = ["주차장 바닥 표시", "노란발자국 가격", "우리회사OS가 뭔가요?", "견적서는 어떻게 받나요?"];

// 쪽을 옮겨도 나누던 대화가 이어지게 이 탭에만 남긴다(2027-01-02, 링크가 브라우저 원래 이동이 되면서). 탭을 닫으면 사라진다
const CHAT = "pi_chat";

// **굵게** 마크다운만 가볍게 굵은 글씨로 렌더(말풍선에 별표가 그대로 보이지 않게).
function renderText(text: string) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((p, i) =>
    p.startsWith("**") && p.endsWith("**") ? (
      <strong key={i} className="font-semibold">
        {p.slice(2, -2)}
      </strong>
    ) : (
      <span key={i}>{p}</span>
    ),
  );
}

export default function Assistant() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const launcherRef = useRef<HTMLButtonElement>(null);
  const wasOpenRef = useRef(false);
  const backRef = useRef(false); // 앞 쪽에서 이어 연 것 — 휴대폰 자판이 저절로 올라오지 않게 입력칸을 잡지 않는다

  useEffect(() => whenShown(() => {
    try {
      const v = JSON.parse(sessionStorage.getItem(CHAT) ?? "null") as { open: boolean; messages: Msg[] } | null;
      if (!v) return;
      backRef.current = v.open;
      setMessages(v.messages);
      setOpen(v.open);
    } catch {} // 저장소가 막힌 브라우저 — 쪽마다 새 대화
  }), []);
  useEffect(() => {
    try {
      if (open || messages.length > 1) sessionStorage.setItem(CHAT, JSON.stringify({ open, messages }));
      else sessionStorage.removeItem(CHAT);
    } catch {}
  }, [open, messages]);

  useEffect(() => {
    const el = scrollRef.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, open, loading]);

  // 페이지 본문(견적 페이지 배너 등)에서 도우미를 바로 열 수 있게 — 대표 지적 2026-08-26
  // 2026-10-08 홈 질문창: detail.q가 있으면 열면서 그 질문을 바로 보낸다(sendRef = 매 렌더의 최신 send).
  const sendRef = useRef<(preset?: string) => void>(() => {});
  useEffect(() => {
    sendRef.current = send;
  });
  useEffect(() => {
    const onOpenEvent = (e: Event) => {
      setOpen(true);
      const q = (e as CustomEvent<{ q?: string } | null>).detail?.q?.trim();
      if (q) sendRef.current(q);
    };
    window.addEventListener("pi:open-assistant", onOpenEvent);
    return () => window.removeEventListener("pi:open-assistant", onOpenEvent);
  }, []);

  // 열릴 때 입력창으로 포커스 이동 + Esc로 닫기.
  // 닫히면 포커스를 여는 버튼으로 돌려준다 — 패널이 사라지며 포커스가 body로 빠지면 키보드 사용자가 길을 잃는다.
  useEffect(() => {
    if (!open) {
      if (wasOpenRef.current) launcherRef.current?.focus();
      wasOpenRef.current = false;
      return;
    }
    wasOpenRef.current = true;
    if (!backRef.current) inputRef.current?.focus();
    backRef.current = false;
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onEsc);
    return () => window.removeEventListener("keydown", onEsc);
  }, [open]);

  async function send(preset?: string) {
    const text = (preset ?? input).trim();
    if (!text || loading) return;
    const next: Msg[] = [...messages, { role: "user", content: text }];
    setMessages(next);
    if (preset === undefined) setInput("");
    setLoading(true);
    try {
      let convo = next.filter((_, i) => i > 0); // 인사말 제외
      if (convo.length > 11) convo = convo.slice(-11);
      if (convo[0]?.role === "assistant") convo = convo.slice(1); // user 메시지로 시작
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: convo }),
      });
      const data = (await res.json()) as { reply?: string; error?: string };
      const reply =
        res.ok && data.reply ? data.reply : data.error ?? "잠시 후 다시 시도해 주세요.";
      setMessages((m) => [...m, { role: "assistant", content: reply }]);
    } catch {
      setMessages((m) => [
        ...m,
        { role: "assistant", content: "연결이 불안정해요. 070-4150-1172로 문의해 주세요." },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function onKey(e: React.KeyboardEvent<HTMLInputElement>) {
    if (e.key === "Enter" && !e.nativeEvent.isComposing) {
      e.preventDefault();
      send();
    }
  }

  if (!open) {
    return (
      <button
        ref={launcherRef}
        type="button"
        onClick={() => setOpen(true)}
        aria-label="제품·견적 도우미 열기"
        // 모바일은 아이콘 원형(≈46px) — 라벨 필이 폭 80%를 차지해 본문을 덮었다(09-03 모바일 게이트 첫 실측, design.md B-2 #17)
        className="pi-assistant fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full bg-teal-700 p-3.5 text-sm font-semibold text-white shadow-lg shadow-teal-900/20 transition hover:bg-teal-800 sm:px-5"
      >
        <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-8.5 8.5 8.5 8.5 0 0 1-3.6-.8L3 21l1.8-5.4A8.5 8.5 0 1 1 21 11.5z" />
        </svg>
        <span className="hidden sm:inline">제품·견적 도우미</span>
      </button>
    );
  }

  const inquiryMsgs = messages.filter((_, i) => i > 0);
  const inquiryHref =
    inquiryMsgs.length === 0
      ? "/contact"
      : "/contact?msg=" +
        encodeURIComponent(
          (
            "[홈페이지 도우미 상담 내용]\n\n" +
            inquiryMsgs
              .map((m) => (m.role === "user" ? "· 문의: " : "· 도우미: ") + m.content)
              .join("\n\n")
          ).slice(0, 1500),
        );

  return (
    <div
      role="dialog"
      aria-label="퍼블릭아이디 도우미"
      className="pi-assistant fixed bottom-5 right-5 z-50 flex h-[min(560px,80vh)] w-[min(380px,calc(100vw-2.5rem))] flex-col overflow-hidden rounded-2xl border border-line bg-white shadow-2xl"
    >
      <header className="flex items-center justify-between gap-2 bg-teal-700 px-4 py-3 text-white">
        <div>
          <p className="text-sm font-semibold">퍼블릭아이디 도우미</p>
          <p className="text-[11px] text-white/70">제품 추천 · 대략 견적 안내</p>
        </div>
        <button type="button" onClick={() => setOpen(false)} aria-label="도우미 닫기" className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full transition hover:bg-white/15">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button>
      </header>

      <div ref={scrollRef} role="log" aria-live="polite" aria-label="대화 내용" className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <p
              className={
                "max-w-[85%] whitespace-pre-wrap rounded-2xl px-3.5 py-2 text-[13px] leading-relaxed " +
                (m.role === "user" ? "bg-teal-700 text-white" : "bg-neutral-100 text-ink")
              }
            >
              {renderText(m.content)}
            </p>
          </div>
        ))}
        {messages.length === 1 && !loading && (
          <div className="flex flex-wrap gap-2 pt-1">
            {STARTERS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                className="min-h-11 rounded-full border border-teal-700 px-4 text-[13px] font-semibold text-teal-700 transition hover:bg-teal-700 hover:text-white"
              >
                {q}
              </button>
            ))}
          </div>
        )}
        {loading && (
          <div className="flex justify-start">
            <p className="rounded-2xl bg-neutral-100 px-3.5 py-2 text-[13px] text-ink-soft">답변 작성 중…</p>
          </div>
        )}
      </div>

      <div className="border-t border-line px-3 py-2.5">
        <div className="flex items-center gap-2">
          <input
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={onKey}
            aria-label="도우미에게 보낼 메시지"
            placeholder="어떤 게 필요하세요?"
            className="min-w-0 flex-1 rounded-full border border-line px-3.5 py-2 text-[13px] text-ink outline-none focus:border-teal-600 focus:ring-2 focus:ring-teal/20"
          />
          <button
            type="button"
            onClick={() => send()}
            disabled={loading || !input.trim()}
            aria-label="보내기"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-700 text-white transition hover:bg-teal-800 disabled:opacity-40"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <path d="m22 2-7 20-4-9-9-4z" />
            </svg>
          </button>
        </div>
        <p className="mt-2 text-center text-[11px] text-ink-soft">
          정확한 견적·상담은{" "}
          <Link href={inquiryHref} className="font-medium text-teal-700 underline">
            {inquiryMsgs.length ? "이 대화로 문의하기" : "문의하기"}
          </Link>
          {" · ☎ "}
          <a href="tel:070-4150-1172" className="whitespace-nowrap text-teal-700">070-4150-1172</a>
        </p>
      </div>
    </div>
  );
}
