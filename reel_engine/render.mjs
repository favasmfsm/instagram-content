// Render one reel frame by frame to a 1080 x 1920, 30 fps MP4 with its voiceover and quiet scene-change sounds.
//   node reel_engine/render.mjs ayur_care 14-oiling                  draft video  -> src/14-oiling/out/Reel-14-v1.mp4
//   node reel_engine/render.mjs ayur_care 14-oiling --v=2            next draft
//   node reel_engine/render.mjs ayur_care 14-oiling --stills=1.5,10  PNG stills only
//   node reel_engine/render.mjs ayur_care 14-oiling --final --v=2    copy an approved draft to reels/Reel-14.mp4 (what the poster posts)
// Before tts.mjs has run there is no timeline.json; --stills then uses estimated line lengths so scenes can be checked early.
import { chromium } from "playwright";
import { spawn, spawnSync, execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";
import { ENGINE, ROOT, args } from "./common.mjs";

const { brand, reel, here, opt } = args();
const FPS = 30, nn = reel.slice(0, 2), version = opt("v") ?? "1", stills = opt("stills");
const outDir = path.join(here, "out"), draft = path.join(outDir, `Reel-${nn}-v${version}.mp4`);

if (opt("final")) {
  if (!fs.existsSync(draft)) throw new Error(`${draft} not found`);
  const dest = path.join(ROOT, brand, "reels", `Reel-${nn}.mp4`);
  fs.copyFileSync(draft, dest);
  if (!fs.existsSync(path.join(ROOT, brand, "reels", `Reel-${nn}.md`))) console.warn(`warning: no caption Reel-${nn}.md next to it yet`);
  console.log("approved:", path.relative(ROOT, dest));
  process.exit();
}

const cfg = JSON.parse(fs.readFileSync(path.join(here, "narration.json"), "utf8"));
const tlFile = path.join(here, "timeline.json");
let TL;
if (fs.existsSync(tlFile)) TL = JSON.parse(fs.readFileSync(tlFile, "utf8"));
else if (stills) {
  // Rough timing: ~14 characters a second.
  let t = 0.25, scene = null;
  const segments = cfg.segments.map(s => { if (scene && scene !== s.scene) t += 0.15; scene = s.scene; const seg = { id: s.id, scene: s.scene, cap: s.cap, speaker: s.speaker, start: +t.toFixed(2), dur: +(s.text.length / 14).toFixed(2) }; t += seg.dur + 0.28; return seg; });
  const scenes = {};
  for (const s of segments) scenes[s.scene] ??= s === segments[0] ? 0 : +(s.start - 0.3).toFixed(2);
  TL = { duration: +(t + 1.2).toFixed(2), scenes, segments };
  console.log(`no timeline.json yet: estimated ${TL.duration}s`, JSON.stringify(scenes));
} else throw new Error("Run tts.mjs first (no timeline.json)");
fs.mkdirSync(outDir, { recursive: true });
if (!stills && fs.existsSync(draft)) throw new Error(`${draft} already exists; pass the next --v=`);

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 540, height: 960 }, deviceScaleFactor: 2 });
const errors = [];
page.on("pageerror", e => errors.push(e));
page.on("console", m => { if (m.type() === "error") errors.push(new Error(m.text())); });
const check = async () => { if (errors.length) { await browser.close(); throw errors[0]; } };
await page.addInitScript(tl => { window.TIMELINE = tl; }, TL);
await page.goto("file://" + path.join(ENGINE, "reel.html") + `?brand=${brand}&reel=${reel}`);
await check();
const fonts = await page.evaluate(() => window.__ready);
await check();
const missing = fonts.filter(([, ok]) => !ok).map(([name]) => name);
if (missing.length) throw new Error(`Fonts not loaded: ${missing.join(", ")}`);

if (stills) {
  for (const s of String(stills).split(",").map(Number)) {
    await page.evaluate(t => window.render(t), s);
    await page.screenshot({ path: path.join(outDir, `still-${s.toFixed(2).padStart(5, "0")}.png`) });
  }
  await check();
  await browser.close();
  console.log("stills in", path.relative(ROOT, outDir));
  process.exit();
}

