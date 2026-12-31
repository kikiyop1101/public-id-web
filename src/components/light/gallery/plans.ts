import type { V } from "../kit";
import type { Plan, Pose } from "../stage";
import { REEL } from "./size";

export type HallId = "draft" | "film" | "toon";
const base = { set: "hall", deep: [0.004, 0.14, 0.19] as V, pale: [0.55, 0.97, 0.95] as V, haze: [0.003, 0.02, 0.028] as V, night: [0.0008, 0.0045, 0.0088] as V, gain: 1, fog: 0.022, glow: 0.13 };
/** 가로 자리: 걸린 시안(반폭 = 화면 높이의 41%)이 본문 폭 안에 들어오게 화면 크기로 정한다. landing_light.py의 멈춘 그림 자리와 같은 식이다 */
const within = (w: number, h: number) => Math.max(0.27, Math.min(0.43, (1292 - 0.816 * h) / w));
const wide = (p: Partial<Pose>): Pose => ({ at: [0, 3.3, -2], az: -0.16, el: 0.035, dist: 22.8, fov: 36, shift: [0.43, 0.03], within, dof: 1.8, ...p });
const tall = (p: Partial<Pose>): Pose => ({ at: [0, 3.2, -2], az: -0.08, el: 0.07, dist: 25.5, fov: 42, shift: [0, 0.36], dof: 1.2, ...p });
/** 전시장의 세 장면: 걸린 시안, 감아 오르는 영상 필름, 흘러내리는 웹툰 */
export const PLANS: Record<HallId, Plan> = {
  draft: { ...base, warm: [0.62, 0.86, 0.02], wide: wide({}), tall: tall({}) },
  film: { ...base, warm: [0.1, 0.5, 0.9], orbit: [REEL.x, REEL.z], wide: wide({ az: -0.14, el: 0.1, dist: 21 }), tall: tall({ el: 0.14 }) },
  toon: { ...base, warm: [1, 0.72, 0.3], wide: wide({ at: [0, 3.1, -1.2], az: -0.2, el: 0.12, dist: 21.9 }), tall: tall({ at: [0, 3, -1.2], el: 0.15 }) },
};
