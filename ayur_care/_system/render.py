#!/usr/bin/env python3
"""Render Ayur Care carousels from slide data to 1080x1350 PNGs.

The layouts are the image-based templates from the Claude Design canvases (#1-#30),
moved to plain HTML: same markup, same CSS (ayur.css, copied verbatim). See templates.html
for every layout and its image placement.

  python3 render.py ../copy/carousels_31_40.py              render every carousel in the file
  python3 render.py ../copy/carousels_31_40.py 31 34        only #31 and #34
  python3 render.py ../copy/carousels_21_30.py 30 --out /tmp/check   write somewhere else (fidelity checks)

Slide data (same dicts as copy/carousels_NN_NN.py):
  layout   hook | side | bottom | list | card | steps | table | compare | save | follow
  *word*   in `head` marks the highlighted (em) word
  photo    the shot brief; shown as a placeholder label until a photo file is found
  photo_file   path to the photo (relative to ayur_care/ or absolute). Default: photos/CNN-SNN.jpg if it exists
  photo_pos    focal point for the crop, CSS object-position, e.g. "50% 100%" (bottom), "30% 50%"
  photo_zoom   >1 zooms into the focal point, e.g. 1.15
Carousel keys: n, title, slides, caption, optional `slug` (folder name) and `disclaim` ("skin" | "hair").

Output: ayur_care/carousels/NN-slug/NN · SS Name.png  (the poster's "* · *.png" pattern)
plus caption.draft.md; rename it to caption.md once approved, so the daily run picks it up.
"""
import html, importlib.util, os, re, shutil, subprocess, sys

HERE = os.path.dirname(os.path.abspath(__file__))
BRAND = os.path.dirname(HERE)
CSS = os.path.join(HERE, "ayur.css")
LOGO = os.path.join(BRAND, "reel-studio", "public", "logo.png")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
FONTS = ("https://fonts.googleapis.com/css2?family=DM+Sans:opsz,wght@9..40,400;9..40,500;9..40,700"
         "&family=Manjari:wght@400;700&family=Noto+Sans+Malayalam:wght@400;600;700"
         "&family=Playfair+Display:ital,wght@0,500;0,600;0,700;1,500;1,600&display=swap")

LEAF = ('<svg class="ac-leaf" viewBox="0 0 200 200" aria-hidden="true"><path d="M20 180C20 80 80 20 180 20C180 120 120 180 20 180Z">'
        '</path><path class="vein" d="M28 172L150 50"></path></svg>')
SWIPE = '<svg viewBox="0 0 56 24" aria-hidden="true"><path d="M2 12H52M42 3L52 12L42 21"></path></svg>'
CHECK = '<span class="ac-check"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12.5L10 17L19 7"></path></svg></span>'
X_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M8 8L24 24M24 8L8 24"></path></svg>'
TICK_ICON = '<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M6 16.5L13 23L26 9"></path></svg>'
BOOKMARK = '<svg viewBox="0 0 30 34" aria-hidden="true"><path d="M2 2H28V32L15 23L2 32Z"></path></svg>'
BRAND_NAME = "Dr Farsana's Ayur Care"
DISCLAIM = {"skin": "Everyone's skin is different. Personalised advice-ന് expert-നെ കാണുക.",
            "hair": "Everyone's hair is different. Personalised advice-ന് expert-നെ കാണുക."}


def esc(s):
    return html.escape(str(s), quote=False)


def em(s):
    """'text *word* text' -> escaped text with <em>word</em>."""
    # keep a suffix glued to its word ("*skin*-ന്") so the line never breaks at the hyphen
    s = re.sub(r"\*(.+?)\*(-[^\s.,?!:;]+)", r'<span style="white-space:nowrap"><em>\1</em>\2</span>', esc(s))
    return re.sub(r"\*(.+?)\*", r"<em>\1</em>", s)


def file_url(p):
    return "file://" + os.path.abspath(p).replace(" ", "%20")


