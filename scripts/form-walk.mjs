// 신청서 걸어 보기(2026-12-26) — 진짜 화면을 손님처럼 눌러 보고 일부러 망가뜨려 본다. 1분 남짓.
//   node scripts/form-walk.mjs                                  # 운영 홈페이지
//   node scripts/form-walk.mjs http://localhost:3000            # 배포 전 `npm run build && npm start`
// 보내기(GET이 아닌 요청)는 여기서 모두 붙잡는다 — 가짜 신청은 한 건도 나가지 않는다.
// 보는 것: 화면이 깨어나기 전에 적은 글·고른 사진이 남는가 · 두 번 눌러도 한 번만 가는가 · 끊기거나 답이 없을 때 안내가 나오고 글이 남는가 · 사진이 갔는지 못 갔는지 그대로 말하는가 ·
//          계산기 값이 공개 단가와 같은가 · 고른 구성이 신청서로 넘어가는가 · 휴대폰에서 옆으로 넘치지 않는가.
// Playwright는 이 저장소에 넣지 않았다 — 없으면 PLAYWRIGHT_MODULE에 그 index.mjs의 file:// 주소를 준다.
// 하나라도 어긋나면 종료 코드 1, 마지막 줄은 JSON.
const { chromium, devices } = await import(process.env.PLAYWRIGHT_MODULE || "playwright");

const BASE = (process.argv[2] || "https://www.public-id.co.kr").replace(/\/$/, "");
// 공개 단가(부가세 포함) — 정본은 BRAND_CONSTANTS. 주간 점검은 정본에서 읽은 값을 PRICES로 넘겨 견준다.
const PRICES = JSON.parse(process.env.PRICES || '{"노면표시재 1㎡":132000,"직물시트 1㎡":88000,"노란발자국 전면형 1세트":600000,"노란발자국 우측면형 1세트":400000}');
const TYPED = { name: "걸어보기", email: "walk@example.com", phone: "010-0000-0000", org: "시험 기관", message: "먼저 적은 글입니다", addr: "시험 위치", description: "먼저 적은 글입니다" };
const ITEMS = "[시험 구성]\n설치 장소: ";
const PHOTO = Buffer.from("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mNk+M9QDwADhgGAWjR9awAAAABJRU5ErkJggg==", "base64");

const browser = await chromium.launch();
const results = [];
const wait = (ms) => new Promise((r) => setTimeout(r, ms));

// send: 붙잡은 보내기에 어떻게 답할까 — "abort" 끊김 · "500" 서버 오류 · "hang" 답 없음 · "mail" 서버는 답이 없고 메일만 됨 · "ok" 모두 됨 · "photo" 글은 되고 사진 두 번째 장부터 안 됨 · "photo-hang" 글은 되고 사진은 답 없음
async function open(path, { send = "abort", slowJs = 0, desktop = false } = {}) {
  const ctx = await browser.newContext({ ...(desktop ? { viewport: { width: 1440, height: 900 } } : devices["iPhone 13"]), serviceWorkers: "block", locale: "ko-KR" });
  const posts = [];
  await ctx.route("**/*", async (route) => {
    const req = route.request();
    if (/_vercel|googletagmanager|google-analytics/.test(req.url())) return route.abort(); // 방문 기록에 시험을 남기지 않는다
    if (req.method() !== "GET") {
      const mail = req.url().includes("web3forms");
      posts.push(mail ? "메일" : new URL(req.url()).pathname);
      if (send === "photo" && req.url().includes("/api/lead-photos")) return posts.filter((p) => p === "/api/lead-photos").length === 1 ? route.fulfill({ json: { ok: true } }) : route.abort();
      if (send === "photo-hang" && req.url().includes("/api/lead-photos")) return;
      if (send.startsWith("photo")) return route.fulfill({ json: { saved: true, success: true, id: "00000000-0000-4000-8000-000000000000" } });
      if (send === "ok" || (send === "mail" && mail)) return route.fulfill({ json: { saved: true, success: true } });
      if (send === "500") return route.fulfill({ status: 500, body: "" });
      if (send === "abort") return route.abort();
      return; // 답 없음
    }
    if (slowJs && req.resourceType() === "script") await wait(slowJs);
    return route.continue().catch(() => {});
  });
  const page = await ctx.newPage();
  const errors = [];
  page.on("pageerror", (e) => errors.push(String(e).slice(0, 160)));
  const res = await page.goto(BASE + path, { waitUntil: "commit", timeout: 45_000 });
  if (!res?.ok()) throw new Error(`쪽이 열리지 않음 ${res?.status()}`);
  const form = page.locator("form:has(textarea)").last();
  return { ctx, page, form, posts, errors, button: form.locator("button[type=submit]") };
}
const awake = ({ button }) => button.and(button.page().locator(":enabled")).waitFor({ timeout: 45_000 });
async function fill({ form }) {
  for (const [name, value] of Object.entries(TYPED)) {
    const field = form.locator(`[name="${name}"]`);
    if (await field.count()) await field.fill(value);
  }
}
/** 적은 글 가운데 사라진 칸 이름 */
const lost = ({ form }) =>
  form.evaluate((f, typed) => Object.entries(typed).filter(([k, v]) => f.elements[k] && !f.elements[k].value.includes(v)).map(([k]) => k), TYPED);

