#!/usr/bin/env python3
"""Batch photo picking for Ayur Care carousels, on top of the shared photo_library.

  python3 photo_batch.py search queries.json      run every query not searched yet (stops at the hourly limit)
  python3 photo_batch.py sheet 31                 contact sheet for #31: one row per slide, numbered thumbs
  python3 photo_batch.py add picks.json           download picks into ../../photo_library (CDN, free); queues download pings
  python3 photo_batch.py ping                     send queued Unsplash download pings (run again after the hourly reset)

queries.json: {"31-01": {"q": "oil lamp diya", "orientation": "portrait"}, "32-07": {"same": "32-03"}, ...}
picks.json:   {"31-01": 4, "32-07": "32-03:19", ...}   (thumb number; "<slot>:<n>" from another row; "lib:<id>" for a library photo)
Results are cached in _system/photo-search/<slot>.json, so re-running never repeats a search.
"""
import html, json, os, subprocess, sys, urllib.error, urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
ROOT = os.path.dirname(os.path.dirname(HERE))
sys.path.insert(0, os.path.join(ROOT, "photo_library"))
import photos  # noqa: E402  (shared library: load, save, new_row, sync, api, IMAGES, CHROME)

CACHE = os.path.join(HERE, "photo-search")


def cached(slot):
    p = os.path.join(CACHE, f"{slot}.json")
    return json.load(open(p)) if os.path.exists(p) else None


def search(qfile):
    os.makedirs(CACHE, exist_ok=True)
    plan = json.load(open(qfile))
    for slot, spec in plan.items():
        if "same" in spec or cached(slot):
            continue
        params = {"query": spec["q"], "per_page": spec.get("n", 12), "content_filter": "high"}
        if spec.get("orientation"):
            params["orientation"] = spec["orientation"]
        try:
            res = photos.api("https://api.unsplash.com/search/photos?" + urllib.parse.urlencode(params))
        except urllib.error.HTTPError as e:
            if e.code in (403, 429):
                print(f"hourly limit reached at {slot}; run again later"); return
            raise
        results = [{"id": p["id"], "thumb": p["urls"]["small"], "regular": p["urls"]["regular"],
                    "desc": p.get("alt_description") or "", "name": p["user"]["name"], "profile": p["user"]["links"]["html"],
                    "page": p["links"]["html"], "download_location": p["links"]["download_location"]} for p in res["results"]]
        json.dump({"query": spec["q"], "results": results}, open(os.path.join(CACHE, f"{slot}.json"), "w"), indent=1)
        print(f"{slot}: {len(results)} results for {spec['q']!r}")


def sheet(n, qfile=None):
    plan = json.load(open(qfile)) if qfile else {}
    rows = ""
    for f in sorted(os.listdir(CACHE)):
        slot = f[:-5]
        if not slot.startswith(f"{n}-"):
            continue
        d = json.load(open(os.path.join(CACHE, f)))
        cells = "".join(f'<div class=c><img src="{html.escape(r["thumb"])}"><b>{i}</b></div>' for i, r in enumerate(d["results"], 1))
        rows += f'<div class=r><div class=l>{slot}<br><small>{html.escape(d["query"])}</small></div>{cells}</div>'
    page = ("<style>body{margin:0;background:#333;font:14px sans-serif;color:#fff}.r{display:flex;flex-wrap:wrap;gap:4px;margin:4px 4px 10px;padding-left:124px;position:relative}"
            ".l{position:absolute;left:0;top:0;width:120px}.c{position:relative}.c img{width:158px;height:180px;object-fit:cover;display:block}"
            ".c b{position:absolute;left:3px;top:3px;background:#000;padding:1px 5px}</style>" + rows)
    out = os.path.join(CACHE, f"sheet-{n}.html")
    open(out, "w").write(page)
    png = out.replace(".html", ".png")
    subprocess.run([photos.CHROME, "--headless=new", "--hide-scrollbars", "--virtual-time-budget=20000",
                    "--window-size=1780,2600", f"--screenshot={png}", f"file://{out}"],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL)
    print(png)


def add(pfile):
    """Download picks from the CDN (free) and queue Unsplash's download-tracking pings (rate-limited) for `ping`."""
    picks = json.load(open(pfile))
    rows = photos.load()
    pend_p = os.path.join(CACHE, "pending-pings.json")
    pending = json.load(open(pend_p)) if os.path.exists(pend_p) else []
    out = {}
    for slot, pick in picks.items():
        if isinstance(pick, str) and pick.startswith("lib:"):
            out[slot] = pick[4:]; continue
        src, num = (pick.split(":") if isinstance(pick, str) else (slot, pick))
        d = cached(src) or sys.exit(f"{slot}: no cached search {src}")
        r = d["results"][int(num) - 1]
        if r["id"] not in rows:
            img = urllib.request.urlopen(urllib.request.Request(r["regular"].replace("w=1080", "w=1400"),
                                                                headers={"User-Agent": "photo-library"})).read()
            open(os.path.join(photos.IMAGES, f"{r['id']}.jpg"), "wb").write(img)
            rows[r["id"]] = photos.new_row(r["id"], r["name"], r["profile"], r["page"], r["desc"], d["query"], "ayurcare")
            pending.append(r["download_location"])
            print(f"{slot}: added {r['id']} ({r['name']})")
        out[slot] = r["id"]
    photos.save(rows)
    json.dump(sorted(set(pending)), open(pend_p, "w"), indent=1)
    prev_p = os.path.join(CACHE, "picked.json")
    prev = json.load(open(prev_p)) if os.path.exists(prev_p) else {}
    prev.update(out)
    json.dump(prev, open(prev_p, "w"), indent=1, sort_keys=True)
    print(f"{len(out)} picks recorded in photo-search/picked.json; {len(set(pending))} download pings queued")


def ping(_=None):
    """Send queued Unsplash download-tracking pings until the hourly limit."""
    pend_p = os.path.join(CACHE, "pending-pings.json")
    pending = json.load(open(pend_p)) if os.path.exists(pend_p) else []
    key = os.environ.get("UNSPLASH_ACCESS_KEY") or sys.exit("Set UNSPLASH_ACCESS_KEY first.")
    while pending:
        try:
            urllib.request.urlopen(urllib.request.Request(pending[0], headers={"Authorization": f"Client-ID {key}"})).read()
        except urllib.error.HTTPError as e:
            if e.code in (403, 429):
                break
            raise
        pending.pop(0)
    json.dump(pending, open(pend_p, "w"), indent=1)
    print(f"{len(pending)} pings still queued")


if __name__ == "__main__":
    cmd, arg = sys.argv[1], (sys.argv[2] if len(sys.argv) > 2 else None)
    {"search": search, "add": add, "ping": ping}.get(cmd, lambda a: sheet(a, sys.argv[3] if len(sys.argv) > 3 else None))(arg)
