#!/usr/bin/env python3
"""
VinuUpdates v4 - JNTUH Results Announced auto-checker
Created by Vinayak Bommakanti (c) 2026-2029. Student-made, not official JNTUH.

What it does:
  Fetches the OFFICIAL JNTUH results portal announcements frame
  (jsp/RCRVInfo.jsp - the page that lists "*(DD-MM-YYYY) ... RESULTS
  PUBLISHED" notices), parses announcement titles + dates, and merges
  them into data/results.json (dedupe, latest 20, first_seen tracking).

Honesty / safety rules built in:
  - Only real announcements parsed from the official portal are added.
    Nothing is invented. No result dates are promised.
  - If the portal cannot be fetched or parsed, existing data/results.json
    is left untouched and the script exits 0 with a clear log line
    (so GitHub Actions does not fail or wipe good data).
  - No passwords, tokens or OTPs. Public pages only.
  - Note: https://results.jntuh.ac.in sometimes drops connections;
    http:// is tried as a fallback for reading the public notices page.
    Links shown to students always point to the https official portal.
"""
import json
import os
import re
import sys
import urllib.request
from datetime import datetime, timedelta, timezone

IST = timezone(timedelta(hours=5, minutes=30))
OFFICIAL_PORTAL = "https://results.jntuh.ac.in"
# Public announcement frames on the official portal (frameset on home page:
# jsp/RCRVInfo.jsp = announcements list, jsp/home.jsp = result search links).
ANNOUNCEMENT_URLS = [
    "https://results.jntuh.ac.in/jsp/RCRVInfo.jsp",
    "http://results.jntuh.ac.in/jsp/RCRVInfo.jsp",
    "https://results.jntuh.ac.in/jsp/home.jsp",
    "http://results.jntuh.ac.in/jsp/home.jsp",
]
BASE_DIR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA_PATH = os.path.join(BASE_DIR, "data", "results.json")

WATCHING = [
    {
        "title": "BTech 4-1 (Nov/Dec 2026) Regular Results",
        "note": "Waiting - not announced yet. Check official portal.",
    },
    {
        "title": "Other JNTUH regular / supplementary / RC-RV results",
        "note": "Watching official portal - announced results will appear "
                "above after the next check.",
    },
]


def fetch(url, timeout=30):
    req = urllib.request.Request(
        url,
        headers={
            "User-Agent": "Mozilla/5.0 (VinuUpdates student results checker)",
            "Accept": "text/html",
        },
    )
    with urllib.request.urlopen(req, timeout=timeout) as resp:
        raw = resp.read()
    return raw.decode("utf-8", "ignore")


def clean_text(html):
    text = re.sub(r"(?is)<script.*?</script>", " ", html)
    text = re.sub(r"(?is)<style.*?</style>", " ", text)
    text = re.sub(r"(?s)<[^>]+>", " ", text)
    text = (text.replace("&nbsp;", " ").replace("&amp;", "&")
            .replace("&quot;", '"').replace("&#39;", "'"))
    return re.sub(r"\s+", " ", text).strip()


def parse_announcements(html):
    """Parse '*(DD-MM-YYYY) TITLE ... RESULTS PUBLISHED ...' notices."""
    text = clean_text(html)
    items = []
    # Each notice starts with *(DD-MM-YYYY) and runs to the next *( or end.
    pattern = re.compile(
        r"\*\((\d{2})-(\d{2})-(\d{4})\)\s*(.*?)(?=\*\(\d{2}-\d{2}-\d{4}\)|$)",
        re.S,
    )
    for day, month, year, body in pattern.findall(text):
        title = re.sub(r"\s+", " ", body).strip(" .-*")
        # Keep only genuine result announcements, trim trailing RC/RV
        # application-deadline sentences into the title as published.
        if "RESULT" not in title.upper():
            continue
        if len(title) < 20:
            continue
        items.append({
            "title": title[:300],
            "date": f"{year}-{month}-{day}",
            "url": OFFICIAL_PORTAL,
        })
    return items


