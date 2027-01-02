"use client";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactNode } from "react";
import KakaoMap, { type View3d } from "./KakaoMap";
import Map3D, { type Map3DHandle } from "./Map3D";
import MapSearch from "./MapSearch";
import { in3d, type Spot } from "@/lib/map3d";
import { geocodeAddresses } from "@/lib/geocode";
import {
  type Facility,
  type Status,
  statusOf,
  daysLeftOf,
  plannedDaysOf,
  maintenanceEnd,
  fmtDate,
  ddayLabel,
  TypeIcon,
  STATUS_META,
  BRAND_DARK,
} from "@/lib/facilities";

type StatusFilter = "all" | Status;

const RANK: Record<Status, number> = {
  managed: 0,
  planned: 1,
  installed: 2,
  ended: 3,
  demolished: 4,
};

function StatusPill({ status }: { status: Status }) {
  const m = STATUS_META[status];
  return (
    <span
      className="inline-flex shrink-0 items-center rounded-md px-2 py-0.5 text-xs font-medium"
      style={{ background: m.bg, color: m.text }}
    >
      {m.label}
    </span>
  );
}

function ddayDisplay(f: Facility, now: Date): { text: string; color: string } {
  const st = statusOf(f, now);
  if (st === "planned") {
    const pd = plannedDaysOf(f, now);
    return {
      text: pd == null ? "예정" : pd >= 0 ? `D-${pd}` : "지남",
      color: STATUS_META.planned.text,
    };
  }
  if (st === "managed")
    return { text: ddayLabel(daysLeftOf(f, now)), color: STATUS_META.managed.text };
  if (st === "installed") return { text: "완료", color: STATUS_META.installed.text };
  if (st === "ended") return { text: "종료", color: STATUS_META.ended.text };
  return { text: "철거", color: STATUS_META.demolished.text };
}

