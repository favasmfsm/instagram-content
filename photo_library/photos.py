#!/usr/bin/env python3
"""Shared photo library for every Instagram page in this repo.

All downloaded photos live in photo_library/images/<unsplash-id>.jpg, once, whichever page uses them.
catalog.csv is the record of every photo (who took it, what it shows, which posts use it);
catalog.xlsx and gallery.html are regenerated from it for browsing in Excel / a browser.

  python3 photos.py search "shop owner customer" [--n 30]   search Unsplash (or, once the hourly limit is hit,
                                                             the existing library); writes a numbered contact sheet
  python3 photos.py add 3 7 12 [--tags "retail,india"]       download picks from the last search into the library
  python3 photos.py find retail                              list library photos whose description/tags/query match
  python3 photos.py sync                                     rescan every page's posts, refresh "used in", rebuild xlsx + gallery

A post uses a library photo by its id:
  edtech_sales/<post>/photos.json        "file": "../../photo_library/images/<id>.jpg"
  sales_falcon/carousels/_build/content  "file": "<id>.jpg"
Run `sync` after changing posts so the catalog shows where each photo is used.
Unsplash needs UNSPLASH_ACCESS_KEY (demo keys allow 50 requests an hour; each search and each added photo is one).
When the limit is hit, `search` falls back to the library and `add` just names the library photo to use.
"""
import csv, datetime, glob, html, json, os, re, subprocess, sys, urllib.error, urllib.parse, urllib.request, zipfile

LIB = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(LIB)
IMAGES = os.path.join(LIB, "images")
CATALOG = os.path.join(LIB, "catalog.csv")
LAST_SEARCH = os.path.join(LIB, ".last-search.json")
CHROME = "/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"

COLUMNS = ["id", "file", "description", "tags", "search_query", "orientation", "width", "height",
           "photographer", "photographer_url", "unsplash_url", "downloaded_on",
           "used_count", "used_in", "published_in"]


# ---------- catalog ----------
def load():
    if not os.path.exists(CATALOG):
        return {}
    with open(CATALOG, newline="", encoding="utf-8") as f:
        return {r["id"]: r for r in csv.DictReader(f)}


def save(rows):
    ordered = sorted(rows.values(), key=lambda r: (r["downloaded_on"], r["id"]))
    with open(CATALOG, "w", newline="", encoding="utf-8") as f:
        w = csv.DictWriter(f, COLUMNS, extrasaction="ignore")
        w.writeheader()
        w.writerows(ordered)
    write_xlsx(ordered)
    write_gallery(ordered)


def size_of(path):
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", path], capture_output=True, text=True).stdout
    w = int(re.search(r"pixelWidth: (\d+)", out).group(1)); h = int(re.search(r"pixelHeight: (\d+)", out).group(1))
    return w, h, "portrait" if h > w * 1.05 else "landscape" if w > h * 1.05 else "square"


def desc_from_url(url):
    # unsplash.com/photos/<words-describing-it>-<id>
    slug = url.rstrip("/").split("/")[-1]
    return " ".join(slug.split("-")[:-1]) if "-" in slug else ""


def new_row(pid, name, profile, page, desc="", query="", tags="", when=None):
    w, h, ori = size_of(os.path.join(IMAGES, f"{pid}.jpg"))
    return {"id": pid, "file": f"images/{pid}.jpg", "description": desc or desc_from_url(page), "tags": tags,
            "search_query": query, "orientation": ori, "width": w, "height": h, "photographer": name,
            "photographer_url": profile, "unsplash_url": page,
            "downloaded_on": when or datetime.date.today().isoformat(), "used_count": 0, "used_in": "", "published_in": ""}