async function step(name, path, options, body) {
  let s;
  const bad = [];
  try {
    s = await open(path, options);
    await body(s, (ok, why) => ok || bad.push(why));
    if (s.errors.length) bad.push(`화면 오류 ${s.errors[0]}`);
  } catch (e) {
    bad.push(String(e.message ?? e).split("\n")[0].slice(0, 200));
  }
  results.push({ name, ok: !bad.length, bad });
  console.log(`${bad.length ? "실패" : "통과"}  ${name}${bad.length ? " — " + bad.join(" · ") : ""}`);
  await s?.ctx.close();
}

/** 화면이 깨어나기 전에 적은 글이 깨어난 뒤에도 남는가 */
const early = (path, desktop = false) =>
  step(`먼저 적은 글 ${decodeURIComponent(path).split("\n")[0]}${desktop ? " (PC)" : ""}`, path, { slowJs: 1500, desktop }, async (s, check) => {
    await s.form.locator("textarea").waitFor({ timeout: 45_000 });
    await fill(s);
    const photo = s.form.locator("input[type=file]").first();
    const hasPhoto = await photo.count();
    if (hasPhoto) await photo.setInputFiles({ name: "a.png", mimeType: "image/png", buffer: PHOTO });
    check(await s.button.isDisabled(), "적기 전에 이미 깨어나 시험이 안 됨");
    await awake(s);
    await wait(800);
    const gone = await lost(s);
    check(!gone.length, `지워진 칸 ${gone}`);
    if (hasPhoto) check(await s.form.getByText("사진 1장 준비됨").count(), "먼저 고른 사진이 빠짐");
    if (path.includes("items=")) check((await s.form.locator("textarea").inputValue()).startsWith("[시험 구성]"), "고른 구성이 안 들어옴");
  });

/** 두 번 누른 뒤 limit초 안에 안내가 나오고, 같은 곳으로 두 번 가지 않고, 적은 글이 남는가 */
const send = (path, how, limit) =>
  step(`${{ abort: "끊김", 500: "서버 오류", hang: "답 없음" }[how]} ${path}`, path, { send: how }, async (s, check) => {
    await awake(s);
    await fill(s);
    const t0 = Date.now();
    await s.button.dblclick();
    await s.form.locator("[role=alert]").waitFor({ timeout: limit * 1000 }).catch(() => check(false, `${limit}초가 지나도 안내가 없음`));
    check(await s.button.isEnabled(), "다시 보낼 수 없음");
    check(new Set(s.posts).size === s.posts.length && s.posts.length, `보낸 횟수 ${s.posts.join(", ") || 0}`);
    const gone = await lost(s);
    check(!gone.length, `지워진 칸 ${gone}`);
    if (how !== "hang") return;
    console.log(`      ${path} 답이 없을 때 안내까지 ${Math.round((Date.now() - t0) / 1000)}초`);
    const before = s.posts.length;
    await s.button.click();
    for (let i = 0; i < 100 && s.posts.length === before; i++) await wait(100);
    check(s.posts.length > before, "다시 눌러도 아무 데도 안 감");
  });

const done = (path, how) =>
  step(`접수 화면 ${path}${how === "mail" ? " (서버는 답이 없고 메일만 됨)" : ""}`, path, { send: how }, async (s) => {
    await awake(s);
    await fill(s);
    await s.button.click();
    await s.form.waitFor({ state: "detached", timeout: 15_000 });
  });

