// 신청·결제 길 시험(2026-12-23) — npm test
// 진짜 서버 코드(문의 접수·견적·구독·행사 신청·결제)를 그대로 불러 가짜 저장소·봇·토스에 붙인다. 바깥으로 나가는 요청은 0건이다.
// 보는 것: 하나가 실패해도 다른 하나가 신청을 살리는가, 아무 데도 못 남겼을 때 접수됐다고 말하지 않는가, 결제된 주문의 알림이 빠지지 않는가.
import { registerHooks } from "node:module";
import { existsSync } from "node:fs";
import path from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";
import { beforeEach, test } from "node:test";
import assert from "node:assert/strict";

const SRC = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..", "src");
const STUB = {
  "next/headers": "export const headers = async () => new Headers({ 'x-forwarded-for': globalThis.IP }); export const cookies = async () => ({ get: () => ({ value: globalThis.ADMIN }) })",
  "next/navigation": "export const redirect = (to) => { throw new Error('이동 ' + to) }",
  "next/cache": "export const revalidatePath = () => {}",
  "@/components/icons": "export const Footprint = 0, Bollard = 0, Sign = 0, Flag = 0, Banner = 0, MapPin = 0",
};
const tsFile = (base) => [base, `${base}.ts`, `${base}.tsx`].find((f) => /\.tsx?$/.test(f) && existsSync(f));
registerHooks({
  resolve(spec, ctx, next) {
    if (STUB[spec]) return { url: `data:text/javascript,${encodeURIComponent(STUB[spec])}`, shortCircuit: true };
    const base = spec.startsWith("@/") ? path.join(SRC, spec.slice(2)) : spec.startsWith("./") && ctx.parentURL?.includes("/src/") ? path.resolve(path.dirname(fileURLToPath(ctx.parentURL)), spec) : null;
    const file = base && tsFile(base);
    return file ? next(pathToFileURL(file).href, ctx) : next(spec, ctx);
  },
});

Object.assign(process.env, {
  NEXT_PUBLIC_SUPABASE_URL: "http://db.test",
  SUPABASE_SERVICE_ROLE_KEY: "fake",
  HERMES_WEBHOOK_URL: "http://bot.test/hook",
  HERMES_WEBHOOK_SECRET: "fake",
  NEXT_PUBLIC_TOSS_CLIENT_KEY: "fake",
  TOSS_SECRET_KEY: "fake",
  ADMIN_SESSION_TOKEN: "fake-admin",
});

