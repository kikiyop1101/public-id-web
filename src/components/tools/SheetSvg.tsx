import type { Prim } from "@/lib/doc-sheet";
import { PAGE_H, PAGE_W } from "@/lib/doc-sheet";

/** 종이 한 쪽 — doc-sheet.ts의 '그릴 것 목록'을 그대로 그린다.
 *  ghost=false면 아직 안 적은 자리의 흐린 예시를 뺀다(저장·인쇄와 같은 모습). crop은 휴대폰 미리보기에서 아래쪽 빈 종이를 자른다. */
export default function SheetSvg({ prims, ghost = true, crop, label, className }: { prims: Prim[]; ghost?: boolean; crop?: boolean; label: string; className?: string }) {
  const h = crop ? Math.min(PAGE_H, Math.max(...prims.map((p) => (p.t === "line" ? p.y2 : p.y))) + 12) : PAGE_H;
  return (
    <svg viewBox={`0 0 ${PAGE_W} ${h}`} role="img" aria-label={label} className={className} style={{ letterSpacing: 0, fontKerning: "none", display: "block" }}>
      {prims.map((p, i) => {
        if (p.t === "rect") return <rect key={i} x={p.x} y={p.y} width={p.w} height={p.h} fill={p.c} />;
        if (p.t === "line")
          return <line key={i} x1={p.x1} y1={p.y1} x2={p.x2} y2={p.y2} stroke={p.c} strokeWidth={p.w} strokeDasharray={p.dash ? "1.6 1.4" : undefined} />;
        if (p.t === "img") return <image key={i} href={p.src} x={p.x} y={p.y} width={p.w} height={p.h} />;
        if (p.ph && !ghost) return null;
        return (
          <text key={i} x={p.x} y={p.y} fontSize={p.size} fontWeight={p.b ? 700 : 400} textAnchor={p.a ?? "start"} fill={p.c} xmlSpace="preserve">
            {p.s}
          </text>
        );
      })}
    </svg>
  );
}
