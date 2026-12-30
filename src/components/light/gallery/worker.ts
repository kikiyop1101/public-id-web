import { Ink, rng, TONE } from "../kit";
import type { Made, Order } from "../stage";
import { draft, film, hall, toon } from "./scenes";

const BUILD: Record<string, (ink: Ink, m: Order["masks"]) => void> = { hall, draft, film, toon };
self.onmessage = ({ data: { id, dots, masks } }: MessageEvent<Order>) => {
  const ink = new Ink(rng(id.length * 6007 + 5)), r = ink.r; BUILD[id](ink, masks);
  if (dots) while (ink.dots < dots) ink.dot([(r() - 0.5) * 15, 0.015, 8 - r() * 34], { s: 0.35 + r() ** 5 * 0.9, b: 0.05 + r() * 0.3, tone: TONE.soft, kind: 3, phase: r() });
  const pack = ink.done(), made: Made = { id, pack };
  self.postMessage(made, { transfer: Object.values(pack).filter((x): x is Float32Array<ArrayBuffer> => typeof x === "object").map((x) => x.buffer) });
};
