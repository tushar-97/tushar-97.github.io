#!/usr/bin/env python3
"""Photo library cleanup: merge Takeout backups, find duplicates and junk, review in a browser.

  python3 photo_tool.py ingest  ~/PhotoLibrary ~/Downloads/takeout-*.zip
  python3 photo_tool.py analyze ~/PhotoLibrary [--smart]
  python3 photo_tool.py serve   ~/PhotoLibrary            # http://localhost:8765

Run `ingest` again with backup two (zips or folders); files already in the library
are skipped by content hash, then re-run `analyze`. Sources are only ever read.
Deleting in the UI moves files to LIBRARY/_trash, which you can restore from or empty.
"""
import argparse
import hashlib
import json
import math
import mimetypes
import os
import re
import shutil
import sqlite3
import subprocess
import sys
import time
import zipfile
from collections import defaultdict
from concurrent.futures import ProcessPoolExecutor
from datetime import datetime, timezone
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from io import BytesIO
from urllib.parse import parse_qs, unquote, urlparse

import numpy as np
from PIL import Image, ImageOps

try:
    import pillow_heif
    pillow_heif.register_heif_opener()
except ImportError:
    pillow_heif = None

PHOTO_EXT = {".heic", ".heif", ".jpg", ".jpeg", ".png", ".gif", ".webp", ".dng", ".nef", ".tif", ".tiff"}
VIDEO_EXT = {".mov", ".mp4", ".m4v", ".3gp", ".avi", ".mkv"}
FILENAME_DATE = re.compile(r"(?<!\d)((?:19|20)\d{2})[-_]?(\d{2})[-_]?(\d{2})(?!\d)")
DUP_SUFFIX = re.compile(r"\(\d+\)(?=\.[^.]+$)")
SCREENSHOT_NAME = re.compile(r"screen ?shot|screen ?recording|^rpreplay|^simulator", re.I)
# Portrait iPhone/iPad screen sizes in pixels.
SCREEN_SIZES = {(640, 1136), (750, 1334), (828, 1792), (1080, 1920), (1125, 2436), (1170, 2532),
                (1179, 2556), (1242, 2208), (1242, 2688), (1284, 2778), (1290, 2796), (1206, 2622),
                (1320, 2868), (1536, 2048), (1668, 2388), (2048, 2732), (1640, 2360), (1488, 2266)}
SMART_LABELS = {
    "document": "a photo of a document or paper with text",
    "receipt": "a photo of a receipt or bill",
    "whiteboard": "a photo of a whiteboard or slide",
    "meme": "a meme or image with caption text",
    "screen": "a photo of a computer or tv screen",
    "product": "a photo of a product, label or barcode for reference",
    "keeper": "a personal photo of people, places, food or events",
}
JUNK_LABELS = [k for k in SMART_LABELS if k != "keeper"]


# ---------------------------------------------------------------- database

def connect(lib):
    con = sqlite3.connect(os.path.join(lib, "library.db"), timeout=30, check_same_thread=False)
    con.row_factory = sqlite3.Row
    con.executescript("""
        CREATE TABLE IF NOT EXISTS items(
            id INTEGER PRIMARY KEY, rel TEXT UNIQUE, sha TEXT UNIQUE, size INT, kind TEXT,
            name TEXT, src_key TEXT, ts INT, w INT, h INT, camera TEXT, dhash TEXT,
            sharp REAL, bright REAL, duration REAL, companion_of INT, label TEXT, label_score REAL,
            status TEXT DEFAULT 'active', ok_group INT DEFAULT 0, ok_flag INT DEFAULT 0,
            analyzed INT DEFAULT 0, smart_done INT DEFAULT 0);
        CREATE TABLE IF NOT EXISTS ingested(source TEXT, member TEXT, PRIMARY KEY(source, member));
        CREATE TABLE IF NOT EXISTS grp(item_id INTEGER PRIMARY KEY, gid INT);
        CREATE INDEX IF NOT EXISTS grp_gid ON grp(gid);
    """)
    return con


# ---------------------------------------------------------------- ingest

def rel_dir_of(member):
    d = os.path.dirname(member.replace("\\", "/"))
    i = d.find("Google Photos")
    return d[i + len("Google Photos"):].strip("/") if i >= 0 else d