export default function SafetyMapApp({ token }: { token?: string }) {
  const [now, setNow] = useState<Date | null>(null);
  const [raw, setRaw] = useState<Facility[] | null>(null);
  const [scopedClient, setScopedClient] = useState<string | null>(null);
  const [coords, setCoords] = useState<Record<string, { lat: number; lng: number }>>({});
  const [loadError, setLoadError] = useState(false);

  const [typeF, setTypeF] = useState("all");
  const [clientF, setClientF] = useState("all");
  const [statusF, setStatusF] = useState<StatusFilter>("all");
  const [q, setQ] = useState("");
  const [selectedId, setSelectedId] = useState<string | null>(null);

  // 위 3D와 아래 카카오 지도는 따로 두고, 고른 자리 하나로 함께 움직인다(대표 01-02)
  const map3d = useRef<Map3DHandle>(null);
  const lower = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false); // 아래 지도는 그 근처까지 내려오거나 찾기 시작할 때 부른다
  const [spot, setSpot] = useState<Spot | null>(null);
  const [view, setView] = useState<View3d | null>(null);
  const [away, setAway] = useState(false);

  // 클라이언트 마운트 시점의 현재 시각. 서버에선 null(스켈레톤)로 두어 hydration
  // 불일치를 피하므로, 마운트 후 1회 setState 하는 것은 의도된 패턴이다.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => setNow(new Date()), []);

  useEffect(() => {
    const url = token
      ? `/api/facilities?token=${encodeURIComponent(token)}`
      : "/api/facilities";
    fetch(url)
      .then((r) => (r.ok ? r.json() : Promise.reject(new Error(`facilities ${r.status}`))))
      .then((d) => {
        setRaw(Array.isArray(d.facilities) ? d.facilities : []);
        if (token) setScopedClient(d.client ?? null);
      })
      .catch(() => {
        setRaw([]);
        setLoadError(true);
      });
  }, [token]);

  useEffect(() => {
    if (near || !lower.current) return;
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setNear(true), {
      rootMargin: "250px",
    });
    io.observe(lower.current);
    return () => io.disconnect();
  }, [near, raw, now]); // 자리 표시 칸이 진짜 지도 칸으로 바뀌면 새 칸을 다시 지켜본다

  useEffect(() => {
    if (!raw || raw.length === 0 || !near) return;
    let cancelled = false;
    geocodeAddresses(raw.map((f) => f.address))
      .then((c) => {
        if (cancelled) return;
        setCoords(c);
        // 배치가 아직 없는 새 자리도 3D에 핀이 서도록 주소 좌표를 건넨다
        map3d.current?.send({
          t: "coords",
          at: Object.fromEntries(
            raw.flatMap((f) => (c[f.address.trim()] ? [[f.address, c[f.address.trim()]]] : [])),
          ),
        });
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [raw, near]);

  const facilities: Facility[] = useMemo(
    () =>
      (raw ?? []).map((f) => {
        const c = coords[f.address.trim()];
        return c ? { ...f, lat: c.lat, lng: c.lng } : f;
      }),
    [raw, coords],
  );

  const types = useMemo(
    () => Array.from(new Set(facilities.map((f) => f.type).filter(Boolean))),
    [facilities],
  );
  const clients = useMemo(
    () => Array.from(new Set(facilities.map((f) => f.client).filter(Boolean))).sort(),
    [facilities],
  );

  const base = useMemo(() => {
    const L = facilities.filter(
      (f) =>
        (typeF === "all" || f.type === typeF) &&
        (clientF === "all" || f.client === clientF),
    );
    // 찾는 말이 우리 시설과 맞으면 목록도 좁힌다. 주소·상호를 찾는 중이면(맞는 시설 없음) 목록은 그대로 둔다
    const needle = q.toLowerCase().replace(/\s/g, "");
    const hit = needle
      ? L.filter((f) =>
          `${f.name}${f.address}${f.client}`.toLowerCase().replace(/\s/g, "").includes(needle),
        )
      : L;
    return hit.length ? hit : L;
  }, [facilities, typeF, clientF, q]);

  // 종류·발주처·상태로 거른 것은 3D 핀에도 그대로
  useEffect(() => {
    if (!now || !facilities.length) return;
    const all = typeF === "all" && clientF === "all" && statusF === "all";
    map3d.current?.send({
      t: "show",
      ids: all
        ? null
        : facilities
            .filter(
              (f) =>
                (typeF === "all" || f.type === typeF) &&
                (clientF === "all" || f.client === clientF) &&
                (statusF === "all" || statusOf(f, now) === statusF),
            )
            .map((f) => f.id),
    });
  }, [facilities, typeF, clientF, statusF, now]);

  const counts = useMemo(() => {
    const c = { total: base.length, planned: 0, installed: 0, managed: 0, ended: 0, demolished: 0 };
    if (now) for (const f of base) c[statusOf(f, now)]++;
    return c;
  }, [base, now]);

  const filtered = useMemo(() => {
    if (!now) return [] as Facility[];
    return base
      .filter((f) => statusF === "all" || statusOf(f, now) === statusF)
      .map((f) => {
        const st = statusOf(f, now);
        const sub =
          st === "managed"
            ? daysLeftOf(f, now)
            : st === "planned"
              ? (plannedDaysOf(f, now) ?? 0)
              : 0;
        return { f, key: RANK[st] * 1_000_000 + sub };
      })
      .sort((a, b) => a.key - b.key)
      .map((x) => x.f);
  }, [base, statusF, now]);

  const unmapped = useMemo(
    () => filtered.filter((f) => f.lat == null || f.lng == null).length,
    [filtered],
  );

  const selected = useMemo(
    () => facilities.find((f) => f.id === selectedId) ?? null,
    [facilities, selectedId],
  );

  // 고르기 — 목록·아래 핀·찾기에서 고르면 3D가 따라가고, 3D에서 고르면 아래가 따라온다
  const choose = useCallback(
    (id: string) => {
      const f = facilities.find((x) => x.id === id);
      setSelectedId(id);
      setSpot(null);
      setNear(true);
      const out = f?.lat != null && f.lng != null && !in3d(f.lat, f.lng);
      setAway(out);
      map3d.current?.send({ t: "select", id: out ? null : id });
    },
    [facilities],
  );
  const goPlace = useCallback((s: Spot) => {
    setSelectedId(null);
    setSpot(s);
    setNear(true);
    const ok = in3d(s.lat, s.lng);
    setAway(!ok);
    map3d.current?.send(ok ? { t: "goto", ...s } : { t: "select", id: null });
  }, []);
  const from3d = useCallback((id: string | null) => {
    setSelectedId(id);
    setSpot(null);
    setAway(false);
  }, []);
  const open3d = () => {
    map3d.current?.open(!window.matchMedia("(hover: hover) and (min-width: 821px)").matches);
    document.getElementById("map3d")?.scrollIntoView({ behavior: "smooth", block: "center" });
  };

  // 발주처 전용 링크는 그 발주처 자리가 3D 안에 있을 때만 3D를 보인다
  const has3d =
    !token ||
    facilities.some((f) =>
      f.lat == null || f.lng == null ? /세종/.test(f.address) : in3d(f.lat, f.lng),
    );

  const head = (
    <>
      <MapSearch
        facilities={facilities}
        value={q}
        onChange={(v) => {
          setQ(v);
          setNear(true);
        }}
        onFacility={choose}
        onPlace={goPlace}
      />
      {has3d ? (
        <div id="map3d" className="mt-3">
          <Map3D
            ref={map3d}
            token={token}
            away={away}
            label={spot?.label ?? selected?.name}
            onSelect={from3d}
            onRange={(ok) => setAway(!ok)}
            onMoved={setView}
          />
        </div>
      ) : null}
    </>
  );

  if (!now || raw === null)
    return (
      <div className="mx-auto w-full max-w-[1200px]">
        {!token && head}
        <div className="mt-5 h-[760px] rounded-2xl border border-line bg-cloud" />
      </div>
    );

  if (token && scopedClient === null)
    return (
      <div className="rounded-2xl border border-line bg-cloud p-10 text-center">
        <p className="font-semibold text-ink">유효하지 않은 링크입니다</p>
        <p className="mt-2 text-sm text-ink-soft">
          링크를 다시 확인해 주세요.{" "}
          <a href="/contact" className="text-teal-700 underline">
            문의하기
          </a>
        </p>
      </div>
    );

  const kpis: { key: StatusFilter; label: string; value: number; color: string }[] = [
    { key: "all", label: "총 시설물", value: counts.total, color: BRAND_DARK },
    { key: "planned", label: "설치 예정", value: counts.planned, color: STATUS_META.planned.text },
    { key: "installed", label: "설치 완료", value: counts.installed, color: STATUS_META.installed.text },
    { key: "managed", label: "관리중", value: counts.managed, color: "#069CBB" },
    { key: "ended", label: "관리 종료", value: counts.ended, color: STATUS_META.ended.text },
    { key: "demolished", label: "철거 완료", value: counts.demolished, color: STATUS_META.demolished.text },
  ];

  const toggleStatus = (k: StatusFilter) =>
    setStatusF((prev) => (k === "all" ? "all" : prev === k ? "all" : k));

  return (
    <div className="mx-auto w-full max-w-[1200px]">
      {/* 공개 화면 안내 문장은 바로 위 머리글과 같은 말이라 뺐다(2026-12-04 정리) — 발주처 전용 링크 안내만 남긴다 */}
      {token && (
        <div className="mb-4">
          <p className="text-sm text-ink-soft">
            <b className="font-semibold text-ink">{scopedClient}</b> 전용 안전시설
            현황입니다. 이 링크는 귀 기관 전용으로 발급되었습니다.
          </p>
        </div>
      )}

      {head}

      {loadError && (
        <div className="mt-4 rounded-xl border border-line bg-cloud px-4 py-3 text-sm text-ink-soft">
          시설 데이터를 불러오지 못했습니다. 잠시 후 다시 시도해 주세요.
        </div>
      )}

      {/* 0인 상태 칸은 숨긴다(빈 칸이 줄지어 보이지 않게, 2026-12-04 정리) — 남은 칸이 한 줄을 채운다.
          휴대폰도 3열(2026-12-05) — 2열이면 세 칸일 때 셋째 칸 옆이 비었다 */}
      <div className="mt-5 grid grid-cols-3 gap-3 lg:grid-cols-[repeat(auto-fit,minmax(150px,1fr))]">
        {kpis.filter((k) => k.key === "all" || k.value > 0).map((k) => {
          const isActive = statusF === k.key && k.key !== "all";
          return (
            <button
              key={k.key}
              type="button"
              onClick={() => toggleStatus(k.key)}
              className={`rounded-xl border bg-cloud px-4 py-3 text-left transition hover:border-teal/40 ${isActive ? "border-teal" : "border-transparent"}`}
            >
              <div className="text-[13px] text-ink-soft">{k.label}</div>
              <div className="mt-0.5 text-2xl font-bold" style={{ color: k.color }}>
                {k.value}
              </div>
            </button>
          );
        })}
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 sm:flex sm:flex-wrap sm:items-center">
        <select
          value={typeF}
          onChange={(e) => setTypeF(e.target.value)}
          aria-label="시설 종류"
          className="h-11 min-w-0 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
        >
          <option value="all">전체 종류</option>
          {types.map((t) => (
            <option key={t} value={t}>
              {t}
            </option>
          ))}
        </select>
        {!token && (
          <select
            value={clientF}
            onChange={(e) => setClientF(e.target.value)}
            aria-label="발주처"
            className="h-11 min-w-0 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
          >
            <option value="all">전체 발주처</option>
            {clients.map((c) => (
              <option key={c} value={c}>
                {c}
              </option>
            ))}
          </select>
        )}
        <select
          value={statusF}
          onChange={(e) => setStatusF(e.target.value as StatusFilter)}
          aria-label="관리 상태"
          className="h-11 min-w-0 rounded-lg border border-line bg-white px-3 text-sm text-ink outline-none focus:border-teal focus:ring-2 focus:ring-teal/20"
        >
          <option value="all">전체 상태</option>
          <option value="planned">설치 예정</option>
          <option value="installed">설치 완료</option>
          <option value="managed">관리중</option>
          <option value="ended">관리 종료</option>
          <option value="demolished">철거 완료</option>
        </select>
      </div>

      <div ref={lower} className="mt-4 flex flex-col gap-4 lg:grid lg:grid-cols-[360px_1fr]">
        <div className="order-2 flex max-h-[520px] flex-col overflow-hidden rounded-2xl border border-line lg:order-1">
          <div className="flex items-center justify-between border-b border-line px-4 py-2.5 text-xs text-ink-soft">
            <span>시설 목록 {filtered.length}</span>
            {unmapped > 0 && unmapped < filtered.length && <span>지도 미표시 {unmapped}</span>}
          </div>
          <div className="flex-1 overflow-y-auto">
            {filtered.length === 0 && (
              <div className="px-4 py-10 text-center text-sm text-ink-soft">
                {loadError
                  ? "시설 정보를 불러오지 못했습니다."
                  : facilities.length === 0
                  ? "등록된 시설이 없습니다."
                  : "조건에 맞는 시설이 없습니다."}
              </div>
            )}
            {filtered.map((f) => {
              const st = statusOf(f, now);
              const isSel = f.id === selectedId;
              const dd = ddayDisplay(f, now);
              return (
                <button
                  key={f.id}
                  type="button"
                  onClick={() => choose(f.id)}
                  className={`flex w-full items-center gap-3 border-b border-line px-4 py-3 text-left transition hover:bg-cloud ${isSel ? "bg-cloud" : ""}`}
                >
                  <TypeIcon
                    type={f.type}
                    className="h-5 w-5 shrink-0"
                    style={{ color: STATUS_META[st].text }}
                  />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm text-ink">
                      {f.type} · {f.name}
                    </span>
                    <span className="block truncate text-xs text-ink-soft">
                      {f.client}
                    </span>
                  </span>
                  <StatusPill status={st} />
                  <span
                    className="w-10 shrink-0 text-right text-xs font-medium"
                    style={{ color: dd.color }}
                  >
                    {/* 관리 종료·철거·설치 완료는 왼쪽 상태 표시와 같은 말이라 남은 날(D-day)이 있을 때만 쓴다 */}
                    {st === "planned" || st === "managed" ? dd.text : ""}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        <div className="order-1 h-[360px] lg:order-2 lg:h-[520px]">
          {near ? (
            <KakaoMap
              facilities={filtered}
              selectedId={selectedId}
              onSelect={choose}
              now={now}
              spot={spot}
              view={view}
              onPick={has3d ? goPlace : undefined}
            />
          ) : (
            <div className="h-full rounded-2xl border border-line bg-cloud" />
          )}
        </div>
      </div>

      {selected && (
        <SelectedDetail
          f={selected}
          now={now}
          onClose={() => setSelectedId(null)}
          on3d={
            has3d && selected.lat != null && selected.lng != null && in3d(selected.lat, selected.lng)
              ? open3d
              : undefined
          }
        />
      )}

      <p className="mt-4 text-xs text-ink-soft">
        마커 색은 상태(설치 예정·설치 완료·관리중·관리 종료·철거 완료), 아이콘은 시설
        종류를 나타냅니다.
        {has3d && " 위 3D의 핀도 같은 색을 씁니다."}
        {view && " 지도의 파란 네모는 3D가 지금 보여 주는 가로세로 4km입니다."}
      </p>
    </div>
  );
}

function SelectedDetail({
  f,
  now,
  onClose,
  on3d,
}: {
  f: Facility;
  now: Date;
  onClose: () => void;
  on3d?: () => void;
}) {
  const st = statusOf(f, now);
  const me = maintenanceEnd(f);

  return (
    <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-white">
      <div className={f.photo ? "grid gap-0 md:grid-cols-[260px_1fr]" : undefined}>
        {f.photo && (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={f.photo}
            alt={`${f.name} 현장 사진`}
            className="h-44 w-full object-cover md:h-full"
          />
        )}
        <div className="p-5">
          <div className="flex items-start gap-3">
            <TypeIcon
              type={f.type}
              className="mt-0.5 h-6 w-6 shrink-0"
              style={{ color: STATUS_META[st].text }}
            />
            <div className="min-w-0 flex-1">
              <div className="font-semibold text-ink">{f.name}</div>
              <div className="text-sm text-ink-soft">
                {f.type} · {f.client}
              </div>
            </div>
            <StatusPill status={st} />
            <button
              type="button"
              onClick={onClose}
              aria-label="닫기"
              className="text-ink-soft transition hover:text-ink"
            >
              ✕
            </button>
          </div>

          <dl className="mt-4 grid grid-cols-1 gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
            <Row label="주소" value={f.address} />
            {f.quantity && <Row label="수량" value={f.quantity} />}

            {st === "planned" && (
              <Row
                label="설치 예정일"
                value={f.plannedDate || "미정"}
                valueColor={STATUS_META.planned.text}
              />
            )}
            {st !== "planned" && <Row label="설치일" value={f.installDate} />}
            {(st === "managed" || st === "ended") && f.maintenancePeriod && (
              <Row label="유지보수기간" value={f.maintenancePeriod} />
            )}
            {(st === "managed" || st === "ended") && me && (
              <Row
                label="관리 종료일"
                value={fmtDate(me)}
                valueColor={STATUS_META[st].text}
              />
            )}
            {st === "demolished" && (
              <Row
                label="철거 완료일"
                value={f.demolishedDate || "—"}
                valueColor={STATUS_META.demolished.text}
              />
            )}
          </dl>

          {(st === "managed" || st === "ended") && me ? (
            <PeriodBar f={f} now={now} st={st} />
          ) : st === "planned" ? (
            <Note color={STATUS_META.planned.text}>
              아직 설치 전입니다
              {f.plannedDate ? ` — 설치 예정일 ${f.plannedDate}` : ""}.
            </Note>
          ) : st === "installed" ? (
            <Note color={STATUS_META.installed.text}>
              설치 완료된 시설입니다 (유지보수 계약 미설정).
            </Note>
          ) : st === "demolished" ? (
            <Note color={STATUS_META.demolished.text}>철거 완료된 시설입니다.</Note>
          ) : null}

          {f.note && <p className="mt-3 text-sm text-ink-soft">{f.note}</p>}
          {on3d && (
            <button
              type="button"
              onClick={on3d}
              className="mt-4 h-11 rounded-full bg-teal-700 px-5 text-sm font-semibold text-white transition hover:bg-teal"
            >
              3D로 보기
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function PeriodBar({ f, now, st }: { f: Facility; now: Date; st: Status }) {
  const me = maintenanceEnd(f);
  if (!me || !f.installDate) return null;
  const install = new Date(`${f.installDate}T00:00:00`).getTime();
  const end = me.getTime();
  const pct = Math.max(
    0,
    Math.min(100, Math.round(((now.getTime() - install) / (end - install)) * 100)),
  );
  return (
    <div className="mt-4">
      <div className="mb-1 flex justify-between text-xs text-ink-soft">
        <span>유지보수 기간</span>
        <span style={{ color: STATUS_META[st].text }}>
          {ddayLabel(daysLeftOf(f, now))}
        </span>
      </div>
      <div className="h-2 overflow-hidden rounded-full bg-cloud">
        <div
          className="h-full rounded-full"
          style={{ width: `${pct}%`, background: STATUS_META[st].pin }}
        />
      </div>
    </div>
  );
}

function Note({ color, children }: { color: string; children: ReactNode }) {
  return (
    <div
      className="mt-4 rounded-xl bg-cloud px-4 py-3 text-sm"
      style={{ color }}
    >
      {children}
    </div>
  );
}

function Row({
  label,
  value,
  valueColor,
}: {
  label: string;
  value: string;
  valueColor?: string;
}) {
  return (
    <div className="flex justify-between gap-4 border-b border-line py-1.5">
      <dt className="shrink-0 text-ink-soft">{label}</dt>
      <dd
        className="text-right text-ink"
        style={valueColor ? { color: valueColor, fontWeight: 500 } : undefined}
      >
        {value}
      </dd>
    </div>
  );
}