// ── 가짜 바깥 세계 ──
let rows, bot, toss, down, photos;
const json = (body, status = 200) => new Response(body === null ? null : JSON.stringify(body), { status, headers: { "Content-Type": "application/json" } });
globalThis.fetch = async (input, init = {}) => {
  const req = input instanceof Request ? input : new Request(input, init);
  const url = new URL(req.url);
  if (url.pathname.startsWith("/storage/")) { // 제보·신청 사진
    if (down.photo) return json({ message: "storage down" }, 503);
    if (req.method === "DELETE") { const gone = JSON.parse(await req.text()).prefixes; photos = photos.filter((p) => !gone.some((x) => p.endsWith(`/${x}`))); return json([]); }
    if (url.pathname.includes("/object/list/")) {
      const { prefix } = JSON.parse(await req.text());
      return json(photos.filter((p) => p.includes(`/${url.pathname.split("/").pop()}/${prefix}/`)).map((p) => ({ name: p.split("/").pop() })));
    }
    photos.push(url.pathname);
    return json({ Key: "x" });
  }
  const body = req.method === "GET" || req.method === "DELETE" ? null : JSON.parse((await req.text()) || "null");
  if (url.host === "bot.test") {
    if (down.bot) return json({}, 503);
    bot.push(body);
    return json({});
  }
  if (url.host === "db.test") {
    if (down.db === "hang") return new Promise((_, no) => init.signal?.addEventListener("abort", () => no(init.signal.reason))); // 답 없이 멈춤
    if (down.db) return json({ message: "db down" }, 503);
    if (down.lost && req.method === "POST" && url.pathname.endsWith("/reports")) { rows.push(body); throw new TypeError("응답을 잃음"); }
    if (down.late && req.method === "POST" && url.pathname.endsWith("/reports")) { down.late = body; return json({ message: "gateway timeout" }, 504); } // 답은 끊기고 저장은 나중에 끝남
    const hit = rows.filter((r) => [...url.searchParams].every(([k, v]) => {
      const [op, ...rest] = v.split(".");
      const val = rest.join(".");
      if (k === "select" || k === "columns" || k === "limit") return true;
      if (op === "eq") return String(r[k]) === val;
      if (op === "in") return val.includes(r[k]);
      if (op === "lt") return r[k] < val;
      throw new Error(`시험이 모르는 조건 ${k}=${v}`);
    }));
    if (req.method === "POST" && body?.id && rows.some((r) => r.id === body.id)) return json({ code: "23505", message: "duplicate key" }, 409);
    if (req.method === "POST") rows.push(...[body].flat().map((r) => ({ status: "new", created_at: new Date().toISOString(), ...r })));
    if (req.method === "PATCH") hit.forEach((r) => Object.assign(r, body));
    if (req.method === "DELETE") rows = rows.filter((r) => !hit.includes(r));
    if (req.method === "POST") return url.searchParams.has("select") ? json({ id: 7 }, 201) : json(null, 201);
    return json(hit);
  }
  if (url.host === "api.tosspayments.com") return toss(req.method === "POST" ? "confirm" : "lookup", body);
  throw new Error(`시험에서 바깥으로 나가려던 요청: ${req.url}`);
};
let ip = 0;
beforeEach(() => {
  rows = [];
  bot = [];
  photos = [];
  down = { db: false, bot: false };
  toss = () => { throw new Error("토스를 부르면 안 된다"); };
  globalThis.IP = `10.0.0.${++ip}`; // 호출 제한에 안 걸리게 시험마다 다른 손님
});
console.error = () => {}; // 일부러 낸 실패의 기록은 숨긴다

const load = (p) => import(pathToFileURL(path.join(SRC, p)).href);
const post = async (handler, body) => {
  const res = await handler(new Request("http://site.test/", { method: "POST", headers: { "x-forwarded-for": globalThis.IP }, body: JSON.stringify(body) }));
  return { status: res.status, ...(await res.json()) };
};

// ── 견적·구독·행사 신청(서버 액션) ──
const { createLead } = await load("app/quote/actions.ts");
const form = (over = {}) => {
  const f = new FormData();
  for (const [k, v] of Object.entries({ kind: "quote", name: "홍길동", org: "가상시청", email: "a@example.com", phone: "01000000000", product: "여러 제품", message: "노란발자국 10세트", ...over })) f.set(k, v);
  return f;
};
for (const kind of ["quote", "design_sub", "safety_sub", "festival"]) {
  test(`${kind} 신청 — 저장되고 봇에도 간다`, async () => {
    assert.deepEqual(await createLead({}, form({ kind })), { ok: true });
    assert.equal(rows.length, 1);
    assert.equal(rows[0].status, "new");
    assert.match(bot[0].message, /노란발자국 10세트/);
    assert.match(bot[0].contact, /a@example\.com/);
  });
}
test("봇이 죽어도 저장됐으면 접수", async () => {
  down.bot = true;
  assert.deepEqual(await createLead({}, form()), { ok: true });
  assert.equal(rows.length, 1);
});
test("저장소가 죽어도 봇이 받았으면 접수", async () => {
  down.db = true;
  assert.deepEqual(await createLead({}, form()), { ok: true });
  assert.equal(bot.length, 1);
});
test("둘 다 죽으면 접수됐다고 하지 않고 브라우저 메일로 넘긴다", async () => {
  down.db = down.bot = true;
  const r = await createLead({}, form());
  assert.equal(r.ok, undefined);
  assert.equal(r.unsaved, true);
  assert.match(r.error, /접수하지 못했습니다/);
});
test("이메일이 틀리면 저장도 알림도 없다", async () => {
  const r = await createLead({}, form({ email: "없음" }));
  assert.match(r.error, /이메일/);
  assert.equal(r.unsaved, undefined);
  assert.equal(rows.length + bot.length, 0);
});

