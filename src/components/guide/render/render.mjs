// 부착 가이드 그림 굽기 — steps.js(4단계 움직이는 장면)·tiles.js(바닥·물기·준비물) → public/guide/steps/
// 실행: node src/components/guide/render/render.mjs [step 번호들|tiles|street]   (없으면 전부) → 마지막 줄 JSON
// three 0.187.0·esbuild는 볼트 밖 node_modules-보관의 것을 쓴다(사이트 의존성에는 넣지 않는다). 그래픽카드가 켜진 크롬·ffmpeg 필요.
import { createServer } from "node:http";
import { readFileSync, writeFileSync, mkdirSync, statSync, existsSync } from "node:fs";
import { join, dirname } from "node:path";
import { spawn } from "node:child_process";
import { fileURLToPath, pathToFileURL } from "node:url";
const HERE = dirname(fileURLToPath(import.meta.url)), WEB = join(HERE, "../../../.."), OUT = join(WEB, "public/guide/steps"), NMS = "C:/Users/user/Desktop/시스템-외부보관/3-실행환경/node_modules-보관", NM = NMS + "/롱폼-설명영상/node_modules", ART = "/products/stickers/a03-b.webp", FPS = 30;
mkdirSync(OUT, { recursive: true });
const { build } = await import(pathToFileURL(NM + "/esbuild/lib/main.js").href), pw = await import(pathToFileURL(NMS + "/node_modules/playwright/index.mjs").href), want = process.argv.slice(2);
const js = (await build({ entryPoints: [join(HERE, "main.js")], bundle: true, format: "iife", nodePaths: [NM], write: false })).outputFiles[0].text;
const srv = createServer((q, s) => { const p = decodeURIComponent(q.url.split("?")[0]), f = join(WEB, "public", p); if (p === "/") return s.writeHead(200, { "content-type": "text/html" }).end("<!doctype html>"); if (!existsSync(f)) return s.writeHead(404).end(); s.writeHead(200).end(readFileSync(f)); }); await new Promise((r) => srv.listen(0, "127.0.0.1", r));
const b = await pw.chromium.launch({ channel: "chrome", args: ["--use-angle=d3d11", "--enable-gpu", "--ignore-gpu-blocklist"] }), files = [];
const page = async () => { const p = await b.newPage(); p.on("pageerror", (e) => { console.error(e.stack); process.exit(1); }); await p.goto(`http://127.0.0.1:${srv.address().port}/`); await p.addScriptTag({ content: js }); return p; };
const note = (f) => files.push([f, Math.round(statSync(join(OUT, f)).size / 1024)]), bytes = (u) => Buffer.from(u.split(",")[1], "base64");
for (const i of [0, 1, 2, 3]) {
  if (want.length && !want.includes(String(i + 1))) continue;
  const p = await page(), { frames, size } = await p.evaluate(([i, a]) => window.step(i, a), [i, ART]), n = `step-${i + 1}`;
  const enc = (args) => { const c = spawn("ffmpeg", ["-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "png", "-i", "-", ...args]); c.stderr.pipe(process.stderr); return c; };
  const en = [enc(["-c:v", "libx264", "-crf", "25", "-preset", "slow", "-vf", "scale=out_color_matrix=bt709:out_range=tv", "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-pix_fmt", "yuv420p", "-movflags", "+faststart", "-an", join(OUT, n + ".mp4")])];
  for (let k = 0; k < frames; k++) { const png = bytes(await p.evaluate((t) => window.frame(t, "image/png"), k / (frames - 1))); for (const c of en) if (!c.stdin.write(png)) await new Promise((r) => c.stdin.once("drain", r)); }
  writeFileSync(join(OUT, n + ".webp"), bytes(await p.evaluate(() => window.frame(1, "image/webp", 0.82)))); await Promise.all(en.map((c) => new Promise((r) => { c.on("close", r); c.stdin.end(); }))); [".mp4", ".webp"].forEach((x) => note(n + x)); await p.close(); console.error(n, frames, size);
}
if (!want.length || want.includes("tiles")) { const p = await page(); for (const [n, u] of await p.evaluate((a) => window.tiles(a), ART)) { writeFileSync(join(OUT, `tile-${n}.webp`), bytes(u)); note(`tile-${n}.webp`); } await p.close(); }
if (!want.length || want.includes("street")) { const p = await page(); const { u, pins } = await p.evaluate(() => window.street()); mkdirSync(join(WEB, "public/safety-score"), { recursive: true }); writeFileSync(join(WEB, "public/safety-score/street.webp"), bytes(u)); console.log("핀 자리(%) — SafetyScoreClient.tsx의 PINS:", JSON.stringify(pins)); await p.close(); }   // 안전 점수 결과 그림
await b.close(); srv.close(); console.log(JSON.stringify({ ok: true, files }));
