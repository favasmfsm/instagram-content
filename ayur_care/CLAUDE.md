# Dr Farsana's Ayur Care: content rules

Account key `ayurcare` (see [brand.json](brand.json)). Shared infrastructure: [../CLAUDE.md](../CLAUDE.md).
Posting is Instagram only. The token is a long-lived **user** token from the `content_push` app (Dr Farsana's portfolio is kept separate from Sales Falcon's), so it **expires every ~60 days**. `check_tokens.py` shows the date, and the daily run warns when fewer than 14 days are left.

Renewing: Graph API Explorer → app `content_push` → User Token with `instagram_basic` + `instagram_content_publish` → Generate → ⓘ → Open in Access Token Tool → **Extend Access Token** → put the extended token under `ayurcare` in `accounts.json` **and** the `ACCOUNTS_JSON` GitHub secret.

## Audience and voice

- Malayali audience interested in skin, hair and everyday Ayurveda. Warm, practical, doctor-trustworthy, never salesy.
- **Language:** Malayalam script mixed with everyday English words, the way people in Kerala actually talk ("Save ചെയ്യൂ", "Patch test മറക്കരുത്"). Headlines and body text are mostly Malayalam; terms like skin, routine, sunscreen and dosha names stay in English.
- Safe, not prescriptive: no cures or guaranteed results. Mention patch tests for anything applied to skin. Quizzes and guides say they are "a fun guide, not a diagnosis".

## Carousel format

- 7–9 slides, 1080 × 1350. Reuse the existing layouts only: `hook`, `side`, `bottom`, `list`, `card`, `steps`, `table`, `compare` (myth / fact), `save` (checklist), `follow` (end card, reused unchanged).
- Always: slide 1 is `hook`, second-to-last is `save`, last is `follow`.
- Every Save slide ends with: *Everyone's skin is different. Personalised advice-ന് expert-നെ കാണുക.*
- *Em* (the highlighted word in a headline) is marked with `*asterisks*` in the copy.
- Copy is drafted in `copy/Carousels_NN-NN_copy.md` (for review) and `copy/carousels_NN_NN.py` (slide data incl. `caption` and a photo brief per slide).

## Caption format

Hook question or line → 1–2 lines of what's inside → "Save ചെയ്യൂ / share ചെയ്യൂ" CTA → safety line where relevant → hashtags, always starting `#DrFarsanasAyurCare #Ayurveda #AyurvedaKerala`, 10 or fewer in total.

## Files

- `carousels/NN-slug/`: exported slides named `NN · 01 Hook.png` … plus `caption.md`. Only folders with `caption.md` get posted.
- `reels/Reel-NN.mp4`: made by `make_reels.py` (ffmpeg) or `reel-studio/` (Remotion: `npm install` then `node render.mjs NN`). Voiceover lines are in `voiceover/scripts.json` (`make_voiceover.py`, ElevenLabs).
  A reel's caption is `reels/Reel-NN.md`, or else the caption of carousel NN.
- `photos/`: slide photos (`CNN-SNN.jpg`) and Unsplash originals for #01–#30. New photos go into the shared `../photo_library/`.
- Carousels #07–#30 were posted by hand (marked `manual` in `posted.json`). #01–#06, #11 and #12 have no exports here.

## Rendering slides (`_system/`)

#01–#30 were made in Claude Design canvases. From #31 on, slides render locally from the same templates moved to HTML.

- `_system/canvas/`: every canvas slide (`slides/cNN-SS.html`) and the Design System files. Reference only.
- `_system/ayur.css`: the canvas CSS, copied verbatim. Change the look here, not in `render.py`.
- `_system/templates.html`: gallery of the 10 layouts with where each puts its photo and which data keys it reads (`python3 render.py --gallery` rebuilds it).
- `_system/render.py`: `python3 render.py ../copy/carousels_31_40.py [31 34]` writes `carousels/NN-slug/NN · SS Name.png` plus **`caption.draft.md`**, so nothing posts until the drafts are approved and renamed to `caption.md`.
- Slide photo keys: `photo` (the brief), `photo_file` (`../photo_library/images/<id>.jpg`, relative to `ayur_care/`), and the optional `photo_pos` (CSS object-position, e.g. `"50% 62%"`) and `photo_zoom` (e.g. `1.2`). A slide without `photo_file` renders a placeholder showing its brief.
- `_system/photo_batch.py` picks photos for a batch:
  1. `search photo-queries.json` runs the searches; results are cached and each search costs one Unsplash request.
  2. `sheet NN` builds numbered contact sheets to choose from.
  3. `add photo-picks.json` downloads the picks from the CDN, which is free.
  4. `ping` sends Unsplash's download pings. Run it again after the hourly limit resets.
  5. Finish with `python3 ../../photo_library/photos.py sync`.
