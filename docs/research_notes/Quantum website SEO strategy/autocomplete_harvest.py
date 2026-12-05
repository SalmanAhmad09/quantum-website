#!/usr/bin/env python3
"""Harvest Google Autocomplete suggestions for the Quantum photo-vault website keyword universe.

Run in isolated mode (stdlib only):

    python3 -I autocomplete_harvest.py \
        --raw  /path/to/autocomplete_raw.jsonl \
        --csv  "/path/to/autocomplete_queries.csv" \
        [--bing-raw /path/to/bing_raw.jsonl] [--limit N] [--dry-run]

What it does
- Endpoint: https://suggestqueries.google.com/complete/search?client=firefox&hl=en&gl=us&q=<query>
  (ie/oe=utf-8 are added only to force UTF-8 output).
- Every seed is sent as-is and with the question prefixes "how to", "can you", "is", "best",
  "why", "what" (prefixes are skipped for seeds that are already questions).
- Tier-1 (core) seeds are also expanded with " a" ... " z" and the suffix modifiers
  " vs", " for", " without", " reddit", " ios 26", " ios 27".
- Throttle: about 1 request per second plus jitter; exponential back-off on 429/5xx;
  the run stops early (and still writes the CSV) after repeated failures.
- Resumable: inputs already stored in --raw are not requested again.
- Optional: --bing-raw also records Bing autosuggest (api.bing.com/osjson.aspx) for the
  bare seeds only, for comparison. Bing output is NOT written to the CSV.

CSV columns: query, seed, cluster
- query   = a unique suggestion (normalised to lower case, single spaces)
- seed    = the exact input string sent to Google Autocomplete that first produced it
- cluster = topic cluster from keyword rules (see classify()); falls back to the seed's cluster
"""

import argparse
import csv
import json
import random
import re
import sys
import time
import urllib.error
import urllib.parse
import urllib.request

GOOGLE_ENDPOINT = "https://suggestqueries.google.com/complete/search"
BING_ENDPOINT = "https://api.bing.com/osjson.aspx"
USER_AGENT = "Mozilla/5.0 (compatible; keyword-research-script/1.0)"

LETTERS = "abcdefghijklmnopqrstuvwxyz"
QUESTION_PREFIXES = ["how to", "can you", "is", "best", "why", "what"]
TIER1_MODIFIERS = ["vs", "for", "without", "reddit", "ios 26", "ios 27"]
QUESTION_STARTS = ("how ", "what ", "why ", "can ", "is ", "where ", "who ", "does ", "do ", "will ")

