import { LinearFilter, TextureLoader } from "three";
import { gate } from "../gate";
import type { Extra, Stage } from "../stage";

/** 광장에 빛의 아치를 세운다. 창에는 멈춘 그림을 먼저 걸고, 영상은 화면이 다 뜬 뒤에 받아 갈아 끼운다 */
export async function standGate(s: Stage, small: boolean, still: boolean): Promise<Extra> {
  const pic = await new TextureLoader().loadAsync("/light/film-still.webp"); pic.minFilter = pic.magFilter = LinearFilter; pic.generateMipmaps = false;
  // 데이터 절약 모드에서는 영상을 받지 않고 멈춘 그림을 둔다
  const save = (navigator as Navigator & { connection?: { saveData?: boolean } }).connection?.saveData;
  const film = still || save ? null : Object.assign(document.createElement("video"), { muted: true, loop: true, playsInline: true, preload: "none" }), x = gate(s, pic, film);
  if (!film) return x;
  const start = () => { film.src = !small ? "/hero/arch.mp4" : film.canPlayType('video/mp4; codecs="av01.0.04M.08"') ? "/hero/arch-m-av1.mp4" : "/hero/arch-m.mp4"; film.addEventListener("playing", x.ready, { once: true }); film.play().catch(() => {}); };
  if (document.readyState === "complete") start(); else addEventListener("load", start, { once: true });
  const done = x.dispose; x.dispose = () => { removeEventListener("load", start); film.pause(); film.removeAttribute("src"); film.load(); done(); };
  return Object.assign(x, { film });
}
