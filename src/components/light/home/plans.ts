import type { V } from "../kit";
import type { Plan, Pose } from "../stage";

export type SceneId = "road" | "fabric" | "studio" | "goods" | "safety" | "os";

const base = { set: "plaza", deep: [0.004, 0.15, 0.2] as V, pale: [0.52, 0.98, 0.93] as V, warm: [0.62, 0.86, 0.02] as V, haze: [0.003, 0.022, 0.03] as V, night: [0.0008, 0.0048, 0.0095] as V, gain: 1, fog: 0.02, glow: 0.16 };
const wide = (p: Partial<Pose>): Pose => ({ at: [0, 1.7, -2.4], az: -0.2, el: 0.12, dist: 18.4, fov: 36, shift: [0.44, 0.02], dof: 2.4, ...p });
const tall = (p: Partial<Pose>): Pose => ({ at: [0, 1.6, -2.4], az: -0.1, el: 0.17, dist: 24.5, fov: 42, shift: [0, 0.3], dof: 1.6, ...p });

/** 여섯 장면의 카메라와 색. 순서는 홈의 사업 순서(주력 넷 → 거기서 나온 안전시설 → 우리회사OS) */
export const PLANS: Record<SceneId, Plan> = {
  road: { ...base, wide: wide({ at: [0, 0.95, -1.4], az: -0.16, el: 0.3, dist: 18.2 }), tall: tall({ at: [0, 0.8, -1.2], el: 0.4, dist: 25 }) },
  fabric: { ...base, warm: [0.0, 0.42, 0.62], wide: wide({ at: [0, 2.1, -2], az: -0.24, el: 0.09 }), tall: tall({ at: [0, 1.9, -2] }) },
  studio: { ...base, warm: [1, 0.6, 0.02], wide: wide({ at: [0, 1.95, -2], az: 0.12, el: 0.07, dist: 19.2, shift: [0.49, 0.02] }), tall: tall({ at: [0, 1.9, -2], az: 0.04, el: 0.12, dist: 29.5 }) },
  goods: { ...base, warm: [1, 0.78, 0.5], wide: wide({ at: [0, 1.8, -1.8], az: -0.3, el: 0.14, dist: 17.6 }), tall: tall({ at: [0, 1.7, -1.6], az: -0.16, dist: 26 }) },
  safety: { ...base, warm: [1, 0.6, 0], wide: wide({ at: [0, 0.95, -0.9], az: -0.18, el: 0.34, dist: 18, shift: [0.49, 0.02] }), tall: tall({ at: [0, 0.8, -0.9], el: 0.42, dist: 26.5, shift: [0, 0.38] }) },
  os: { ...base, warm: [0.62, 0.86, 0.02], orbit: [0, 0.4], wide: wide({ at: [0, 2.0, -1.8], az: -0.14, el: 0.1, dist: 17.8 }), tall: tall({ at: [0, 1.8, -1.8] }) },
};