# (seed, seed_cluster, tier)  tier 1 = full a-z + modifiers + prefixes; tier 2 = seed + prefixes
SEEDS = [
    # --- hide / lock photos on iPhone and iPad ---
    ("hide photos on iphone", "hide-lock-photos-iphone", 1),
    ("hide videos on iphone", "hide-lock-photos-iphone", 1),
    ("lock photos on iphone", "hide-lock-photos-iphone", 1),
    ("password protect photos on iphone", "hide-lock-photos-iphone", 1),
    ("lock photo album iphone", "hide-lock-photos-iphone", 1),
    ("hide photos", "hide-lock-photos-iphone", 1),
    ("hide photos on ipad", "hide-lock-photos-iphone", 2),
    ("lock videos on iphone", "hide-lock-photos-iphone", 2),
    ("hide pictures on iphone", "hide-lock-photos-iphone", 2),
    ("lock photos with face id", "hide-lock-photos-iphone", 2),
    ("lock individual photos on iphone", "hide-lock-photos-iphone", 2),
    ("hide photos from family", "hide-lock-photos-iphone", 2),
    ("hide photos on iphone without app", "hide-lock-photos-iphone", 2),
    ("private photos on iphone", "hide-lock-photos-iphone", 2),
    ("password protect videos on iphone", "hide-lock-photos-iphone", 2),
    ("hide photos on iphone 17", "hide-lock-photos-iphone", 2),
    ("hide photos in notes", "notes-lock", 2),
    # --- Hidden album ---
    ("hidden album", "hidden-album", 1),
    ("hidden album iphone", "hidden-album", 1),
    ("hidden photos iphone", "hidden-album", 1),
    ("iphone hidden album", "hidden-album", 2),
    ("where is the hidden album", "hidden-album", 2),
    ("unhide photos on iphone", "hidden-album", 2),
    ("hidden album not showing", "hidden-album", 2),
    ("lock hidden album", "hidden-album", 2),
    ("hidden folder iphone", "hidden-album", 2),
    # --- photo vault apps ---
    ("photo vault", "photo-vault-apps", 1),
    ("photo vault app", "photo-vault-apps", 1),
    ("secret photo vault", "photo-vault-apps", 1),
    ("private photo vault", "photo-vault-apps", 1),
    ("best photo vault app", "photo-vault-apps", 1),
    ("app to hide photos", "photo-vault-apps", 1),
    ("vault app", "photo-vault-apps", 1),
    ("photo vault app for iphone", "photo-vault-apps", 2),
    ("free photo vault", "photo-vault-apps", 2),
    ("secure photo vault", "photo-vault-apps", 2),
    ("photo vault alternative", "photo-vault-apps", 2),
    ("keepsafe", "photo-vault-apps", 2),
    ("private photo vault app", "photo-vault-apps", 2),
    ("video vault", "photo-vault-apps", 2),
    ("photo locker", "photo-vault-apps", 2),
    ("best app to hide photos", "photo-vault-apps", 2),
    ("secret photo album", "photo-vault-apps", 2),
    ("vault app iphone", "photo-vault-apps", 2),
    ("photo safe app", "photo-vault-apps", 2),
    ("gallery vault", "photo-vault-apps", 2),
    ("hide photos app", "photo-vault-apps", 2),
    ("photo vault without subscription", "photo-vault-apps", 2),
    ("secret photo app", "photo-vault-apps", 2),
    ("private photo app", "photo-vault-apps", 2),
    ("photo vault lifetime", "photo-vault-apps", 2),
    # --- calculator vault ---
    ("calculator vault", "calculator-vault", 1),
    ("calculator vault app", "calculator-vault", 1),
    ("secret calculator app", "calculator-vault", 1),
    ("fake calculator app", "calculator-vault", 1),
    ("hidden calculator app", "calculator-vault", 2),
    ("calculator photo vault", "calculator-vault", 2),
    ("calculator lock", "calculator-vault", 2),
    ("calculator app that hides photos", "calculator-vault", 2),
    ("secret calculator", "calculator-vault", 2),
    ("calculator vault for iphone", "calculator-vault", 2),
    ("vault app disguised as", "calculator-vault", 2),
    ("apps disguised as calculator", "calculator-vault", 2),
    # --- hide / lock apps, secret apps ---
    ("hide apps on iphone", "hide-lock-apps", 1),
    ("lock apps on iphone", "hide-lock-apps", 1),
    ("hidden apps on iphone", "hide-lock-apps", 1),
    ("secret apps", "hide-lock-apps", 1),
    ("secret apps for iphone", "hide-lock-apps", 2),
    ("lock photos app on iphone", "hide-lock-apps", 2),
    ("hide app library", "hide-lock-apps", 2),
    # --- detection (parents / partners looking for vaults) ---
    ("how to find hidden apps on iphone", "detect-hidden-vaults", 2),
    ("vault apps that look like", "detect-hidden-vaults", 2),
    ("how to tell if someone has a vault app", "detect-hidden-vaults", 2),
    ("how to find calculator vault", "detect-hidden-vaults", 2),
    # --- decoy vault ---
    ("decoy vault", "decoy-vault", 2),
    ("decoy password", "decoy-vault", 2),
    ("fake password vault", "decoy-vault", 2),
    ("decoy mode", "decoy-vault", 2),
    ("duress password", "decoy-vault", 2),
    ("vault app with fake password", "decoy-vault", 2),
    # --- break-in / intruder photos ---
    ("intruder selfie", "break-in-intruder", 2),
    ("intruder photo", "break-in-intruder", 2),
    ("break in alert", "break-in-intruder", 2),
    ("iphone take picture wrong passcode", "break-in-intruder", 2),
    ("who tried to unlock my iphone", "break-in-intruder", 2),
    ("catch someone going through my phone", "break-in-intruder", 2),
    ("take picture of person trying to unlock phone", "break-in-intruder", 2),
    # --- encryption ---
    ("encrypt photos on iphone", "encryption", 1),
    ("encrypt files on iphone", "encryption", 2),
    ("are iphone photos encrypted", "encryption", 2),
    ("encrypted photo storage", "encryption", 2),
    ("encrypted vault app", "encryption", 2),
    ("advanced data protection", "encryption", 2),
    ("aes 256 encryption", "encryption", 2),
    ("end to end encrypted photo storage", "encryption", 2),
    ("encrypted photo app", "encryption", 2),
    # --- sensitive documents ---
    ("store documents on iphone", "sensitive-documents", 2),
    ("store passport on iphone", "sensitive-documents", 2),
    ("where to store important documents", "sensitive-documents", 2),
    ("secure document storage app", "sensitive-documents", 2),
    ("store id on iphone", "sensitive-documents", 2),
    ("store medical records on iphone", "sensitive-documents", 2),
    ("store tax documents", "sensitive-documents", 2),
    ("scan documents iphone", "sensitive-documents", 2),
    ("photo of passport on phone", "sensitive-documents", 2),
    ("digital id apple wallet", "sensitive-documents", 2),
    ("document vault app", "sensitive-documents", 2),
    # --- private camera ---
    ("private camera app", "private-camera-scanner", 2),
    ("camera app that doesn't save to camera roll", "private-camera-scanner", 2),
    ("take photos without saving to camera roll", "private-camera-scanner", 2),
    ("secret camera app", "private-camera-scanner", 2),
    # --- notes lock ---
    ("lock notes on iphone", "notes-lock", 2),
    ("hide photos in notes app", "notes-lock", 2),
    # --- iPhone privacy features ---
    ("recently deleted photos iphone", "privacy:recently-deleted", 2),
    ("recently deleted album", "privacy:recently-deleted", 2),
    ("lock recently deleted", "privacy:recently-deleted", 2),
    ("allow full access photos", "privacy:photo-permissions", 2),
    ("limited access photos iphone", "privacy:photo-permissions", 2),
    ("apps with access to photos", "privacy:photo-permissions", 2),
    ("stolen device protection", "privacy:stolen-device-protection", 2),
    ("guided access", "privacy:guided-access", 2),
    ("show someone a photo without scrolling", "privacy:guided-access", 2),
    ("icloud shared photo library", "privacy:icloud-shared-family", 2),
    ("shared library iphone", "privacy:icloud-shared-family", 2),
    ("stop photos syncing to ipad", "privacy:icloud-shared-family", 2),
    ("hide photos from icloud", "privacy:icloud-shared-family", 2),
    ("family sharing photos", "privacy:icloud-shared-family", 2),
    ("iphone photo search", "privacy:photo-search-memories", 2),
    ("live text photos", "privacy:photo-search-memories", 2),
    ("hide photos from memories", "privacy:photo-search-memories", 2),
    ("photos widget", "privacy:photo-search-memories", 2),
    # --- post-quantum ---
    ("post quantum encryption", "post-quantum", 2),
    ("harvest now decrypt later", "post-quantum", 2),
    ("quantum computer break encryption", "post-quantum", 2),
    ("quantum safe encryption", "post-quantum", 2),
    ("ml-kem", "post-quantum", 2),
    ("post quantum cryptography", "post-quantum", 2),
    ("quantum resistant encryption", "post-quantum", 2),
    ("will quantum computers break encryption", "post-quantum", 2),
    ("pq3 imessage", "post-quantum", 2),
    # --- vault-app problems ---
    ("photo vault lost photos", "vault-problems", 2),
    ("recover photos from vault app", "vault-problems", 2),
    ("transfer photo vault to new phone", "vault-problems", 2),
    ("forgot photo vault password", "vault-problems", 2),
    ("deleted photo vault app", "vault-problems", 2),
    ("private photo vault recovery", "vault-problems", 2),
    ("calculator vault forgot password", "vault-problems", 2),
    ("keepsafe lost photos", "vault-problems", 2),
    ("secret calculator app deleted", "vault-problems", 2),
    ("private photo vault new phone", "vault-problems", 2),
    ("hidden photos disappeared", "vault-problems", 2),
    ("vault app photos disappeared", "vault-problems", 2),
    # --- brand ---
    ("quantum photo vault", "brand", 2),
    ("secret photo vault quantum", "brand", 2),
    ("quantum vault app", "brand", 2),
]