class Slide:
    def __init__(self, car, idx, total, data):
        self.c, self.i, self.total, self.d = car, idx, total, data

    def g(self, k, default=""):
        return self.d.get(k, default)

    # --- shared chrome ----------------------------------------------------
    def top(self, narrow=False):
        return (f'<div class="ac-top{" ac-top--narrow" if narrow else ""}"><span class="label ac-brand">{esc(BRAND_NAME)}</span>'
                f'<span class="label ac-count">{self.i:02d} / {self.total:02d}</span></div>')

    def eyebrow(self):
        e = self.g("eyebrow")
        return f'<span class="label ac-eyebrow">{esc(e)}</span>' if e else ""

    def photo_path(self):
        f = self.g("photo_file")
        if f:
            p = f if os.path.isabs(f) else os.path.join(BRAND, f)
            if not os.path.exists(p):
                sys.exit(f"#{self.c['n']} slide {self.i}: photo_file not found: {p}")
            return p
        p = os.path.join(BRAND, "photos", f"C{self.c['n']:02d}-S{self.i:02d}.jpg")
        return p if os.path.exists(p) else None

    def photo(self, cls, dark=False):
        """An image box: <div class="ac-photo {cls}"> with the photo, or the leaf placeholder + brief."""
        p = self.photo_path()
        classes = " ".join(x for x in ["ac-photo", "ac-photo--dark" if dark else "", cls] if x)
        if p:
            pos = self.g("photo_pos", "50% 50%")
            zoom = float(self.g("photo_zoom", 1) or 1)
            style = f"object-position:{pos}"
            if zoom != 1:
                style += f";transform:scale({zoom});transform-origin:{pos}"
            inner = f'<img class="ac-img" src="{file_url(p)}" alt="" style="{style}">'
        else:
            brief = self.g("photo")
            inner = LEAF + (f'<span class="ac-photo-note">{esc(brief)}</span>' if brief else "")
        return f'<div class="{classes}">{inner}</div>'

    # --- layouts (markup copied from the canvas slides) ---------------------
    def hook(self):
        return ("ac-slide ac-on-dark",
                f'<div class="ac-fill">{self.photo("ac-fill", dark=True)}</div><div class="ac-scrim"></div>'
                f'<img class="ac-logo" src="{file_url(LOGO)}" alt="{esc(BRAND_NAME)} logo">'
                f'<div class="ac-hook">{self.eyebrow()}<h1 class="hook-title">{em(self.g("head"))}</h1>'
                f'<p class="body-lg">{esc(self.g("sub"))}</p></div>'
                f'<div class="ac-swipe button">Swipe ചെയ്യൂ {SWIPE}</div>')

    def side(self):
        tags = "".join(f'<span class="ac-tag">{esc(t)}</span>' for t in self.g("tags", []))
        b2 = f'<div class="ac-rule"></div><p class="body">{esc(self.g("b2"))}</p>' if self.g("b2") else ""
        return ("ac-slide ",
                self.top(narrow=True) +
                f'<div class="ac-side"><div class="ac-side-text">{self.eyebrow()}<h2 class="slide-title">{em(self.g("head"))}</h2>'
                f'<p class="body">{esc(self.g("b1"))}</p>{b2}<div class="ac-tags">{tags}</div></div>{self.photo("")}</div>')

    def bottom(self):
        co = self.g("callout")
        callout = f'<div class="ac-callout body"><strong>{esc(co[0])}</strong> {esc(co[1])}</div>' if co else ""
        return ("ac-slide ",
                self.top() +
                f'<div class="ac-bottom-text">{self.eyebrow()}<h2 class="slide-title">{em(self.g("head"))}</h2>'
                f'<p class="body">{esc(self.g("body"))}</p>{callout}</div>{self.photo("ac-bottom-photo")}')

    def list(self):
        lis = "".join(f'<li><span class="numeral">{esc(n)}</span><div><h3>{esc(h)}</h3><p>{esc(p)}</p></div></li>'
                      for n, h, p in self.g("items", []))
        return ("ac-slide ",
                self.photo("ac-band") +
                f'<div class="ac-list-wrap">{self.eyebrow()}<h2 class="slide-title">{em(self.g("head"))}</h2>'
                f'<ol class="ac-list">{lis}</ol></div>')

    def card(self):
        note = f'<div class="ac-note">{esc(self.g("note"))}</div>' if self.g("note") else ""
        latin = f'<p class="ac-latin">{esc(self.g("latin"))}</p>' if self.g("latin") else ""
        return ("ac-slide ",
                self.top() +
                f'<div class="ac-fill">{self.photo("ac-fill")}</div>'
                # soft light fade so the dark header reads over any photo (the canvases relied on photo choice)
                '<div style="position:absolute;left:0;right:0;top:0;height:220px;z-index:2;'
                'background:linear-gradient(rgba(244,247,241,.88),rgba(244,247,241,.55) 55%,rgba(244,247,241,0))"></div>'
                f'<div class="ac-card-float"><h2 class="card-title">{em(self.g("head"))}</h2>{latin}'
                f'<p class="body">{esc(self.g("body"))}</p>{note}</div>')

    def steps(self):
        lis = "".join(f'<li><span class="numeral">{k + 1:02d}</span><div><h3>{esc(h)}</h3><p>{esc(p)}</p></div></li>'
                      for k, (h, p) in enumerate(self.g("items", [])))
        return ("ac-slide ac-slide--dark",
                self.top() +
                f'<div class="ac-steps-wrap">{self.eyebrow()}<h2 class="slide-title">{em(self.g("head"))}</h2>'
                f'<ol class="ac-steps">{lis}</ol></div>{self.photo("ac-arch")}')

    def table(self):
        rows = ""
        for name, cells in self.g("rows", []):
            cs = "".join(f'<span class="label">{esc(k.upper())}</span><span class="v">{esc(v)}</span>' for k, v in cells)
            rows += f'<div class="ac-trow"><h3 class="card-title">{esc(name)}</h3><div class="ac-tcell">{cs}</div></div>'
        return ("ac-slide ac-slide--dark",
                self.top() +
                f'<div class="ac-tablehead">{self.eyebrow()}<h2 class="slide-title">{em(self.g("head"))}</h2></div>'
                f'<div class="ac-table">{rows}</div>')

    def compare(self):
        def col(kind, icon, label, text):
            ps = text if isinstance(text, (list, tuple)) else [text]
            body = "".join(f"<p>{esc(p)}</p>" for p in ps)
            return f'<div class="ac-col ac-col--{kind}"><span class="label ac-col-head">{icon} {label}</span>{body}</div>'
        return ("ac-slide ",
                self.photo("ac-strip") +
                f'<div class="ac-compare-wrap">{self.eyebrow()}<h2 class="slide-title">{em(self.g("head"))}</h2>'
                f'<div class="ac-compare">{col("myth", X_ICON, "Myth", self.g("myth"))}'
                f'{col("fact", TICK_ICON, "Fact", self.g("fact"))}</div></div>')

    def save(self):
        lis = "".join(f'<li>{CHECK}<span class="ml-body">{esc(c)}</span></li>' for c in self.g("checks", []))
        disclaim = DISCLAIM[self.c.get("disclaim", "skin")]
        return ("ac-slide ac-slide--mint",
                self.top() +
                f'<div class="ac-save-head">{self.eyebrow()}<h2 class="ml-headline">{em(self.g("head"))}</h2></div>'
                f'{self.photo("ac-save-photo")}<div class="ac-save-card"><ul class="ac-checks">{lis}</ul></div>'
                f'<div class="ac-save-cue button">{BOOKMARK} Save this for later</div><p class="ac-disclaim">{esc(disclaim)}</p>')

    def follow(self):
        return ("ac-slide ",
                f'<div class="ac-final"><img class="ac-logo-big" src="{file_url(LOGO)}" alt="{esc(BRAND_NAME)} logo">'
                '<h2 class="ml-headline">ഇനി ഈ Page വീണ്ടും കണ്ടെന്ന് വരില്ല.</h2><p class="ac-sub">Follow ചെയ്ത് വെച്ചോളൂ.</p>'
                '<span class="ac-pill button">Follow ചെയ്യൂ</span></div>'
                f'<div class="ac-final-sign"><div class="name">{esc(BRAND_NAME)}</div><span class="label tag">Skin. Hair. Ayurveda.</span></div>')

    def html(self):
        layout = self.g("layout")
        fn = getattr(self, layout, None) if layout in LAYOUTS else None
        if not fn:
            sys.exit(f"#{self.c['n']} slide {self.i}: unknown layout {layout!r}")
        root, body = fn()
        return page(f"{self.c['n']:02d} · {self.i:02d} {self.g('name')}", f'<div class="{root}">\n{body}\n</div>')


