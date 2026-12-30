"""Post carousels and reels to Instagram through the Graph API, for every brand in this repo.

A brand is any top-level folder with a brand.json (see CLAUDE.md). The poster is shared;
each brand only describes where its finished posts live.

Carousel slides are converted to JPEG (Instagram's only supported image format) into
public/<account>/<post>/, pushed to the public GitHub repo, and handed to Instagram as
raw.githubusercontent.com URLs. Reels go the same way (public/<account>/reel-<name>/reel.mp4),
falling back to a direct (resumable) upload if Instagram refuses the URL.

Usage:
  python3 post.py list                                   # every post per brand and whether it's posted
  python3 post.py next <account> [--reel]                # dry run: what would post next
  python3 post.py next <account> [--reel] --live         # actually post it
  python3 post.py post <account> <name> [--reel] --live  # one specific post (folder, or reel file stem)
  python3 post.py daily [--live]                         # every brand, every format marked "daily":
                                                         #   posts the next one unless that format posted <20h ago
  python3 post.py daily --extra [--live]                 # second run of the day: only formats with "per_day": 2
                                                         #   (they then need a gap of only 6h)

Accounts (ig_id + token) are the keys in accounts.json, or the ACCOUNTS_JSON env var on GitHub Actions.
A brand with no token yet is skipped. Nothing is published without --live.
"""
import csv
import io
import json
import os
import shutil
import subprocess
import sys
import time
import urllib.error
import urllib.parse
import urllib.request
from datetime import datetime, timezone
from pathlib import Path

ROOT = Path(__file__).resolve().parent
RAW_BASE = "https://raw.githubusercontent.com/favasmfsm/instagram-content/main"
POSTED_FILE = ROOT / "posted.json"
DAILY_GAP_HOURS = 20       # formats posting once a day
MULTI_GAP_HOURS = 6        # formats with "per_day": 2 (morning + evening run)


# ---------- brands ----------

def load_brands():
    """account -> brand config, from every <folder>/brand.json."""
    brands = {}
    for f in sorted(ROOT.glob("*/brand.json")):
        b = json.loads(f.read_text())
        b["root"] = f.parent
        brands[b["account"]] = b
    return brands


BRANDS = load_brands()


def brand(account):
    if account not in BRANDS:
        sys.exit(f"Unknown account '{account}'. Choose from: {', '.join(BRANDS)}")
    return BRANDS[account]


def posted_key(fmt, name):
    # Carousels keep their bare folder name (as posted.json always had); other formats are prefixed.
    return name if fmt == "carousel" else f"{fmt}:{name}"


def items(account, fmt):
    """Every post of this format for the brand, ready or not, in posting order."""
    b = brand(account)
    cfg = b["formats"].get(fmt)
    if not cfg:
        return []
    base = (b["root"] / cfg["dir"]).resolve()
    out = []
    if fmt == "carousel":
        for d in sorted(base.iterdir()):
            if not d.is_dir() or not d.name[:1].isdigit():
                continue
            slides = sorted(d.glob(cfg["slides"]))
            if not slides:
                continue
            cap = d / cfg["caption"]
            out.append({"fmt": fmt, "name": d.name, "dir": d, "slides": slides,
                        "caption": cap.read_text().strip() if cap.exists() else None})
    elif fmt == "reel":
        carousels = {c["name"].split("-")[0]: c for c in items(account, "carousel")}
        for v in sorted(base.glob(cfg["files"])):
            cap = v.parent / cfg["caption"].format(stem=v.stem)
            text = cap.read_text().strip() if cap.exists() else None
            if text is None and cfg.get("caption_fallback") == "carousel":
                num = "".join(ch for ch in v.stem if ch.isdigit())
                c = carousels.get(num)
                text = c["caption"] if c else None
            out.append({"fmt": fmt, "name": v.stem, "video": v, "caption": text})
    return out


def find(account, fmt, name):
    for it in items(account, fmt):
        if it["name"] == name:
            return it
    sys.exit(f"No {fmt} '{name}' for {account}. Run: python3 post.py list")


def problems(it):
    p = []
    if not it["caption"]:
        p.append("no caption")
    else:
        if len(it["caption"]) > 2200:
            p.append(f"caption is {len(it['caption'])} characters (max 2200)")
        if it["caption"].count("#") > 30:
            p.append(f"{it['caption'].count('#')} hashtags (max 30)")
    if it["fmt"] == "carousel" and not 2 <= len(it["slides"]) <= 10:
        p.append(f"{len(it['slides'])} slides (Instagram needs 2-10)")
    if it["fmt"] == "reel" and it["video"].stat().st_size > 300 * 1024 * 1024:
        p.append("video over 300 MB")
    return p


