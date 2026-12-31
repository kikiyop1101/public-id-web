/** 지금 연도(한국 시각) — 빌드 서버는 UTC라 1월 1일 아침 9시까지 지난해로 나온다(2026-12-31) */
export const thisYear = () => new Date(Date.now() + 9 * 3600e3).getUTCFullYear();