LAYOUTS = ["hook", "side", "bottom", "list", "card", "steps", "table", "compare", "save", "follow"]


def page(title, body, extra_css=""):
    return (f'<!doctype html>\n<html lang="ml"><head><meta charset="utf-8"><title>{esc(title)}</title>\n'
            f'<link rel="stylesheet" href="{FONTS.replace("&", "&amp;")}">\n'
            f'<link rel="stylesheet" href="{file_url(CSS)}">\n'
            f'<style>html,body{{margin:0;background:#f3f7ef}}{extra_css}</style></head>\n<body>\n{body}\n</body></html>\n')


def slugify(title):
    s = re.sub(r"[^a-z0-9]+", "-", title.lower().replace("'", "")).strip("-")
    return s


def shoot(html_path, png_path):
    cmd = [CHROME, "--headless=new", "--disable-gpu", "--hide-scrollbars", "--force-device-scale-factor=1",
           "--window-size=1080,1350", "--virtual-time-budget=10000", "--allow-file-access-from-files",
           f"--screenshot={png_path}", file_url(html_path)]
    for _ in range(4):  # headless Chrome occasionally exits 2 transiently
        if subprocess.run(cmd, stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL).returncode == 0 and os.path.exists(png_path):
            return
    sys.exit(f"Chrome failed on {html_path}")