def load_posted():
    return json.loads(POSTED_FILE.read_text()) if POSTED_FILE.exists() else {}


def hours_since_last_post(account, fmt):
    times = []
    for key, v in load_posted().get(account, {}).items():
        is_fmt = (":" not in key) if fmt == "carousel" else key.startswith(f"{fmt}:")
        if is_fmt and v.get("at"):  # manual imports have no time
            times.append(datetime.strptime(v["at"], "%Y-%m-%dT%H:%M:%S%z"))
    if not times:
        return None
    return (datetime.now(timezone.utc) - max(times)).total_seconds() / 3600


# ---------- images ----------

def to_jpegs(account, it):
    out_dir = ROOT / "public" / account / it["name"]
    out_dir.mkdir(parents=True, exist_ok=True)
    jpgs = []
    for i, png in enumerate(it["slides"], 1):
        jpg = out_dir / f"{i:02d}.jpg"
        if not jpg.exists():
            try:
                from PIL import Image
                Image.open(png).convert("RGB").save(jpg, "JPEG", quality=92)
            except ImportError:  # macOS without Pillow
                subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "92",
                                str(png), "--out", str(jpg)], check=True, capture_output=True)
        jpgs.append(jpg)
    return jpgs


def git_push(paths, message):
    rel = [str(p.relative_to(ROOT)) for p in paths]
    subprocess.run(["git", "add", "--", *rel], cwd=ROOT, check=True)
    staged = subprocess.run(["git", "diff", "--cached", "--quiet", "--", *rel], cwd=ROOT)
    if staged.returncode != 0:
        subprocess.run(["git", "commit", "-q", "-m", message, "--", *rel], cwd=ROOT, check=True)
    subprocess.run(["git", "pull", "-q", "--rebase", "--autostash"], cwd=ROOT, check=True)
    subprocess.run(["git", "push", "-q"], cwd=ROOT, check=True)


def load_accounts():
    # On GitHub Actions the file comes from the ACCOUNTS_JSON secret.
    env = os.environ.get("ACCOUNTS_JSON")
    if env:
        return json.loads(env)
    f = ROOT / "accounts.json"
    return json.loads(f.read_text()) if f.exists() else {}


def credentials(account):
    acc = load_accounts().get(account) or {}
    token = acc.get("token", "")
    if not token or token == "PASTE_TOKEN_HERE":
        return None, None
    return token, acc["ig_id"]


def url_for(path):
    return f"{RAW_BASE}/{urllib.parse.quote(str(path.relative_to(ROOT)))}"


def wait_public(urls, timeout=120):
    deadline = time.time() + timeout
    for u in urls:
        while True:
            try:
                with urllib.request.urlopen(urllib.request.Request(u, method="HEAD")) as r:
                    if r.status == 200:
                        break
            except urllib.error.HTTPError:
                pass
            if time.time() > deadline:
                sys.exit(f"Image never became public: {u}")
            time.sleep(3)


# ---------- Graph API ----------

def api_base(token):
    # Instagram Login tokens (IG...) use graph.instagram.com; Facebook Login / system user tokens (EAA...) use graph.facebook.com.
    host = "graph.instagram.com" if token.startswith("IG") else "graph.facebook.com"
    return f"https://{host}/v27.0"


class APIError(Exception):
    pass


# Graph API throttling codes: 4 = app limit, 17 = user limit, 32 = page limit, 613 = rate limit.
RATE_LIMIT_CODES = {4, 17, 32, 613}
RATE_LIMIT_WAITS = [60, 120, 240]  # seconds between retries when throttled
# Meta's temporary failures: 1 = "unknown error", 2 = "unexpected error / service unavailable".
# Responses can also flag themselves with is_transient. These clear up on their own, so retry.
TRANSIENT_CODES = {1, 2}
TRANSIENT_WAITS = [20, 60, 120]


