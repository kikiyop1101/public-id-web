"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useId, useRef, useState } from "react";
import { loadKakaoMaps } from "@/lib/kakao";
import type { Facility } from "@/lib/facilities";
import type { Spot } from "@/lib/map3d";

// 검색창 하나가 위 3D와 아래 카카오 지도·목록을 함께 움직인다(2027-01-02).
// 우리 시설은 적는 대로 바로, 주소·건물·상호는 카카오 장소 검색으로 찾는다(검색어는 카카오로 간다 — 개인정보처리방침 5번).
type Hit =
  | { kind: "facility"; id: string; label: string; sub: string }
  | ({ kind: "place" } & Spot);

const SEJONG = { lat: 36.4875, lng: 127.2816 };

async function findPlaces(q: string): Promise<Hit[]> {
  const kakao = await loadKakaoMaps();
  const { services, LatLng } = kakao.maps;
  const ok = services.Status.OK;
  const place = new Promise<Hit[]>((r) =>
    new services.Places().keywordSearch(
      q,
      (d: any[], s: string) =>
        r(
          s === ok
            ? d.map((x) => ({
                kind: "place",
                label: x.place_name,
                sub: x.road_address_name || x.address_name,
                lat: +x.y,
                lng: +x.x,
              }))
            : [],
        ),
      { location: new LatLng(SEJONG.lat, SEJONG.lng), size: 7 },
    ),
  );
  const addr = new Promise<Hit[]>((r) =>
    new services.Geocoder().addressSearch(q, (d: any[], s: string) =>
      r(
        s === ok
          ? d.slice(0, 3).map((x) => ({
              kind: "place",
              label: x.road_address?.building_name || x.address_name,
              sub: x.road_address?.address_name || x.address_name,
              lat: +x.y,
              lng: +x.x,
            }))
          : [],
      ),
    ),
  );
  const [a, b] = await Promise.all([addr, place]);
  const seen = new Set<string>();
  return [...a, ...b].filter((h) => {
    const k = h.label + h.sub;
    return seen.has(k) ? false : (seen.add(k), true);
  });
}