def load(path):
    spec = importlib.util.spec_from_file_location("carousel_data", path)
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return mod.CAROUSELS


def render(car, out_root, build_root):
    slides = car["slides"]
    folder = os.path.join(out_root, f"{car['n']:02d}-{car.get('slug') or slugify(car['title'])}")
    build = os.path.join(build_root, f"{car['n']:02d}")
    os.makedirs(folder, exist_ok=True)
    os.makedirs(build, exist_ok=True)
    for old in os.listdir(folder):
        if old.endswith(".png") and " · " in old:
            os.remove(os.path.join(folder, old))
    missing = []
    for i, s in enumerate(slides, 1):
        sl = Slide(car, i, len(slides), s)
        if s.get("layout") not in ("table", "follow") and not sl.photo_path():
            missing.append(i)
        hp = os.path.join(build, f"{i:02d}.html")
        with open(hp, "w", encoding="utf-8") as f:
            f.write(sl.html())
        name = re.sub(r'[/:\\]', "-", s.get("name", s["layout"].title()))
        shoot(hp, os.path.join(folder, f"{car['n']:02d} · {i:02d} {name}.png"))
    if car.get("caption"):
        with open(os.path.join(folder, "caption.draft.md"), "w", encoding="utf-8") as f:
            f.write(car["caption"].strip() + "\n")
    print(f"#{car['n']:02d} {len(slides)} slides -> {os.path.relpath(folder, BRAND)}"
          + (f"   (placeholder photo on slide {', '.join(map(str, missing))})" if missing else ""))
    return folder


