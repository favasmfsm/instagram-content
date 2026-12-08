# Instagram content: shared infrastructure

One repo, several Instagram brands. **Infrastructure is shared; content rules are per brand.**
Before writing or designing anything for a brand, read that brand's `CLAUDE.md`. It covers language, voice, audience, layouts and caption format, and it overrides any general habit.

| Brand folder | Account key | Rules |
|---|---|---|
| `edtech_sales/` | `edtechsalesmaster` | [edtech_sales/CLAUDE.md](edtech_sales/CLAUDE.md) |
| `sales_falcon/` | `thesalesfalcon` | [sales_falcon/CLAUDE.md](sales_falcon/CLAUDE.md) |
| `ayur_care/` | `ayurcare` | [ayur_care/CLAUDE.md](ayur_care/CLAUDE.md) |

## What is shared

- **`post.py`**: the one poster for every brand (carousels + reels). `python3 post.py list` shows every brand's queue.
- **`.github/workflows/daily-post.yml`**: runs `post.py daily --live` at 7 PM IST. It posts the next ready item for every brand/format marked `"daily": true`, skips a format that posted in the last 20h, and skips brands with no token.
- **`posted.json`**: the record of what's live, keyed by account and then by folder (carousels) or `reel:<stem>`. Entries with `"manual": true` were posted by hand before the bot.
- **`accounts.json`** (gitignored) and the `ACCOUNTS_JSON` repo secret: `{ "<account>": {"ig_id": "...", "token": "..."} }`. Each brand may come from a different Meta developer app; the poster only needs the token. Check tokens with `python3 check_tokens.py`.
- **`photo_library/`**: one shared Unsplash library for all brands (`photo_library/photos.py`). Search Unsplash first; reuse library photos when rate-limited.
- **`public/`**: carousel JPEGs and reel MP4s pushed at posting time and served to Instagram via raw.githubusercontent.com. The bot writes it; don't edit it by hand.

## brand.json (what the poster reads)

```json
{
  "account": "ayurcare",
  "name": "Display name",
  "ideas_csv": "carousel-ideas.csv",          // optional; Status column set to Posted
  "formats": {
    "carousel": {"dir": "carousels", "slides": "slide-*.png", "caption": "caption.md", "daily": true},
    "reel": {"dir": "reels", "files": "Reel-*.mp4", "caption": "{stem}.md",
             "caption_fallback": "carousel", "daily": true}
  }
}
```

- A carousel is a folder `NN-slug/` under `dir` holding 2–10 slides matching `slides` (sorted = posting order) and the caption file. Folders without a caption are listed with a warning and skipped.
- A reel is a video matching `files`. Its caption is the sidecar file (`{stem}.md`), or with `caption_fallback: "carousel"` the caption of the carousel with the same number.
- Posts go out in folder order. Number new posts so they sort after the last one.
- `"per_day": 2` on a format posts it twice a day: the workflow's 9 AM IST run (`post.py daily --extra`) posts only these formats, and they need a gap of only 6h instead of 20h. Ayur Care carousels use it.

## Adding a brand

1. Create `<brand_folder>/` with `brand.json` and a `CLAUDE.md` holding the brand's language, voice and content rules.
2. Add `{ig_id, token}` under the account key in `accounts.json` and in the `ACCOUNTS_JSON` GitHub secret.
3. If posts already went out by hand, add them to `posted.json` with `"manual": true`.
4. `python3 post.py list`, then `python3 post.py next <account>` (dry run) before letting the daily run pick it up.

## Caption limits (Instagram)

2,200 characters, 30 hashtags at most, 2–10 slides per carousel, 4:5 (1080 × 1350) slides. The poster refuses anything over these limits.