def iter_source(src):
    """Yield (member, opener) for every file in a zip or folder."""
    if zipfile.is_zipfile(src):
        zf = zipfile.ZipFile(src)
        for info in zf.infolist():
            if not info.is_dir():
                yield info.filename, (lambda n=info.filename: zf.open(n))
    else:
        for root, _, names in os.walk(src):
            for n in names:
                p = os.path.join(root, n)
                yield os.path.relpath(p, src), (lambda p=p: open(p, "rb"))


def base_title(name):
    return DUP_SUFFIX.sub("", name).replace("-edited", "")


def exif_ts(path):
    try:
        with Image.open(path) as im:
            exif = im.getexif()
            raw = exif.get_ifd(0x8769).get(36867) or exif.get(306)
        return int(datetime.strptime(str(raw).strip("\x00 "), "%Y:%m:%d %H:%M:%S").timestamp())
    except Exception:
        return None


def ffprobe(path):
    try:
        out = subprocess.run(["ffprobe", "-v", "quiet", "-print_format", "json", "-show_format",
                              "-show_streams", path], capture_output=True, timeout=60).stdout
        return json.loads(out or b"{}")
    except Exception:
        return {}


def video_ts(path):
    created = ffprobe(path).get("format", {}).get("tags", {}).get("creation_time")
    try:
        return int(datetime.fromisoformat(created.replace("Z", "+00:00")).timestamp())
    except Exception:
        return None


def filename_ts(name):
    m = FILENAME_DATE.search(name)
    if m:
        try:
            return int(datetime(int(m[1]), int(m[2]), int(m[3]), 12, tzinfo=timezone.utc).timestamp())
        except ValueError:
            pass
    return None


def ingest(lib, sources):
    os.makedirs(lib, exist_ok=True)
    con = connect(lib)
    sources = [os.path.abspath(os.path.expanduser(s)) for s in sources]
    meta = {}
    print("Reading Takeout metadata...")
    for src in sources:
        for member, opener in iter_source(src):
            if member.lower().endswith(".json"):
                try:
                    with opener() as f:
                        j = json.load(f)
                    meta[(rel_dir_of(member), j["title"])] = int(j["photoTakenTime"]["timestamp"])
                except (KeyError, ValueError, TypeError, UnicodeDecodeError):
                    pass
    print(f"  {len(meta)} metadata records")

    incoming = os.path.join(lib, ".incoming")
    os.makedirs(incoming, exist_ok=True)
    added = dupes = 0
    started = time.time()
    for src in sources:
        done = {r[0] for r in con.execute("SELECT member FROM ingested WHERE source=?", (src,))}
        print(f"Ingesting {src}")
        for member, opener in iter_source(src):
            name = os.path.basename(member)
            ext = os.path.splitext(name)[1].lower()
            if ext not in PHOTO_EXT | VIDEO_EXT or member in done or name.startswith("._"):
                continue
            tmp = os.path.join(incoming, "current" + ext)
            h = hashlib.sha256()
            size = 0
            with opener() as fin, open(tmp, "wb") as fout:
                for chunk in iter(lambda: fin.read(1 << 20), b""):
                    h.update(chunk)
                    fout.write(chunk)
                    size += len(chunk)
            sha = h.hexdigest()
            if con.execute("SELECT 1 FROM items WHERE sha=?", (sha,)).fetchone():
                os.remove(tmp)
                dupes += 1
            else:
                kind = "video" if ext in VIDEO_EXT else "photo"
                rd = rel_dir_of(member)
                ts = (meta.get((rd, name)) or meta.get((rd, base_title(name)))
                      or (exif_ts(tmp) if kind == "photo" else video_ts(tmp)) or filename_ts(name))
                folder = datetime.fromtimestamp(ts).strftime("%Y/%Y-%m") if ts else "unknown-date"
                stem, e = os.path.splitext(name)
                rel, i = f"photos/{folder}/{name}", 1
                while os.path.exists(os.path.join(lib, rel)):
                    rel, i = f"photos/{folder}/{stem}_{i}{e}", i + 1
                os.makedirs(os.path.dirname(os.path.join(lib, rel)), exist_ok=True)
                shutil.move(tmp, os.path.join(lib, rel))
                if ts:
                    os.utime(os.path.join(lib, rel), (ts, ts))
                src_key = f"{rd}/{os.path.splitext(base_title(name))[0]}".lower()
                con.execute("INSERT INTO items(rel, sha, size, kind, name, src_key, ts) VALUES(?,?,?,?,?,?,?)",
                            (rel, sha, size, kind, name, src_key, ts))
                added += 1
            con.execute("INSERT OR IGNORE INTO ingested VALUES(?,?)", (src, member))
            if (added + dupes) % 200 == 0:
                con.commit()
                print(f"  {added} added, {dupes} exact duplicates skipped ({time.time() - started:.0f}s)")
        con.commit()
    # Live Photos: the .MOV shares its name with the still; it follows the photo.
    con.execute("""UPDATE items SET companion_of = (
                       SELECT p.id FROM items p WHERE p.kind='photo' AND p.src_key=items.src_key LIMIT 1)
                   WHERE kind='video' AND companion_of IS NULL""")
    for v in con.execute("""SELECT v.id, v.rel, v.name, p.rel AS prel, p.ts FROM items v JOIN items p
                            ON p.id = v.companion_of WHERE v.ts IS NULL AND p.ts IS NOT NULL""").fetchall():
        rel = f"{os.path.dirname(v['prel'])}/{v['name']}"
        if not os.path.exists(os.path.join(lib, rel)):
            shutil.move(os.path.join(lib, v["rel"]), os.path.join(lib, rel))
            os.utime(os.path.join(lib, rel), (v["ts"], v["ts"]))
            con.execute("UPDATE items SET rel=?, ts=? WHERE id=?", (rel, v["ts"], v["id"]))
    con.commit()
    shutil.rmtree(incoming, ignore_errors=True)
    print(f"Done: {added} files added, {dupes} exact duplicates skipped.")