def load_existing():
    try:
        with open(DATA_PATH, "r", encoding="utf-8") as f:
            data = json.load(f)
        if isinstance(data, dict):
            return data
    except Exception:
        pass
    return {"announced": [], "watching": WATCHING}


def main():
    now_ist = datetime.now(IST)
    today = now_ist.strftime("%Y-%m-%d")
    fetched = []
    errors = []
    for url in ANNOUNCEMENT_URLS:
        try:
            html = fetch(url)
            found = parse_announcements(html)
            print(f"Fetched {url}: {len(html)} chars, "
                  f"{len(found)} announcements parsed")
            if found:
                fetched = found
                break
            errors.append(f"{url}: page fetched but 0 announcements parsed")
        except Exception as exc:  # network, TLS, timeout, HTTP error...
            errors.append(f"{url}: {exc!r}")
            print(f"Could not fetch {url}: {exc!r}")

    existing = load_existing()
    old_announced = existing.get("announced") or []

    if not fetched:
        # Graceful failure: keep existing data exactly as-is, invent nothing.
        print("No announcements fetched. Existing data/results.json kept "
              "unchanged. Reasons:")
        for e in errors:
            print(" -", e)
        if not os.path.exists(DATA_PATH):
            seed = {
                "last_checked": now_ist.strftime("%d %b %Y, %I:%M %p IST")
                + " (portal could not be reached - snapshot)",
                "source": OFFICIAL_PORTAL,
                "announced": [],
                "watching": WATCHING,
            }
            os.makedirs(os.path.dirname(DATA_PATH), exist_ok=True)
            with open(DATA_PATH, "w", encoding="utf-8") as f:
                json.dump(seed, f, indent=2, ensure_ascii=False)
                f.write("\n")
            print("Seeded empty snapshot data/results.json (no invented results).")
        return 0

    # Merge: dedupe by normalised title, keep earliest first_seen.
    by_key = {}
    for item in old_announced:
        key = re.sub(r"\W+", "", (item.get("title") or "").lower())
        if key:
            by_key[key] = item
    new_count = 0
    for item in fetched:
        key = re.sub(r"\W+", "", item["title"].lower())
        if key in by_key:
            # Refresh date/url from portal, keep original first_seen.
            by_key[key]["date"] = item["date"]
            by_key[key]["url"] = item["url"]
            by_key[key].setdefault("first_seen", item["date"])
        else:
            # First ever seed: first_seen = announcement date, so old
            # results do not all show a NEW badge. Later checks: today.
            item["first_seen"] = item["date"] if not old_announced else today
            by_key[key] = item
            new_count += 1

    merged = sorted(
        by_key.values(),
        key=lambda x: (x.get("date") or "", x.get("first_seen") or ""),
        reverse=True,
    )[:20]

    data = {
        "last_checked": now_ist.strftime("%d %b %Y, %I:%M %p IST"),
        "source": OFFICIAL_PORTAL,
        "note": "Auto-checked from the official JNTUH results portal every "
                "6 hours by GitHub Actions. Student-made VinuUpdates, not "
                "official JNTUH. Always confirm on the official portal.",
        "announced": merged,
        "watching": WATCHING,
    }
    os.makedirs(os.path.dirname(DATA_PATH), exist_ok=True)
    with open(DATA_PATH, "w", encoding="utf-8") as f:
        json.dump(data, f, indent=2, ensure_ascii=False)
        f.write("\n")
    old_keys = {re.sub(r"\W+", "", (i.get("title") or "").lower())
                for i in old_announced}
    shown_new = sum(1 for i in merged
                    if re.sub(r"\W+", "", i["title"].lower()) not in old_keys)
    print(f"data/results.json updated: {len(merged)} announced results "
          f"({shown_new} new in list this check), "
          f"last_checked={data['last_checked']}")
    for item in merged[:5]:
        print(f" - {item.get('date')} {item.get('title','')[:100]}")
    return 0


if __name__ == "__main__":
    sys.exit(main())