# Ordered keyword rules: first match wins. Applied to the suggestion text.
IOS_WORDS = re.compile(r"\b(iphone|ipad|ios|apple|icloud)\b")
RULES = [
    ("off-target:unrelated", re.compile(
        r"pole vault|vaulted ceiling|vault ceiling|fallout|bank vault|vault hunters|gymnastics|vault door|"
        r"vault 7|hashicorp|vault boy|gun vault|wine vault"), None),
    ("off-target:other-apps", re.compile(
        r"\b(facebook|instagram|snapchat|whatsapp|tiktok|telegram|twitter|discord|pinterest|tinder|hinge|bumble|"
        r"linkedin|youtube|amazon|onedrive|dropbox|shutterfly|lightroom)\b"), None),
    ("off-target:android-other", re.compile(
        r"\b(android|samsung|galaxy|pixel|xiaomi|redmi|oneplus|motorola|huawei|oppo|vivo|windows|pc|laptop|"
        r"mac|macos|macbook|chromebook|apk|computer)\b"), "needs_no_ios"),
    ("brand", re.compile(r"quantum (photo )?vault|photo vault quantum|quantumphotovault"), None),
    ("detect-hidden-vaults", re.compile(
        r"\b(find|detect|check|tell|know|see|spot|discover|uncover|catch)\b.*\b(hidden|secret|vault|fake|disguised)\b"
        r".*\b(apps?|vaults?|calculator)\b"), "not_hidden_album"),
    ("post-quantum", re.compile(r"\bquantum\b|harvest now|ml-?kem|kyber|post-?quantum|\bpq3\b|lattice"), None),
    ("decoy-vault", re.compile(
        r"decoy|duress|fake (password|pin|passcode)|second (password|passcode|pin)|panic (password|pin)|"
        r"dual (password|passcode)"), None),
    ("break-in-intruder", re.compile(
        r"intruder|break.?in|wrong (passcode|password|pin)|tried to (unlock|open|get into|access)|snoop|"
        r"who (tried|opened|unlocked|accessed)|going through (my|your) phone|(tries|tried|trying) to (unlock|open)"), None),
    ("vault-problems", re.compile(
        r"\b(recover|recovery|restore|lost|lose|losing|disappear\w*|missing|gone|forgot|forget|forgotten|reset|"
        r"transfer\w*|new phone|switch\w*|move|moving|backup|back up|retrieve|get back|can'?t (open|access|find)|"
        r"not (working|opening|loading)|crash\w*|deleted (the )?app|uninstall\w*|reinstall\w*)\b"),
        "needs_vault_word"),
    ("privacy:recently-deleted", re.compile(r"recently deleted"), None),
    ("privacy:photo-permissions", re.compile(
        r"full access|limited (photo )?access|access to (all )?(my |your )?(photos|pictures)|photos? (access|permissions?)|"
        r"selected photos|allow access|photo library access"), None),
    ("privacy:stolen-device-protection", re.compile(r"stolen device|security delay"), None),
    ("privacy:guided-access", re.compile(
        r"guided access|without (them |someone |people |anyone )?(scrolling|swiping)|"
        r"(scroll|swip)\w* (through|to other)|pin (a |one )?(photo|picture)"), None),
    ("privacy:icloud-shared-family", re.compile(
        r"shared (photo )?library|family sharing|icloud shared|shared albums?|(stop|turn off|disable)\w* .*sync|"
        r"sync\w* (to|with|between|across)|other (apple )?devices|hide photos from icloud|icloud photos?|family (members?|plan)"),
        None),
    ("privacy:photo-search-memories", re.compile(
        r"live text|visual look ?up|search (for |in |through )?(photos|pictures)|photos? search|memories|"
        r"featured photos|photo shuffle|widget|for you"), None),
    ("sensitive-documents", re.compile(
        r"passport|driver'?s? licen[sc]e|\bids?\b|identity|social security|\bssn\b|medical|health records?|"
        r"\btax(es)?\b|documents?|\bdocs\b|insurance card|birth certificate|scanner|\bscan\b|scanning|wallet"),
        "strip_face_id"),
    ("private-camera-scanner", re.compile(
        r"\b(private|secret|hidden|spy|vault|secure)\s+camera\b|camera app|camera (that|without|which)|"
        r"without saving to (the )?camera roll|not save to (the )?camera roll|doesn'?t save to (the )?camera roll"),
        None),
    ("notes-lock", re.compile(r"\bnotes?\b"), None),
    ("calculator-vault", re.compile(r"calculator|\bcalc\b"), None),
    ("hidden-album", re.compile(
        r"hidden (album|folder|photos?|pictures?|pics|videos?)|unhide|show hidden|utilities"), None),
    ("hide-lock-apps", re.compile(
        r"\b(hide|hiding|lock|locking|hidden|secret|disguise\w*)\s+(an |the |my |your )?apps?\b|app lock|"
        r"apps? (hidden|locked)|app library"), None),
    ("photo-vault-apps", re.compile(
        r"vault|keepsafe|locker|photo safe|safe (app|for photos)|private photo (vault|app|safe|locker)|"
        r"secret (photo|album|pictures|gallery)|"
        r"apps? (to|that|for|which) (hide|lock|keep)|best .*apps?|gallery (lock|vault)|hider|photo (lock|hide) app"),
        None),
    ("encryption", re.compile(r"encrypt\w*|\baes\b|cipher|end.to.end|advanced data protection|zero.knowledge"), None),
    ("hide-lock-photos-iphone", re.compile(r"hide|hiding|lock|locked|password|passcode|private|secret|protect|face id"),
        None),
]
VAULT_WORDS = re.compile(r"vault|keepsafe|calculator|private photo|secret|locker|\bsafe\b|hidden app")


