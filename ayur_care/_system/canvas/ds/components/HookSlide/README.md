# HookSlide

Slide 1 of every carousel: a full-bleed photo under a forest scrim, the logo badge, one curiosity headline and a swipe cue.

- Photo covers the whole slide (`.ac-fill`); `photo-scrim` fades up from the text so the headline stays at 4.5:1 or better on any photo.
- Headline in `hook-title`, max 3 lines; colour one or two English words with `<em>` (they turn `highlight` sand).
- One supporting line in `body-lg`. No lists, no paragraphs.
- Always end with the swipe cue: `Swipe ചെയ്യൂ →`.
- Consumer provides: the photo (replace the placeholder `.ac-photo` with an `<img>`), headline, sub-line, topic eyebrow.

Canvas 1080 × 1350; markup and classes in `components/bundle.css` (prefix `ac-`).
