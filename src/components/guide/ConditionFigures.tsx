import Image from "next/image";
import { cn } from "@/lib/cn";

// 시공 전 확인 다섯 줄의 그림 — 바닥·물기·준비물은 render/tiles.js로 구운 3D 조각, 온도는 눈금 막대.
// 되고 안 되고는 색만이 아니라 표시 모양(체크·엑스)과 시트가 붙은 모습(평평함·들뜸)으로도 읽힌다.
type Tile = { src: string; label: string; ok?: boolean };

function Mark({ ok }: { ok: boolean }) {
  return (
    <span className={cn("absolute left-0 top-0 grid h-6 w-6 place-items-center sm:left-1 sm:top-1 sm:h-7 sm:w-7 rounded-full text-white ring-2 ring-white", ok ? "bg-teal-700" : "bg-danger-deep")}>
      <svg viewBox="0 0 20 20" className="h-3.5 w-3.5 sm:h-4 sm:w-4" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d={ok ? "M4.5 10.5 8.4 14.2 15.5 6.4" : "M5.5 5.5l9 9m0-9-9 9"} />
      </svg>
      <span className="sr-only">{ok ? "가능" : "불가"}</span>
    </span>
  );
}

function Tiles({ items, tool }: { items: Tile[]; tool?: boolean }) {
  return (
    <ul className="grid grid-cols-3 gap-x-3 gap-y-4 sm:gap-x-5">
      {items.map((t) => (
        <li key={t.label} className="relative text-center">
          <Image src={`/guide/steps/tile-${t.src}.webp`} alt="" width={420} height={tool ? 300 : 380} sizes="(min-width: 1024px) 180px, 30vw" className={cn("mx-auto h-auto w-full", tool && "max-w-[148px]")} />
          {t.ok !== undefined && <Mark ok={t.ok} />}
          <span className="mt-1 block text-sm font-semibold leading-snug text-ink">{t.label}</span>
        </li>
      ))}
    </ul>
  );
}

// 온도 눈금: 0~40 가운데 10·15·25 자리만 적는다
function Temperature() {
  const at = (c: number) => `${(c / 40) * 100}%`;
  return (
    <div className="flex items-start pb-7 pt-7" aria-hidden>
      <span className="relative z-10 -mr-3 mt-[-7px] h-10 w-10 shrink-0 rounded-full border-[3px] border-white bg-teal-700 shadow-[0_0_0_1.5px_#cdd5d8]" />
      <div className="relative h-[26px] flex-1">
        <div className="absolute inset-0 overflow-hidden rounded-r-full bg-white shadow-[0_0_0_1.5px_#cdd5d8]">
          <span className="absolute inset-y-0 left-0" style={{ width: at(10), background: "repeating-linear-gradient(135deg,#dfe5e7 0 6px,#f6f8f8 6px 12px)" }} />
          <span className="absolute inset-y-0" style={{ left: at(10), right: 0, background: "#bfe3ea" }} />
          <span className="absolute inset-y-0 bg-teal-700" style={{ left: at(15), width: at(10) }} />
        </div>
        <span className="absolute -top-7 -translate-x-1/2 whitespace-nowrap text-sm font-bold text-teal-700" style={{ left: at(20) }}>
          가장 좋습니다
        </span>
        {[10, 15, 25].map((c) => (
          <span key={c} className="absolute top-0 flex h-[34px] flex-col items-center" style={{ left: at(c), transform: "translateX(-50%)" }}>
            <span className="h-[34px] w-[2px] shrink-0 bg-navy" />
            <span className="mt-1 text-sm font-semibold tabular-nums text-ink">{c}℃</span>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function ConditionFigure({ k }: { k: string }) {
  if (k === "가능한 바닥") return <Tiles items={[{ src: "asphalt", label: "아스팔트", ok: true }, { src: "concrete", label: "콘크리트", ok: true }]} />;
  if (k === "불가한 바닥") return <Tiles items={[{ src: "soil", label: "맨 흙", ok: false }, { src: "gravel", label: "자갈", ok: false }, { src: "rubber", label: "탄성포장", ok: false }]} />;
  if (k === "노면 온도") return <Temperature />;
  if (k === "수분") return <Tiles items={[{ src: "wet", label: "물기·습기", ok: false }, { src: "asphalt", label: "마른 뒤", ok: true }]} />;
  return (
    <Tiles
      tool
      items={[
        { src: "sheet", label: "시트" },
        { src: "mallet", label: "고무망치" },
        { src: "broom", label: "빗자루" },
      ]}
    />
  );
}

const WINTER: Record<string, string> = { "① 가열": "heat", "② 프라이머": "primer", "③ 2차 밀착": "press", "④ 퍼티 마무리": "putty" };

export function WinterFigure({ k }: { k: string }) {
  const src = WINTER[k];
  return src ? <Image src={`/guide/steps/tile-${src}.webp`} alt="" width={420} height={300} sizes="(min-width: 640px) 190px, 104px" className="h-auto w-full rounded-lg" /> : null;
}
