import { Ink, rng, TONE } from "../kit";
import type { Made, Order } from "../stage";
import { fabric } from "./fabric";
import { goods } from "./goods";
import { os } from "./os";
import { plaza } from "./plaza";
import { road } from "./road";
import { safety } from "./safety";
import { studio } from "./studio";

const BUILD: Record<string, (ink: Ink, m: Order["masks"]) => void | Promise<void>> = { plaza, road, fabric, studio, goods, safety, os };

let line = Promise.resolve();
self.onmessage = ({ data }: MessageEvent<Order>) => { line = line.then(() => make(data).catch(() => make(data))).catch((e) => { console.warn(data.id, e); self.postMessage({ id: data.id, failed: true }); }); }; // 한 장면이 실패해도(한 번 더 해 보고) 뒤 장면은 짓는다
async function make({ id, dots, masks }: Order) {
  const ink = new Ink(rng(id.length * 7919 + 11)), r = ink.r;
  await BUILD[id](ink, masks);
  // 점의 수를 모든 장면이 똑같이 맞춘다. 남는 점은 바닥에 깔려 젖은 반짝임이 된다
  if (dots) while (ink.dots < dots) ink.dot([(r() - 0.5) * 40, 0.015, 8 - r() * 40], { s: 0.35 + r() ** 5 * 0.9, b: 0.05 + r() * 0.3, tone: TONE.soft, kind: 3, phase: r() });
  const pack = ink.done(), made: Made = { id, pack };
  self.postMessage(made, { transfer: Object.values(pack).filter((x): x is Float32Array<ArrayBuffer> => typeof x === "object").map((x) => x.buffer) });
}
