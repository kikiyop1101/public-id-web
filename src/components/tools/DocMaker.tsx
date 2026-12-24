"use client";

import { useEffect, useMemo, useRef, useState, type ClipboardEvent, type ReactNode } from "react";
import { createPortal } from "react-dom";
import { cn } from "@/lib/cn";
import { leadEvent } from "@/lib/lead-event";
import { calcRow, calcTotals, comma, emptyDoc, emptyRow, layoutDoc, num, rowUsed, type Doc, type DocKind, type Party, type Prim, type Row, type Vat } from "@/lib/doc-sheet";
import { parseOrder } from "@/lib/doc-parse";
import { clearMemory, copyDoc, docLine, emptyMemory, freshDoc, loadMemory, remember, saveMemory, type Memory } from "@/lib/doc-memory";
import { printAs, stampFromPhoto, toPdf, toPng, warmExport } from "@/lib/doc-export";
import { DOC_TOOLS } from "@/lib/doc-tools";
import { Field, INPUT, More, Part, PILL, TEXT_BTN, TextField } from "./fields";
import SheetSvg from "./SheetSvg";
import { FormLink } from "./ToolLinks";

const VATS: [Vat, string][] = [["ex", "별도"], ["in", "포함"], ["free", "없음(면세)"]];
const EXPORTS = { pdf: "tool_pdf", share: "tool_share", print: "tool_print", image: "tool_image" } as const;
const MAIN_BTN =
  "inline-flex h-12 items-center justify-center rounded-full bg-arch px-6 text-[15px] font-semibold text-white shadow-[var(--shadow-lg)] transition hover:brightness-105 disabled:opacity-60";
const PUT_BTN =
  "inline-flex h-12 items-center justify-center rounded-full bg-teal-700 px-6 text-[15px] font-semibold text-white transition hover:bg-teal-600";
const LINE_BTN =
  "inline-flex h-12 items-center justify-center rounded-full border border-line-input bg-white px-5 text-[15px] font-semibold text-ink transition hover:border-teal-700 hover:text-teal-700 disabled:opacity-60";

const money = (s: string) => (s === "" || s === "-" ? s : comma(num(s)));
const bizNo = (s: string) => {
  const d = s.replace(/\D/g, "").slice(0, 10);
  return [d.slice(0, 3), d.slice(3, 5), d.slice(5)].filter(Boolean).join("-");
};
/** 사업자등록번호 끝자리 검산 — 잘못 친 번호를 거래처에 보내기 전에 알려 준다 */
const bizNoWrong = (s: string) => {
  const d = [...s.replace(/\D/g, "")].map(Number);
  if (d.length !== 10) return d.length > 0;
  const sum = [1, 3, 7, 1, 3, 7, 1, 3, 5].reduce((a, w, i) => a + w * d[i], 0) + Math.floor((d[8] * 5) / 10);
  return (10 - (sum % 10)) % 10 !== d[9];
};

