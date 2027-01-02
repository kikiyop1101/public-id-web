/** 미리 그려 두는 동안(document.prerendering)에는 기다렸다가 손님이 정말 열면 부른다 — 방문 집계·3D·저장소 읽기. 돌려주는 함수를 부르면 그만둔다 */
export function whenShown(run: () => void): () => void {
  if (!(document as Document & { prerendering?: boolean }).prerendering) {
    run();
    return () => {};
  }
  // 누른 순간에는 화면부터 나가게 한 박자 뒤에
  const later = () => setTimeout(run, 120);
  document.addEventListener("prerenderingchange", later, { once: true });
  return () => document.removeEventListener("prerenderingchange", later);
}

/** 쪽이 다 뜨고 한가해지면 켠다. 돌려주는 함수를 부르면 그만두거나 끈다 */
export function calmly(start: () => () => void): () => void {
  let off = () => {}, gone = false;
  const go = () => { if (!gone) off = start(); }, idle = () => { if (typeof requestIdleCallback === "function") requestIdleCallback(go, { timeout: 1500 }); else setTimeout(go, 200); };
  const wait = whenShown(() => { if (document.readyState === "complete") idle(); else addEventListener("load", idle, { once: true }); });
  return () => { gone = true; wait(); removeEventListener("load", idle); off(); };
}