# ---------------------------------------------------------------- analyze

def dhash(img):
    g = np.asarray(img.convert("L").resize((9, 8), Image.LANCZOS), dtype=np.int16)
    bits = (g[:, 1:] > g[:, :-1]).flatten()
    return f"{int(''.join('1' if b else '0' for b in bits), 2):016x}"


def sharpness(img):
    g = img.convert("L")
    g.thumbnail((800, 800))
    a = np.asarray(g, dtype=np.float32)
    lap = 4 * a[1:-1, 1:-1] - a[:-2, 1:-1] - a[2:, 1:-1] - a[1:-1, :-2] - a[1:-1, 2:]
    return float(lap.var())


def analyze_one(args):
    lib, item_id, rel, kind = args
    path = os.path.join(lib, rel)
    thumb = os.path.join(lib, ".thumbs", f"{item_id}.jpg")
    out = {"id": item_id}
    try:
        if kind == "photo":
            with Image.open(path) as im:
                exif = im.getexif()
                make = (str(exif.get(271, "")) + " " + str(exif.get(272, ""))).strip(" \x00")
                im = ImageOps.exif_transpose(im)
                im.draft("RGB", (1200, 1200))
                im = im.convert("RGB")
                out.update(w=im.width, h=im.height, camera=make or None)
                out["sharp"] = sharpness(im)
                out["bright"] = float(np.asarray(im.convert("L"), dtype=np.float32).mean())
                out["dhash"] = dhash(im)
                im.thumbnail((400, 400))
                im.save(thumb, "JPEG", quality=80)
        else:
            info = ffprobe(path)
            fmt = info.get("format", {})
            v = next((s for s in info.get("streams", []) if s.get("codec_type") == "video"), {})
            dur = float(fmt.get("duration") or 0)
            out.update(duration=dur, w=v.get("width"), h=v.get("height"),
                       camera=fmt.get("tags", {}).get("com.apple.quicktime.model"))
            subprocess.run(["ffmpeg", "-v", "quiet", "-y", "-ss", str(min(1.0, dur / 2)), "-i", path,
                            "-frames:v", "1", "-vf", "scale=400:400:force_original_aspect_ratio=decrease",
                            thumb], timeout=120)
            if os.path.exists(thumb):
                with Image.open(thumb) as im:
                    out["dhash"] = dhash(im)
                    out["bright"] = float(np.asarray(im.convert("L"), dtype=np.float32).mean())
    except Exception as e:
        out["error"] = str(e)
    return out


