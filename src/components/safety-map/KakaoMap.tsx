"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */
import { useEffect, useMemo, useRef, useState } from "react";
import { loadKakaoMaps } from "@/lib/kakao";
import { type Facility, statusOf, STATUS_META } from "@/lib/facilities";
import type { LatLng, Spot } from "@/lib/map3d";

// 위 3D가 지금 들고 있는 네모(남서·북동 꼭짓점)
export type View3d = LatLng & { box: [[number, number], [number, number]] | null };

function pinImage(kakao: any, color: string) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="30" height="38" viewBox="0 0 30 38"><path d="M15 0C6.7 0 0 6.5 0 14.5 0 24.6 15 38 15 38s15-13.4 15-23.5C30 6.5 23.3 0 15 0z" fill="${color}"/><circle cx="15" cy="14.2" r="5.2" fill="#fff"/></svg>`;
  const url = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
  return new kakao.maps.MarkerImage(url, new kakao.maps.Size(30, 38), {
    offset: new kakao.maps.Point(15, 38),
  });
}

function mappableOf(facilities: Facility[]) {
  return facilities.filter(
    (f) =>
      typeof f.lat === "number" &&
      typeof f.lng === "number" &&
      !Number.isNaN(f.lat) &&
      !Number.isNaN(f.lng),
  );
}

export default function KakaoMap({
  facilities,
  selectedId,
  onSelect,
  now,
  spot,
  view,
  onPick,
}: {
  facilities: Facility[];
  selectedId: string | null;
  onSelect: (id: string) => void;
  now: Date;
  spot?: Spot | null; // 찾은 자리
  view?: View3d | null;
  onPick?: (s: Spot) => void; // 빈 곳을 눌러 고른 자리
}) {
  const boxRef = useRef<HTMLDivElement>(null);
  const kakaoRef = useRef<any>(null);
  const mapRef = useRef<any>(null);
  const clustererRef = useRef<any>(null);
  // keep latest data for the effect without making it a dependency.
  // 렌더 중 ref를 쓰지 않도록(react-hooks/refs) 매 커밋 effect에서 갱신 — 아래
  // 마커/panTo effect보다 먼저 선언돼 항상 최신값을 읽는다.
  const dataRef = useRef({ facilities, now, onSelect, onPick });
  useEffect(() => {
    dataRef.current = { facilities, now, onSelect, onPick };
  });
  const [error, setError] = useState(false);
  const [ready, setReady] = useState(false);

  // Stable signature of the plotted points. The marker/bounds effect runs ONLY
  // when this changes — preventing repeated setBounds() on identical re-renders,
  // which was aborting in-flight map tiles (blank map with many markers).
  const sig = useMemo(
    () =>
      mappableOf(facilities)
        .map(
          (f) =>
            `${f.id}:${f.lat!.toFixed(5)},${f.lng!.toFixed(5)}:${statusOf(f, now)}`,
        )
        .join("|"),
    [facilities, now],
  );

  useEffect(() => {
    let cancelled = false;
    loadKakaoMaps()
      .then((kakao) => {
        if (cancelled || !boxRef.current) return;
        kakaoRef.current = kakao;
        mapRef.current = new kakao.maps.Map(boxRef.current, {
          center: new kakao.maps.LatLng(36.5, 127.8),
          level: 12,
        });
        clustererRef.current = new kakao.maps.MarkerClusterer({
          map: mapRef.current,
          averageCenter: true,
          minLevel: 7,
          gridSize: 70,
        });
        kakao.maps.event.addListener(mapRef.current, "click", (e: any) =>
          dataRef.current.onPick?.({
            lat: e.latLng.getLat(),
            lng: e.latLng.getLng(),
            label: "지도에서 고른 자리",
          }),
        );
        setReady(true);
      })
      .catch(() => setError(true));
    return () => {
      cancelled = true;
    };
  }, []);

  useEffect(() => {
    const kakao = kakaoRef.current;
    const map = mapRef.current;
    const clusterer = clustererRef.current;
    if (!ready || !kakao || !map || !clusterer) return;
    const { facilities, now, onSelect } = dataRef.current;
    const mappable = mappableOf(facilities);

    clusterer.clear();
    const images: Record<string, any> = {
      planned: pinImage(kakao, STATUS_META.planned.pin),
      installed: pinImage(kakao, STATUS_META.installed.pin),
      managed: pinImage(kakao, STATUS_META.managed.pin),
      ended: pinImage(kakao, STATUS_META.ended.pin),
      demolished: pinImage(kakao, STATUS_META.demolished.pin),
    };
    const markers = mappable.map((f) => {
      const marker = new kakao.maps.Marker({
        position: new kakao.maps.LatLng(f.lat, f.lng),
        image: images[statusOf(f, now)],
        title: f.name,
      });
      kakao.maps.event.addListener(marker, "click", () => onSelect(f.id));
      return marker;
    });
    clusterer.addMarkers(markers);

    if (mappable.length) {
      const bounds = new kakao.maps.LatLngBounds();
      mappable.forEach((f) =>
        bounds.extend(new kakao.maps.LatLng(f.lat, f.lng)),
      );
      map.setBounds(bounds);
      if (mappable.length === 1) map.setLevel(5);
    }
    // force a tile re-fetch after the view settles (recovers any aborted tiles)
    const t = setTimeout(() => {
      try {
        map.relayout();
      } catch {
        /* noop */
      }
    }, 250);
    return () => clearTimeout(t);
  }, [sig, ready]);

  useEffect(() => {
    const kakao = kakaoRef.current;
    const map = mapRef.current;
    if (!ready || !kakao || !map || !selectedId) return;
    const f = dataRef.current.facilities.find((x) => x.id === selectedId);
    if (f && typeof f.lat === "number" && typeof f.lng === "number") {
      const at = new kakao.maps.LatLng(f.lat, f.lng);
      // 묶음으로 보이는 먼 거리면 그 핀이 낱개로 보일 만큼 다가간다
      if (map.getLevel() > 5) {
        map.setLevel(4);
        map.setCenter(at);
      } else map.panTo(at);
    }
  }, [selectedId, ready]);

  // 찾은 자리: 그곳으로 옮긴다
  useEffect(() => {
    const kakao = kakaoRef.current;
    const map = mapRef.current;
    if (!ready || !kakao || !map || !spot) return;
    if (map.getLevel() > 5) map.setLevel(4);
    map.setCenter(new kakao.maps.LatLng(spot.lat, spot.lng));
  }, [spot, ready]);

  // 고른 곳 이름표 — 찾은 자리는 붉은 점과 함께, 우리 시설은 핀 위에
  const sel = facilities.find((f) => f.id === selectedId);
  const mark = spot ?? (sel?.lat != null && sel.lng != null ? { lat: sel.lat, lng: sel.lng, label: sel.name } : null);
  const markKey = mark ? `${mark.lat},${mark.lng},${mark.label},${spot ? 1 : ""}` : "";
  useEffect(() => {
    const kakao = kakaoRef.current;
    if (!ready || !kakao || !markKey) return;
    const [lat, lng, label, dotted] = markKey.split(",");
    const put = (css: string, text: string, yAnchor: number) => {
      const el = document.createElement("div");
      el.style.cssText = `${css};pointer-events:none`;
      el.textContent = text;
      return new kakao.maps.CustomOverlay({
        map: mapRef.current,
        position: new kakao.maps.LatLng(+lat, +lng),
        content: el,
        yAnchor,
        zIndex: 9,
      });
    };
    const marks = [
      put(
        `transform:translateY(${dotted ? -14 : -44}px);padding:7px 12px;border-radius:10px;background:#16303D;color:#fff;font-size:13px;font-weight:600;box-shadow:0 4px 14px rgba(10,25,35,.3)`,
        label,
        1,
      ),
    ];
    if (dotted)
      marks.push(
        put(
          "width:18px;height:18px;border-radius:50%;background:#e0342a;border:3px solid #fff;box-shadow:0 2px 8px rgba(10,25,35,.35)",
          "",
          0.5,
        ),
      );
    return () => marks.forEach((m) => m.setMap(null));
  }, [markKey, ready]);

  // 위 3D 화면에 지금 보이는 둘레
  const rect = useRef<any>(null);
  useEffect(() => {
    const kakao = kakaoRef.current;
    if (!ready || !kakao || !view?.box) return;
    const [[s, w], [n, e]] = view.box;
    const bounds = new kakao.maps.LatLngBounds(
      new kakao.maps.LatLng(s, w),
      new kakao.maps.LatLng(n, e),
    );
    if (rect.current) rect.current.setOptions({ bounds });
    else
      rect.current = new kakao.maps.Rectangle({
        map: mapRef.current,
        bounds,
        strokeWeight: 2,
        strokeColor: "#069CBB",
        strokeOpacity: 0.9,
        fillColor: "#069CBB",
        fillOpacity: 0.05,
      });
  }, [view, ready]);

  if (error) {
    return (
      <div className="flex h-full w-full items-center justify-center rounded-2xl border border-line bg-cloud p-6 text-center text-sm leading-relaxed text-ink-soft">
        지도를 불러오지 못했습니다.
        <br />
        잠시 뒤 다시 열어 주세요. 목록과 3D는 그대로 쓰실 수 있습니다.
      </div>
    );
  }
  return (
    <div
      ref={boxRef}
      className="h-full w-full overflow-hidden rounded-2xl border border-line bg-cloud"
    />
  );
}