def call(token, method, path, retry=True, **params):
    """retry=False is for calls where a repeat could double-post (media_publish); publish() handles those."""
    params["access_token"] = token
    data = urllib.parse.urlencode(params).encode()
    url = f"{api_base(token)}/{path}"
    rate_waits = list(RATE_LIMIT_WAITS) if retry else []
    transient_waits = list(TRANSIENT_WAITS) if retry else []
    while True:
        if method == "GET":
            req = urllib.request.Request(f"{url}?{data.decode()}")
        else:
            req = urllib.request.Request(url, data=data, method="POST")
        try:
            with urllib.request.urlopen(req) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            body = e.read() or b"{}"
            try:
                err = json.loads(body).get("error", {})
            except ValueError:  # e.g. an HTML 5xx page
                err = {"message": f"HTTP {e.code}", "is_transient": e.code >= 500}
            # Meta's message can be as vague as "Fatal"; the codes and trace id say (and let Meta look up) what failed.
            detail = [f"{k} {err[k]}" for k in ("code", "error_subcode", "fbtrace_id") if err.get(k) is not None]
            detail += [str(err[k]) for k in ("error_user_title", "error_user_msg") if err.get(k)]
            msg = f"Instagram API error on {path}: {err.get('message', e)}" + (f" ({'; '.join(detail)})" if detail else "")
            if err.get("code") in RATE_LIMIT_CODES:
                waits = rate_waits
            elif err.get("code") in TRANSIENT_CODES or err.get("is_transient"):
                waits = transient_waits
            else:
                waits = []
            if waits:
                w = waits.pop(0)
                print(f"  {msg} - waiting {w}s and retrying")
                time.sleep(w)
                continue
            raise APIError(msg)
        except urllib.error.URLError as e:  # network blip before Instagram answered
            if transient_waits:
                w = transient_waits.pop(0)
                print(f"  Network error on {path}: {e.reason} - waiting {w}s and retrying")
                time.sleep(w)
                continue
            raise APIError(f"Network error on {path}: {e.reason}")


def wait_ready(token, container_id, timeout=300):
    # Poll gently: every status check counts against the app's hourly call limit.
    deadline = time.time() + timeout
    delay = 3
    while time.time() < deadline:
        time.sleep(delay)
        status = call(token, "GET", container_id, fields="status_code").get("status_code")
        if status == "FINISHED":
            return
        if status in ("ERROR", "EXPIRED"):
            raise APIError(f"Container {container_id} failed with status {status}")
        delay = min(delay * 2, 30)
    raise APIError(f"Container {container_id} not ready after {timeout}s")


def upload_video(token, container_id, video):
    """Resumable upload of a local video into a REELS container."""
    data = video.read_bytes()
    req = urllib.request.Request(
        f"https://rupload.facebook.com/ig-api-upload/v27.0/{container_id}", data=data, method="POST",
        headers={"Authorization": f"OAuth {token}", "offset": "0", "file_size": str(len(data))})
    try:
        with urllib.request.urlopen(req, timeout=600) as r:
            res = json.load(r)
    except urllib.error.HTTPError as e:
        raise APIError(f"Video upload failed: {e.read().decode(errors='replace')[:300]}")
    if not res.get("success", True):
        raise APIError(f"Video upload failed: {res}")


def find_published(token, ig_id, caption, since):
    """Return the post with this caption published at/after `since`, if Instagram made it live."""
    data = call(token, "GET", f"{ig_id}/media", fields="id,permalink,timestamp,caption", limit=5)
    for m in data.get("data", []):
        at = datetime.strptime(m["timestamp"], "%Y-%m-%dT%H:%M:%S%z")
        if at >= since and (m.get("caption") or "").strip() == caption.strip():
            return m
    return None


TOKEN_WARN_DAYS = 14


def token_days_left(token):
    """Days until this token expires, or None if it never expires (system user / page tokens)."""
    d = call(token, "GET", "debug_token", input_token=token).get("data", {})
    exp = d.get("expires_at") or 0
    if not exp:
        return None
    return (exp - time.time()) / 86400


def quota(token, ig_id):
    data = call(token, "GET", f"{ig_id}/content_publishing_limit", fields="quota_usage,config")
    row = (data.get("data") or [{}])[0]
    return row.get("quota_usage"), (row.get("config") or {}).get("quota_total")


