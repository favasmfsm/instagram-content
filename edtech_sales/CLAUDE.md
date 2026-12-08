# EdTech Sales Master: content rules

Account key `edtechsalesmaster` (see [brand.json](brand.json)). Shared infrastructure: [../CLAUDE.md](../CLAUDE.md).

## Audience and voice

- Counsellors, admissions teams and sales heads at Indian coaching institutes and edtech companies selling to parents, exam aspirants and working professionals.
- **Language: English.** Plain and direct, a senior counsellor coaching a team. Give the exact words to say, not theory.
- One practical idea per carousel; every slide gives something to say or do on the next call.

## Carousel format

- 7–8 slides, 1080 × 1350, built from `NN-slug/spec.py` with the helpers in `_system/esm.py` (`c.hook`, `c.side`, `c.numbered`, `c.script`, …) and `_system/bundle.css` + `tokens.json`. Output goes to `NN-slug/png/`.
- Photos come from the shared `../photo_library/`, referenced in `NN-slug/photos.json` as `../../photo_library/images/<id>.jpg`.
- The idea backlog and posting status live in `carousel-ideas.csv` (Status is set to Posted automatically).

## Caption format (`caption.txt`)

Hook line → 2–3 sentences ending with "Swipe for …" / "save this" → one question to drive comments → 6–10 hashtags (`#edtech #edtechsales #salestips #admissions #counselling …`) → `---` then "Photo credits:" with one Unsplash line per photo.
