// Make one ElevenLabs clip per narration line, then time the reel from the clip lengths (timeline.json).
// Only lines whose text, voice or settings changed are generated again.
//   node reel_engine/tts.mjs ayur_care 14-oiling
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { args, env, VOICE_VAR } from "./common.mjs";

const { brand, here } = args();
const cfg = JSON.parse(fs.readFileSync(path.join(here, "narration.json"), "utf8"));
const key = env("ELEVEN_LABS_API_KEY"), voiceId = env(VOICE_VAR[brand]);
const modelId = cfg.modelId ?? "eleven_v4";
// Speed-up applied to every clip (pitch kept). Malayalam narration runs long, so the default is 1.1.
const tempo = cfg.tempo ?? 1.1;
const settings = { stability: 0.35, similarity_boost: 0.8, style: 0, use_speaker_boost: true, ...cfg.voiceSettings };
const dir = path.join(here, "voice");
fs.mkdirSync(dir, { recursive: true });
const cacheFile = path.join(dir, "cache.json");
const cache = fs.existsSync(cacheFile) ? JSON.parse(fs.readFileSync(cacheFile, "utf8")) : {};

const segments = [];
let t = 0.25, chars = 0, scene = null;
for (const seg of cfg.segments) {
  // src = the clip as ElevenLabs made it; file = the same clip at the reel's tempo (pitch kept), which is what plays.
  const src = path.join(dir, `${seg.id}.src.mp3`), file = path.join(dir, `${seg.id}.mp3`);
  const sig = [voiceId, modelId, JSON.stringify(settings), seg.text].join("|");
  if (cache[seg.id] === sig && !fs.existsSync(src) && fs.existsSync(file)) fs.renameSync(file, src);
  if (cache[seg.id] !== sig || !fs.existsSync(src)) {
    const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
      method: "POST",
      headers: { "xi-api-key": key, "Content-Type": "application/json", Accept: "audio/mpeg" },
      body: JSON.stringify({ text: seg.text, model_id: modelId, voice_settings: settings, ...(cfg.languageCode ? { language_code: cfg.languageCode } : {}) }),
    });
    if (!res.ok) throw new Error(`${seg.id}: ${res.status} ${await res.text()}`);
    fs.writeFileSync(src, Buffer.from(await res.arrayBuffer()));
    cache[seg.id] = sig;
    fs.writeFileSync(cacheFile, JSON.stringify(cache, null, 2));
    chars += seg.text.length;
  }
  execFileSync("ffmpeg", ["-y", "-v", "error", "-i", src, "-filter:a", `atempo=${tempo}`, "-b:a", "128k", file]);
  const dur = +execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", file]).toString().trim();
  if (scene && scene !== seg.scene) t += 0.15;
  scene = seg.scene;
  segments.push({ id: seg.id, scene, cap: seg.cap, ...(seg.speaker ? { speaker: seg.speaker } : {}), start: +t.toFixed(3), dur: +dur.toFixed(3) });
  t += dur + (cfg.gap ?? 0.2);
}
const scenes = {};
for (const s of segments) scenes[s.scene] ??= s === segments[0] ? 0 : +(s.start - 0.3).toFixed(3);
const timeline = { duration: +(t + 1.2).toFixed(2), scenes, segments };
fs.writeFileSync(path.join(here, "timeline.json"), JSON.stringify(timeline, null, 2) + "\n");
console.log(`generated ${chars} characters; reel is ${timeline.duration}s`);
if (timeline.duration > 45) console.warn("warning: over 45 s, the standard is 20 to 45 s");
