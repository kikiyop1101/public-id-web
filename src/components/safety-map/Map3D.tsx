"use client";
import Link from "@/components/Link";
import { getImageProps } from "next/image";
import {
  forwardRef,
  useCallback,
  useEffect,
  useImperativeHandle,
  useRef,
  useState,
} from "react";
import { track } from "@vercel/analytics";
import { MAP3D_SRC, type From3d, type LatLng, type To3d } from "@/lib/map3d";

// 안전관리지도 위쪽의 3D(2027-01-02). 처음에는 첫 장면 그림만 두고, 누르거나 그 자리까지 내려온 사람에게만 부른다.
// 컴퓨터 = 그 자리에서 움직인다(한 번 누른 뒤부터 휠이 먹는다) · 휴대폰 = 누르면 화면 가득(그 안에서만 움직여 쪽 스크롤을 막지 않는다).
// 못 여는 기기(WebGL2 없음)와 램이 작은 기기는 그림과 아래 지도로 다 쓸 수 있다.
export type Map3DHandle = { send: (m: To3d) => void; open: (full?: boolean) => void };
type State = "idle" | "loading" | "ready" | "fail";

const ALT = "위에서 내려다본 세종 행정중심복합도시 3D 지도";
function Poster() {
  const common = { alt: ALT, loading: "lazy" as const, decoding: "async" as const };
  const wide = getImageProps({
    ...common,
    src: "/safety-map-3d/first.webp",
    width: 2160,
    height: 900,
    sizes: "(min-width: 1200px) 1136px, 100vw",
    quality: 75,
  }).props;
  const tall = getImageProps({
    ...common,
    src: "/safety-map-3d/first-m.webp",
    width: 1160,
    height: 1688,
    sizes: "50vw",
    quality: 75,
  }).props;
  return (
    <picture>
      <source media="(min-width: 821px)" srcSet={wide.srcSet} sizes={wide.sizes} />
      <img {...tall} alt={ALT} className="absolute inset-0 h-full w-full object-cover" />
    </picture>
  );
}

const MOUSE = "(hover: hover) and (min-width: 821px)";
// 마우스를 쓰는 넉넉한 기기 — 휴대폰·작은 램·데이터 절약에서는 직접 누를 때만 부른다
function roomy(): boolean {
  const nav = navigator as Navigator & { deviceMemory?: number; connection?: { saveData?: boolean } };
  return (
    window.matchMedia(MOUSE).matches && (nav.deviceMemory ?? 8) >= 4 && !nav.connection?.saveData
  );
}

function canRun(): boolean {
  try {
    return !!document.createElement("canvas").getContext("webgl2");
  } catch {
    return false;
  }
}

const Map3D = forwardRef<
  Map3DHandle,
  {
    token?: string;
    away: boolean; // 고른 자리가 3D 밖
    label?: string; // 고른 자리 이름
    onSelect: (id: string | null) => void;
    onRange: (ok: boolean) => void;
    onMoved: (v: LatLng & { box: [[number, number], [number, number]] | null }) => void;
  }