def publish(token, ig_id, container, caption):
    # media_publish must not be blindly retried: Instagram sometimes publishes the post
    # and still returns an error, so a retry would post it twice. Check first.
    started = datetime.now(timezone.utc).replace(microsecond=0)
    try:
        media_id = call(token, "POST", f"{ig_id}/media_publish", retry=False, creation_id=container)["id"]
        link = call(token, "GET", media_id, fields="permalink").get("permalink")
        return media_id, link, datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S%z")
    except APIError as e:
        print(f"  {e} - checking whether it went live anyway...")
        m = None
        for w in [30] + RATE_LIMIT_WAITS:
            time.sleep(w)
            try:
                m = find_published(token, ig_id, caption, started.replace(second=0))
                if m:
                    break
                status = call(token, "GET", container, fields="status_code").get("status_code")
            except APIError as e2:
                print(f"  {e2}")
                continue
            if status == "FINISHED":  # still unpublished and publishable: try once more
                print("  Not live yet; publishing again...")
                try:
                    media_id = call(token, "POST", f"{ig_id}/media_publish", retry=False,
                                    creation_id=container)["id"]
                    m = {"id": media_id,
                         "permalink": call(token, "GET", media_id, fields="permalink").get("permalink"),
                         "timestamp": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%S%z")}
                    break
                except APIError as e3:
                    print(f"  {e3}")
        if not m:
            raise APIError(f"Publish failed and the post is not live: {e}")
        return m["id"], m["permalink"], m["timestamp"]


# ---------- commands ----------

def cmd_list():
    posted = load_posted()
    for account, b in BRANDS.items():
        has_token = credentials(account)[0] is not None
        print(f"\n{b['name']} ({account}){'' if has_token else '  [no token yet]'}")
        for fmt in b["formats"]:
            for it in items(account, fmt):
                done = posted.get(account, {}).get(posted_key(fmt, it["name"]))
                mark = ("posted " + (done["at"] or "")[:10] if done.get("at") else "posted (manual)") if done else "-"
                size = f"{len(it['slides']):>2} slides" if fmt == "carousel" else "    reel "
                warn = "" if done else "; ".join(problems(it))
                print(f"  {it['name']:<48} {size}  {mark}" + (f"  !! {warn}" if warn else ""))


def cmd_post(account, fmt, name, live):
    b = brand(account)
    token, ig_id = credentials(account)
    if not token:
        sys.exit(f"No token for {account} in accounts.json / ACCOUNTS_JSON.")
    it = find(account, fmt, name)
    posted = load_posted()
    key = posted_key(fmt, it["name"])

    what = f"{len(it['slides'])} slides" if fmt == "carousel" else f"reel {it['video'].stat().st_size // 1024 // 1024} MB"
    print(f"{account} <- {fmt} {it['name']}  ({what}, {len(it['caption'] or '')} caption chars)")
    if key in posted.get(account, {}):
        sys.exit("Already posted. Remove it from posted.json to post again.")
    bad = problems(it)
    if bad:
        sys.exit("Can't post: " + "; ".join(bad))
    try:
        used, total = quota(token, ig_id)
        print(f"Publishing quota: {used}/{total} used in the last 24h")
    except APIError as e:  # only informational; don't let it block the post
        print(f"  Couldn't read publishing quota ({e}); posting anyway")
        used = total = None
    if used is not None and total is not None and used >= total:
        sys.exit("Daily publishing limit reached; try again later.")

    if not live:
        print("\nCaption preview:\n" + "\n".join("  | " + l for l in it["caption"].splitlines()[:6]))
        print("\nDry run only. Add --live to publish.")
        return

    if fmt == "carousel":
        jpgs = to_jpegs(account, it)
        print(f"Pushing {len(jpgs)} JPEGs to GitHub...")
        git_push(jpgs, f"Add images for {account}/{it['name']}")
        urls = [url_for(j) for j in jpgs]
        wait_public(urls)
        print("Uploading slides to Instagram...")
        children = []
        for u in urls:
            cid = call(token, "POST", f"{ig_id}/media", image_url=u, is_carousel_item="true")["id"]
            wait_ready(token, cid)
            children.append(cid)
        container = call(token, "POST", f"{ig_id}/media", media_type="CAROUSEL",
                         children=",".join(children), caption=it["caption"])["id"]
        wait_ready(token, container)
    else:
        # Same push flow as carousels: copy into public/, push, hand Instagram the raw URL.
        out = ROOT / "public" / account / f"reel-{it['name']}" / "reel.mp4"
        out.parent.mkdir(parents=True, exist_ok=True)
        if not out.exists():
            shutil.copyfile(it["video"], out)
        print("Pushing reel to GitHub...")
        git_push([out], f"Add reel for {account}/{it['name']}")
        url = url_for(out)
        wait_public([url])
        print("Creating reel on Instagram from the pushed URL...")
        try:
            container = call(token, "POST", f"{ig_id}/media", media_type="REELS",
                             video_url=url, caption=it["caption"])["id"]
            wait_ready(token, container, timeout=900)
        except APIError as e:
            # Instagram can refuse GitHub's raw URL (served as octet-stream); upload the file directly instead.
            print(f"  {e} - falling back to direct upload")
            container = call(token, "POST", f"{ig_id}/media", media_type="REELS",
                             upload_type="resumable", caption=it["caption"])["id"]
            upload_video(token, container, out)
            wait_ready(token, container, timeout=900)

    media_id, link, at = publish(token, ig_id, container, it["caption"])
    print(f"Published: {link}")

    posted.setdefault(account, {})[key] = {"media_id": media_id, "permalink": link, "at": at}
    POSTED_FILE.write_text(json.dumps(posted, indent=2, ensure_ascii=False) + "\n")
    changed = [POSTED_FILE] + (mark_csv_posted(b, it["name"]) if fmt == "carousel" else [])
    git_push(changed, f"Posted {account}/{key}")


def mark_csv_posted(b, folder):
    """Set Status=Posted for this carousel in the brand's ideas CSV, if it has one."""
    if not b.get("ideas_csv"):
        return []
    path = b["root"] / b["ideas_csv"]
    if not path.exists():
        return []
    with open(path, encoding="utf-8-sig", newline="") as f:  # keep CRLF line endings
        raw = f.read()
    nl = "\r\n" if "\r\n" in raw else "\n"
    rows = list(csv.reader(io.StringIO(raw)))
    head = rows[0]
    if "Folder" not in head or "Status" not in head:
        return []
    fi, si = head.index("Folder"), head.index("Status")
    for r in rows[1:]:
        if len(r) > fi and r[fi] == folder:
            r[si] = "Posted"
    buf = io.StringIO()
    csv.writer(buf, lineterminator=nl).writerows(rows)
    path.write_text(buf.getvalue(), encoding="utf-8-sig")
    return [path]


def cmd_next(account, fmt, live, daily=False):
    b = brand(account)
    if daily:
        per_day = b["formats"].get(fmt, {}).get("per_day", 1)
        gap = DAILY_GAP_HOURS if per_day < 2 else MULTI_GAP_HOURS
        h = hours_since_last_post(account, fmt)
        if h is not None and h < gap:
            print(f"{account} {fmt}: last post was {h:.1f}h ago (needs {gap}h); skipping this run.")
            return
    done = load_posted().get(account, {})
    for it in items(account, fmt):
        if posted_key(fmt, it["name"]) in done:
            continue
        bad = problems(it)
        if bad:
            print(f"{account} {fmt}: skipping {it['name']} ({'; '.join(bad)})")
            continue
        return cmd_post(account, fmt, it["name"], live)
    print(f"{account} {fmt}: nothing ready to post.")


def cmd_daily(live, extra=False):
    """Run every brand's daily formats; one failure doesn't stop the others.
    extra=True is the second run of the day: only formats with "per_day" >= 2."""
    failed = []
    for account, b in BRANDS.items():
        token = credentials(account)[0]
        if token and not token.startswith("IG"):
            try:
                left = token_days_left(token)
                if left is not None and left < TOKEN_WARN_DAYS:
                    # ::warning:: shows up as a yellow annotation on the GitHub Actions run.
                    print(f"::warning::{account} token expires in {left:.0f} days - renew it "
                          f"(see {b['root'].name}/CLAUDE.md) and update ACCOUNTS_JSON")
            except APIError as e:
                print(f"::warning::{account} token check failed: {e}")
        for fmt, cfg in b["formats"].items():
            if not cfg.get("daily") or (extra and cfg.get("per_day", 1) < 2):
                continue
            print(f"\n=== {account} {fmt} ===")
            if credentials(account)[0] is None:
                print(f"{account}: no token yet; skipping.")
                continue
            try:
                cmd_next(account, fmt, live, daily=True)
            except (APIError, SystemExit, subprocess.CalledProcessError) as e:
                print(f"FAILED: {e}")
                failed.append(f"{account} {fmt}")
    if failed:
        sys.exit("Failed: " + ", ".join(failed))


if __name__ == "__main__":
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    live = "--live" in sys.argv
    fmt = "reel" if "--reel" in sys.argv else "carousel"
    try:
        if args[:1] == ["list"]:
            cmd_list()
        elif args[:1] == ["daily"]:
            cmd_daily(live, extra="--extra" in sys.argv)
        elif args[:1] == ["next"] and len(args) == 2:
            cmd_next(args[1], fmt, live, daily="--daily" in sys.argv)
        elif args[:1] == ["post"] and len(args) == 3:
            cmd_post(args[1], fmt, args[2], live)
        else:
            print(__doc__)
    except APIError as e:
        sys.exit(str(e))