def classify(query, fallback):
    s = " " + query.lower() + " "
    for name, rx, cond in RULES:
        text = s
        if cond == "strip_face_id":
            text = re.sub(r"\b(face|touch|apple) id\b", " ", s)
        if not rx.search(text):
            continue
        if cond == "needs_no_ios" and IOS_WORDS.search(s):
            continue
        if cond == "not_hidden_album" and re.search(r"hidden (album|photos|pictures|folder)", s):
            continue
        if cond == "needs_vault_word" and not VAULT_WORDS.search(s):
            continue
        return name
    return fallback


def build_inputs(limit=None):
    """Return list of (input_string, base_seed, seed_cluster, tier)."""
    seen = set()
    inputs = []
    for seed, cluster, tier in SEEDS:
        variants = [seed]
        if not seed.startswith(QUESTION_STARTS):
            for p in QUESTION_PREFIXES:
                if not seed.startswith(p + " "):
                    variants.append(f"{p} {seed}")
        if tier == 1:
            variants += [f"{seed} {letter}" for letter in LETTERS]
            variants += [f"{seed} {m}" for m in TIER1_MODIFIERS]
        for v in variants:
            if v not in seen:
                seen.add(v)
                inputs.append((v, seed, cluster, tier))
    if limit:
        inputs = inputs[:limit]
    return inputs


