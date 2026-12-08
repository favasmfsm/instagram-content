"""Check that each token in accounts.json works for its Instagram account.

Usage: python3 check_tokens.py
"""
import json
import time
import urllib.parse
import urllib.request
import urllib.error
from pathlib import Path

def api_for(token):
    # Instagram Login tokens (IGAA...) use graph.instagram.com;
    # Facebook Login / system user tokens (EAA...) use graph.facebook.com.
    host = "graph.instagram.com" if token.startswith("IG") else "graph.facebook.com"
    return f"https://{host}/v27.0"


accounts = json.loads((Path(__file__).parent / "accounts.json").read_text())

for name, acc in accounts.items():
    token = acc.get("token", "")
    if not token or token == "PASTE_TOKEN_HERE":
        print(f"[skip] {name}: no token yet")
        continue
    qs = urllib.parse.urlencode({"fields": "id,username", "access_token": token})
    try:
        with urllib.request.urlopen(f"{api_for(token)}/{acc['ig_id']}?{qs}") as r:
            data = json.load(r)
        ok = data.get("id") == acc["ig_id"]
        expiry = "never expires"
        if not token.startswith("IG"):
            qs2 = urllib.parse.urlencode({"input_token": token, "access_token": token})
            with urllib.request.urlopen(f"{api_for(token)}/debug_token?{qs2}") as r:
                exp = json.load(r).get("data", {}).get("expires_at") or 0
            if exp:
                days = (exp - time.time()) / 86400
                expiry = f"expires {time.strftime('%Y-%m-%d', time.gmtime(exp))} ({days:.0f} days)"
                if days < 14:
                    expiry += " - RENEW SOON"
        print(f"[{'ok' if ok else 'mismatch'}] {name}: @{data.get('username')} (id {data.get('id')}), token {expiry}")
    except urllib.error.HTTPError as e:
        err = json.loads(e.read() or b"{}").get("error", {})
        print(f"[error] {name}: {err.get('message', e)}")