GALLERY = [  # (layout, image placement, data keys, sample slide)
    ("hook", "Background image: full bleed + green scrim, logo badge top-left, swipe cue",
     "eyebrow, head, sub", {"eyebrow": "Topic · Sub-topic", "head": "Curiosity *headline*?", "sub": "One supporting line.",
                            "photo": "Full-bleed mood photo"}),
    ("side", "Side image: text left, 420px photo panel right (rounded inner edge)",
     "eyebrow, head, b1, b2, tags", {"eyebrow": "Did you know?", "head": "What *is* it?", "b1": "First short paragraph.",
                                     "b2": "Second paragraph after the sand rule.", "tags": ["Tag", "Tag"], "photo": "Portrait close-up"}),
    ("bottom", "Bottom image: text on top, photo fills the bottom 38% (rounded top)",
     "eyebrow, head, body, callout=(bold, rest)", {"eyebrow": "Mistake", "head": "One *mistake*.", "body": "Why it matters, in one or two lines.",
                                                   "callout": ("Do this,", "not that."), "photo": "Wide landscape photo"}),
    ("list", "Top band: photo across the top 30% (rounded bottom) + numbered list",
     "eyebrow, head, items=[(num, title, line)]", {"eyebrow": "Causes", "head": "Three *reasons*.",
                                                   "items": [("01", "First", "Short line."), ("02", "Second", "Short line."), ("03", "Third", "Short line.")],
                                                   "photo": "Wide texture / ingredient flat-lay"}),
    ("card", "Image with content card: full-bleed photo, white card floating at the bottom",
     "head, latin, body, note", {"head": "Ingredient", "latin": "മലയാളം പേര് · English", "body": "Traditional use in one or two lines.",
                                 "note": "doctor-ന്റെ നിർദ്ദേശപ്രകാരം മാത്രം.", "photo": "Ingredient close-up, top half matters"}),
    ("steps", "Arch frame: dark slide, tall arch photo right, numbered steps left",
     "eyebrow, head, items=[(title, line)]", {"eyebrow": "Routine", "head": "*Step* by step.",
                                              "items": [("Step one", "Short line."), ("Step two", "Short line."), ("Step three", "Short line.")],
                                              "photo": "Tall portrait product shot"}),
    ("table", "No photo: dark slide, 3-row comparison table",
     "eyebrow, head, rows=[(name, [(label, value), (label, value)])]",
     {"eyebrow": "At a glance", "head": "*Which* one?", "rows": [("Dry", [("Try", "Value"), ("Skip", "Value")]),
                                                                ("Oily", [("Try", "Value"), ("Skip", "Value")]),
                                                                ("Sensitive", [("Try", "Value"), ("Skip", "Value")])]}),
    ("compare", "Top strip: photo across the top 26% + myth / fact columns",
     "eyebrow, head, myth, fact", {"eyebrow": "Myth vs fact", "head": "Is it *true*?", "myth": "The common belief.",
                                   "fact": "What is actually true, briefly.", "photo": "Wide strip photo"}),
    ("save", "Disc: circular photo top-right, mint ground, checklist card, disclaimer",
     "eyebrow, head, checks=[…]", {"eyebrow": "Your checklist", "head": "ഇനി ഈ കാര്യങ്ങൾ *മറക്കരുത്*.",
                                   "checks": ["One.", "Two.", "Three.", "Four.", "Five."], "photo": "Small round detail shot"}),
    ("follow", "Logo, FOMO line, follow pill (same on every carousel)", "—", {}),
]


def gallery(path):
    car = {"n": 0, "title": "Templates", "slides": []}
    cards = ""
    for i, (layout, place, keys, sample) in enumerate(GALLERY, 1):
        sl = Slide(car, i, len(GALLERY), dict(sample, layout=layout, name=layout))
        root, body = getattr(sl, layout)()
        cards += (f'<figure><div class="frame"><div class="{root}">{body}</div></div>'
                  f'<figcaption><b>{layout}</b><span>{esc(place)}</span><code>{esc(keys)}</code></figcaption></figure>')
    extra = ("body{padding:32px;font-family:'DM Sans',sans-serif;color:#234b35}h1{font:600 32px 'Playfair Display',serif;margin:0 0 6px}"
             ".grid{display:grid;grid-template-columns:repeat(auto-fill,432px);gap:28px}figure{margin:0}"
             ".frame{width:432px;height:540px;overflow:hidden;border-radius:12px;box-shadow:0 6px 20px rgba(35,75,53,.15)}"
             ".frame>.ac-slide{transform:scale(.4);transform-origin:0 0}figcaption{display:flex;flex-direction:column;gap:4px;margin-top:10px;font-size:14px}"
             "figcaption b{font-size:16px}code{font-size:12px;color:#477a50}")
    intro = ("<h1>Ayur Care slide templates</h1><p>Moved from the Claude Design canvases. Rendered by <code>render.py</code>; "
             "photo crops take <code>photo_pos</code> (object-position) and <code>photo_zoom</code>.</p>")
    with open(path, "w", encoding="utf-8") as f:
        f.write(page("Ayur Care templates", intro + f'<div class="grid">{cards}</div>', extra))
    print("wrote", path)


def main(argv):
    if "--gallery" in argv:
        return gallery(os.path.join(HERE, "templates.html"))
    args = [a for a in argv if not a.startswith("--")]
    out = os.path.join(BRAND, "carousels")
    if "--out" in argv:
        out = argv[argv.index("--out") + 1]
        args.remove(out)
    if not args:
        sys.exit(__doc__)
    cars = load(args[0])
    only = {int(a) for a in args[1:]}
    for c in cars:
        if not only or c["n"] in only:
            render(c, out, os.path.join(HERE, "build"))


if __name__ == "__main__":
    main(sys.argv[1:])