def hamming(a, b):
    return bin(int(a, 16) ^ int(b, 16)).count("1")


def build_groups(con, burst_window=30, burst_dist=10, global_dist=4):
    rows = con.execute("""SELECT id, kind, ts, dhash FROM items
                          WHERE status='active' AND dhash IS NOT NULL AND companion_of IS NULL""").fetchall()
    parent = {r["id"]: r["id"] for r in rows}

    def find(x):
        while parent[x] != x:
            parent[x] = parent[parent[x]]
            x = parent[x]
        return x

    def union(a, b):
        parent[find(a)] = find(b)

    timed = sorted((r for r in rows if r["ts"]), key=lambda r: r["ts"])
    for i, a in enumerate(timed):
        for b in timed[i + 1:]:
            if b["ts"] - a["ts"] > burst_window:
                break
            if a["kind"] == b["kind"] and hamming(a["dhash"], b["dhash"]) <= burst_dist:
                union(a["id"], b["id"])
    # Re-saved copies (WhatsApp, edits, downloads) can be years apart: any two hashes within
    # global_dist bits share at least one of five 13-bit chunks exactly.
    buckets = defaultdict(list)
    for r in rows:
        v = int(r["dhash"], 16)
        for c in range(5):
            buckets[(r["kind"], c, (v >> (c * 13)) & 0x1FFF)].append(r)
    for bucket in buckets.values():
        if len(bucket) > 400:  # flat/blank images all hash alike; not useful
            continue
        for i, a in enumerate(bucket):
            for b in bucket[i + 1:]:
                if find(a["id"]) != find(b["id"]) and hamming(a["dhash"], b["dhash"]) <= global_dist:
                    union(a["id"], b["id"])
    groups = defaultdict(list)
    for r in rows:
        groups[find(r["id"])].append(r["id"])
    con.execute("DELETE FROM grp")
    con.executemany("INSERT INTO grp VALUES(?,?)",
                    [(i, gid) for gid, ids in groups.items() if len(ids) > 1 for i in ids])
    con.commit()
    return sum(1 for ids in groups.values() if len(ids) > 1)


def smart_label(lib, con):
    try:
        import torch
        from transformers import CLIPModel, CLIPProcessor
    except ImportError:
        print("Skipping --smart: run `pip3 install torch transformers` first.")
        return
    device = "mps" if torch.backends.mps.is_available() else "cpu"
    model = CLIPModel.from_pretrained("openai/clip-vit-base-patch32").to(device).eval()
    proc = CLIPProcessor.from_pretrained("openai/clip-vit-base-patch32")
    keys = list(SMART_LABELS)

    def unit(feat):
        # transformers 5 returns a model output object instead of a tensor here.
        feat = feat if isinstance(feat, torch.Tensor) else feat.pooler_output
        return feat / feat.norm(dim=-1, keepdim=True)

    with torch.no_grad():
        text = proc(text=list(SMART_LABELS.values()), return_tensors="pt", padding=True).to(device)
        tfeat = unit(model.get_text_features(**text))
    rows = con.execute("SELECT id FROM items WHERE kind='photo' AND analyzed=1 AND smart_done=0").fetchall()
    print(f"Smart labelling {len(rows)} photos on {device}...")
    for start in range(0, len(rows), 64):
        batch, ids = [], []
        for r in rows[start:start + 64]:
            p = os.path.join(lib, ".thumbs", f"{r['id']}.jpg")
            if os.path.exists(p):
                batch.append(Image.open(p).convert("RGB"))
                ids.append(r["id"])
        if not batch:
            continue
        with torch.no_grad():
            feat = unit(model.get_image_features(**proc(images=batch, return_tensors="pt").to(device)))
            probs = (100 * feat @ tfeat.T).softmax(dim=-1).cpu().numpy()
        con.executemany("UPDATE items SET label=?, label_score=?, smart_done=1 WHERE id=?",
                        [(keys[p.argmax()], float(p.max()), i) for p, i in zip(probs, ids)])
        con.commit()
        print(f"  {min(start + 64, len(rows))}/{len(rows)}")


