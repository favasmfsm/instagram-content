// Shared paths and settings for tts.mjs and render.mjs.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

export const ENGINE = path.dirname(fileURLToPath(import.meta.url));
export const ROOT = path.dirname(ENGINE);
// Which .env variable holds each brand's fixed narrator voice.
export const VOICE_VAR = {
  edtech_sales: "ELEVEN_LABS_EDTECH_VOICE_ID",
  sales_falcon: "ELEVEN_LABS_SALES_FALCON_VOICE_ID",
  ayur_care: "ELEVEN_LABS_AYUR_CARE_VOICE_ID",
};

export function args() {
  const [brand, reel] = process.argv.slice(2);
  if (!VOICE_VAR[brand] || !/^\d\d-[a-z0-9-]+$/.test(reel ?? ""))
    throw new Error(`Usage: node reel_engine/<script> <${Object.keys(VOICE_VAR).join("|")}> <NN-slug> [options]`);
  const here = path.join(ROOT, brand, "reels", "src", reel);
  if (!fs.existsSync(path.join(here, "narration.json"))) throw new Error(`${here}/narration.json not found`);
  return { brand, reel, here, opt: name => process.argv.find(a => a.startsWith(`--${name}=`))?.split("=")[1] ?? (process.argv.includes(`--${name}`) ? true : undefined) };
}

// Values from the repo's .env (never committed), with the real environment taking precedence.
export function env(name) {
  if (process.env[name]) return process.env[name];
  const file = path.join(ROOT, ".env");
  if (fs.existsSync(file))
    for (const line of fs.readFileSync(file, "utf8").split("\n")) {
      const m = line.match(/^\s*(?:export\s+)?([A-Z0-9_]+)\s*=\s*(.*?)\s*$/);
      if (m && m[1] === name) return m[2].replace(/^["']|["']$/g, "");
    }
  throw new Error(`Set ${name} in .env`);
}
