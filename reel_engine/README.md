# Reel engine

The shared engine for animated reels on every page. It follows the reel standards in [../README.md](../README.md). The method (approve the script first, then voice, then the animation, then the render) comes from the Wabadesk reels. None of Wabadesk's look, colours, fonts or cast is used here: each page brings its own.

## Where things live

| File | What it is |
|---|---|
| `reel_engine/engine.js` | Drawing helpers (`scene`, `pen`, `box`, `text`, `bubble`, `sayThis`, `bust`, `photo`, `endCard`, …) and the frame loop |
| `reel_engine/reel.html` | The page each frame is rendered from |
| `reel_engine/tts.mjs` | Voiceover from ElevenLabs, then `timeline.json` |
| `reel_engine/render.mjs` | Stills, draft MP4s, and copying an approved draft to the folder the poster reads |
| `<brand>/reels/SCRIPTS.md` | Scripts for review (Beat, Caption). Nothing gets a voice until these are approved. |
| `<brand>/reels/src/theme.js` | The page's colours and fonts, taken only from its README |
| `<brand>/reels/src/cast.js` | The page's recurring character, drawn once, and the supporting people |
| `<brand>/reels/src/00-cast/` | Character sheet: every mood, a SAY THIS card and the end card. Not a reel. |
| `<brand>/reels/src/NN-slug/` | One reel: `narration.json` (`text` is spoken, `cap` is shown on screen), `scenes.js`, `timeline.json` |
| `<brand>/reels/Reel-NN.mp4` + `Reel-NN.md` | Approved reel and its caption. These are the only files the poster reads. |

## Making a reel

```bash
cd reel_engine && npm install          # once (Playwright); ffmpeg must be installed
node reel_engine/render.mjs ayur_care 14-oiling --stills=1.5,8,20   # check scenes before any voice (estimated timing)
node reel_engine/tts.mjs ayur_care 14-oiling                        # voice: only changed lines cost credits
node reel_engine/render.mjs ayur_care 14-oiling                     # draft: src/14-oiling/out/Reel-14-v1.mp4
node reel_engine/render.mjs ayur_care 14-oiling --v=2               # next draft after changes
node reel_engine/render.mjs ayur_care 14-oiling --final --v=2       # approved: copied to reels/Reel-14.mp4
```

The voice settings come from `.env` at the repo root (never committed). `ELEVEN_LABS_API_KEY` holds the key, and each page has a fixed narrator voice: `ELEVEN_LABS_EDTECH_VOICE_ID`, `ELEVEN_LABS_SALES_FALCON_VOICE_ID` and `ELEVEN_LABS_AYUR_CARE_VOICE_ID`.

Drafts, stills and voice clips are gitignored. `narration.json`, `scenes.js` and `timeline.json` are committed.