# ---------- usage scan ----------
def usages():
    """{photo id: [(account/post:slot, published?)]} across every page in the repo."""
    posted = json.load(open(os.path.join(ROOT, "posted.json")))
    use = {}
    def add(pid, account, post, slot):
        use.setdefault(pid, []).append((f"{account}/{post}:{slot}", post in posted.get(account, {})))
    for pj in sorted(glob.glob(os.path.join(ROOT, "edtech_sales", "*", "photos.json"))):
        post = os.path.basename(os.path.dirname(pj))
        for slot, p in json.load(open(pj)).items():
            add(p["id"], "edtechsalesmaster", post, slot)
    content = os.path.join(ROOT, "sales_falcon", "carousels", "_build", "content")
    seen = set()
    for cj in sorted(glob.glob(os.path.join(content, "*.json"))):
        c = json.load(open(cj)); seen.add(c["slug"])
        for slot, p in c.get("photos", {}).items():
            add(os.path.splitext(p["file"])[0], "thesalesfalcon", c["slug"], slot)
    # Sales Falcon 01-10 predate the content files; their photo-credits.md is the record.
    for cr in sorted(glob.glob(os.path.join(ROOT, "sales_falcon", "carousels", "*", "photo-credits.md"))):
        post = os.path.basename(os.path.dirname(cr))
        if post in seen:
            continue
        for slide, url in re.findall(r"- Slide (\d+): .*? — (https://unsplash\.com/photos/[^?\s]+)", open(cr).read()):
            add(url.rstrip("/")[-11:], "thesalesfalcon", post, f"slide{slide}")  # ids are the last 11 chars; they can contain "-"
    # Ayur Care: slide data in ayur_care/copy/carousels_NN_NN.py, photo_file "../photo_library/images/<id>.jpg"
    ayur = os.path.join(ROOT, "ayur_care")
    for cp in sorted(glob.glob(os.path.join(ayur, "copy", "carousels_*.py"))):
        for block in re.split(r'\n\s*\{\s*\n\s*"n": ', open(cp, encoding="utf-8").read())[1:]:
            n = int(re.match(r"\d+", block).group(0))
            folders = glob.glob(os.path.join(ayur, "carousels", f"{n:02d}-*"))
            post = os.path.basename(folders[0]) if folders else f"{n:02d}"
            for k, pid in enumerate(re.findall(r'photo_library/images/([\w-]+)\.jpg', block), 1):
                add(pid, "ayurcare", post, f"photo{k}")
    return use


def sync(rows):
    use = usages()
    for pid, r in rows.items():
        u = use.get(pid, [])
        r["used_count"] = len(u)
        r["used_in"] = "; ".join(x for x, _ in u)
        r["published_in"] = "; ".join(x.split(":")[0] for x, pub in u if pub)
    missing = sorted(set(use) - set(rows))
    save(rows)
    print(f"{len(rows)} photos in the library, {sum(1 for r in rows.values() if int(r['used_count']))} in use")
    if missing:
        print("used by posts but not in the library:", ", ".join(missing))


# ---------- Unsplash ----------
def api(url):
    key = os.environ.get("UNSPLASH_ACCESS_KEY") or sys.exit("Set UNSPLASH_ACCESS_KEY first.")
    req = urllib.request.Request(url, headers={"Authorization": f"Client-ID {key}", "Accept-Version": "v1"})
    with urllib.request.urlopen(req) as r:
        print("Unsplash requests left this hour:", r.headers.get("X-Ratelimit-Remaining"))
        return json.load(r)


def library_matches(query, n=30):
    """Library photos ranked by how many query words they match, least-used first on ties."""
    words = [w for w in re.findall(r"\w+", query.lower()) if len(w) > 2]
    scored = []
    for r in load().values():
        text = " ".join([r["description"], r["tags"], r["search_query"]]).lower()
        scored.append((sum(w in text for w in words), -int(r["used_count"] or 0), r))
    scored.sort(key=lambda t: (t[0], t[1]), reverse=True)
    if scored and scored[0][0] == 0:
        print("Nothing in the library matches those words; showing the least-used photos instead.")
    return [{"id": r["id"], "thumb": f"images/{r['id']}.jpg", "desc": r["description"], "name": r["photographer"],
             "library": True} for _, _, r in scored[:n]]


