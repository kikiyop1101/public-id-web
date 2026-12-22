// /design 첫 화면 정물(public/design/still-*.webp)에 붙는 인쇄물 원고 — 배치는 하나, 색·무늬·이름만 네 벌(2026-12-23)
// 1) 이 폴더에서 node art.mjs  2) blender -b --factory-startup -P still.py -- <out> 2560 1280 220 pi,gov,eco,warm  3) webp로 줄여 public/design에 새 이름으로
import { pathToFileURL } from "node:url"; import fs from "node:fs";
const { chromium } = await import(pathToFileURL("C:/Users/user/Desktop/시스템-외부보관/3-실행환경/node_modules-보관/node_modules/playwright/index.mjs").href);
const PUB = "C:/Users/user/Desktop/시스템-외부보관/1-웹앱/public-id-web/public/";
const uri = (f, t = "png") => `data:image/${t};base64,` + fs.readFileSync(f).toString("base64");
const B = {
  pi: { p: "#069CBB", a: "#16303D", c: "#CADA1F", l: "#DDF0F4", name: "퍼블릭아이디", sub: "PUBLIC IDENTITY", tile: "arch", head: ["거리에", "붙이는", "디자인"], line: "친환경 그래픽 노면표시재와 직물시트", url: "www.public-id.co.kr", doc: ["공간 디자인", "제안서"], sign: "디자인실", floor: "이쪽으로" },
  gov: { p: "#1D56A6", a: "#122A4D", c: "#E8B10E", l: "#DDE7F5", name: "가나다시청", sub: "GANADA CITY", tile: "quarter", head: ["시민과", "함께 걷는", "도시"], line: "걷기 좋은 거리 만들기 주민 설명회", url: "ganada.example", doc: ["걷기 좋은 거리", "기본 계획"], sign: "민원실", floor: "이쪽으로" },
  eco: { p: "#2E7D4F", a: "#1B3D2A", c: "#B7D34A", l: "#DFEFE2", name: "가나다숲학교", sub: "GANADA FOREST", tile: "leaf", head: ["숲에서", "배우는", "하루"], line: "어린이 숲 체험 참가 안내", url: "ganada.example", doc: ["숲 체험", "안내서"], sign: "씨앗 교실", floor: "이쪽으로" },
  warm: { p: "#C2571B", a: "#4A2410", c: "#F2C14E", l: "#FBE9D6", name: "가나다빵집", sub: "GANADA BAKERY", tile: "half", head: ["아침에", "구운 빵", "나왔어요"], line: "매일 아침 일곱 시, 첫 빵이 나옵니다", url: "ganada.example", doc: ["우리 동네", "빵 이야기"], sign: "굽는 곳", floor: "이쪽으로" },
};
const T = {
  arch: (f, g, r) => `<g transform="rotate(${r % 2 ? 180 : 0} 50 50)"><path fill="${f}" d="M0 100V50a50 50 0 0 1 100 0V100Z"/><path fill="${g}" d="M27 100V50a23 23 0 0 1 46 0V100Z"/></g>`,
  quarter: (f, g, r) => `<g transform="rotate(${r * 90} 50 50)"><path fill="${f}" d="M0 0H100A100 100 0 0 1 0 100Z"/><path fill="${g}" d="M0 0H48A48 48 0 0 1 0 48Z"/></g>`,
  leaf: (f, g, r) => `<g transform="rotate(${r % 2 ? 90 : 0} 50 50)"><path fill="${f}" d="M0 100V50A50 50 0 0 1 50 0H100V50A50 50 0 0 1 50 100Z"/><path stroke="${g}" stroke-width="7" fill="none" d="M4 96 74 26"/></g>`,
  half: (f, g, r) => `<g transform="rotate(${r % 2 ? 180 : 0} 50 50)"><path fill="${f}" d="M0 50A50 50 0 0 1 100 50Z"/><path fill="${g}" d="M0 100A50 50 0 0 1 100 100Z"/></g>`,
};
function pat(b, cols, rows, seed = 0) {
  const sets = [[b.p, b.c, "#fff"], [b.a, b.p, b.c], [b.l, b.p, b.a], [b.c, b.a, "#fff"], [b.a, "#fff", b.p], [b.p, b.l, b.a]];
  let s = "";
  for (let y = 0; y < rows; y++) for (let x = 0; x < cols; x++) {
    const k = (x * 5 + y * 7 + ((x * y) % 3) * 2 + seed) % 6, [bg, f, g] = sets[k];
    s += `<g transform="translate(${x * 100} ${y * 100})"><rect width="100.6" height="100.6" fill="${bg}"/>${T[b.tile](f, g, (x + y * 2 + seed) % 4)}</g>`;
  }
  return `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${cols * 100} ${rows * 100}" preserveAspectRatio="xMidYMid slice" style="display:block;width:100%;height:100%">${s}</svg>`;
}
const mark = (b, on, h) => b.tile === "arch" ? `<img src="${uri(PUB + (on ? "logo-white.png" : "logo.png"))}" style="height:${h * 1.25}px;width:auto;align-self:flex-start;display:block">`
  : `<div style="display:flex;align-items:center;gap:${h * 0.28}px"><svg viewBox="0 0 100 100" style="height:${h}px;border-radius:${h * 0.16}px"><rect width="100" height="100" fill="${on ? "#fff" : b.p}"/>${T[b.tile](on ? b.p : "#fff", b.c, 0)}</svg><div style="font-weight:800;font-size:${h * 0.62}px;letter-spacing:-.03em;color:${on ? "#fff" : b.a};line-height:1">${b.name}</div></div>`;
