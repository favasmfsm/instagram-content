#!/usr/bin/env python3
"""
Carousel -> Reel converter for Ayur Care.

Scans every folder for exported slides named like "13 · 01 Hook.png",
groups them by carousel number, and renders a 1080x1920 (9:16) reel per carousel:
  - the 4:5 slide sits crisp in the middle (1080x1350)
  - a blurred, slowly-zooming copy of the slide fills the top/bottom
  - slides change with a swipe-left transition (like a carousel swipe)
  - optional background music, faded out at the end

Usage:
  python3 make_reels.py                 # render every carousel found
  python3 make_reels.py 13 17           # only carousels 13 and 17
  python3 make_reels.py --list          # show what was found
  python3 make_reels.py 13 --music music/calm.mp3
  python3 make_reels.py --slide 3.5 --hook 2.5 --transition 0.5

Per-carousel tweaks go in reels.json (optional), e.g.
  {
    "default": {"music": "music/calm.mp3"},
    "13": {"skip": ["08"], "durations": {"03": 5}},
    "20": {"transition": "fade"}
  }
Keys: slide, hook, last, transition_time, transition (xfade name), music,
      music_volume, skip (slide numbers), durations ({slide number: seconds}).

Requires ffmpeg (brew install ffmpeg). No Python packages needed.
"""
import argparse
import json
import re
import subprocess
import sys
from collections import defaultdict
from pathlib import Path

ROOT = Path(__file__).resolve().parent
OUT_DIR = ROOT / "reels"
CONFIG_FILE = ROOT / "reels.json"
SLIDE_RE = re.compile(r"^(\d+)\s*·\s*(\d+)\s*(.*)\.(png|jpe?g)$", re.IGNORECASE)

W, H = 1080, 1920          # reel frame
FG_W, FG_H = 1080, 1350    # 4:5 slide inside the frame
FPS = 30

DEFAULTS = {
    "slide": 3.5,            # seconds per normal slide
    "hook": 2.5,             # seconds for slide 01
    "last": 2.5,             # seconds for the final slide (Follow)
    "transition_time": 0.5,  # seconds of overlap between slides
    "transition": "slideleft",
    "music": None,
    "music_volume": 0.8,     # music level when there is no voiceover
    "music_duck": 0.12,      # music level under a voiceover
    "voiceover": True,       # use voiceover/audio/<id>/<slide>.mp3 if present
    "voice_volume": 1.0,
    "voice_delay": 0.15,     # pause after a slide lands before speaking
    "voice_tail": 0.6,       # pause after speaking before the next swipe
    "skip": [],
    "durations": {},
}
VO_DIR = ROOT / "voiceover" / "audio"


def audio_len(path):
    r = subprocess.run(["ffprobe", "-v", "error", "-show_entries", "format=duration",
                        "-of", "csv=p=0", str(path)], capture_output=True, text=True, check=True)
    return float(r.stdout.strip())


def find_carousels():
    carousels = defaultdict(dict)
    for p in ROOT.rglob("*"):
        if OUT_DIR in p.parents or not p.is_file():
            continue
        m = SLIDE_RE.match(p.name)
        if m:
            cid, sid = f"{int(m.group(1)):02d}", f"{int(m.group(2)):02d}"
            carousels[cid][sid] = p
    return {c: dict(sorted(s.items())) for c, s in sorted(carousels.items())}


def load_config():
    if CONFIG_FILE.exists():
        return json.loads(CONFIG_FILE.read_text())
    return {}


def settings_for(cid, cfg, cli):
    s = dict(DEFAULTS)
    s.update(cfg.get("default", {}))
    s.update(cfg.get(cid, cfg.get(str(int(cid)), {})))
    for k, v in cli.items():
        if v is not None:
            s[k] = v
    return s