def search(query, n=30):
    """Unsplash first. If the hourly limit is used up (or there is no key), fall back to the library."""
    have = load()
    try:
        res = api("https://api.unsplash.com/search/photos?" + urllib.parse.urlencode(
            {"query": query, "per_page": n, "orientation": "portrait", "content_filter": "high"}))
        results = [{"id": p["id"], "thumb": p["urls"]["small"], "regular": p["urls"]["regular"],
                    "desc": p.get("alt_description") or "", "name": p["user"]["name"], "profile": p["user"]["links"]["html"],
                    "page": p["links"]["html"], "download_location": p["links"]["download_location"]} for p in res["results"]]
        source = "unsplash"
    except (SystemExit, urllib.error.HTTPError, urllib.error.URLError) as e:
        why = "no UNSPLASH_ACCESS_KEY" if isinstance(e, SystemExit) else \
            "hourly limit reached" if getattr(e, "code", None) in (403, 429) else f"Unsplash unavailable ({e})"
        print(f"Unsplash: {why}. Searching the existing library instead.")
        results, source = library_matches(query, n), "library"
    json.dump({"query": query, "source": source, "results": results}, open(LAST_SEARCH, "w"), indent=1)
    cells = "".join(
        f'<div style="position:relative;display:inline-block;margin:3px"><img src="{r["thumb"]}" style="width:200px;height:250px;object-fit:cover">'
        f'<b style="position:absolute;left:4px;top:4px;background:#000;color:#fff;font:20px sans-serif;padding:2px 6px">{i}</b>'
        + (f'<b style="position:absolute;left:4px;bottom:4px;background:#C6A66B;font:14px sans-serif;padding:2px 6px">IN LIBRARY · used {have[r["id"]]["used_count"]}×</b>' if r["id"] in have else "")
        + "</div>" for i, r in enumerate(results, 1))
    sheet = os.path.join(LIB, ".last-search.html")
    open(sheet, "w").write(f'<body style="margin:0;width:1236px;background:#888">{cells}</body>')
    png = sheet.replace(".html", ".png")
    subprocess.run([CHROME, "--headless=new", "--hide-scrollbars", "--virtual-time-budget=15000",
                    f"--user-data-dir={os.path.join(LIB, '.chrome')}", "--window-size=1236,1290",
                    f"--screenshot={png}", f"file://{sheet}"], stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    for i, r in enumerate(results, 1):
        print(f"{i:>3}  {r['id']}  {r['desc'][:70]}{'  [in library]' if r['id'] in have else ''}")
    print("contact sheet:", png)


def add(picks, tags=""):
    last = json.load(open(LAST_SEARCH))
    rows = load()
    if last.get("source") == "library":  # fallback search: nothing to download
        for i in picks:
            print(f"{i}: use library photo {last['results'][i - 1]['id']}")
        return
    key = os.environ.get("UNSPLASH_ACCESS_KEY") or sys.exit("Set UNSPLASH_ACCESS_KEY first.")
    os.makedirs(IMAGES, exist_ok=True)
    for i in picks:
        r = last["results"][i - 1]
        if r["id"] in rows:
            print(f"{i}: {r['id']} already in the library"); continue
        # register the download with Unsplash (API guideline), then fetch the image itself
        urllib.request.urlopen(urllib.request.Request(r["download_location"], headers={"Authorization": f"Client-ID {key}"})).read()
        img = urllib.request.urlopen(urllib.request.Request(r["regular"].replace("w=1080", "w=1400"),
                                                            headers={"User-Agent": "photo-library"})).read()
        open(os.path.join(IMAGES, f"{r['id']}.jpg"), "wb").write(img)
        rows[r["id"]] = new_row(r["id"], r["name"], r["profile"], r["page"], r["desc"], last["query"], tags)
        print(f"{i}: added {r['id']} ({r['name']})")
    sync(rows)


def find(word):
    w = word.lower()
    for r in load().values():
        if w in " ".join([r["description"], r["tags"], r["search_query"], r["used_in"]]).lower():
            print(f"{r['id']}  {r['orientation']:<9} used {r['used_count']}×  {r['description'][:60]}  [{r['tags']}]")


# ---------- views ----------
def write_gallery(rows):
    cards = "".join(
        f'<figure><img loading="lazy" src="images/{html.escape(r["id"])}.jpg"><figcaption><b>{html.escape(r["id"])}</b>'
        f'<span>{html.escape(r["description"])}</span><small>{html.escape(r["photographer"])} · used {r["used_count"]}×'
        f'{" · " + html.escape(r["used_in"]) if r["used_in"] else ""}</small></figcaption></figure>' for r in rows)
    open(os.path.join(LIB, "gallery.html"), "w").write(f"""<!doctype html><meta charset="utf-8"><title>Photo library</title>
<style>body{{font:14px system-ui;margin:24px;background:#f4f2ee}}input{{font:16px system-ui;padding:8px 12px;width:360px;margin-bottom:16px}}
main{{display:grid;grid-template-columns:repeat(auto-fill,minmax(200px,1fr));gap:14px}}figure{{margin:0;background:#fff;border-radius:10px;overflow:hidden}}
img{{width:100%;aspect-ratio:4/5;object-fit:cover;display:block}}figcaption{{padding:8px 10px;display:grid;gap:4px}}small{{color:#777}}</style>
<h1>Photo library · {len(rows)} photos</h1><input placeholder="Filter: description, id, post…" oninput="for(const f of document.querySelectorAll('figure'))f.hidden=!f.textContent.toLowerCase().includes(this.value.toLowerCase())">
<main>{cards}</main>""")


def write_xlsx(rows):
    """Minimal .xlsx (no third-party packages): bold frozen header, filters, column widths, linked URLs."""
    esc = lambda v: html.escape(str(v), quote=True)
    col = lambda i: chr(65 + i)
    widths = {"id": 14, "file": 22, "description": 48, "tags": 20, "search_query": 26, "orientation": 11, "width": 8,
              "height": 8, "photographer": 22, "photographer_url": 30, "unsplash_url": 40, "downloaded_on": 13,
              "used_count": 10, "used_in": 60, "published_in": 50}
    links, out = [], []
    for ri, r in enumerate([dict(zip(COLUMNS, COLUMNS))] + list(rows), 1):
        cells = []
        for ci, c in enumerate(COLUMNS):
            v, ref = r[c], f"{col(ci)}{ri}"
            if ri > 1 and c in ("width", "height", "used_count") and str(v).isdigit():
                cells.append(f'<c r="{ref}"><v>{v}</v></c>')
            else:
                style = ' s="1"' if ri == 1 else ""
                cells.append(f'<c r="{ref}" t="inlineStr"{style}><is><t>{esc(v)}</t></is></c>')
            if ri > 1 and c in ("unsplash_url", "photographer_url") and v:
                links.append((ref, v))
        out.append(f'<row r="{ri}">{"".join(cells)}</row>')
    last = f"{col(len(COLUMNS) - 1)}{len(rows) + 1}"
    sheet = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
             '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships">'
             '<sheetViews><sheetView workbookViewId="0"><pane ySplit="1" topLeftCell="A2" activePane="bottomLeft" state="frozen"/></sheetView></sheetViews>'
             '<cols>' + "".join(f'<col min="{i+1}" max="{i+1}" width="{widths[c]}" customWidth="1"/>' for i, c in enumerate(COLUMNS)) + '</cols>'
             f'<sheetData>{"".join(out)}</sheetData><autoFilter ref="A1:{last}"/>'
             + ('<hyperlinks>' + "".join(f'<hyperlink ref="{ref}" r:id="rId{k}"/>' for k, (ref, _) in enumerate(links, 1)) + '</hyperlinks>' if links else '')
             + '</worksheet>')
    sheet_rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                  + "".join(f'<Relationship Id="rId{k}" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/hyperlink" Target="{esc(u)}" TargetMode="External"/>'
                            for k, (_, u) in enumerate(links, 1)) + '</Relationships>')
    files = {
        "[Content_Types].xml": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/><Override PartName="/xl/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.styles+xml"/></Types>',
        "_rels/.rels": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="xl/workbook.xml"/></Relationships>',
        "xl/workbook.xml": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships"><sheets><sheet name="Photos" sheetId="1" r:id="rId1"/></sheets><definedNames><definedName name="_xlnm._FilterDatabase" localSheetId="0" hidden="1">Photos!$A$1:$' + col(len(COLUMNS) - 1) + '$' + str(len(rows) + 1) + '</definedName></definedNames></workbook>',
        "xl/_rels/workbook.xml.rels": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships"><Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/worksheet" Target="worksheets/sheet1.xml"/><Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/></Relationships>',
        "xl/styles.xml": '<?xml version="1.0" encoding="UTF-8" standalone="yes"?><styleSheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><fonts count="2"><font><sz val="11"/><name val="Calibri"/></font><font><b/><sz val="11"/><name val="Calibri"/></font></fonts><fills count="3"><fill><patternFill patternType="none"/></fill><fill><patternFill patternType="gray125"/></fill><fill><patternFill patternType="solid"><fgColor rgb="FFE8E1D1"/></patternFill></fill></fills><borders count="1"><border/></borders><cellStyleXfs count="1"><xf/></cellStyleXfs><cellXfs count="2"><xf/><xf fontId="1" fillId="2" applyFont="1" applyFill="1"/></cellXfs></styleSheet>',
        "xl/worksheets/sheet1.xml": sheet,
    }
    if links:
        files["xl/worksheets/_rels/sheet1.xml.rels"] = sheet_rels
    with zipfile.ZipFile(os.path.join(LIB, "catalog.xlsx"), "w", zipfile.ZIP_DEFLATED) as z:
        for name, data in files.items():
            z.writestr(name, data)


if __name__ == "__main__":
    a = sys.argv[1:]
    if not a or a[0] in ("-h", "--help"):
        print(__doc__)
    elif a[0] == "search":
        n = int(a[a.index("--n") + 1]) if "--n" in a else 30
        search(a[1], n)
    elif a[0] == "add":
        tags = a[a.index("--tags") + 1] if "--tags" in a else ""
        add([int(x) for x in a[1:] if x.isdigit()], tags)
    elif a[0] == "find":
        find(a[1])
    elif a[0] == "sync":
        sync(load())
    else:
        sys.exit(__doc__)
