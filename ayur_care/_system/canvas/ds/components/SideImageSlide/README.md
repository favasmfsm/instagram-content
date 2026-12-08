# SideImageSlide

Text on the left, a full-height photo on the right (about 39% of the slide) — for definitions and 'what is it' slides.

- Photo column is fixed at 420px of the 1080px canvas, rounded on its inner edge with `radius-lg`.
- `slide-title`, then up to two short `body` paragraphs split by the sand rule; optional tags at the foot.
- Header chrome narrows (`.ac-top--narrow`) so the counter never sits on the photo.
- Consumer provides: photo, title, copy, tags.

Canvas 1080 × 1350; markup and classes in `components/bundle.css` (prefix `ac-`).