// ── 문의·우리회사OS 상담(/contact) ──
const { POST: inquiry } = await load("app/api/inquiry-relay/route.ts");
const ask = { name: "홍길동", email: "a@example.com", phone: "", message: "[우리회사OS 구축 상담] 문의", utm: "" };
test("문의 — 저장과 알림 결과를 따로 답한다", async () => {
  assert.deepEqual(await post(inquiry, ask), { status: 200, saved: true, relayed: true });
  down.bot = true;
  assert.deepEqual(await post(inquiry, ask), { status: 200, saved: true, relayed: false });
  down = { db: true, bot: false };
  assert.deepEqual(await post(inquiry, ask), { status: 200, saved: false, relayed: true });
  down = { db: true, bot: true };
  assert.deepEqual(await post(inquiry, ask), { status: 200, saved: false, relayed: false });
});
test("빈 문의·틀린 이메일은 영업 채널을 울리지 않는다", async () => {
  assert.equal((await post(inquiry, {})).status, 400);
  assert.equal((await post(inquiry, { ...ask, email: "x" })).status, 400);
  assert.equal(rows.length + bot.length, 0);
});
test("저장소가 답 없이 멈춰도 견적·문의 모두 봇이 받아 접수된다", async () => {
  down.db = "hang";
  const [lead, contact] = await Promise.all([createLead({}, form()), post(inquiry, ask)]);
  assert.deepEqual(lead, { ok: true });
  assert.deepEqual(contact, { status: 200, saved: false, relayed: true });
  assert.equal(bot.length, 2);
});
test("긴 문의(4,000자)도 잘리지 않고 남는다", async () => {
  await post(inquiry, { ...ask, message: "가".repeat(4000) });
  assert.equal(rows[0].message.length, 4000);
});

// ── 안전 리포트 제보(사진) ──
const { deleteLead, deleteReport } = await load("app/admin/actions.ts");
const { POST: report } = await load("app/api/safety-report/route.ts");
const tip = async (over = {}) => {
  const f = new FormData();
  for (const [k, v] of Object.entries({ category: "crosswalk", description: "대기 공간이 좁습니다", lat: "36.48", lng: "127.28", addr: "가상초 앞", ...over })) f.set(k, v);
  const res = await report(new Request("http://site.test/", { method: "POST", headers: { "x-forwarded-for": globalThis.IP }, body: f }));
  return res.json();
};
const jpg = new File([new Uint8Array([0xff, 0xd8, 0xff, 0])], "photo.jpg", { type: "image/jpeg" });
test("제보 — 사진까지 저장되고 봇에도 간다", async () => {
  assert.deepEqual(await tip({ photos: jpg }), { ok: true });
  assert.equal(rows.length, 1);
  assert.equal(photos.length, 1);
  assert.equal(bot.length, 1);
});
test("제보 — 사진이 없거나 사진이 아니면 저장하지 않는다", async () => {
  assert.match((await tip()).error, /사진을 1장/);
  assert.match((await tip({ photos: new File(["글"], "a.jpg", { type: "image/jpeg" }) })).error, /사진 형식/);
  assert.equal(rows.length + photos.length + bot.length, 0);
});
test("제보 — 저장소가 죽으면 접수됐다고 하지 않는다", async () => {
  down.db = true;
  assert.match((await tip({ photos: jpg })).error, /오류가 발생/);
  assert.equal(rows.length + bot.length, 0);
  assert.equal(photos.length, 1); // 저장 여부를 확인하지 못하면 사진은 남긴다
});
test("제보 — 저장되고 응답만 잃으면 접수로 알리고 사진을 남긴다", async () => {
  down.lost = true;
  assert.deepEqual(await tip({ photos: jpg }), { ok: true });
  assert.equal(photos.length, 1);
  assert.equal(bot.length, 1);
});
test("제보 — 늦은 앞 요청과 다시 보낸 요청이 겹쳐도 한 번만 접수된다", async () => {
  assert.deepEqual(await Promise.all([tip({ photos: jpg }), tip({ photos: jpg })]), [{ ok: true }, { ok: true }]);
  assert.equal(rows.length, 1);
  assert.equal(bot.length, 1);
  assert.match(rows[0].id, /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/);
  assert.equal(photos.length, 1); // 겹친 요청은 제 사진만 치운다
  assert.ok(photos[0].endsWith(`/${rows[0].photos[0]}`));
  assert.deepEqual(await tip({ photos: jpg, description: "다른 곳입니다" }), { ok: true });
  assert.equal(rows.length, 2);
});
test("제보 — 끊긴 뒤 늦게 저장된 제보도 사진이 남아 있다", async () => {
  down.late = true;
  assert.match((await tip({ photos: jpg })).error, /오류가 발생/);
  rows.push(down.late); // 답이 끊긴 뒤에야 저장이 끝났다
  down.late = false;
  assert.deepEqual(await tip({ photos: jpg }), { ok: true });
  assert.equal(rows.length, 1);
  assert.deepEqual(photos.map((p) => p.split("/reports/")[1]), rows[0].photos);
});
test("제보 — 실패한 시도가 남긴 사진은 다시 접수될 때 치우고, 제보를 지우면 폴더째 지운다", async (t) => {
  t.after(() => { globalThis.ADMIN = undefined; });
  down.db = true;
  await tip({ photos: jpg });
  down.db = false;
  assert.equal(photos.length, 1);
  assert.deepEqual(await tip({ photos: jpg }), { ok: true });
  assert.deepEqual(photos.map((p) => p.split("/reports/")[1]), rows[0].photos);
  photos.push(`/storage/v1/object/reports/${rows[0].id}/남은사진.jpg`);
  globalThis.ADMIN = "fake-admin";
  down.photo = true;
  await assert.rejects(deleteReport(rows[0].id), /이동 \/admin\?notice=report-photos$/);
  assert.deepEqual([rows.length, photos.length], [1, 2]);
  down.photo = false;
  await deleteReport(rows[0].id);
  assert.deepEqual([rows.length, photos.length], [0, 0]);
});

