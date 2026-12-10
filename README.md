# Instagram content

Content and the auto-poster for three Instagram pages:

| Page | Folder | Account |
|---|---|---|
| EdTech Sales Master | `edtech_sales/` | `edtechsalesmaster` |
| The Sales Falcon | `sales_falcon/` | `thesalesfalcon` |
| Dr Farsana's Ayur Care | `ayur_care/` | `ayurcare` |

How posting works, the brand config and caption limits are in [CLAUDE.md](CLAUDE.md). Each brand's rules are in that brand's own `CLAUDE.md`.

## Reel standards (all pages)

Reels are the main way these pages will reach people who don't follow them yet, so every page gets Reels next to its carousels. We are only setting standards for now. No reels are being made yet.

**Our reels are animated.** We reuse the method from the Wabadesk reels (`~/Desktop/wabadesk/frontend/demo/reels/`): scripts approved before any voice or video is made, captions on screen, a voiceover, and rendering to video. **We do not reuse Wabadesk's theme, colours, fonts, cast or branding.** Each page uses only its own theme.

### Every reel

- **Size:** 1080 × 1920 (9:16), 30 fps. Usually 20 to 45 seconds.
- **One idea per reel**, often taken from one of the page's carousels.
- **Order of beats:** Hook (in the first 2 seconds) → Problem → Turn → Tip or answer → Result → CTA. The tip is always free and useful. Reels never pitch a product.
- **Captions on screen** for every spoken line, because many people watch with the sound off.
- **Voice:** an ElevenLabs AI voiceover on every page. Each character has one fixed voice, and each page's narrator voice never changes, so the voice becomes part of the page.
- **Theme:** only the page's own colours and fonts. They are listed in each page's README.
- **Photos, only when needed:** from our own posts or Unsplash, through the shared `photo_library/`. Credit Unsplash photos in the caption.
- **Script first:** write every reel's script in a `SCRIPTS.md` table (beat and on-screen caption) and get it approved before making the voice or video.

### One recurring character per page

Each page has one animated character who appears across its reels, **only when a reel needs someone to explain**. The character looks the same in every reel.

| Page | Character | Details |
|---|---|---|
| Dr Farsana's Ayur Care | Dr Farsana, a lady doctor in a white coat with a stethoscope | [ayur_care/README.md](ayur_care/README.md) |
| The Sales Falcon | A strong cartoon falcon with arms crossed, built from the logo | [sales_falcon/README.md](sales_falcon/README.md) |
| EdTech Sales Master | A senior admissions counsellor with a graduation cap and a headset | [edtech_sales/README.md](edtech_sales/README.md) |

### Files and posting

- A reel goes in the brand's reel folder as `Reel-NN.mp4`, numbered to match its carousel. Its caption is `Reel-NN.md`, or the matching carousel's caption when `caption_fallback` is set.
- To turn on reels for a page, add a `reel` format to its `brand.json`. Ayur Care already has one.
