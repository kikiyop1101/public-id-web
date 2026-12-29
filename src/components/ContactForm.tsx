"use client";

import { useEffect, useLayoutEffect, useRef, useState, type ChangeEvent, type FormEvent, type InvalidEvent, type ReactNode } from "react";
import LeadDone from "@/components/LeadDone";
import type { LeadPhotos } from "@/components/LeadPhotoStatus";
import PhotoField from "@/components/PhotoField";
import { photoLine } from "@/lib/photo";
import { site } from "@/lib/site";
import { track } from "@vercel/analytics";
import { gaEvent } from "@/lib/lead-event";
import { readUtm } from "@/lib/utm";
import { useHydrated } from "@/lib/use-hydrated";

// 문의는 Web3Forms를 통해 public-id@naver.com 으로 수신됩니다.
// 공개용 클라이언트 키(노출 안전) — 교체가 필요하면 web3forms.com에서 재발급.
const WEB3FORMS_ACCESS_KEY = "3ea63b3e-2e66-41da-a857-3ae8594354b7";

const field =
  "w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink sm:text-[15px] outline-none transition focus:border-teal focus:ring-2 focus:ring-teal/20 aria-invalid:border-red-600 aria-invalid:focus:ring-red-600/20";

type Fields = { name: string; email: string; phone: string; message: string };
type Status = "idle" | "sending" | "sent" | "error";

/** children = 신청서 위 견적 안내 — 우리회사OS·구독에서 할 말을 들고 온 사람(?msg=)에게는 보이지 않는다 */
export default function ContactForm({ children }: { children?: ReactNode }) {
  const [quoteHint, setQuoteHint] = useState(true);
  const [f, setF] = useState<Fields>({
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [status, setStatus] = useState<Status>("idle");
  const [photos, setPhotos] = useState<File[]>([]);
  const [packing, setPacking] = useState(false);
  const [sentPhotos, setSentPhotos] = useState<LeadPhotos>();
  const [botcheck, setBotcheck] = useState(false);
  const hydrated = useHydrated();
  const [errs, setErrs] = useState<Partial<Record<keyof Fields, string>>>({});

  // 화면이 깨어나기 전에 적어 둔 글을 상태로 옮긴다 — 안 옮기면 다시 그릴 때 빈 상태가 칸을 덮어 지운다.
  const formEl = useRef<HTMLFormElement | null>(null);
  useLayoutEffect(() => {
    const data = new FormData(formEl.current!);
    const get = (k: keyof Fields) => String(data.get(k) ?? "");
    setF({ name: get("name"), email: get("email"), phone: get("phone"), message: get("message") });
  }, []);

  // 홈페이지 도우미에서 넘어온 상담 내용(?msg=)이나 실적 쪽에서 고른 서류(?doc=)를 문의 내용에 미리 채운다.
  useEffect(() => {
    const query = new URLSearchParams(window.location.search);
    const msg = query.has("doc")
      ? `[서류 요청] ${query.getAll("doc").filter(Boolean).join(", ")}\n받으실 기관·부서: \n쓰실 곳(결재·입찰 등): `
      : query.get("msg");
    // 마운트 시 URL 쿼리를 1회 반영 — 클라이언트 전용 초기화라 의도된 패턴.
    if (msg) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setF((p) => ({ ...p, message: msg }));
      setQuoteHint(false);
    }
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
    if (status === "sending" || packing) return;

    setStatus("sending");
    const utm = readUtm();
    const message = photos.length ? `${f.message.trimEnd()}\n\n${photoLine(photos.length)}` : f.message;

    // ① 원장(leads) 저장 + 사내 실시간 알림 — 둘 중 하나라도 됐는지 응답으로 확인한다.
    const relay: Promise<{ saved?: boolean; relayed?: boolean; id?: string } | null> = botcheck
      ? Promise.resolve(null)
      : fetch("/api/inquiry-relay", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            name: f.name,
            email: f.email,
            phone: f.phone,
            utm,
            message,
            photos: photos.length,
          }),
          signal: AbortSignal.timeout(20_000),
        })
          .then((res) => (res.ok ? res.json() : null))
          .catch(() => null);
    const received = relay.then((data) => data?.saved === true || data?.relayed === true);
    setSentPhotos(photos.length ? { files: photos, lead: relay.then((data) => data?.id) } : undefined);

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
        message,
      }),
      signal: AbortSignal.timeout(20_000),
    })
      .then(async (res) => res.ok && (await res.json()).success === true)
      .catch(() => false);

    // 먼저 확인된 하나로 바로 접수 완료(다른 쪽은 뒤에서 마저 간다) — 모두 실패하거나 20초 안에 답이 없을 때만 오류로 안내한다.
    const sure = (p: Promise<boolean>) => p.then((ok) => ok || Promise.reject());
    if (await Promise.any([sure(received), sure(mail)]).catch(() => false)) {
      if (!botcheck) {
        track("lead_contact", { path: window.location.pathname, utm: utm || "(none)" });
        gaEvent("generate_lead", { lead_source: "contact" });
      }
      setStatus("sent");
    } else {
      setStatus("error");
    }
  };

  if (status === "sent") return <LeadDone email={f.email} phone={f.phone} message={f.message} photos={sentPhotos} />;

  return (
    <>
    {quoteHint && children}
    <form
      ref={formEl}
      action={() => {}} // 화면이 깨어나기 전에 눌러도 적은 값이 주소창으로 나가지 않게 — 보내기는 onSubmit이 한다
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
          maxLength={3900}
          rows={5}
          value={f.message}
          onChange={set("message")}
          className={`${field} resize-none`}
          placeholder="우리회사OS·디자인 구독·제휴 등 문의 내용을 적어 주세요."
        />
        {err("message")}
      </label>

      <PhotoField photos={photos} setPhotos={setPhotos} packing={packing} setPacking={setPacking} sending={status === "sending"} />

      <button
        type="submit"
        disabled={!hydrated || packing || status === "sending"}
        className="mt-6 inline-flex h-12 w-full items-center justify-center rounded-full bg-arch px-8 text-[15px] font-semibold text-white transition hover:brightness-105 disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
      >
        {status === "sending" ? "보내는 중…" : packing ? "사진 준비 중…" : "문의 보내기"}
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
    </>
  );
}