// ── 문의·견적에 붙이는 현장 사진 ──
const { POST: leadPhoto } = await load("app/api/lead-photos/route.ts");
const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/;
const attach = async (over = {}) => {
  const f = new FormData();
  for (const [k, v] of Object.entries({ slot: "1", photo: jpg, ...over })) f.set(k, v);
  const res = await leadPhoto(new Request("http://site.test/", { method: "POST", headers: { "x-forwarded-for": globalThis.IP }, body: f }));
  return [res.status, (await res.json()).ok];
};
const quoteLead = async () => (await createLead({}, form({ photos: "2" }))).id;
test("사진 — 견적·문의 모두 접수된 번호를 받아 그 신청 아래에 저장한다", async () => {
  const quote = await quoteLead();
  const contact = (await post(inquiry, { ...ask, photos: 1 })).id;
  for (const id of [quote, contact]) {
    assert.match(id, UUID);
    assert.ok(rows.some((r) => r.id === id));
    assert.deepEqual(await attach({ lead: id }), [200, true]);
    assert.ok(photos.at(-1).endsWith(`/lead-photos/${id}/1.jpg`));
  }
});
test("사진 — 저장소가 죽어도 글은 접수돼 있고, 사진은 못 받았다고 답한다", async () => {
  down.photo = true;
  const lead = await quoteLead();
  assert.equal(rows.length, 1);
  assert.equal(bot.length, 1);
  assert.deepEqual(await attach({ lead }), [502, false]);
});
test("사진 — 글이 봇으로만 접수되면 번호를 주지 않는다(붙일 곳이 없다)", async () => {
  down.db = true;
  assert.deepEqual(await createLead({}, form({ photos: "2" })), { ok: true });
  assert.deepEqual(await post(inquiry, { ...ask, photos: 2 }), { status: 200, saved: false, relayed: true });
});
test("사진 — 사진이 아니거나 크거나 번호가 틀리면 받지 않는다", async () => {
  const lead = await quoteLead();
  const big = new File([new Uint8Array([0xff, 0xd8, 0xff]), new Uint8Array(2 * 1024 * 1024)], "a.jpg", { type: "image/jpeg" });
  for (const over of [{ photo: new File(["<svg>"], "a.jpg", { type: "image/jpeg" }) }, { photo: big }, { photo: "글" }, { slot: "0" }, { slot: "6" }, { slot: "1.5" }, { lead: "../reports" }])
    assert.deepEqual(await attach({ lead, ...over }), [400, false]);
  assert.equal(photos.length, 0);
});
test("사진 — 없는 신청·한 시간 지난 신청·주문서에는 붙지 않는다", async () => {
  assert.deepEqual(await attach({ lead: "00000000-0000-4000-8000-000000000000" }), [404, false]);
  const lead = await quoteLead();
  rows[0].created_at = new Date(Date.now() - 3_700_000).toISOString();
  assert.deepEqual(await attach({ lead }), [404, false]);
  Object.assign(rows[0], { created_at: new Date().toISOString(), utm: "order:pending" });
  assert.deepEqual(await attach({ lead }), [404, false]);
  assert.equal(photos.length, 0);
});
test("사진 — 한 곳에서 10분에 20장까지만 받는다", async () => {
  const lead = await quoteLead();
  for (let i = 0; i < 20; i++) assert.deepEqual(await attach({ lead }), [200, true]);
  assert.deepEqual(await attach({ lead }), [429, false]);
});
test("사진 — 신청을 지우면 사진도 지우고, 사진을 못 지우면 신청을 남긴다", async (t) => {
  t.after(() => { globalThis.ADMIN = undefined; });
  const lead = await quoteLead();
  await attach({ lead });
  await assert.rejects(deleteLead(lead), /이동 \/admin\/login/); // 관리자가 아니면 못 지운다
  globalThis.ADMIN = "fake-admin";
  down.photo = true;
  await assert.rejects(deleteLead(lead), /이동 \/admin\?notice=photos$/); // 왜 남았는지 화면이 말한다
  assert.deepEqual([rows.length, photos.length], [1, 1]);
  down.photo = false;
  await assert.rejects(deleteLead(lead), /이동 \/admin$/);
  assert.deepEqual([rows.length, photos.length], [0, 0]);
});