const arrow = (c, s) => `<svg viewBox="0 0 100 100" style="width:${s}px;height:${s}px;display:block"><path d="M12 50H84M54 18 86 50 54 82" fill="none" stroke="${c}" stroke-width="15" stroke-linecap="square"/></svg>`;
const I = {
  banner: [1000, 2300, (b) => `<div style="background:${b.p};height:100%;display:flex;flex-direction:column;color:#fff"><div style="padding:90px 80px 0">${mark(b, true, 92)}<h1 style="margin-top:130px;font-size:206px;line-height:1.1;letter-spacing:-.045em;font-weight:800">${b.head.join("<br>")}</h1><p style="margin-top:56px;font-size:46px;font-weight:600;line-height:1.4;opacity:.95">${b.line}</p></div><div style="margin-top:auto;height:1000px">${pat(b, 3, 3, 1)}</div></div>`],
  cover: [1240, 1754, (b) => `<div style="background:#fff;height:100%"><div style="height:1080px">${pat(b, 4, 3.5 | 0, 2)}</div><div style="padding:74px 84px;height:674px;display:flex;flex-direction:column;justify-content:space-between"><h1 style="font-size:138px;line-height:1.14;letter-spacing:-.045em;font-weight:800;color:${b.a}">${b.doc.join("<br>")}</h1><div style="display:flex;justify-content:space-between;align-items:end">${mark(b, false, 70)}<span style="font-size:34px;font-weight:600;color:${b.p}">${b.url}</span></div></div></div>`],
  inside: [1240, 1754, (b) => `<div style="background:#fff;height:100%;padding:96px 92px;color:${b.a}"><div style="height:14px;width:150px;background:${b.c}"></div><h2 style="font-size:84px;line-height:1.2;letter-spacing:-.04em;font-weight:800;margin-top:46px">색과 글꼴,<br>간격의 규칙</h2><p style="font-size:33px;line-height:1.65;margin-top:36px;color:#475569">정한 색 네 가지와 글꼴 하나로 명함부터 현수막까지 만듭니다. 새 자료가 필요할 때도 여기서 꺼내 씁니다.</p><div style="display:grid;grid-template-columns:2fr 1fr 1fr;height:330px;margin-top:60px;gap:16px">${[b.p, b.a, b.c].map((c) => `<div style="background:${c}"></div>`).join("")}</div><div style="display:flex;gap:44px;margin-top:64px;align-items:end"><div style="font-size:300px;font-weight:800;line-height:.8;letter-spacing:-.05em;color:${b.p}">가</div><div style="flex:1;font-size:31px;line-height:1.7;color:#475569">제목은 굵게, 본문은 편하게.<br>같은 글꼴의 두께만 달리해서<br>어느 자리에서도 한 목소리로<br>읽히게 합니다.</div></div><div style="height:300px;margin-top:74px">${pat(b, 8, 2, 3)}</div></div>`],
  cardf: [1080, 600, (b) => `<div style="background:#fff;height:100%;padding:70px 72px;display:flex;flex-direction:column;justify-content:space-between;color:${b.a}">${mark(b, false, 74)}<div style="display:flex;justify-content:space-between;align-items:end"><div><div style="font-size:66px;font-weight:800;letter-spacing:-.03em">${b.tile === "arch" ? "디자인팀" : "김가나"}</div><div style="font-size:33px;font-weight:600;color:${b.p};margin-top:10px">${b.name}</div></div><div style="font-size:29px;line-height:1.6;text-align:right;color:#475569">${b.url}<br>${b.tile === "arch" ? "070-4150-1172" : "000-0000-0000"}</div></div></div>`],
  cardb: [1080, 600, (b) => `<div style="height:100%">${pat(b, 9, 5, 4)}</div>`],
  sign: [1200, 620, (b) => `<div style="background:${b.a};height:100%;display:flex;color:#fff"><div style="width:44px;background:${b.c}"></div><div style="flex:1;padding:78px 80px;display:flex;flex-direction:column;justify-content:space-between"><div style="display:flex;justify-content:space-between;align-items:center"><div style="font-size:60px;font-weight:600;opacity:.9">2층</div>${arrow(b.c, 150)}</div><div style="font-size:168px;font-weight:800;letter-spacing:-.045em;line-height:1">${b.sign}</div></div></div>`],
  floor: [1500, 1500, (b) => `<div style="height:100%;display:grid;place-items:center"><div style="width:1500px;height:1500px;border-radius:50%;background:${b.c};display:grid;place-items:center"><div style="width:1400px;height:1400px;border-radius:50%;background:${b.p};color:#fff;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:70px"><div style="transform:rotate(-90deg)">${arrow("#fff", 560)}</div><div style="font-size:210px;font-weight:800;letter-spacing:-.04em;line-height:1">${b.floor}</div></div></div></div>`, true],
  fabric: [1600, 3200, (b) => `<div style="height:100%">${pat(b, 5, 10, 5)}</div>`],
  phone: [1080, 2250, (b) => b.tile === "arch" ? `<img src="${uri("home-m.png")}" style="width:1080px;display:block">` : `<div style="background:#fff;height:100%;color:${b.a}"><div style="padding:120px 64px 40px;display:flex;justify-content:space-between;align-items:center">${mark(b, false, 78)}<div style="width:66px;height:42px;border-top:8px solid ${b.a};border-bottom:8px solid ${b.a}"></div></div><div style="padding:80px 64px"><h1 style="font-size:138px;line-height:1.14;letter-spacing:-.045em;font-weight:800">${b.head.join("<br>")}</h1><p style="font-size:44px;line-height:1.5;margin-top:40px;color:#475569">${b.line}</p><div style="display:inline-block;margin-top:56px;background:${b.p};color:#fff;font-size:46px;font-weight:700;padding:38px 66px;border-radius:99px">자세히 보기</div></div><div style="height:1080px">${pat(b, 3, 3, 1)}</div></div>`],
};
fs.mkdirSync("art", { recursive: true });
const br = await chromium.launch();
{ const m = await (await br.newContext({ viewport: { width: 390, height: 813 }, deviceScaleFactor: 1080 / 390 })).newPage(); await m.goto("https://www.public-id.co.kr/", { waitUntil: "load" }); await m.waitForTimeout(3500); await m.screenshot({ path: "home-m.png" }); }
const only = process.argv.slice(2);
for (const [k, b] of Object.entries(B)) for (const [n, [w, h, f, tr]] of Object.entries(I)) {
  if (only.length && !only.includes(n)) continue;
  const p = await br.newPage({ viewport: { width: w, height: h } });
  await p.setContent(`<style>@import url("https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css");*{margin:0;box-sizing:border-box}html,body{width:${w}px;height:${h}px;overflow:hidden;font-family:Pretendard;word-break:keep-all;${tr ? "background:transparent" : ""}}</style>${f(b)}`, { waitUntil: "networkidle" });
  await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(250);
  await p.screenshot({ path: `art/${k}-${n}.png`, omitBackground: !!tr }); await p.close();
}
await br.close();
