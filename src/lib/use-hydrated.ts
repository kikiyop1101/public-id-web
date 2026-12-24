import { useSyncExternalStore } from "react";

const never = () => () => {};

/** 화면이 깨어났는가 — 그 전에 누른 보내기는 React가 form action으로 되돌려 적은 글을 비우므로 단추를 잠가 둔다 */
export const useHydrated = () => useSyncExternalStore(never, () => true, () => false);