def analyze(lib, smart=False, workers=None):
    con = connect(lib)
    os.makedirs(os.path.join(lib, ".thumbs"), exist_ok=True)
    todo = [(lib, r["id"], r["rel"], r["kind"]) for r in
            con.execute("SELECT id, rel, kind FROM items WHERE analyzed=0 AND status='active'")]
    print(f"Analyzing {len(todo)} files...")
    started = time.time()
    cols = ["w", "h", "camera", "dhash", "sharp", "bright", "duration"]
    with ProcessPoolExecutor(workers or os.cpu_count()) as pool:
        for n, out in enumerate(pool.map(analyze_one, todo, chunksize=8), 1):
            if "error" in out:
                print(f"  could not read item {out['id']}: {out['error']}")
            con.execute(f"UPDATE items SET {', '.join(c + '=?' for c in cols)}, analyzed=1 WHERE id=?",
                        [out.get(c) for c in cols] + [out["id"]])
            if n % 200 == 0:
                con.commit()
                print(f"  {n}/{len(todo)} ({time.time() - started:.0f}s)")
    con.commit()
    if smart:
        smart_label(lib, con)
    print(f"Found {build_groups(con)} groups of similar photos/videos.")


# ---------------------------------------------------------------- review server

def keeper_score(r, max_px):
    px = (r["w"] or 0) * (r["h"] or 0)
    return (r["camera"] is not None, "-edited" in r["name"], (r["sharp"] or 0) * (px / max_px if max_px else 1), r["size"])


def is_screenshot(r):
    if SCREENSHOT_NAME.search(r["name"]):
        return True
    if r["kind"] != "photo" or r["camera"]:
        return False
    dims = tuple(sorted((r["w"] or 0, r["h"] or 0)))
    return r["name"].lower().endswith(".png") or dims in SCREEN_SIZES


CATEGORIES = [
    ("groups", "Similar & duplicates"),
    ("screenshots", "Screenshots"),
    ("blurry", "Blurry"),
    ("dark", "Too dark"),
    ("short_videos", "Accidental videos (< 3s)"),
    ("smart", "Documents, receipts & memes"),
    ("received", "Saved / received images"),
    ("big_videos", "Biggest videos"),
    ("trash", "Trash"),
]


