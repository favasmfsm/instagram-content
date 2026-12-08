#!/usr/bin/env python3
"""
Generate per-slide voiceover with ElevenLabs from voiceover/scripts.json.

  export ELEVENLABS_API_KEY=...        (needs the text_to_speech permission)
  python3 make_voiceover.py            # all carousels
  python3 make_voiceover.py 13 17      # only these
  python3 make_voiceover.py 13 --force # regenerate even if unchanged
  python3 make_voiceover.py --voice <voice_id>

Audio is written to voiceover/audio/<carousel>/<slide>.mp3. A line is only
regenerated when its text, voice, model or settings change, so editing one
line in scripts.json costs one API call. make_reels.py picks these files up
automatically and stretches each slide to fit its voice line.

Defaults can be set in reels.json under "voiceover", e.g.
  {"voiceover": {"voice_id": "XrExE9yKIg1WjnnlVkGX", "model_id": "eleven_v4"}}
"""
import argparse
import hashlib
import json
import os
import sys
import time
import urllib.error
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent
SCRIPTS = ROOT / "voiceover" / "scripts.json"
AUDIO = ROOT / "voiceover" / "audio"
CONFIG_FILE = ROOT / "reels.json"

DEFAULTS = {
    "voice_id": "XrExE9yKIg1WjnnlVkGX",   # Matilda (warm female, premade)
    "model_id": "eleven_v4",              # supports Malayalam
    "language_code": "ml",
    "output_format": "mp3_44100_128",
    "voice_settings": {"stability": 0.5, "similarity_boost": 0.75},
    "workers": 3,
}


def load_settings(args):
    s = dict(DEFAULTS)
    if CONFIG_FILE.exists():
        s.update(json.loads(CONFIG_FILE.read_text()).get("voiceover", {}))
    if args.voice:
        s["voice_id"] = args.voice
    if args.model:
        s["model_id"] = args.model
    return s


def resolve_lines(data):
    shared = data.get("_shared", {})
    out = {}
    for cid, slides in data.items():
        if cid.startswith("_"):
            continue
        cid = f"{int(cid):02d}"
        out[cid] = {}
        for sid, text in slides.items():
            if text.startswith("$"):
                text = shared[text[1:]]
            out[cid][f"{int(sid):02d}"] = text.strip()
    return out


def tts(text, s, key):
    body = {"text": text, "model_id": s["model_id"], "voice_settings": s["voice_settings"]}
    if s.get("language_code"):
        body["language_code"] = s["language_code"]
    url = f"https://api.elevenlabs.io/v1/text-to-speech/{s['voice_id']}?output_format={s['output_format']}"
    req = urllib.request.Request(url, data=json.dumps(body).encode(), method="POST",
                                 headers={"xi-api-key": key, "Content-Type": "application/json"})
    for attempt in range(5):
        try:
            with urllib.request.urlopen(req, timeout=180) as r:
                return r.read()
        except urllib.error.HTTPError as e:
            msg = e.read().decode(errors="replace")[:300]
            if e.code in (429, 500, 502, 503) and attempt < 4:
                time.sleep(2 ** attempt * 3)
                continue
            raise RuntimeError(f"HTTP {e.code}: {msg}")


def job(cid, sid, text, s, key, force):
    out = AUDIO / cid / f"{sid}.mp3"
    meta = out.with_suffix(".json")
    sig = hashlib.sha1(json.dumps([text, s["voice_id"], s["model_id"], s["language_code"],
                                   s["voice_settings"]], ensure_ascii=False).encode()).hexdigest()
    if not text:
        for f in (out, meta):
            f.unlink(missing_ok=True)
        return f"#{cid}/{sid}: no line"
    if not force and out.exists() and meta.exists() and json.loads(meta.read_text()).get("sig") == sig:
        return None
    out.parent.mkdir(parents=True, exist_ok=True)
    out.write_bytes(tts(text, s, key))
    meta.write_text(json.dumps({"sig": sig, "text": text}, ensure_ascii=False, indent=1))
    return f"#{cid}/{sid}: generated"


def main():
    ap = argparse.ArgumentParser(description="Generate slide voiceovers with ElevenLabs.")
    ap.add_argument("ids", nargs="*")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--voice")
    ap.add_argument("--model")
    args = ap.parse_args()

    key = os.environ.get("ELEVENLABS_API_KEY")
    if not key:
        sys.exit("Set ELEVENLABS_API_KEY first.")
    s = load_settings(args)
    lines = resolve_lines(json.loads(SCRIPTS.read_text()))
    wanted = [f"{int(i):02d}" for i in args.ids] or list(lines)

    jobs = [(c, sid, t) for c in wanted for sid, t in lines.get(c, {}).items()]
    print(f"Voice {s['voice_id']} · model {s['model_id']} · {len(jobs)} lines")
    errors = 0
    with ThreadPoolExecutor(max_workers=s["workers"]) as ex:
        futs = {ex.submit(job, c, sid, t, s, key, args.force): (c, sid) for c, sid, t in jobs}
        for f, (c, sid) in futs.items():
            try:
                msg = f.result()
                if msg:
                    print("  " + msg)
            except Exception as e:
                errors += 1
                print(f"  #{c}/{sid}: FAILED {e}")
    print("Done." if not errors else f"Done with {errors} error(s).")


if __name__ == "__main__":
    main()