def http_json(url):
    req = urllib.request.Request(url, headers={"User-Agent": USER_AGENT, "Accept-Language": "en-US,en;q=0.9"})
    with urllib.request.urlopen(req, timeout=20) as resp:
        body = resp.read()
        charset = resp.headers.get_content_charset() or "utf-8"
    return json.loads(body.decode(charset, errors="replace"))


def google_suggest(q):
    params = {"client": "firefox", "hl": "en", "gl": "us", "ie": "utf-8", "oe": "utf-8", "q": q}
    data = http_json(GOOGLE_ENDPOINT + "?" + urllib.parse.urlencode(params))
    return list(data[1]) if isinstance(data, list) and len(data) > 1 else []


def bing_suggest(q):
    params = {"query": q, "market": "en-US"}
    data = http_json(BING_ENDPOINT + "?" + urllib.parse.urlencode(params))
    return list(data[1]) if isinstance(data, list) and len(data) > 1 else []


def polite_call(fn, q):
    for attempt in range(4):
        try:
            return fn(q), None
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504):
                wait = 30 * (2 ** attempt)
                print(f"  HTTP {e.code} for {q!r}; backing off {wait}s", flush=True)
                time.sleep(wait)
                continue
            return None, f"HTTP {e.code}"
        except Exception as e:  # network hiccup, bad JSON
            wait = 5 * (attempt + 1)
            print(f"  error {type(e).__name__}: {e} for {q!r}; retry in {wait}s", flush=True)
            time.sleep(wait)
    return None, "gave up"