class Review:
    def __init__(self, lib):
        self.lib = lib
        self.con = connect(lib)

    def item_json(self, r):
        companions = self.con.execute("SELECT id, size FROM items WHERE companion_of=? AND status=?",
                                      (r["id"], r["status"])).fetchall()
        return {"id": r["id"], "name": r["name"], "kind": r["kind"], "rel": r["rel"],
                "size": r["size"] + sum(c["size"] for c in companions),
                "date": datetime.fromtimestamp(r["ts"]).strftime("%b %d, %Y %H:%M") if r["ts"] else "",
                "w": r["w"], "h": r["h"], "sharp": round(r["sharp"] or 0), "camera": r["camera"],
                "duration": r["duration"], "label": r["label"], "live": bool(companions)}

    def active(self, where, params=(), order="ts"):
        return self.con.execute(f"""SELECT * FROM items WHERE status='active' AND companion_of IS NULL
                                    AND analyzed=1 AND ok_flag=0 AND {where} ORDER BY {order}""", params).fetchall()

    def category(self, cat, q):
        blur = float(q.get("blur", 60))
        if cat == "groups":
            return self.groups()
        if cat == "trash":
            rows = self.con.execute("SELECT * FROM items WHERE status='trash' AND companion_of IS NULL ORDER BY ts").fetchall()
        elif cat == "screenshots":
            rows = [r for r in self.active("1") if is_screenshot(r)]
        elif cat == "blurry":
            rows = [r for r in self.active("kind='photo' AND sharp < ?", (blur,), "sharp") if not is_screenshot(r)]
        elif cat == "dark":
            rows = self.active("bright < 25", order="bright")
        elif cat == "short_videos":
            rows = self.active("kind='video' AND duration > 0 AND duration < 3")
        elif cat == "smart":
            rows = self.active(f"label IN ({','.join('?' * len(JUNK_LABELS))}) AND label_score > 0.7",
                               JUNK_LABELS, "label, ts")
        elif cat == "received":
            rows = [r for r in self.active("kind='photo' AND camera IS NULL") if not is_screenshot(r)]
        elif cat == "big_videos":
            rows = self.active("kind='video'", order="size DESC")[:300]
        else:
            rows = []
        return {"items": [self.item_json(r) for r in rows]}

    def groups(self):
        rows = self.con.execute("""SELECT i.*, g.gid FROM items i JOIN grp g ON g.item_id = i.id
                                   WHERE i.status='active' ORDER BY i.ts""").fetchall()
        by_gid = defaultdict(list)
        for r in rows:
            by_gid[r["gid"]].append(r)
        out = []
        for members in by_gid.values():
            if len(members) < 2 or all(m["ok_group"] for m in members):
                continue
            max_px = max((m["w"] or 0) * (m["h"] or 0) for m in members)
            keep = max(members, key=lambda m: keeper_score(m, max_px))
            items = [dict(self.item_json(m), keep=m["id"] == keep["id"]) for m in members]
            out.append({"gid": members[0]["gid"], "items": items})
        return {"groups": out}

    def counts(self):
        out = {}
        for key, _ in CATEGORIES:
            data = self.category(key, {})
            out[key] = len(data.get("groups", data.get("items", [])))
        return out

    def ids_with_companions(self, ids):
        ids = list(ids)
        extra = [r[0] for r in self.con.execute(
            f"SELECT id FROM items WHERE companion_of IN ({','.join('?' * len(ids))})", ids)] if ids else []
        return ids + extra

    def move(self, ids, to_trash):
        moved = 0
        for i in self.ids_with_companions(ids):
            r = self.con.execute("SELECT rel FROM items WHERE id=?", (i,)).fetchone()
            if not r:
                continue
            live, trashed = os.path.join(self.lib, r["rel"]), os.path.join(self.lib, "_trash", r["rel"])
            src, dst = (live, trashed) if to_trash else (trashed, live)
            if os.path.exists(src):
                os.makedirs(os.path.dirname(dst), exist_ok=True)
                shutil.move(src, dst)
            self.con.execute("UPDATE items SET status=? WHERE id=?", ("trash" if to_trash else "active", i))
            moved += 1
        self.con.commit()
        return moved

    def mark_ok(self, ids, column):
        self.con.executemany(f"UPDATE items SET {column}=1 WHERE id=?", [(i,) for i in ids])
        self.con.commit()

    def empty_trash(self):
        rows = self.con.execute("SELECT id, rel, size FROM items WHERE status='trash'").fetchall()
        for r in rows:
            p = os.path.join(self.lib, "_trash", r["rel"])
            if os.path.exists(p):
                os.remove(p)
        self.con.execute("UPDATE items SET status='deleted' WHERE status='trash'")
        self.con.commit()
        return {"deleted": len(rows), "bytes": sum(r["size"] for r in rows)}

    def path_of(self, item_id):
        r = self.con.execute("SELECT rel, status FROM items WHERE id=?", (item_id,)).fetchone()
        if not r:
            return None
        return os.path.join(self.lib, "_trash" if r["status"] == "trash" else "", r["rel"])


