#!/usr/bin/env node
/**
 * Render animated reels.
 *
 *   node render.mjs 13            -> ../reels/Reel-13.mp4
 *   node render.mjs 13 17 20      -> several
 *   node render.mjs all           -> every reels/*.json
 *   node render.mjs 13 --stills /tmp/out   -> PNG of each scene (quick check, no video)
 *
 * Content lives in reels/<id>.json (scene type, photo, text).
 * Voice comes from ../voiceover/audio/<id>/<slide>.mp3 (make_voiceover.py);
 * each scene is stretched to fit its voice line.
 * Optional music: put an mp3 in public/music/ and set "music": "music/x.mp3" in the reel json.
 */
import {bundle} from '@remotion/bundler';
import {renderMedia, renderStill, selectComposition} from '@remotion/renderer';
import {execFileSync} from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.resolve(HERE, '..');
const FPS = 30;
const OVERLAP = 14;
const VOICE_DELAY = 6;
const TAIL = 16;
const MIN = {hook: 100, follow: 100, checklist: 180, myth: 170, list: 180, point: 150};

const args = process.argv.slice(2);
const stillsIdx = args.indexOf('--stills');
const stillsDir = stillsIdx >= 0 ? path.resolve(args[stillsIdx + 1]) : null;
let ids = args.filter((a, i) => !a.startsWith('--') && (stillsIdx < 0 || i !== stillsIdx + 1));
if (ids.length === 0 || ids.includes('all')) {
  ids = fs.readdirSync(path.join(HERE, 'reels')).filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
}

const dur = (f) => parseFloat(execFileSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', f]).toString());

function buildProps(id) {
  const reel = JSON.parse(fs.readFileSync(path.join(HERE, 'reels', `${id}.json`), 'utf8'));
  const scenes = reel.scenes.map((sc, i) => {
    const slide = sc.slide || String(i + 1).padStart(2, '0');
    const src = path.join(ROOT, 'voiceover', 'audio', id, `${slide}.mp3`);
    let voice;
    let frames = sc.frames || MIN[sc.type] || 110;
    if (fs.existsSync(src) && reel.voice !== false) {
      const rel = `voice/${id}/${slide}.mp3`;
      fs.mkdirSync(path.join(HERE, 'public', 'voice', id), {recursive: true});
      fs.copyFileSync(src, path.join(HERE, 'public', rel));
      voice = rel;
      const need = (i > 0 ? OVERLAP : 0) + VOICE_DELAY + Math.ceil(dur(src) * FPS) + TAIL;
      frames = Math.max(frames, need);
    }
    return {...sc, slide, voice, frames};
  });
  return {id, scenes, overlap: OVERLAP, voiceDelay: VOICE_DELAY, music: reel.music, musicVolume: reel.musicVolume};
}

// Copy voice files into public/ BEFORE bundling: the bundle snapshots public/.
fs.rmSync(path.join(HERE, 'public', 'voice'), {recursive: true, force: true});
const allProps = Object.fromEntries(ids.map((id) => [id, buildProps(id)]));

console.log('Bundling…');
const serveUrl = await bundle({entryPoint: path.join(HERE, 'src', 'index.ts')});

for (const id of ids) {
  const inputProps = allProps[id];
  const composition = await selectComposition({serveUrl, id: 'Reel', inputProps});
  if (stillsDir) {
    fs.mkdirSync(stillsDir, {recursive: true});
    let t = 0;
    for (const [i, sc] of inputProps.scenes.entries()) {
      const frame = t + Math.round(sc.frames * 0.7);
      const output = path.join(stillsDir, `${id}-${sc.slide}.png`);
      await renderStill({serveUrl, composition, inputProps, frame, output, scale: 0.5});
      console.log(`  still ${output}`);
      t += sc.frames - (i < inputProps.scenes.length - 1 ? OVERLAP : 0);
    }
    continue;
  }
  const outputLocation = path.join(ROOT, 'reels', `Reel-${id}.mp4`);
  fs.mkdirSync(path.dirname(outputLocation), {recursive: true});
  console.log(`#${id}: ${inputProps.scenes.length} scenes, ${(composition.durationInFrames / FPS).toFixed(1)}s`);
  let last = -1;
  await renderMedia({
    serveUrl,
    composition,
    inputProps,
    codec: 'h264',
    crf: 18,
    audioCodec: 'aac',
    outputLocation,
    onProgress: ({progress}) => {
      const p = Math.floor(progress * 10);
      if (p !== last) {
        last = p;
        process.stdout.write(`  ${p * 10}%`);
      }
    },
  });
  console.log(`\n  -> ${path.relative(ROOT, outputLocation)}`);
}