def render(cid, slides, s):
    skip = {f"{int(x):02d}" for x in s["skip"]}
    items = [(sid, p) for sid, p in slides.items() if sid not in skip]
    if not items:
        print(f"  #{cid}: no slides left after skip, skipping")
        return
    T = float(s["transition_time"])
    overrides = {f"{int(k):02d}": float(v) for k, v in s["durations"].items()}

    # voiceover clips (one per slide), if generated
    voices = {}
    if s["voiceover"]:
        for sid, _ in items:
            vp = VO_DIR / cid / f"{sid}.mp3"
            if vp.exists():
                voices[sid] = (vp, audio_len(vp))

    # d = time slide i owns before the next swipe starts
    base, starts = [], []
    t = 0.0
    for i, (sid, _) in enumerate(items):
        d = s["hook"] if i == 0 else s["last"] if i == len(items) - 1 else s["slide"]
        if sid in voices:
            lead = (T if i > 0 else 0) + s["voice_delay"]
            d = max(d, lead + voices[sid][1] + s["voice_tail"])
        d = float(overrides.get(sid, d))
        starts.append(t + (T if i > 0 else 0) + s["voice_delay"])
        base.append(d)
        t += d
    # every clip except the last also hosts the next transition
    durs = [d + (T if i < len(base) - 1 else 0) for i, d in enumerate(base)]

    cmd = ["ffmpeg", "-y", "-hide_banner", "-loglevel", "error"]
    for (sid, p), d in zip(items, durs):
        cmd += ["-loop", "1", "-framerate", str(FPS), "-t", f"{d:.3f}", "-i", str(p)]

    music = s["music"]
    if music:
        mp = Path(music)
        if not mp.is_absolute():
            mp = ROOT / mp
        if not mp.exists():
            sys.exit(f"Music file not found: {mp}")
        cmd += ["-stream_loop", "-1", "-i", str(mp)]
    music_idx = len(durs) if music else None
    vo_inputs = []
    for i, (sid, _) in enumerate(items):
        if sid in voices:
            vo_inputs.append((len(durs) + (1 if music else 0) + len(vo_inputs), starts[i]))
            cmd += ["-i", str(voices[sid][0])]

    parts = []
    for i, d in enumerate(durs):
        frames = max(1, int(round(d * FPS)))
        parts.append(
            f"[{i}:v]split=2[b{i}][f{i}];"
            # background: cover-fill, blur, darken, slow zoom
            f"[b{i}]scale={W*2}:{H*2}:force_original_aspect_ratio=increase,crop={W*2}:{H*2},"
            f"gblur=sigma=60,eq=brightness=-0.06:saturation=1.1,"
            f"zoompan=z='1+0.06*on/{frames}':x='iw/2-(iw/zoom/2)':y='ih/2-(ih/zoom/2)'"
            f":d=1:s={W}x{H}:fps={FPS}[bg{i}];"
            # foreground: crisp slide
            f"[f{i}]scale={FG_W}:{FG_H}:flags=lanczos,setsar=1[fg{i}];"
            f"[bg{i}][fg{i}]overlay=(W-w)/2:(H-h)/2,format=yuv420p,setsar=1,"
            f"trim=duration={d:.3f},setpts=PTS-STARTPTS,fps={FPS},settb=1/{FPS}[v{i}]"
        )

    last = "v0"
    offset = 0.0
    for i in range(1, len(durs)):
        offset += durs[i - 1] - T
        out = f"x{i}"
        parts.append(
            f"[{last}][v{i}]xfade=transition={s['transition']}:duration={T}:offset={offset:.3f}[{out}]"
        )
        last = out

    total = sum(durs) - T * (len(durs) - 1)
    maps = ["-map", f"[{last}]"]
    mix = []
    for k, (idx, start) in enumerate(vo_inputs):
        ms = int(round(start * 1000))
        parts.append(f"[{idx}:a]aresample=44100,aformat=channel_layouts=stereo,"
                     f"volume={s['voice_volume']},adelay={ms}|{ms}[vo{k}]")
        mix.append(f"[vo{k}]")
    if music:
        fade_start = max(0, total - 1.5)
        vol = s["music_duck"] if vo_inputs else s["music_volume"]
        parts.append(
            f"[{music_idx}:a]aresample=44100,aformat=channel_layouts=stereo,volume={vol},"
            f"afade=t=in:d=0.5,afade=t=out:st={fade_start:.3f}:d=1.5,atrim=duration={total:.3f}[mus]"
        )
        mix.append("[mus]")
    if mix:
        if len(mix) > 1:
            parts.append(f"{''.join(mix)}amix=inputs={len(mix)}:duration=longest:normalize=0,"
                         f"apad,atrim=duration={total:.3f}[aout]")
        else:
            parts.append(f"{mix[0]}apad,atrim=duration={total:.3f}[aout]")
        maps += ["-map", "[aout]", "-c:a", "aac", "-b:a", "192k"]

    OUT_DIR.mkdir(exist_ok=True)
    out_file = OUT_DIR / f"Reel-{cid}.mp4"
    cmd += ["-filter_complex", ";".join(parts), *maps,
            "-c:v", "libx264", "-preset", "medium", "-crf", "18",
            "-pix_fmt", "yuv420p", "-r", str(FPS), "-t", f"{total:.3f}",
            "-movflags", "+faststart", str(out_file)]

    print(f"  #{cid}: {len(items)} slides, {len(voices)} voice lines, {total:.1f}s -> {out_file.relative_to(ROOT)}")
    subprocess.run(cmd, check=True)


def main():
    ap = argparse.ArgumentParser(description="Turn carousel slides into 9:16 reels.")
    ap.add_argument("ids", nargs="*", help="carousel numbers to render (default: all)")
    ap.add_argument("--list", action="store_true", help="list carousels found and exit")
    ap.add_argument("--slide", type=float, help="seconds per slide")
    ap.add_argument("--hook", type=float, help="seconds for first slide")
    ap.add_argument("--last", type=float, help="seconds for last slide")
    ap.add_argument("--transition-time", type=float, dest="transition_time")
    ap.add_argument("--transition", help="xfade transition name (slideleft, fade, smoothleft...)")
    ap.add_argument("--music", help="audio file to use as background music")
    args = ap.parse_args()

    carousels = find_carousels()
    if args.list or not carousels:
        for cid, slides in carousels.items():
            print(f"#{cid}: " + ", ".join(SLIDE_RE.match(p.name).group(3) for p in slides.values()))
        if not carousels:
            print("No slides found (expected names like '13 · 01 Hook.png').")
        return

    wanted = [f"{int(i):02d}" for i in args.ids] or list(carousels)
    cfg = load_config()
    cli = {k: getattr(args, k) for k in ("slide", "hook", "last", "transition_time", "transition", "music")}
    print(f"Rendering {len(wanted)} reel(s)...")
    for cid in wanted:
        if cid not in carousels:
            print(f"  #{cid}: not found, skipping")
            continue
        render(cid, carousels[cid], settings_for(cid, cfg, cli))
    print("Done.")


if __name__ == "__main__":
    main()