def make_handler(review):
    ui = open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "ui.html"), "rb").read()

    class Handler(BaseHTTPRequestHandler):
        def log_message(self, *a):
            pass

        def send(self, body, ctype="application/json", code=200, extra=None):
            if not isinstance(body, bytes):
                body = json.dumps(body).encode()
            self.send_response(code)
            self.send_header("Content-Type", ctype)
            self.send_header("Content-Length", str(len(body)))
            for k, v in (extra or {}).items():
                self.send_header(k, v)
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            u = urlparse(self.path)
            q = {k: v[0] for k, v in parse_qs(u.query).items()}
            parts = u.path.strip("/").split("/")
            if u.path == "/":
                return self.send(ui, "text/html; charset=utf-8")
            if parts[0] == "api" and parts[1] == "categories":
                return self.send({"categories": [{"key": k, "title": t} for k, t in CATEGORIES],
                                  "counts": review.counts()})
            if parts[0] == "api" and parts[1] == "category":
                return self.send(review.category(parts[2], q))
            if parts[0] == "thumb":
                p = os.path.join(review.lib, ".thumbs", f"{int(parts[1])}.jpg")
                if os.path.exists(p):
                    return self.send(open(p, "rb").read(), "image/jpeg", extra={"Cache-Control": "max-age=86400"})
                return self.send(b"", "image/jpeg", 404)
            if parts[0] == "full":
                return self.full(int(parts[1]))
            self.send({"error": "not found"}, code=404)

        def full(self, item_id):
            path = review.path_of(item_id)
            if not path or not os.path.exists(path):
                return self.send(b"", "text/plain", 404)
            ext = os.path.splitext(path)[1].lower()
            if ext in {".heic", ".heif", ".dng", ".nef", ".tif", ".tiff"}:
                with Image.open(path) as im:
                    im = ImageOps.exif_transpose(im).convert("RGB")
                    im.thumbnail((2400, 2400))
                    buf = BytesIO()
                    im.save(buf, "JPEG", quality=88)
                return self.send(buf.getvalue(), "image/jpeg")
            size = os.path.getsize(path)
            ctype = mimetypes.guess_type(path)[0] or "application/octet-stream"
            if ext == ".mov":
                ctype = "video/quicktime"
            start, end = 0, size - 1
            rng = self.headers.get("Range")
            if rng:
                m = re.match(r"bytes=(\d*)-(\d*)", rng)
                start = int(m[1]) if m[1] else size - int(m[2])
                end = int(m[2]) if m[1] and m[2] else size - 1
            length = end - start + 1
            self.send_response(206 if rng else 200)
            self.send_header("Content-Type", ctype)
            self.send_header("Accept-Ranges", "bytes")
            self.send_header("Content-Length", str(length))
            if rng:
                self.send_header("Content-Range", f"bytes {start}-{end}/{size}")
            self.end_headers()
            with open(path, "rb") as f:
                f.seek(start)
                while length > 0:
                    chunk = f.read(min(1 << 20, length))
                    if not chunk:
                        break
                    try:
                        self.wfile.write(chunk)
                    except (BrokenPipeError, ConnectionResetError):
                        return
                    length -= len(chunk)

        def do_POST(self):
            body = json.loads(self.rfile.read(int(self.headers.get("Content-Length", 0))) or b"{}")
            ids = [int(i) for i in body.get("ids", [])]
            action = urlparse(self.path).path.rsplit("/", 1)[-1]
            if action == "trash":
                return self.send({"moved": review.move(ids, True)})
            if action == "restore":
                return self.send({"moved": review.move(ids, False)})
            if action == "keep_group":
                review.mark_ok(ids, "ok_group")
                return self.send({"ok": True})
            if action == "keep_flag":
                review.mark_ok(ids, "ok_flag")
                return self.send({"ok": True})
            if action == "empty_trash":
                return self.send(review.empty_trash())
            self.send({"error": "unknown action"}, code=404)

    return Handler


def serve(lib, port):
    review = Review(lib)
    server = ThreadingHTTPServer(("127.0.0.1", port), make_handler(review))
    print(f"Review your photos at http://localhost:{port}  (Ctrl+C to stop)")
    server.serve_forever()


def main():
    p = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = p.add_subparsers(dest="cmd", required=True)
    s = sub.add_parser("ingest", help="copy unique photos/videos from zips or folders into the library")
    s.add_argument("library")
    s.add_argument("sources", nargs="+")
    a = sub.add_parser("analyze", help="thumbnails, quality scores and similarity groups")
    a.add_argument("library")
    a.add_argument("--smart", action="store_true", help="also tag documents/receipts/memes with CLIP")
    a.add_argument("--workers", type=int)
    v = sub.add_parser("serve", help="open the review UI")
    v.add_argument("library")
    v.add_argument("--port", type=int, default=8765)
    args = p.parse_args()
    lib = os.path.abspath(os.path.expanduser(args.library))
    if args.cmd == "ingest":
        ingest(lib, args.sources)
    elif args.cmd == "analyze":
        analyze(lib, args.smart, args.workers)
    else:
        serve(lib, args.port)


if __name__ == "__main__":
    main()