def load_done(raw_path):
    done = {}
    try:
        with open(raw_path, encoding="utf-8") as fh:
            for line in fh:
                line = line.strip()
                if line:
                    rec = json.loads(line)
                    done[rec["input"]] = rec
    except FileNotFoundError:
        pass
    return done


def norm(s):
    return re.sub(r"\s+", " ", s.strip().lower())


def write_csv(raw_path, csv_path):
    records = []
    with open(raw_path, encoding="utf-8") as fh:
        for line in fh:
            line = line.strip()
            if line:
                records.append(json.loads(line))
    first = {}
    for rec in records:
        if rec.get("error"):
            continue
        for sugg in rec["suggestions"]:
            q = norm(sugg)
            if q and q not in first:
                first[q] = (rec["input"], rec["seed_cluster"])
    rows = [(q, seed, classify(q, cl)) for q, (seed, cl) in first.items()]
    rows.sort(key=lambda r: (r[2], r[0]))
    with open(csv_path, "w", newline="", encoding="utf-8") as fh:
        w = csv.writer(fh)
        w.writerow(["query", "seed", "cluster"])
        w.writerows(rows)
    print(f"wrote {len(rows)} unique suggestions from {len(records)} requests to {csv_path}", flush=True)


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--raw", required=True, help="JSONL file of raw responses (resumable)")
    ap.add_argument("--csv", required=True, help="output CSV path")
    ap.add_argument("--bing-raw", help="optional JSONL for Bing autosuggest of bare seeds")
    ap.add_argument("--limit", type=int, help="only the first N inputs (testing)")
    ap.add_argument("--dry-run", action="store_true")
    ap.add_argument("--csv-only", action="store_true", help="rebuild the CSV from --raw and exit")
    args = ap.parse_args()

    if args.csv_only:
        write_csv(args.raw, args.csv)
        return

    inputs = build_inputs(args.limit)
    done = load_done(args.raw)
    todo = [i for i in inputs if i[0] not in done or done[i[0]].get("error")]
    print(f"{len(SEEDS)} seeds -> {len(inputs)} inputs; {len(todo)} still to fetch", flush=True)
    if args.dry_run:
        return

    consecutive_failures = 0
    with open(args.raw, "a", encoding="utf-8") as out:
        for n, (q, seed, cluster, tier) in enumerate(todo, 1):
            sugg, err = polite_call(google_suggest, q)
            rec = {"input": q, "seed": seed, "seed_cluster": cluster, "tier": tier,
                   "suggestions": sugg or [], "error": err, "ts": time.strftime("%Y-%m-%dT%H:%M:%S")}
            out.write(json.dumps(rec, ensure_ascii=False) + "\n")
            out.flush()
            consecutive_failures = consecutive_failures + 1 if err else 0
            if consecutive_failures >= 3:
                print("3 consecutive failures; stopping early", flush=True)
                break
            if n % 50 == 0:
                print(f"{n}/{len(todo)} done", flush=True)
            time.sleep(1.0 + random.uniform(0.0, 0.3))

    if args.bing_raw:
        bdone = load_done(args.bing_raw)
        with open(args.bing_raw, "a", encoding="utf-8") as out:
            for seed, cluster, tier in SEEDS:
                if seed in bdone and not bdone[seed].get("error"):
                    continue
                sugg, err = polite_call(bing_suggest, seed)
                rec = {"input": seed, "seed": seed, "seed_cluster": cluster, "tier": tier,
                       "suggestions": sugg or [], "error": err, "ts": time.strftime("%Y-%m-%dT%H:%M:%S")}
                out.write(json.dumps(rec, ensure_ascii=False) + "\n")
                out.flush()
                time.sleep(1.0 + random.uniform(0.0, 0.3))
        print("bing pass done", flush=True)

    write_csv(args.raw, args.csv)


if __name__ == "__main__":
    sys.exit(main())