type InApp = { how: "link"; href: string } | { how: "menu" } | null;
/** 카카오톡·네이버 앱 안에서 열린 화면은 파일 저장이 막혀 있다 — 바깥 브라우저로 여는 길을 준다 */
function detectInApp(): InApp {
  const ua = navigator.userAgent;
  const url = window.location.href;
  if (/KAKAOTALK/i.test(ua)) return { how: "link", href: `kakaotalk://web/openExternal?url=${encodeURIComponent(url)}` };
  if (!/NAVER\(inapp|Instagram|FBAN|FBAV|Line\//i.test(ua)) return null;
  return /Android/i.test(ua)
    ? { how: "link", href: `intent://${url.replace(/^https?:\/\//, "")}#Intent;scheme=https;package=com.android.chrome;end` }
    : { how: "menu" };
}

export default function DocMaker({ kind, children }: { kind: DocKind; children: ReactNode }) {
  const tool = DOC_TOOLS[kind];
  const [doc, setDoc] = useState<Doc>(() => emptyDoc(kind));
  const [mem, setMem] = useState<Memory>(emptyMemory);
  const [ready, setReady] = useState(false);
  const [saved, setSaved] = useState<Doc | null>(null); // 마지막으로 저장·인쇄한 판
  const [paste, setPaste] = useState("");
  const [note, setNote] = useState<{ text: string; undo?: Partial<Doc>; unread: string[] } | null>(null);
  const [sellerOpen, setSellerOpen] = useState(true);
  const [stampNote, setStampNote] = useState("");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const [inApp, setInApp] = useState<InApp>(null);
  const [canShare, setCanShare] = useState(false);
  const [canRead, setCanRead] = useState(true); // 거의 모든 브라우저가 된다 — 처음부터 그려 두어 화면이 밀리지 않게
  const [zoom, setZoom] = useState(false);
  const [picture, setPicture] = useState("");
  const [askClear, setAskClear] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const noteBox = useRef<HTMLDivElement>(null);
  const pdf = useRef<{ pages: Prim[][]; blob: Promise<Blob> } | null>(null);
  const counted = useRef(false);
  const wrote = useRef<Doc | null>(null); // 이 창이 마지막으로 남긴 판

  useEffect(() => {
    const m = loadMemory();
    const draft = m.drafts[kind];
    /* eslint-disable react-hooks/set-state-in-effect -- 저장소와 브라우저 종류는 화면이 뜬 뒤에만 읽을 수 있다 */
    setMem(m);
    setDoc(draft && (draft.rows.some(rowUsed) || draft.buyer.name) ? { ...draft, seller: m.seller, bank: m.bank, stamp: m.stamp } : freshDoc(m, kind));
    setSellerOpen(!m.seller.name);
    setInApp(detectInApp());
    setCanShare(!!navigator.canShare?.({ files: [new File([""], "a.pdf", { type: "application/pdf" })] }));
    setCanRead(!!navigator.clipboard?.readText);
    setReady(true);
    /* eslint-enable react-hooks/set-state-in-effect */
  }, [kind]);

  // 적는 대로 이 기기에 남긴다. 도장 그림은 한 벌만 둔다.
  // 견적서와 거래명세서를 두 창에 열어 두기도 한다 — 쓰기 직전에 다시 읽어 이 창에서 바꾼 것만 얹는다.
  useEffect(() => {
    if (!ready) return;
    const now = loadMemory();
    const was = wrote.current;
    wrote.current = doc;
    saveMemory({
      ...now,
      seller: doc.seller === was?.seller ? now.seller : doc.seller,
      stamp: doc.stamp === was?.stamp ? now.stamp : doc.stamp,
      bank: doc.bank === was?.bank ? now.bank : doc.bank,
      drafts: { ...now.drafts, [kind]: doc === saved ? undefined : { ...doc, stamp: "" } },
    });
  }, [doc, ready, saved, kind]);

  const pages = useMemo(() => layoutDoc(doc), [doc]);
  const total = calcTotals(doc).total;
  const filled = doc.rows.some(rowUsed);
  const priceless = doc.rows.findIndex((r) => r.name.trim() && !r.price.trim());
  const missing = [
    !filled && { label: "품목", id: "items" },
    priceless >= 0 && { label: "단가", id: `price-${priceless}` },
    !doc.buyer.name && { label: "받는 곳", id: "buyer" },
    !doc.seller.name && { label: "우리 회사", id: "seller" },
  ].filter((x) => x !== false);
  const fileName = `${tool.name}_${(doc.buyer.name || "새 문서").replace(/[\\/:*?"<>|\s]+/g, "_")}_${doc.date.replace(/-/g, "")}`;

  const patch = (p: Partial<Doc>) => setDoc((d) => ({ ...d, ...p }));
  const patchParty = (who: "seller" | "buyer", p: Partial<Party>) => setDoc((d) => ({ ...d, [who]: { ...d[who], ...p } }));
  const patchRow = (i: number, p: Partial<Row>) => {
    count("type");
    setDoc((d) => ({ ...d, rows: d.rows.map((r, n) => (n === i ? { ...r, ...p } : r)) }));
  };

  /** 이 도구를 실제로 쓰기 시작한 사람 수 — 방문마다 한 번. 적은 내용은 싣지 않는다. */
  function count(how: string) {
    if (counted.current) return;
    counted.current = true;
    leadEvent("tool_use", { tool: kind, how });
    warmExport();
  }

  /** 단가가 비었으면 지난번에 쓴 단가로 — 부가세 기준이 같을 때만(포함 단가를 별도 문서에 넣으면 10%가 더 붙는다) */
  const recall = (r: Row): Row => {
    const known = mem.items[r.name];
    // 부가세 기준을 적기 전(12-23)에 기억한 단가는 그 단가가 들어 있는 지난 문서에서 기준을 찾는다
    const vat = known?.vat ?? mem.docs.find((d) => d.rows.some((x) => x.name === r.name && x.price === known?.price))?.vat;
    return known && vat === doc.vat && !r.price ? { ...r, price: known.price, unit: r.unit || known.unit, spec: r.spec || known.spec } : r;
  };

  function read(text: string, how: "paste" | "sample") {
    const got = parseOrder(text);
    if (got.rows.length) count(how);
    const rows = got.rows.map(recall);
    if (rows.length) setDoc((d) => ({ ...d, rows: [...d.rows.filter(rowUsed), ...rows], buyer: got.buyer ? { ...d.buyer, name: got.buyer } : d.buyer }));
    const priceless = rows.filter((r) => !r.price).length;
    const many = rows.some((r) => r.price && num(r.qty) !== 1);
    setNote({
      text: rows.length
        ? `품목 ${rows.length}줄을 넣었습니다.${many ? " 금액은 단가로 읽었습니다." : ""}${priceless ? ` 단가가 없는 ${priceless}줄은 아래에서 채워 주세요.` : ""}`
        : "품목을 찾지 못했습니다. 한 줄에 하나씩 ‘품목 수량 단가’ 순서로 적어 주세요.",
      undo: rows.length ? { rows: doc.rows, ...(got.buyer ? { buyer: doc.buyer } : {}) } : undefined, // 그 뒤에 적은 우리 회사·날짜는 지우지 않는다
      unread: got.unread,
    });
    setPaste(rows.length ? "" : text);
    // 휴대폰에서는 채워진 종이가 바로 보이게 올린다
    if (rows.length && window.matchMedia("(max-width: 1023px)").matches) setTimeout(() => noteBox.current?.scrollIntoView({ block: "start" }), 30);
  }

  /** 버튼 한 번으로 — 복사해 둔 글을 읽는다(휴대폰은 브라우저가 한 번 묻는다) */
  async function readCopied() {
    const text = await navigator.clipboard.readText().catch(() => "");
    if (text.trim()) return read(text, "paste");
    setNote({ text: "복사해 둔 글을 읽지 못했습니다. 위 칸을 길게 눌러 붙여 넣어 주세요.", unread: [] });
    document.getElementById("paste")?.focus();
  }

  const onPasteBox = (e: ClipboardEvent<HTMLTextAreaElement>) => {
    const text = e.clipboardData.getData("text/plain");
    if (paste.trim() || !text.trim()) return; // 이미 적던 글이 있으면 이어 붙이게 둔다
    e.preventDefault();
    read(text, "paste");
  };
  /** 엑셀에서 복사한 칸을 품목 칸에 바로 붙여 넣어도 줄로 나눈다 */
  const onPasteName = (e: ClipboardEvent<HTMLInputElement>) => {
    const text = e.clipboardData.getData("text/plain");
    if (!/[\t\n]/.test(text.trim())) return;
    e.preventDefault();
    read(text, "paste");
  };

  const addRow = () => {
    const at = doc.rows.length;
    setDoc((d) => ({ ...d, rows: [...d.rows, emptyRow()] }));
    setTimeout(() => document.getElementById(`row-${at}`)?.focus(), 30);
  };
  const removeRow = (i: number) => setDoc((d) => ({ ...d, rows: d.rows.length > 1 ? d.rows.filter((_, n) => n !== i) : [emptyRow()] }));

  const goTo = (id: string) => {
    dialog.current?.close();
    if (id === "seller") setSellerOpen(true);
    setTimeout(() => {
      const el = document.getElementById(id);
      el?.scrollIntoView({ block: el.matches("input") ? "center" : "start" });
      (el?.matches("input") ? el : el?.querySelector<HTMLInputElement>("input:not([type=file]):not([type=radio])"))?.focus({ preventScroll: true });
    }, 30);
  };

  const startNew = (d: Doc) => {
    setDoc(d);
    setNote(null);
    setSaved(null);
  };

  // ── 가져가기 ──
  const getPdf = () => {
    if (pdf.current?.pages !== pages) {
      const blob = toPdf(pages, fileName);
      pdf.current = { pages, blob };
      blob.catch(() => (pdf.current = null)); // 글꼴을 못 받았으면 다음에 다시
    }
    return pdf.current!.blob;
  };
  const download = (blob: Blob, ext: string) => {
    const a = document.createElement("a");
    a.href = URL.createObjectURL(blob);
    a.download = `${fileName}.${ext}`;
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href), 60_000);
  };
  async function take(how: keyof typeof EXPORTS) {
    if (!filled) return goTo("items");
    setBusy(true);
    setFailed(false);
    try {
      if (how === "pdf") download(await getPdf(), "pdf");
      if (how === "share") await navigator.share({ files: [new File([await getPdf()], `${fileName}.pdf`, { type: "application/pdf" })] });
      if (how === "image") {
        const png = await toPng(pages);
        if (inApp) setPicture(URL.createObjectURL(png));
        else download(png, "png");
      }
      if (how === "print") printAs(fileName);
      leadEvent(EXPORTS[how], { tool: kind });
      const m = remember(loadMemory(mem), doc);
      saveMemory(m);
      setMem(m);
      setSaved(doc);
    } catch (e) {
      if (!(e instanceof DOMException && e.name === "AbortError")) setFailed(true); // 공유 창을 그냥 닫은 것은 실패가 아니다
    } finally {
      setBusy(false);
    }
  }
  const openDialog = () => {
    if (!filled) return goTo("items");
    setPicture("");
    setFailed(false);
    setZoom(false);
    dialog.current?.showModal();
    // 누르기 전에 만들어 둔다 — 아이폰은 누른 직후가 아니면 공유 창을 열어 주지 않는다
    void getPdf().catch(() => undefined);
  };

  const { seller, buyer } = doc;
  const pastDocs = mem.docs.filter((d) => !(d.kind === kind && d.no === doc.no)).slice(0, 10);

  const missingLine = missing.length > 0 && (
    <p className="flex flex-wrap items-center gap-x-3 text-[14px] text-ink-soft">
      <span>비어 있는 곳</span>
      {missing.map((m) => (
        <button key={m.id} type="button" onClick={() => goTo(m.id)} className={TEXT_BTN}>
          {m.label}
        </button>
      ))}
    </p>
  );
  const doneLine = saved === doc && (
    <p role="status" className="py-2 text-[14px] text-ink-soft">
      다 됐습니다. 우리 회사와 이 거래처는 다음에 채워져 있습니다.
    </p>
  );
  const failLine = failed && (
    <p role="alert" className="py-2 text-[14px] text-danger-deep">
      파일을 만들지 못했습니다. 인터넷 연결을 확인하고 다시 눌러 주세요.
    </p>
  );

  return (
    <div className="pi-doc-maker grid gap-x-14 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.12fr)] lg:grid-rows-[auto_1fr]">
      {/* 제목과 붙여 넣기 */}
      <div className="lg:col-start-1">
        {children}
        {inApp && (
          <div className="mb-5 rounded-2xl border border-warning-line bg-warning-bg px-4 py-3 text-[15px] leading-relaxed text-ink">
            이 앱 안에서는 PDF가 저장되지 않을 수 있습니다.{" "}
            {inApp.how === "link" ? (
              <a href={inApp.href} className="font-semibold text-teal-700 underline underline-offset-4">
                인터넷 앱으로 열기
              </a>
            ) : (
              "화면 메뉴에서 ‘Safari로 열기’를 눌러 주세요."
            )}
          </div>
        )}
        <label htmlFor="paste" className="block text-xl font-bold tracking-tight text-ink">
          {tool.pasteLabel}
        </label>
        <p className="mt-1 text-[15px] leading-relaxed text-ink-soft">{tool.pasteHelp}</p>
        <textarea
          id="paste"
          rows={filled && !paste ? 2 : 4}
          value={paste}
          onChange={(e) => setPaste(e.target.value)}
          onPaste={onPasteBox}
          placeholder={filled ? "더 넣을 품목이 있으면 여기에" : tool.placeholder}
          className="mt-3 block w-full resize-y rounded-2xl border border-line-input bg-white px-4 py-3 text-base leading-relaxed text-ink placeholder:text-[#6b7780] focus:border-teal-700 focus:ring-1 focus:ring-teal-700 focus-visible:rounded-2xl! focus-visible:outline-none!"
        />
        <div className="mt-3 flex flex-wrap items-center gap-x-5 gap-y-2">
          {paste.trim() ? (
            <button type="button" onClick={() => read(paste, "paste")} className={filled ? LINE_BTN : PUT_BTN}>
              품목으로 넣기
            </button>
          ) : (
            canRead && (
              <button type="button" onClick={readCopied} className={filled ? LINE_BTN : PUT_BTN}>
                복사한 글 붙여 넣기
              </button>
            )
          )}
          {!filled && (
            <button type="button" onClick={() => read(tool.sample, "sample")} className={TEXT_BTN}>
              예시로 해 보기
            </button>
          )}
        </div>
        {!filled && (
          <p className="mt-3 text-[15px] leading-relaxed text-ink-soft">
            빈 양식만 필요하시면{" "}
            {tool.forms.map((f, i) => (
              <span key={f.href}>
                {i > 0 && " · "}
                <FormLink tool={kind} href={f.href} file={f.file}>
                  {f.label}
                </FormLink>
              </span>
            ))}
          </p>
        )}
        <div ref={noteBox} aria-live="polite" className="scroll-mt-24">
          {note && (
            <div className="mt-3 rounded-2xl bg-teal-100/70 px-4 py-2 text-[15px] leading-relaxed text-ink">
              <p className="flex flex-wrap items-center gap-x-3">
                <span className="py-1.5">{note.text}</span>
                {note.undo && (
                  <button
                    type="button"
                    className={TEXT_BTN}
                    onClick={() => {
                      patch(note.undo!);
                      setNote(null);
                    }}
                  >
                    되돌리기
                  </button>
                )}
              </p>
              {note.undo && note.unread.length > 0 && (
                <ul className="mt-1 border-t border-teal-700/20 pt-1">
                  {note.unread.map((line, i) => (
                    <li key={i} className="flex items-center justify-between gap-3">
                      <span className="min-w-0 truncate text-ink-soft">{line}</span>
                      <button
                        type="button"
                        className={cn(TEXT_BTN, "shrink-0")}
                        onClick={() => {
                          setDoc((d) => ({ ...d, rows: [...d.rows.filter(rowUsed), recall({ ...emptyRow(), name: line, qty: "1" })] }));
                          setNote({ ...note, unread: note.unread.filter((_, n) => n !== i) });
                        }}
                      >
                        이 줄도 넣기
                      </button>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          )}
        </div>
      </div>

      {/* 종이 — 휴대폰은 붙여 넣기 바로 아래, 데스크톱은 오른쪽에 따라온다 */}
      <div className="mt-6 lg:col-start-2 lg:row-span-2 lg:row-start-1 lg:mt-0">
        <div className="lg:sticky lg:top-24">
          <div className="hidden lg:block">
            <div className="mb-4 flex flex-wrap items-center gap-3">
              <button type="button" onClick={() => take("pdf")} disabled={busy} className={filled ? MAIN_BTN : LINE_BTN}>
                PDF 저장
              </button>
              <button type="button" onClick={() => take("print")} disabled={busy} className={LINE_BTN}>
                인쇄
              </button>
              <button type="button" onClick={() => take("image")} disabled={busy} className={LINE_BTN}>
                그림으로 저장
              </button>
              {filled && missingLine}
            </div>
            {failLine}
            {doneLine}
            <div className="max-h-[calc(100dvh-11.5rem)] overflow-y-auto pb-5">
              <div className="grid gap-4" style={{ maxWidth: "max(26rem, calc((100dvh - 13rem) * 0.707))" }}>
                {pages.map((p, i) => (
                  <SheetSvg key={i} prims={p} label={`${tool.name} 미리보기 ${i + 1}쪽`} className="w-full rounded-[3px] bg-white shadow-[var(--shadow-md)]" />
                ))}
              </div>
            </div>
          </div>
          <button type="button" onClick={openDialog} className="block w-full lg:hidden" aria-label={`${tool.name} 크게 보고 저장하기`}>
            <SheetSvg prims={pages[0]} crop label={`${tool.name} 미리보기`} className="w-full rounded-[3px] bg-white shadow-[var(--shadow-md)]" />
          </button>
        </div>
      </div>

      {/* 입력 */}
      <div className="mt-8 lg:col-start-1 lg:mt-6">
        <Part id="items" title="품목" aside={filled ? <span className="text-[15px] font-semibold text-ink">합계 {comma(total)}원</span> : null}>
          <fieldset className="mb-5">
            <legend className="mb-1.5 text-[14px] font-semibold text-ink">단가에 부가세가</legend>
            <div className="inline-flex rounded-xl border border-line-input bg-white p-1">
              {VATS.map(([v, label]) => (
                <label
                  key={v}
                  className={cn(
                    "inline-flex h-10 cursor-pointer items-center rounded-lg px-4 text-[15px] font-semibold has-focus-visible:ring-2 has-focus-visible:ring-teal-700",
                    doc.vat === v ? "bg-teal-700 text-white" : "text-ink-soft hover:text-ink",
                  )}
                >
                  <input type="radio" name="vat" className="sr-only" checked={doc.vat === v} onChange={() => patch({ vat: v })} />
                  {label}
                </label>
              ))}
            </div>
          </fieldset>
          <div aria-hidden className="mb-1.5 hidden grid-cols-[minmax(0,1fr)_4.25rem_4rem_6.5rem_2.5rem] gap-2 text-[14px] font-semibold text-ink sm:grid">
            <span>품목</span>
            <span>수량</span>
            <span>단위</span>
            <span>단가</span>
          </div>
          <ul className="grid gap-4 sm:gap-2">
            {doc.rows.map((r, i) => {
              const c = calcRow(r, doc.vat);
              return (
                <li
                  key={i}
                  className="grid grid-cols-[4.5rem_4.5rem_minmax(0,1fr)_2.5rem] gap-2 border-b border-line-strong pb-4 last:border-b-0 last:pb-0 sm:grid-cols-[minmax(0,1fr)_4.25rem_4rem_6.5rem_2.5rem] sm:border-b-0 sm:pb-0"
                >
                  <input
                    id={`row-${i}`}
                    aria-label={`${i + 1}번째 품목`}
                    placeholder="품목"
                    list="item-names"
                    autoComplete="off"
                    value={r.name}
                    onPaste={onPasteName}
                    onChange={(e) => patchRow(i, { name: e.target.value })}
                    onBlur={() => {
                      // 이름을 다 적은 뒤에 — 글자마다 찾으면 '토너 검정'을 적는 도중에 '토너' 단가가 들어간다
                      const known = recall(r);
                      if (known !== r) patchRow(i, known);
                    }}
                    className={cn(INPUT, "col-span-3 sm:col-span-1")}
                  />
                  <button
                    type="button"
                    aria-label={`${r.name || `${i + 1}번째 품목`} 지우기`}
                    onClick={() => removeRow(i)}
                    className="inline-flex h-11 w-10 items-center justify-center rounded-xl text-ink-soft hover:text-danger-deep sm:order-last"
                  >
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
                      <path d="M6 6l12 12M18 6 6 18" />
                    </svg>
                  </button>
                  <input
                    aria-label="수량"
                    placeholder="수량"
                    inputMode="decimal"
                    autoComplete="off"
                    value={r.qty}
                    onChange={(e) => patchRow(i, { qty: e.target.value.replace(/[^\d.-]/g, "") })}
                    className={INPUT}
                  />
                  <input aria-label="단위" placeholder="개" autoComplete="off" value={r.unit} onChange={(e) => patchRow(i, { unit: e.target.value })} className={INPUT} />
                  <input
                    id={`price-${i}`}
                    aria-label="단가"
                    placeholder="단가"
                    inputMode="numeric"
                    autoComplete="off"
                    value={money(r.price)}
                    onChange={(e) => patchRow(i, { price: e.target.value.replace(/[^\d-]/g, "") })}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" && !e.nativeEvent.isComposing) addRow();
                    }}
                    className={cn(INPUT, "col-span-2 text-right sm:col-span-1")}
                  />
                  {r.price && (
                    <p className="col-span-4 text-right text-[14px] text-ink-soft sm:hidden">금액 {comma(c.supply + (doc.vat === "in" ? c.tax : 0))}원</p>
                  )}
                </li>
              );
            })}
          </ul>
          <datalist id="item-names">
            {Object.keys(mem.items).map((n) => (
              <option key={n} value={n} />
            ))}
          </datalist>
          <button type="button" onClick={addRow} className={cn(PILL, "mt-4")}>
            품목 한 줄 더
          </button>
          <More label="규격·날짜 적기">
            <ul className="grid gap-2">
              {doc.rows.map((r, i) => {
                const who = r.name || `${i + 1}번째 품목`;
                return (
                  <li key={i} className="grid grid-cols-[minmax(0,1fr)_minmax(0,1fr)_5rem] items-center gap-2">
                    <span className="truncate text-[15px] text-ink">{who}</span>
                    <input aria-label={`${who} 규격`} placeholder="규격" autoComplete="off" value={r.spec} onChange={(e) => patchRow(i, { spec: e.target.value })} className={INPUT} />
                    <input aria-label={`${who} 월/일`} placeholder="월/일" autoComplete="off" value={r.date} onChange={(e) => patchRow(i, { date: e.target.value })} className={INPUT} />
                  </li>
                );
              })}
            </ul>
          </More>
        </Part>

        <Part id="buyer" title="받는 곳">
          {mem.buyers.length > 0 && !buyer.name && (
            <div className="mb-4 flex flex-wrap gap-2">
              {mem.buyers.slice(0, 8).map((b) => (
                <button key={b.name} type="button" onClick={() => patch({ buyer: b })} className={PILL}>
                  <span className="truncate">{b.name}</span>
                </button>
              ))}
            </div>
          )}
          <div className="grid gap-4 sm:grid-cols-2">
            <TextField label="거래처 이름" placeholder="한빛상사" value={buyer.name} onChange={(e) => patchParty("buyer", { name: e.target.value })} />
            {kind === "quote" ? (
              <TextField label="담당자 (선택)" value={buyer.ceo} onChange={(e) => patchParty("buyer", { ceo: e.target.value })} />
            ) : (
              <BizNoField party={buyer} optional onChange={(p) => patchParty("buyer", p)} />
            )}
          </div>
          {kind === "statement" && (
            <More label="대표 이름·주소까지 적기">
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="대표 이름" value={buyer.ceo} onChange={(e) => patchParty("buyer", { ceo: e.target.value })} />
                <TextField label="전화" inputMode="tel" value={buyer.tel} onChange={(e) => patchParty("buyer", { tel: e.target.value })} />
                <TextField label="주소" className="sm:col-span-2" value={buyer.addr} onChange={(e) => patchParty("buyer", { addr: e.target.value })} />
                <TextField label="업태" value={buyer.biz} onChange={(e) => patchParty("buyer", { biz: e.target.value })} />
                <TextField label="종목" value={buyer.item} onChange={(e) => patchParty("buyer", { item: e.target.value })} />
              </div>
            </More>
          )}
        </Part>

        <Part
          id="seller"
          title="우리 회사"
          aside={
            !sellerOpen && (
              <button type="button" onClick={() => setSellerOpen(true)} className={TEXT_BTN}>
                고치기
              </button>
            )
          }
        >
          {!sellerOpen ? (
            <p className="text-[15px] text-ink">{[seller.name, seller.bizNo, seller.ceo].filter(Boolean).join(" · ")}</p>
          ) : (
            <>
              <p className="-mt-2 mb-4 text-[15px] text-ink-soft">한 번 적으면 이 기기에 남아 다음부터 채워져 있습니다.</p>
              <div className="grid gap-4 sm:grid-cols-2">
                <TextField label="상호" placeholder="든든상사" autoComplete="organization" value={seller.name} onChange={(e) => patchParty("seller", { name: e.target.value })} />
                <TextField label="대표 이름" autoComplete="name" value={seller.ceo} onChange={(e) => patchParty("seller", { ceo: e.target.value })} />
                <BizNoField party={seller} onChange={(p) => patchParty("seller", p)} />
                <TextField label="전화" inputMode="tel" autoComplete="tel" value={seller.tel} onChange={(e) => patchParty("seller", { tel: e.target.value })} />
              </div>
              <More label="주소·업태·입금 계좌·도장까지 넣기">
                <div className="grid gap-4 sm:grid-cols-2">
                  <TextField label="주소" className="sm:col-span-2" autoComplete="street-address" value={seller.addr} onChange={(e) => patchParty("seller", { addr: e.target.value })} />
                  <TextField label="업태" placeholder="도매 및 소매업" value={seller.biz} onChange={(e) => patchParty("seller", { biz: e.target.value })} />
                  <TextField label="종목" placeholder="사무용품" value={seller.item} onChange={(e) => patchParty("seller", { item: e.target.value })} />
                  <TextField label="입금 계좌" className="sm:col-span-2" placeholder="은행 계좌번호 예금주" value={doc.bank} onChange={(e) => patch({ bank: e.target.value })} />
                  <div className="sm:col-span-2">
                    <span className="mb-1.5 block text-[14px] font-semibold text-ink">도장</span>
                    <div className="flex flex-wrap items-center gap-4">
                      {doc.stamp && (
                        // eslint-disable-next-line @next/next/no-img-element -- 기기 안에서 만든 그림(data URL)
                        <img src={doc.stamp} alt="올린 도장" className="h-14 w-14" />
                      )}
                      <label className={cn(PILL, "cursor-pointer has-focus-visible:ring-2 has-focus-visible:ring-teal-700")}>
                        {doc.stamp ? "다른 사진으로" : "도장 사진 올리기"}
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={async (e) => {
                            const f = e.target.files?.[0];
                            e.target.value = "";
                            if (!f) return;
                            try {
                              patch({ stamp: await stampFromPhoto(f) });
                              setStampNote("");
                            } catch {
                              setStampNote("도장을 찾지 못했습니다. 흰 종이에 찍어 밝은 곳에서 다시 찍어 주세요.");
                            }
                          }}
                        />
                      </label>
                      {doc.stamp && (
                        <button type="button" onClick={() => patch({ stamp: "" })} className={TEXT_BTN}>
                          빼기
                        </button>
                      )}
                    </div>
                    <p role="status" className="mt-2 text-[14px] text-ink-soft">
                      {stampNote || "흰 종이에 찍은 도장을 사진으로 올리면 종이 바탕을 지우고 넣습니다."}
                    </p>
                  </div>
                </div>
              </More>
            </>
          )}
        </Part>

        <Part id="etc" title="날짜와 덧붙일 말">
          <div className="grid gap-4 sm:grid-cols-2">
            <Field label={kind === "quote" ? "견적일" : "거래일"}>
              <input type="date" value={doc.date} onChange={(e) => patch({ date: e.target.value })} className={INPUT} />
            </Field>
            <TextField label={kind === "quote" ? "견적번호" : "문서번호"} value={doc.no} onChange={(e) => patch({ no: e.target.value })} />
            {kind === "quote" && (
              <>
                <TextField label="유효기간" value={doc.until} onChange={(e) => patch({ until: e.target.value })} />
                <TextField label="납품 기한 (선택)" placeholder="발주 뒤 5일 안" value={doc.delivery} onChange={(e) => patch({ delivery: e.target.value })} />
                <TextField label="결제 조건 (선택)" placeholder="납품 뒤 7일 안 입금" className="sm:col-span-2" value={doc.pay} onChange={(e) => patch({ pay: e.target.value })} />
              </>
            )}
            <Field label="덧붙일 말 (선택)" className="sm:col-span-2">
              <textarea rows={2} value={doc.memo} onChange={(e) => patch({ memo: e.target.value })} className={cn(INPUT, "h-auto py-2.5 leading-relaxed")} />
            </Field>
          </div>
          {kind === "statement" && (
            <label className="mt-4 flex min-h-11 cursor-pointer items-center gap-3 text-[15px] text-ink">
              <input type="checkbox" checked={doc.twoUp} onChange={(e) => patch({ twoUp: e.target.checked })} className="h-5 w-5 shrink-0 accent-teal-700" />
              한 장에 두 벌 넣기 (받는 곳 보관용·우리 보관용)
            </label>
          )}
        </Part>

        <Part id="past" title="다시 쓰기">
          <div className="flex flex-wrap items-center gap-x-6 gap-y-2">
            <button type="button" onClick={() => startNew(freshDoc({ ...mem, seller, stamp: doc.stamp, bank: doc.bank }, kind))} className={PILL}>
              빈 종이로 새로 쓰기
            </button>
            {askClear ? (
              <span className="flex flex-wrap items-center gap-x-4 text-[15px] text-ink">
                우리 회사 정보와 지난 문서까지 지울까요?
                <button
                  type="button"
                  className={TEXT_BTN}
                  onClick={() => {
                    clearMemory();
                    setMem(emptyMemory());
                    startNew(freshDoc(emptyMemory(), kind));
                    setSellerOpen(true);
                    setAskClear(false);
                  }}
                >
                  지우기
                </button>
                <button type="button" className={TEXT_BTN} onClick={() => setAskClear(false)}>
                  그대로 두기
                </button>
              </span>
            ) : (
              <button type="button" onClick={() => setAskClear(true)} className={TEXT_BTN}>
                이 기기에 남은 내용 모두 지우기
              </button>
            )}
          </div>
          {pastDocs.length > 0 && (
            <ul className="mt-4 divide-y divide-line-strong border-y border-line-strong">
              {pastDocs.map((d) => (
                <li key={d.kind + d.no}>
                  <button
                    type="button"
                    onClick={() => startNew(copyDoc({ ...mem, seller, stamp: doc.stamp, bank: doc.bank }, d, kind))}
                    className="flex min-h-12 w-full items-center gap-3 text-left text-[15px] text-ink hover:text-teal-700"
                  >
                    <span className="shrink-0 text-ink-soft">{DOC_TOOLS[d.kind].name}</span>
                    <span className="min-w-0 truncate">{docLine(d)}</span>
                  </button>
                </li>
              ))}
            </ul>
          )}
        </Part>
      </div>

      {/* 휴대폰 아래 바 — 품목이 하나라도 들어온 뒤에 */}
      <div className={cn(!filled && "hidden", "pi-estimate-bar fixed inset-x-0 bottom-0 z-40 border-t border-line bg-white/95 px-5 pb-[calc(0.75rem+env(safe-area-inset-bottom))] pt-3 shadow-[0_-6px_16px_-8px_rgba(22,48,61,0.18)] backdrop-blur lg:hidden")}>
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="whitespace-nowrap text-xl font-bold leading-tight text-ink">{comma(total)}원</p>
            <p className="truncate text-[13px] text-ink-soft">
              {missing.length ? `${missing.map((m) => m.label).join("·")} 비어 있음` : doc.vat === "free" ? "부가세 없음" : "부가세 포함"}
            </p>
          </div>
          <button type="button" onClick={openDialog} className={cn(MAIN_BTN, "shrink-0")}>
            저장·보내기
          </button>
        </div>
      </div>

      <dialog
        ref={dialog}
        aria-label={`${tool.name} 저장하고 보내기`}
        onClick={(e) => {
          if (e.target === e.currentTarget) e.currentTarget.close();
        }}
        className="m-0 mt-auto max-h-[92dvh] w-full max-w-none rounded-t-3xl bg-paper p-0 text-ink backdrop:bg-navy/50 sm:mx-auto sm:max-w-lg"
      >
        <div className="px-5 pb-[calc(1.25rem+env(safe-area-inset-bottom))] pt-3">
          <div className="mb-2 flex items-center justify-between">
            <h2 className="text-xl font-bold tracking-tight">{picture ? "그림을 길게 눌러 저장하세요" : "이대로 나갑니다"}</h2>
            <button type="button" onClick={() => dialog.current?.close()} className={TEXT_BTN}>
              닫기
            </button>
          </div>
          {!picture && missingLine}
          <div className="max-h-[54dvh] overflow-auto rounded-[3px] bg-white shadow-[var(--shadow-md)]">
            {picture ? (
              // eslint-disable-next-line @next/next/no-img-element -- 기기 안에서 만든 그림(blob URL)
              <img src={picture} alt={tool.name} className="w-full" />
            ) : (
              <button type="button" aria-label={zoom ? "한눈에 보기" : "크게 보기"} onClick={() => setZoom(!zoom)} className={cn("block", zoom ? "w-[230%] cursor-zoom-out" : "w-full cursor-zoom-in")}>
                {pages.map((p, i) => (
                  <SheetSvg key={i} prims={p} ghost={false} label={`${tool.name} ${i + 1}쪽`} className="w-full border-b border-line bg-white last:border-b-0" />
                ))}
              </button>
            )}
          </div>
          <div className="mt-4 grid grid-cols-2 gap-2.5">
            {canShare && (
              <button type="button" disabled={busy} onClick={() => take("share")} className={cn(MAIN_BTN, "col-span-2")}>
                카톡·문자로 보내기
              </button>
            )}
            <button type="button" disabled={busy} onClick={() => take("pdf")} className={canShare ? LINE_BTN : cn(MAIN_BTN, "col-span-2")}>
              PDF 저장
            </button>
            <button type="button" disabled={busy} onClick={() => take("image")} className={LINE_BTN}>
              그림 저장
            </button>
            {!canShare && (
              <button type="button" disabled={busy} onClick={() => take("print")} className={LINE_BTN}>
                인쇄
              </button>
            )}
          </div>
          {failLine}
          {doneLine}
        </div>
      </dialog>

      {ready &&
        createPortal(
          <div className="est-print" aria-hidden="true">
            <style>{"@page { size: A4; margin: 0; }"}</style>
            {pages.map((p, i) => (
              <SheetSvg key={i} prims={p} ghost={false} label={`${tool.name} ${i + 1}쪽`} className="doc-print" />
            ))}
          </div>,
          document.body,
        )}
    </div>
  );
}

function BizNoField({ party, optional, onChange }: { party: Party; optional?: boolean; onChange: (p: Partial<Party>) => void }) {
  const [left, setLeft] = useState(false);
  const wrong = left && bizNoWrong(party.bizNo);
  return (
    <Field label={`사업자등록번호${optional ? " (선택)" : ""}`}>
      <input
        inputMode="numeric"
        autoComplete="off"
        placeholder="000-00-00000"
        value={party.bizNo}
        onChange={(e) => onChange({ bizNo: bizNo(e.target.value) })}
        onBlur={() => setLeft(true)}
        aria-invalid={wrong}
        className={INPUT}
      />
      {wrong && <span className="mt-1 block text-[14px] text-warning-deep">번호를 한 번 더 확인해 주세요.</span>}
    </Field>
  );
}