/** 사진 세 장 가운데 한 장만 갔을 때 — 글은 접수, 못 간 장수와 다시 보내기가 보이는가. how "mail"은 글이 저장된 번호를 못 받은 경우 */
const photos = (path, how, says) =>
  step(`사진 ${path} (${says})`, path, { send: how }, async (s, check) => {
    await awake(s);
    await fill(s);
    await s.form.locator("input[type=file]").first().setInputFiles([1, 2, 3].map((n) => ({ name: `${n}.png`, mimeType: "image/png", buffer: PHOTO })));
    await s.form.getByText("사진 3장 준비됨").waitFor({ timeout: 10_000 });
    await s.form.getByRole("button", { name: "사진 2 빼기" }).click();
    await s.form.getByText("사진 2장 준비됨").waitFor({ timeout: 5_000 });
    await s.button.click();
    await s.page.getByText("접수됐습니다", { exact: true }).waitFor({ timeout: 15_000 });
    await s.page.getByText(says).waitFor({ timeout: how === "photo-hang" ? 70_000 : 25_000 }).catch(() => check(false, "사진이 못 갔다는 말이 없음"));
    check(!(await s.page.getByText(/현장 사진 \d장도 받았습니다/).count()), "못 간 사진을 받았다고 함");
    if (how.startsWith("photo")) check(await s.page.getByRole("button", { name: "사진 다시 보내기" }).count(), "다시 보낼 수 없음");
  });

const jobs = [
  early("/contact"),
  early("/quote"),
  early("/quote", true),
  early(`/quote?items=${encodeURIComponent(ITEMS)}`),
  early("/festival"),
  early("/safety-report/new"),
];
await Promise.all(jobs);
await Promise.all([
  ...["/contact", "/quote", "/safety-report/new"].flatMap((p) => [send(p, "abort", 5), send(p, "500", 5)]),
  send("/contact", "hang", 22),
  send("/quote", "hang", 22),
  send("/safety-report/new", "hang", 62),
  done("/contact", "ok"),
  done("/quote", "mail"),
  photos("/contact", "photo", "사진 2장 가운데 1장은 보내지 못했습니다"),
  photos("/contact", "photo-hang", "사진 2장은 보내지 못했습니다"),
  photos("/contact", "mail", "사진 2장은 보내지 못했습니다"),
  photos("/quote", "mail", "사진 2장은 보내지 못했습니다"),
  step("계산기 값과 신청서로 넘기기 /quote", "/quote", {}, async (s, check) => {
    await awake(s);
    await s.form.locator('[name="name"]').fill(TYPED.name);
    const sim = s.page.locator("#simulator");
    const pick = async (title, on) => sim.getByRole("checkbox", { name: `${title} 담기` }).setChecked(on);
    const all = ["친환경 그래픽 노면표시재", "노란발자국", "안전표지(낱개)", "친환경 그래픽 직물시트", "아이타존"];
    const total = async (title, field, type) => {
      for (const t of all) await pick(t, t === title);
      if (type) await sim.getByRole("button", { name: type, exact: true }).click();
      await sim.getByRole("spinbutton", { name: field }).fill("1");
      await wait(500); // 숫자가 굴러가는 시간
      return Number((await sim.locator("[aria-live=polite]").filter({ visible: true }).last().innerText()).replace(/\D/g, ""));
    };
    const seen = {
      "노면표시재 1㎡": await total(all[0], "노면표시재 면적"),
      "직물시트 1㎡": await total(all[3], "직물시트 면적"),
      "노란발자국 우측면형 1세트": await total(all[1], "노란발자국 세트 수", "우측면형"),
      "노란발자국 전면형 1세트": await total(all[1], "노란발자국 세트 수", "전면형"),
    };
    for (const [k, v] of Object.entries(PRICES)) check(seen[k] === v, `${k} 화면 ${seen[k]} ≠ 정본 ${v}`);
    await sim.locator('a[href*="items="]').filter({ visible: true }).last().click();
    await s.page.waitForFunction(() => /노란발자국/.test([...document.querySelectorAll("form textarea")].pop()?.value ?? ""), null, { timeout: 8000 }).catch(() => check(false, "고른 구성이 신청서에 안 들어옴"));
    check((await s.form.locator('[name="name"]').inputValue()) === TYPED.name, "구성을 넘기면 적어 둔 이름이 지워짐");
  }),
  ...["/", "/quote", "/products", "/os", "/contact", "/credibility"].map((p) =>
    step(`휴대폰 옆 넘침 ${p}`, p, {}, async (s, check) => {
      await s.page.waitForLoadState("load");
      const over = await s.page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      check(over <= 0, `${over}px 넘침`);
    }),
  ),
]);
await browser.close();
const failed = results.filter((r) => !r.ok);
console.log(JSON.stringify({ ok: !failed.length, base: BASE, checks: results.length, failed: failed.map((r) => `${r.name}: ${r.bad.join(" · ")}`) }));
process.exit(failed.length ? 1 : 0);