export default function MapSearch({
  facilities,
  value,
  onChange,
  onFacility,
  onPlace,
}: {
  facilities: Facility[];
  value: string;
  onChange: (q: string) => void;
  onFacility: (id: string) => void;
  onPlace: (s: Spot) => void;
}) {
  const [places, setPlaces] = useState<{ q: string; hits: Hit[] }>({ q: "", hits: [] });
  const [open, setOpen] = useState(false);
  const [on, setOn] = useState(0);
  const input = useRef<HTMLInputElement>(null);
  const list = useId();
  const q = value.trim();

  useEffect(() => {
    if (q.length < 2) return;
    let dead = false;
    const t = setTimeout(() => {
      findPlaces(q)
        .then((hits) => !dead && setPlaces({ q, hits }))
        .catch(() => !dead && setPlaces({ q, hits: [] }));
    }, 280);
    return () => {
      dead = true;
      clearTimeout(t);
    };
  }, [q]);

  const key = q.toLowerCase().replace(/\s/g, "");
  // 이름이 맞는 우리 시설 → 카카오가 찾은 곳(카카오 순서 그대로) → 주소·발주처로만 걸린 우리 시설.
  // "세종특별자치시청"을 찾으면 발주처가 세종시인 시설이 아니라 시청이 먼저다
  const ours = (by: (f: Facility) => string): Hit[] =>
    !key
      ? []
      : facilities
          .filter((f) => by(f).toLowerCase().replace(/\s/g, "").includes(key))
          .slice(0, 4)
          .map((f) => ({ kind: "facility", id: f.id, label: f.name, sub: `${f.type} · ${f.address}` }));
  const named = ours((f) => f.name);
  const near = ours((f) => (f.name.replace(/\s/g, "").toLowerCase().includes(key) ? "" : `${f.address}${f.client}`));
  const done = places.q === q;
  const hits = [...named, ...(done ? places.hits.slice(0, 7) : []), ...near];

  const pick = (h: Hit) => {
    setOpen(false);
    input.current?.blur();
    if (h.kind === "facility") onFacility(h.id);
    else onPlace({ lat: h.lat, lng: h.lng, label: h.label, sub: h.sub });
  };
  // 엔터 = 화살표로 고른 줄, 안 골랐으면 첫 줄. 답이 오기 전이면 기다렸다가 첫 번째로 간다
  const submit = async () => {
    if (hits[on] && (done || on > 0 || named.length)) return pick(hits[on]);
    if (q.length < 2) return;
    const h = await findPlaces(q).catch(() => [] as Hit[]);
    setPlaces({ q, hits: h });
    if (h[0] ?? near[0]) pick(h[0] ?? near[0]);
    else setOpen(true);
  };

  return (
    <form
      role="search"
      onSubmit={(e) => {
        e.preventDefault();
        void submit();
      }}
      onBlur={(e) => !e.currentTarget.contains(e.relatedTarget) && setOpen(false)}
      className="relative z-20"
    >
      <svg viewBox="0 0 24 24" aria-hidden className="pointer-events-none absolute left-4 top-4 h-6 w-6 fill-none stroke-ink-soft" strokeWidth={1.9} strokeLinecap="round">
        <circle cx="11" cy="11" r="6.5" />
        <path d="m16 16 4.5 4.5" />
      </svg>
      <input
        ref={input}
        type="search"
        value={value}
        onChange={(e) => {
          onChange(e.target.value);
          setOn(0);
          setOpen(true);
        }}
        onFocus={() => q && setOpen(true)}
        onKeyDown={(e) => {
          if (e.key === "Escape") setOpen(false);
          if ((e.key === "ArrowDown" || e.key === "ArrowUp") && hits.length) {
            e.preventDefault();
            setOpen(true);
            setOn((i) => (i + (e.key === "ArrowDown" ? 1 : -1) + hits.length) % hits.length);
          }
        }}
        placeholder="주소, 건물, 상호, 시설 이름 찾기"
        aria-label="주소, 건물, 상호, 시설 이름 찾기"
        role="combobox"
        aria-expanded={open && q.length > 0}
        aria-controls={list}
        aria-autocomplete="list"
        enterKeyHint="search"
        autoComplete="off"
        className="h-14 w-full rounded-2xl border border-line bg-white pl-[52px] pr-4 text-base text-ink outline-none focus:border-teal focus:ring-2 focus:ring-teal/20 [&::-webkit-search-cancel-button]:hidden"
      />
      {open && q.length > 0 && (
        <ul
          id={list}
          role="listbox"
          className="absolute inset-x-0 top-[60px] max-h-[380px] overflow-y-auto rounded-2xl border border-line bg-white p-1.5 shadow-lg"
        >
          {hits.map((h, i) => (
            <li key={`${h.kind}${i}${h.label}`} role="option" aria-selected={i === on}>
              <button
                type="button"
                onMouseDown={(e) => e.preventDefault()}
                onClick={() => pick(h)}
                // 마우스가 올라간 줄은 색만 바꾼다. 목록이 마우스 밑에 펼쳐져도 엔터가 그 줄로 가지 않게(2027-01-02)
                className={`block w-full rounded-xl px-3.5 py-2.5 text-left hover:bg-paper ${i === on ? "bg-teal-100/60 hover:bg-teal-100/60" : ""}`}
              >
                <span className="block truncate text-[15px] font-semibold text-ink">
                  {h.label}
                  {h.kind === "facility" && (
                    <span className="ml-2 rounded-md bg-teal-100 px-1.5 py-0.5 text-xs font-medium text-teal-700">우리 시설</span>
                  )}
                </span>
                <span className="block truncate text-[13px] text-ink-soft">{h.sub}</span>
              </button>
            </li>
          ))}
          {hits.length === 0 && (
            <li className="px-3.5 py-3 text-sm text-ink-soft">
              {q.length < 2 ? "두 글자부터 찾습니다." : done ? "찾은 곳이 없습니다. 도로명이나 건물 이름으로 넣어 보세요." : "찾는 중입니다."}
            </li>
          )}
        </ul>
      )}
    </form>
  );
}