>(function Map3D({ token, away, label, onSelect, onRange, onMoved }, ref) {
  const box = useRef<HTMLDivElement>(null);
  const frame = useRef<HTMLIFrameElement>(null);
  const wait = useRef<To3d[]>([]);
  const [state, setState] = useState<State>("idle");
  const [src, setSrc] = useState<string | null>(null);
  const [full, setFull] = useState(false);
  const cb = useRef({ onSelect, onRange, onMoved });
  useEffect(() => {
    cb.current = { onSelect, onRange, onMoved };
  });

  const post = useCallback((m: To3d) => {
    frame.current?.contentWindow?.postMessage({ ...m, to3d: 1 }, window.location.origin);
  }, []);

  const stateRef = useRef<State>("idle");
  const set = (s: State) => {
    stateRef.current = s;
    setState(s);
  };

  const open = useCallback((wantFull?: boolean) => {
    if (stateRef.current === "fail") return;
    if (stateRef.current === "idle") {
      if (!canRun()) return set("fail");
      const q = new URLSearchParams({ embed: "1" });
      if (token) q.set("token", token);
      set("loading");
      setSrc(`${MAP3D_SRC}?${q}${window.location.hash}`);
      track("map3d_open");
    }
    if (wantFull) setFull(true);
  }, [token]);

  useImperativeHandle(
    ref,
    () => ({
      send: (m) => {
        if (stateRef.current === "ready") return post(m);
        if (m.t === "select" && m.id === null) return;
        // 아직 안 열렸으면 모아 둔다(고른 자리는 마지막 것 하나만). 컴퓨터에서 자리를 찾은 사람에게는 바로 연다
        const spot = (t: To3d["t"]) => t === "goto" || t === "select";
        wait.current = [
          ...wait.current.filter((w) => w.t !== m.t && !(spot(w.t) && spot(m.t))),
          m,
        ];
        if (spot(m.t) && roomy()) open();
      },
      open,
    }),
    [open, post],
  );

  useEffect(() => {
    const on = (e: MessageEvent) => {
      if (e.origin !== window.location.origin || e.source !== frame.current?.contentWindow) return;
      const m = e.data as From3d & { map3d?: 1 };
      if (!m?.map3d) return;
      if (m.t === "ready") {
        set("ready");
        for (const w of wait.current) post(w);
        wait.current = [];
      } else if (m.t === "fail") {
        setSrc(null);
        setFull(false);
        set("fail");
      } else if (m.t === "select") cb.current.onSelect(m.id);
      else if (m.t === "range") cb.current.onRange(m.ok);
      else if (m.t === "moved") cb.current.onMoved(m);
    };
    window.addEventListener("message", on);
    return () => window.removeEventListener("message", on);
  }, [post]);

  // 복사한 3D 주소(#v=…)로 왔으면 바로 연다. 아니면 컴퓨터에서 그 자리까지 내려와 머문 사람에게만.
  useEffect(() => {
    if (/[#&](v|s)=/.test(window.location.hash)) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      open(!window.matchMedia(MOUSE).matches);
      return;
    }
    if (!roomy()) return;
    let t: ReturnType<typeof setTimeout> | undefined;
    let io: IntersectionObserver | undefined;
    const start = () => {
      io = new IntersectionObserver(
        ([e]) => {
          clearTimeout(t);
          if (e.isIntersecting) t = setTimeout(() => open(), 700);
        },
        { threshold: 0.75 },
      );
      if (box.current) io.observe(box.current);
    };
    window.addEventListener("scroll", start, { once: true, passive: true });
    return () => {
      window.removeEventListener("scroll", start);
      clearTimeout(t);
      io?.disconnect();
    };
  }, [open]);

  // 화면 가득: iframe을 옮기면 처음부터 다시 부르므로 제자리에서 덮는다. 머리 메뉴 위로 올리려고 이 칸이 든 body 자식의 z를 잠깐 높인다.
  useEffect(() => {
    if (!full) return;
    let top: HTMLElement | null = box.current;
    while (top?.parentElement && top.parentElement !== document.body) top = top.parentElement;
    const z = top?.style.zIndex ?? "";
    const over = document.body.style.overflow;
    if (top) top.style.zIndex = "110";
    document.body.style.overflow = "hidden";
    window.history.pushState({ map3d: 1 }, "");
    const back = () => setFull(false);
    const key = (e: KeyboardEvent) => e.key === "Escape" && window.history.back();
    window.addEventListener("popstate", back);
    window.addEventListener("keydown", key);
    return () => {
      if (top) top.style.zIndex = z;
      document.body.style.overflow = over;
      window.removeEventListener("popstate", back);
      window.removeEventListener("keydown", key);
    };
  }, [full]);
  useEffect(() => {
    if (state === "ready") post({ t: "full", on: full });
  }, [full, state, post]);

  const busy = state === "loading";
  return (
    <div className="relative h-[430px] sm:h-[500px] lg:h-[580px]">
      <div
        ref={box}
        style={full ? { position: "fixed", inset: 0, zIndex: 30 } : undefined}
        className={`overflow-hidden bg-[#c9d8e6] ${full ? "" : "absolute inset-0 rounded-2xl border border-line"}`}
      >
        <Poster />
        {src && (
          <iframe
            ref={frame}
            src={src}
            title="세종 행정중심복합도시 3D 안전관리 지도"
            allow="clipboard-write"
            className={`absolute inset-0 h-full w-full border-0 transition-opacity duration-500 ${state === "ready" ? "opacity-100" : "opacity-0"}`}
          />
        )}

        {state !== "ready" && (
          <div className="absolute inset-0 flex flex-col items-center justify-end bg-gradient-to-t from-[#0b1a21]/60 to-transparent to-45% p-5 pb-7 text-center">
            {state === "fail" ? (
              <p className="rounded-xl bg-white/95 px-5 py-3 text-sm text-ink">
                이 기기에서는 3D를 열 수 없어 첫 장면만 보여 드립니다. 아래 지도와 목록은 그대로 쓰실 수 있습니다.
              </p>
            ) : (
              <>
                <button
                  type="button"
                  disabled={busy}
                  onClick={() => open(!window.matchMedia(MOUSE).matches)}
                  className="max-w-full truncate rounded-full bg-white px-7 py-3.5 text-[15px] font-semibold text-navy shadow-lg transition hover:bg-cloud focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-teal-700"
                >
                  {busy ? "3D를 여는 중입니다" : label && !away ? `3D로 ${label} 보기` : "3D로 걸어 보기"}
                </button>
                <p className="mt-3 text-[13px] text-white">
                  세종 행정중심복합도시 · 약 5MB를 받습니다
                </p>
              </>
            )}
          </div>
        )}

        {/* 휴대폰: 쪽을 내리는 손가락을 3D가 가로채지 않게 덮어 두고, 누르면 화면 가득 연다 */}
        {state === "ready" && !full && (
          <button
            type="button"
            onClick={() => setFull(true)}
            className="absolute inset-0 flex items-end justify-center pb-6 [@media(hover:hover)_and_(min-width:821px)]:hidden"
          >
            <span className="rounded-full bg-white px-6 py-3 text-[15px] font-semibold text-navy shadow-lg">
              크게 열어 움직이기
            </span>
          </button>
        )}
        {state === "ready" && !full && (
          <button
            type="button"
            onClick={() => setFull(true)}
            className="absolute bottom-8 right-[74px] hidden h-[46px] rounded-[14px] bg-white px-4 text-sm font-semibold text-ink shadow-lg hover:text-teal-700 [@media(hover:hover)_and_(min-width:821px)]:block"
          >
            크게 보기
          </button>
        )}
        {full && (
          <button
            type="button"
            onClick={() => window.history.back()}
            className="absolute right-3 top-3 h-11 rounded-[14px] bg-navy px-4 text-sm font-semibold text-white shadow-lg min-[821px]:bottom-[34px] min-[821px]:right-[76px] min-[821px]:top-auto min-[821px]:h-[46px]"
          >
            닫기
          </button>
        )}

        {away && (
          <div className="absolute inset-x-3 top-3 mx-auto max-w-[520px] rounded-2xl bg-white p-5 text-sm shadow-lg sm:top-5">
            <div className="flex items-start gap-3">
              <p className="flex-1 font-semibold text-ink">
                이 동네는 아직 3D가 없습니다. 위치는 아래 지도에서 보여 드립니다.
              </p>
              <button type="button" aria-label="닫기" onClick={() => onRange(true)} className="text-ink-soft hover:text-ink">
                ✕
              </button>
            </div>
            <p className="mt-2 leading-relaxed text-ink-soft">
              제작·설치·시공을 맡기시면 그 자리를 이런 지도에 담아 드립니다. 안전시설관리 구독은 담당 구역을, 시공만
              맡기시면 시공한 건물 둘레를 담습니다.
            </p>
            <Link href="/subscribe#safety" className="mt-2 inline-block font-semibold text-teal-700 underline underline-offset-4">
              안전시설관리 구독 보기
            </Link>
          </div>
        )}
      </div>
    </div>
  );
});
export default Map3D;
