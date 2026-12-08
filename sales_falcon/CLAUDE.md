# The Sales Falcon: content rules

Account key `thesalesfalcon` (see [brand.json](brand.json)). Shared infrastructure: [../CLAUDE.md](../CLAUDE.md).

Full rules: [_system/carousel-brief.md](_system/carousel-brief.md) (philosophy, slide order, word limits, final checklist) and [_system/design-brief.md](_system/design-brief.md) (palette, type, layout). Read both before writing a carousel.

## Essentials

- Audience: sales heads, VPs of sales and sales managers who run teams, B2B and B2C, India first. Voice: an experienced sales leader, calm and specific, never a guru, no hype words.
- **Language:** captions and slides are in Malayalam mixed with everyday English sales terms ("Referral ചോദിച്ചിട്ടുണ്ടോ?"). The briefs above were written in English; this mix is what's actually posted.
- One idea per slide; a SAY THIS line wherever there's something to say. 7–10 slides: hook → second hook → tips → cheat sheet → single CTA.
- Money in ₹ with lakh notation; made-up but realistic names; stats sourced or labelled "Example" / "Illustrative example".
- Independent brand: never promote our own products.

## Files

- Content is written as `carousels/_build/content/NN-slug.json` and rendered with `node render-ds.js [NN …]` → `carousels/NN-slug/slide-XX.png` + `caption.md`.
- Ideas backlogs: `carousels/ideas-*.md`. Photos come from the shared `../photo_library/` (`"file": "<id>.jpg"`).
- Caption: 2–3 short lines (the takeaway, then one CTA matching the last slide), hashtags ending `#thesalesfalcon`, then a photo-credit line.
