"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent, type InvalidEvent } from "react";
import { site } from "@/lib/site";
import { track } from "@vercel/analytics";
import { gaEvent } from "@/lib/lead-event";
import { readUtm } from "@/lib/utm";

// 문의는 Web3Forms를 통해 public-id@naver.com 으로 수신됩니다.
// 공개용 클라이언트 키(노출 안전) — 교체가 필요하면 web3forms.com에서 재발급.
const WEB3FORMS_ACCESS_KEY = "3ea63b3e-2e66-41da-a857-3ae8594354b7";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink sm:text-[15px] outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20 aria-invalid:border-red-600 aria-invalid:focus:ring-red-600/20";

type Fields = { name: string; email: string; phone: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

export default function ContactForm() {
  const [f, setF] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [botcheck, setBotcheck] = useState(false);
  const [errs, setErrs] = useState<Partial<Record<keyof Fields, string>>>({});
  const doneRef = useRef<HTMLDivElement>(null);

  // 전송 완료로 폼이 사라지면 포커스가 날아가므로 완료 문구로 옮긴다.
  useEffect(() => {
    if (status === "sent") doneRef.current?.focus();
  }, [status]);

  // 홈페이지 도우미에서 넘어온 상담 내용(?msg=)을 문의 내용에 미리 채운다.
  useEffect(() => {
    const msg = new URLSearchParams(window.location.search).get("msg");
    // 마운트 시 URL 쿼리(?msg=)를 1회 반영 — 클라이언트 전용 초기화라 의도된 패턴.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (msg) setF((p) => ({ ...p, message: msg }));
  }, []);

  const set =
    (k: keyof Fields) =>
    (e: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      setF((p) => ({ ...p, [k]: e.target.value }));
      setErrs((p) => (p[k] ? { ...p, [k]: undefined } : p));
    };

  // 브라우저 기본 말풍선 대신 입력칸 아래에 오류 문구를 보여 주고 aria로 연결한다.
  const bad =
    (k: keyof Fields) =>
    (e: InvalidEvent<HTMLInputElement | HTMLTextAreaElement>) => {
      e.preventDefault();
      // 기본 말풍선을 막으면 첫 오류칸 포커스도 사라지므로 직접 옮긴다.
      if (e.currentTarget.form?.querySelector(":invalid") === e.currentTarget) e.currentTarget.focus();
      const msg = e.currentTarget.validationMessage;
      setErrs((p) => ({ ...p, [k]: msg }));
    };
  const a11y = (k: keyof Fields) => ({
    "aria-invalid": errs[k] ? (true as const) : undefined,
    "aria-describedby": errs[k] ? `cf-${k}-err` : undefined,
    onInvalid: bad(k),
  });
  const err = (k: keyof Fields) =>
    errs[k] ? (
      <span id={`cf-${k}-err`} className="mt-1 block text-sm text-red-700">
        {errs[k]}
      </span>
    ) : null;

  const onSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (status === "sending") return;

    setStatus("sending");
    const utm = readUtm();

    // ① 원장(leads) 저장 + 사내 실시간 알림 — 응답의 saved로 원장에 남았는지 확인한다.
    const relay: Promise<boolean> = botcheck
      ? Promise.resolve(false)
      : fetch("/api/inquiry-relay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: f.name,
            contact: [f.phone, f.email].filter(Boolean).join(" / "),
            email: f.email, // leads 원장 저장용(2026-09-27)
            phone: f.phone,
            utm,
            message: f.message,
          }),
        })
          .then((res) => (res.ok ? res.json() : null))
          .then((data) => data?.saved === true)
          .catch(() => false);

    // ② 이메일(Web3Forms) — 정본 수신 경로. HTTP 상태와 success를 둘 다 확인한다.
    const mail: Promise<boolean> = fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: WEB3FORMS_ACCESS_KEY,
        botcheck,
        subject: `[홈페이지 문의 · 회신 필요] ${f.name}`,
        from_name: f.name,
        name: f.name,
        email: f.email,
        phone: f.phone,
        message: f.message,
      }),
    })
      .then(async (res) => res.ok && (await res.json()).success === true)
      .catch(() => false);

    // 둘 중 하나라도 확인되면 접수 완료 — 둘 다 실패일 때만 오류로 안내한다.
    const [saved, mailed] = await Promise.all([relay, mail]);
    if (saved || mailed) {
      if (!botcheck) {
        track("lead_contact", { path: window.location.pathname, utm: utm || "(none)" });
        gaEvent("generate_lead", { lead_source: "contact" });
      }
      setStatus("sent");
    } else {
      setStatus("error");
    }
  };

  if (status === "sent") {
    return (
      <div
        ref={doneRef}
        tabIndex={-1}
        role="status"
        aria-live="polite"
        className="rounded-3xl border border-line bg-white p-8 text-center shadow-sm outline-none sm:p-12"
      >
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-arch text-white">
          <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </div>
        <h3 className="mt-5 text-xl font-bold text-ink">문의가 접수되었습니다</h3>
        <p className="mt-2 text-ink-soft">
          빠르게 확인 후 답변드리겠습니다. 감사합니다.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="rounded-3xl border border-line bg-white p-6 shadow-sm sm:p-8"
    >
      {/* Honeypot — humans never see this; Web3Forms drops submissions where bots tick it */}
      <input
        type="checkbox"
        name="botcheck"
        checked={botcheck}
        onChange={(e) => setBotcheck(e.target.checked)}
        tabIndex={-1}
        autoComplete="off"
        aria-hidden="true"
        className="absolute -left-[9999px] h-px w-px opacity-0"
      />
      <div className="grid gap-4 sm:grid-cols-2">
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">
            이름 / 회사명
          </span>
          <input
            required
            name="name"
            {...a11y("name")}
            autoComplete="name"
            maxLength={100}
            value={f.name}
            onChange={set("name")}
            className={field}
            placeholder="홍길동 / (주)○○"
          />
          {err("name")}
        </label>
        <label className="block">
          <span className="mb-1.5 block text-sm font-medium text-ink">
            연락처 <span className="font-normal text-ink-soft">(선택)</span>
          </span>
          <input
            name="phone"
            {...a11y("phone")}
            type="tel"
            autoComplete="tel"
            maxLength={40}
            value={f.phone}
            onChange={set("phone")}
            className={field}
            placeholder="010-0000-0000"
          />
          {err("phone")}
        </label>
      </div>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium text-ink">이메일</span>
        <input
          required
          name="email"
          {...a11y("email")}
          type="email"
          autoComplete="email"
          autoCapitalize="none"
          spellCheck={false}
          maxLength={200}
          value={f.email}
          onChange={set("email")}
          className={field}
          placeholder="you@example.com"
        />
        {err("email")}
      </label>

      <label className="mt-4 block">
        <span className="mb-1.5 block text-sm font-medium text-ink">
          문의 내용
        </span>
        <textarea
          required
          name="message"
          {...a11y("message")}
          maxLength={4000}
          rows={5}
          value={f.message}
          onChange={set("message")}
          className={`${field} resize-none`}
          placeholder="우리회사OS·디자인 구독·제휴 등 문의 내용을 적어 주세요."
        />
        {err("message")}
      </label>

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-arch px-8 text-[15px] font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? "보내는 중…" : "문의 보내기"}
      </button>
      {status === "error" && (
        <p role="alert" className="mt-3 text-sm text-yellow-700">
          문의를 보내지 못했습니다. 입력하신 내용은 그대로 있으니 인터넷 연결을
          확인하고 다시 보내 주세요. 계속 안 되면 {site.email} 으로 보내 주세요.
        </p>
      )}
      <p className="mt-3 text-xs text-ink-soft">
        남겨주신 내용은 {site.email} 으로 접수됩니다.
      </p>
    </form>
  );
}