// ── 결제 ──
const pay = await load("lib/pay-products.ts");
const { POST: prepare } = await load("app/api/payments/prepare/route.ts");
const { POST: confirm } = await load("app/api/payments/confirm/route.ts");
const buyer = { name: "홍길동", phone: "010-0000-0000", email: "a@example.com" };
const order = () => {
  const orderId = pay.newOrderId("quote");
  const total = pay.orderFromOrderId(orderId).total;
  const paid = { status: "DONE", orderId, totalAmount: total, method: "카드" };
  return { orderId, total, paid, req: { paymentKey: "pk1", orderId, amount: total } };
};
test("주문서 → 승인 → 신규 신청으로 올라가고 알림은 한 번", async () => {
  const o = order();
  assert.equal((await post(prepare, { orderId: o.orderId, ...buyer })).ok, true);
  assert.equal(rows[0].status, "closed"); // 결제 전에는 신청 감시기에 안 뜬다
  toss = () => json(o.paid);
  assert.equal((await post(confirm, o.req)).ok, true);
  assert.equal(rows[0].status, "new");
  assert.match(rows[0].message, /\[온라인 결제 완료\][\s\S]*1,980,000원/);
  toss = (kind) => (kind === "confirm" ? json({ code: "ALREADY_PROCESSED_PAYMENT" }, 400) : json(o.paid));
  const again = await post(confirm, o.req);
  assert.equal(again.already, true);
  assert.equal(bot.length, 1);
});
test("승인 응답이 끊겨도 조회해서 알린다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  toss = (kind) => { if (kind === "confirm") throw new Error("timeout"); return json(o.paid); };
  assert.equal((await post(confirm, o.req)).ok, true);
  assert.equal(bot.length, 1);
});
test("첫 응답 때 서버가 죽었어도 새로 고침에서 알린다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  toss = (kind) => (kind === "confirm" ? json({ code: "ALREADY_PROCESSED_PAYMENT" }, 400) : json(o.paid));
  assert.equal((await post(confirm, o.req)).ok, true);
  assert.equal(rows[0].status, "new");
  assert.equal(bot.length, 1);
});
test("이미 승인된 결제인데 조회가 안 되면 '승인 못 함'이 아니라 모른다고 답한다(다시 결제하지 않게)", async () => {
  for (const code of ["ALREADY_PROCESSED_PAYMENT", "ALREADY_PROCESSING_REQUEST"]) {
    const o = order();
    await post(prepare, { orderId: o.orderId, ...buyer });
    toss = (kind) => { if (kind === "lookup") throw new Error("timeout"); return json({ code }, 400); };
    assert.equal((await post(confirm, o.req)).status, 502, code);
  }
  assert.equal(bot.length, 0);
});
test("승인을 부른 뒤 결과를 모르는 주문서는 신규로 남고, 하루가 지나도 지우지 않는다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  toss = () => { assert.equal(rows[0].utm, "order:approving"); throw new Error("timeout"); }; // 부르기 전에 이미 올라가 있다
  assert.equal((await post(confirm, o.req)).status, 502);
  rows[0].created_at = "2020-01-01T00:00:00Z";
  await post(prepare, { orderId: order().orderId, ...buyer });
  assert.equal(rows.length, 2);
  assert.equal(rows[0].status, "new");
  toss = (kind) => (kind === "confirm" ? json({ code: "ALREADY_PROCESSED_PAYMENT" }, 400) : json(o.paid));
  assert.equal((await post(confirm, o.req)).ok, true);
  assert.equal(rows[0].utm, "order:approved");
  assert.equal(bot.length, 1);
});
test("토스가 거절했거나 기한이 지난 결제는 결제 전으로 돌아가 하루 뒤 지워진다", async () => {
  for (const answer of [() => json({ code: "REJECT_CARD_PAYMENT", message: "한도 초과" }, 403), (o) => (kind) => (kind === "confirm" ? json({ code: "ALREADY_PROCESSED_PAYMENT" }, 400) : json({ ...o.paid, status: "EXPIRED" }))]) {
    rows = [];
    const o = order();
    await post(prepare, { orderId: o.orderId, ...buyer });
    toss = answer.length ? answer(o) : answer;
    assert.equal((await post(confirm, o.req)).status, 400);
    assert.deepEqual([rows[0].utm, rows[0].status], ["order:pending", "closed"]);
  }
  assert.equal(bot.length, 0);
});
test("결과를 모르던 주문서가 다시 왔을 때 끝난 결제면 되돌리고, 조회가 안 되면 신규로 남긴다", async () => {
  for (const [looked, utm] of [["ABORTED", "order:pending"], [null, "order:approving"]]) {
    rows = [];
    const o = order();
    await post(prepare, { orderId: o.orderId, ...buyer });
    toss = () => { throw new Error("timeout"); };
    assert.equal((await post(confirm, o.req)).status, 502);
    toss = (kind) => {
      if (kind === "confirm") return json({ code: "REJECT_CARD_PAYMENT" }, 403);
      if (!looked) throw new Error("timeout");
      return json({ ...o.paid, status: looked });
    };
    assert.equal((await post(confirm, o.req)).status, 400);
    assert.equal(rows[0].utm, utm);
  }
});
test("결과를 모르던 주문서가 다시 거절 답을 받아도 조회가 결제 완료면 접수한다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  toss = () => { throw new Error("timeout"); };
  assert.equal((await post(confirm, o.req)).status, 502);
  toss = (kind) => (kind === "confirm" ? json({ code: "UNAUTHORIZED_KEY" }, 401) : json(o.paid));
  assert.equal((await post(confirm, o.req)).ok, true);
  assert.equal(rows[0].utm, "order:approved");
  assert.equal(bot.length, 1);
});
test("승인 응답이 끊겼는데 조회가 중단이면 결제 전으로 돌린다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  toss = (kind) => { if (kind === "confirm") throw new Error("timeout"); return json({ ...o.paid, status: "ABORTED" }); };
  assert.equal((await post(confirm, o.req)).status, 400);
  assert.deepEqual([rows[0].utm, rows[0].status], ["order:pending", "closed"]);
});
test("취소된 결제를 새 주문으로 알리지 않는다", async () => {
  for (const status of ["CANCELED", "PARTIAL_CANCELED"]) {
    const o = order();
    await post(prepare, { orderId: o.orderId, ...buyer });
    toss = (kind) => (kind === "confirm" ? json({ code: "ALREADY_PROCESSED_PAYMENT" }, 400) : json({ ...o.paid, status }));
    assert.equal((await post(confirm, o.req)).payment.status, status);
    assert.notEqual(rows.at(-1).utm, "order:approved");
  }
  assert.equal(bot.length, 0);
});
test("저장소가 답 없이 멈추면 주문서 저장이 끝없이 기다리지 않는다", async (t) => {
  const real = AbortSignal.timeout;
  t.after(() => { AbortSignal.timeout = real; });
  AbortSignal.timeout = () => real.call(AbortSignal, 20); // 6초씩 기다리지 않게
  down.db = "hang";
  assert.equal((await post(prepare, { orderId: order().orderId, ...buyer })).status, 502);
});
test("봇 알림이 실패해도 결제된 주문은 신규 신청으로 남는다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  down.bot = true;
  toss = () => json(o.paid);
  assert.equal((await post(confirm, o.req)).ok, true);
  assert.equal(rows[0].status, "new");
});
test("주문서가 없으면 토스를 부르지 않고 거절한다", async () => {
  const o = order();
  assert.equal((await post(confirm, o.req)).code, "ORDER_NOT_FOUND");
});
test("승인되지 않은 결제를 승인됐다고 하지 않는다", async () => {
  const o = order();
  await post(prepare, { orderId: o.orderId, ...buyer });
  toss = (kind) => (kind === "confirm" ? json({ code: "FAILED_INTERNAL", message: "오류" }, 500) : json({ ...o.paid, status: "IN_PROGRESS" }));
  assert.equal((await post(confirm, o.req)).ok, false);
  assert.equal(bot.length, 0);
});
test("연락처가 빠진 주문서는 저장하지 않고 무엇이 빠졌는지 말한다", async () => {
  const r = await post(prepare, { orderId: order().orderId, ...buyer, phone: "", email: "" });
  assert.equal(r.message, "확인해 주세요: 연락처, 이메일");
  assert.equal(rows.length, 0);
});
test("실물 상품은 우편번호·주소·도안까지 있어야 한다", () => {
  const o = pay.priceOrder("fs-800x200", 1);
  assert.deepEqual(pay.missingBuyerFields({ ...buyer, zip: "", addr: "", addr2: "", design: "" }, o), ["우편번호", "주소", "도안"]);
  assert.deepEqual(pay.missingBuyerFields({ ...buyer, zip: "30151", addr: "한누리대로 2135", addr2: "", design: "금연구역" }, o), []);
});
test("하루 지난 미결제 주문서는 다음 주문 때 지운다", async () => {
  rows.push({ id: "old", utm: "order:pending", created_at: "2020-01-01T00:00:00Z" }, { id: "lead", utm: null, created_at: "2020-01-01T00:00:00Z" });
  await post(prepare, { orderId: order().orderId, ...buyer });
  assert.deepEqual(rows.map((r) => r.id === "old"), [false, false]);
});

// ── 시설 관리 기간 ──
test("8월 31일에 단 시설의 6개월 관리는 2월 말일에 끝난다", async () => {
  const { maintenanceEnd, fmtDate } = await load("lib/facilities.ts");
  const end = (installDate, maintenancePeriod) => fmtDate(maintenanceEnd({ installDate, maintenancePeriod }));
  assert.equal(end("2026-08-31", "6개월"), "2027-02-28");
  assert.equal(end("2026-03-15", "1년"), "2027-03-15");
});