const mix = path.join(outDir, "mix.wav");
const ms = s => Math.round(s * 1000);
const cuts = Object.values(TL.scenes).slice(1);
const n = TL.segments.length;
const seg = id => TL.segments.find(s => s.id === id);
// Optional sounds in narration.json: { kind, line, f, shift } starts a sound a fraction f into a line.
const KINDS = {
  ping: "aevalsrc='0.16*sin(2*PI*880*t)*exp(-9*t)+if(gt(t,0.12),0.16*sin(2*PI*1318*t)*exp(-9*(t-0.12)),0)':d=0.6:s=48000",
  pop: "aevalsrc='0.2*sin(2*PI*(300+900*t)*t)*exp(-22*t)':d=0.3:s=48000",
};
const sounds = (cfg.sounds ?? []).map(s => ({ src: KINDS[s.kind], t: Math.max(0, seg(s.line).start + seg(s.line).dur * (s.f ?? 0) + (s.shift ?? 0)) }));
// Bring every clip to the same average level, so no line sounds quieter than the rest.
const gain = id => {
  const log = spawnSync("ffmpeg", ["-hide_banner", "-i", path.join(here, "voice", `${id}.mp3`), "-af", "volumedetect", "-f", "null", "-"]).stderr.toString();
  return (-26 - Number(log.match(/mean_volume: (-?[\d.]+)/)[1])).toFixed(1);
};
const filter = [
  ...TL.segments.map((s, i) => `[${i}:a]volume=${gain(s.id)}dB,aresample=48000,aformat=channel_layouts=stereo,adelay=${ms(s.start)}:all=1[v${i}]`),
  // A soft swish at each scene change.
  ...cuts.map((c, i) => `anoisesrc=d=0.35:c=pink:r=48000:a=0.5:seed=${i + 1},highpass=f=1500,lowpass=f=6000,afade=t=in:d=0.08,afade=t=out:st=0.12:d=0.23,volume=0.08,aformat=channel_layouts=stereo,adelay=${ms(c)}:all=1[p${i}]`),
  ...sounds.map((s, i) => `${s.src},aformat=channel_layouts=stereo,adelay=${ms(s.t)}:all=1[m${i}]`),
  `${sounds.map((_, i) => `[m${i}]`).join("")}${TL.segments.map((_, i) => `[v${i}]`).join("")}${cuts.map((_, i) => `[p${i}]`).join("")}amix=inputs=${n + cuts.length + sounds.length}:normalize=0,loudnorm=I=-14:TP=-1.5:LRA=11,apad[a]`,
].join(";");
execFileSync("ffmpeg", ["-y", "-v", "error", ...TL.segments.flatMap(s => ["-i", path.join(here, "voice", `${s.id}.mp3`)]), "-filter_complex", filter, "-map", "[a]", "-ar", "48000", "-t", String(TL.duration), mix], { stdio: "inherit" });

const ff = spawn("ffmpeg", [
  "-y", "-v", "error", "-f", "image2pipe", "-framerate", String(FPS), "-c:v", "mjpeg", "-i", "-", "-i", mix,
  "-map", "0:v", "-map", "1:a", "-c:a", "aac", "-b:a", "192k", "-shortest",
  "-vf", "scale=out_color_matrix=bt709:out_range=tv,format=yuv420p", "-c:v", "libx264", "-preset", "slow", "-crf", "17",
  "-colorspace", "bt709", "-color_primaries", "bt709", "-color_trc", "bt709", "-color_range", "tv", "-movflags", "+faststart", draft,
], { stdio: ["pipe", "inherit", "inherit"] });
const closed = new Promise(r => ff.on("close", r));
await page.evaluate(t => window.render(t), cfg.coverAt ?? 1.5);
await page.screenshot({ path: path.join(outDir, "cover.png") });
const frames = Math.round(TL.duration * FPS);
for (let i = 0; i < frames; i++) {
  await page.evaluate(t => window.render(t), i / FPS);
  const buf = await page.screenshot({ type: "jpeg", quality: 95 });
  if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once("drain", r));
  if (i % 300 === 0) console.log(`frame ${i}/${frames}`);
}
ff.stdin.end();
const code = await closed;
await check();
await browser.close();
if (code) throw new Error(`ffmpeg exited with ${code}`);
fs.rmSync(mix);
console.log("wrote", path.relative(ROOT, draft));
