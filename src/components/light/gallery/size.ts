import type { V } from "../kit";

// 걸린 그림의 자리. 빛의 테두리(작업자)와 그림(화면)이 같은 숫자를 쓴다.

export type Frame = { at: V; yaw: number; pitch: number; w: number; h: number; phase: number };
/** 시안 벽의 자리: 가로, 높이, 깊이, 돌린 각, 젖힌 각, 넓이. 앞줄 셋이 크고 뒤로 갈수록 작고 높다. 최근 시안이 가운데 */
const WALL: [number, number, number, number, number, number][] = [
  [0, 2.35, 0.3, 0, 0, 8], [-3.7, 2.1, -1.4, 0.5, 0, 5], [3.7, 2.15, -1.4, -0.5, 0, 5],
  [-1.95, 4.85, -2.4, 0.16, -0.05, 5], [2.05, 4.9, -2.4, -0.16, -0.05, 5],
  [-5.05, 4.75, -2.9, 0.62, -0.03, 3.9], [5.05, 4.8, -2.9, -0.62, -0.03, 3.9], [0.05, 7.1, -4.4, 0, -0.1, 4.2],
];
export const HANG = WALL.length;
export const hang = (ratios: number[]): Frame[] => ratios.slice(0, HANG).map((q, i) => { const [x, y, z, yaw, pitch, area] = WALL[i], k = Math.min(2, Math.max(0.62, q)), h = Math.sqrt(area / k); return { at: [x, Math.max(y, h / 2 + 0.42), z], yaw, pitch, w: h * k, h, phase: (i * 0.37) % 1 }; });

/** 영상 필름: 가운데 기둥을 두 바퀴 감아 오르는 띠. n = 칸 수, h = 띠의 높이, gap = 칸 사이 */
export const REEL = { x: 0, z: -1.7, R: 3.45, y: 1.35, rise: 2.35, h: 1.72, pic: 1.32, n: 17, turn: 0.735 };
export const reel = (u: number, v: number, out = 0): V => { const a = -2.2 + u * REEL.turn, R = REEL.R + out; return [REEL.x + Math.sin(a) * R, REEL.y + (a + 2.2) / (Math.PI * 2) * REEL.rise + v, REEL.z + Math.cos(a) * R]; };

/** 웹툰 두루마리: 위에서 곧게 내려와 바닥에서 앞으로 펴진다. s = 위에서 잰 길이, x = 가운데에서 잰 폭 */
export const ROLL = { w: 2.15, top: 7.9, bend: 0.85, lay: 2.5, set: [{ x: -3.05, z: -2.5, yaw: 0.2 }, { x: 0, z: -1.5, yaw: 0 }, { x: 3.05, z: -2.5, yaw: -0.2 }] };
export const LONG = ROLL.top - ROLL.bend + (Math.PI / 2) * ROLL.bend + ROLL.lay;
export function roll(i: number, x: number, s: number, out = 0): V {
  const { top, bend: B } = ROLL, q = ROLL.set[i], down = top - B; let y: number, f: number;
  if (s < down) { y = top - s; f = out; }
  else if (s < down + (Math.PI / 2) * B) { const a = (s - down) / B, k = B - out; y = B - Math.sin(a) * k; f = B - Math.cos(a) * k; }
  else { y = 0.03 + out; f = B + s - down - (Math.PI / 2) * B; }
  return [q.x + Math.cos(q.yaw) * x + Math.sin(q.yaw) * f, Math.max(0.03, y), q.z - Math.sin(q.yaw) * x + Math.cos(q.yaw) * f];
}
