#!/usr/bin/env python3
"""Next Stop: New Zealand local article editor. Run: python3 admin.py --open."""
import argparse
from hashlib import sha256
from html.parser import HTMLParser
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
import json
import mimetypes
import os
from pathlib import Path
import re
import secrets
import tempfile
import threading
from urllib.parse import parse_qs, unquote, urlsplit
from xml.etree import ElementTree
import webbrowser

from datetime import date, datetime
import subprocess
from zoneinfo import ZoneInfo

LIMIT = 12 * 1024 * 1024
MIME = {"png": "image/png", "jpg": "image/jpeg", "webp": "image/webp", "gif": "image/gif", "avif": "image/avif"}


def atomic_batch(files):
    """Stage writes before replacing files, and restore originals if replacement fails."""
    pending = {}
    originals = {}
    replaced = []
    try:
        for path, payload in files.items():
            path.parent.mkdir(parents=True, exist_ok=True)
            originals[path] = path.read_bytes() if path.exists() else None
            if payload is None:
                pending[path] = None
                continue
            with tempfile.NamedTemporaryFile(dir=path.parent, delete=False) as handle:
                pending[path] = Path(handle.name)
                handle.write(payload.encode("utf-8") if isinstance(payload, str) else payload)
            pending[path].chmod((path.stat().st_mode & 0o777) if path.exists() else 0o644)
        for path, staged in pending.items():
            if staged is None:
                path.unlink(missing_ok=True)
            else:
                os.replace(staged, path)
            replaced.append(path)
    except OSError:
        for path in reversed(replaced):
            if originals[path] is None:
                path.unlink(missing_ok=True)
            else:
                atomic_batch({path: originals[path]})
        raise
    finally:
        for path in pending.values():
            if path is not None:
                path.unlink(missing_ok=True)


ROOT = Path(__file__).resolve().parent
OVERRIDES = "js/editorial-overrides.js"
PREFIX = "window.NSNZ_EDITORIAL_OVERRIDES = "
SLUG = re.compile(r"[a-z0-9]+(?:-[a-z0-9]+)*")
UPLOAD = re.compile(r"assets/editorial/[0-9a-f]{64}\.(?:png|jpg|webp|gif|avif)")
TEXT_KEYS = ("titleZh", "titleEn", "summaryZh", "summaryEn", "geoFactZh", "geoFactEn",
             "altZh", "altEn", "perspectiveZh", "perspectiveEn")
SECTION_KEYS = ("headingZh", "headingEn", "bodyZh", "bodyEn")
FAQ_KEYS = ("qZh", "qEn", "aZh", "aEn")


def json_text(data, *, pretty=False):
    return json.dumps(data, ensure_ascii=False, indent=2 if pretty else None)


def digest(data):
    return sha256(json.dumps(data, sort_keys=True, ensure_ascii=False).encode()).hexdigest()


def read_json(path):
    return json.loads(path.read_text(encoding="utf-8"))


def valid_slug(value):
    if not isinstance(value, str) or len(value) > 96 or not SLUG.fullmatch(value):
        raise ValueError("網址代號只能使用小寫英文字母、數字和連字號。")
    return value


def image_type(data):
    if data.startswith(b"\x89PNG\r\n\x1a\n"):
        return "png"
    if data.startswith(b"\xff\xd8\xff"):
        return "jpg"
    if data[:6] in (b"GIF87a", b"GIF89a"):
        return "gif"
    if data[:4] == b"RIFF" and data[8:12] == b"WEBP":
        return "webp"
    if data[4:12] in (b"ftypavif", b"ftypavis"):
        return "avif"
    raise ValueError("僅接受 PNG、JPEG、GIF、WebP 或 AVIF 圖片。")


class EditorialImageReferences(HTMLParser):
    def __init__(self):
        super().__init__()
        self.paths = set()

    def add(self, value):
        if not value:
            return
        try:
            url = urlsplit(value.strip())
        except ValueError:
            return
        if (not url.scheme and not url.netloc) or (
                url.scheme == "https" and url.netloc == "nextstopnewzealand.github.io"):
            path = unquote(url.path).removeprefix("./").lstrip("/")
            if UPLOAD.fullmatch(path):
                self.paths.add(path)

    def handle_starttag(self, tag, attrs):
        for name, value in attrs:
            if (tag, name) in {("img", "src"), ("a", "href"), ("video", "poster")}:
                self.add(value)
            elif tag in {"img", "source"} and name == "srcset" and value:
                for item in value.split(","):
                    parts = item.split()
                    if parts:
                        self.add(parts[0])


def image_references(article):
    references = EditorialImageReferences()
    references.add(article["img"])
    for section in article["sections"]:
        for key in ("bodyZh", "bodyEn"):
            references.feed(section[key])
            references.close()
            references.reset()
    return references.paths


class Workspace:
    def __init__(self, root=ROOT):
        self.root = root.resolve()
        self.drafts = self.root / ".editorial-drafts"
        self.lock = threading.RLock()

    def overrides(self):
        raw = (self.root / OVERRIDES).read_text(encoding="utf-8").strip()
        if not raw.startswith(PREFIX) or not raw.endswith(";"):
            raise ValueError("無法讀取文章的本機發布設定。")
        return json.loads(raw[len(PREFIX):-1])

    def node(self, *args):
        try:
            result = subprocess.run(
                ["node", "scripts/build-articles.mjs", *map(str, args)],
                cwd=self.root, capture_output=True, text=True, timeout=45, check=True)
        except FileNotFoundError as error:
            raise ValueError("找不到 Node.js。請確認 node 可以在終端機執行。") from error
        except subprocess.CalledProcessError as error:
            raise ValueError(f"文章產生失敗：{error.stderr[-1500:]}") from error
        except subprocess.TimeoutExpired as error:
            raise ValueError("產生文章逾時，原有發布檔未變更。") from error
        return result.stdout

    def catalog(self):
        return json.loads(self.node("--catalog"))

    def draft_path(self, slug):
        return self.drafts / f"{valid_slug(slug)}.json"

    def archive(self, slug):
        return self.drafts / "withdrawn" / f"{valid_slug(slug)}.json"

    def get(self, slug, catalog=None, *, include_draft=True):
        valid_slug(slug)
        catalog = self.catalog() if catalog is None else catalog
        published = next((row for row in catalog["articles"] if row["slug"] == slug), None)
        withdrawn = self.overrides().get(slug, {}).get("withdrawn", False)
        archived = self.archive(slug)
        article = published or (read_json(archived) if withdrawn and archived.is_file() else None)
        if withdrawn and article is None:
            raise ValueError("這篇已下架，本機沒有下架備份。可從 Git 歷史找回內容。")
        draft_path = self.draft_path(slug)
        draft = read_json(draft_path) if draft_path.is_file() else None
        return {"article": draft["article"] if include_draft and draft else article,
                "version": digest([article, bool(withdrawn), draft]),
                "draft": bool(draft), "published": bool(published), "withdrawn": bool(withdrawn)}

    def listing(self):
        catalog = self.catalog()
        drafts = {p.stem: read_json(p)["article"] for p in self.drafts.glob("*.json")}
        published = {a["slug"]: a for a in catalog["articles"]}
        withdrawn = {slug for slug, change in self.overrides().items() if change.get("withdrawn")}
        entries = []
        for slug in sorted(published.keys() | drafts.keys() | withdrawn):
            archive = self.archive(slug)
            record = drafts.get(slug) or published.get(slug) or (read_json(archive) if archive.is_file() else {})
            entries.append({"slug": slug, "title": record.get("titleZh") or slug,
                            "draft": slug in drafts, "published": slug in published, "withdrawn": slug in withdrawn})
        return {"articles": entries, "categories": catalog["categories"]}

    def asset(self, path):
        if UPLOAD.fullmatch(path):
            staged = self.drafts / "uploads" / Path(path).name
            if staged.is_file():
                return staged
        resolved = (self.root / path).resolve()
        if not resolved.is_relative_to(self.root):
            raise FileNotFoundError("找不到資源。")
        rel = resolved.relative_to(self.root)
        if (len(rel.parts) < 2 or rel.parts[0] not in {"assets", "紐西蘭照片", "css"} or
                resolved.suffix.lower() not in {".css", ".png", ".jpg", ".jpeg", ".gif", ".webp", ".avif", ".svg", ".ico", ".bmp"}
                or not resolved.is_file()):
            raise FileNotFoundError("找不到資源。")
        return resolved

    def upload(self, body):
        ext = image_type(body)
        name = f"{sha256(body).hexdigest()}.{ext}"
        atomic_batch({self.drafts / "uploads" / name: body})
        return f"assets/editorial/{name}"

    def fields(self, proposed, catalog, *, require_content):
        if not isinstance(proposed, dict):
            raise ValueError("文章資料必須是 JSON 物件。")

        def text(obj, key, max_size=120_000):
            value = obj.get(key, "")
            if not isinstance(value, str) or len(value) > max_size or "\x00" in value:
                raise ValueError(f"欄位格式錯誤：{key}")
            return value.strip()

        cleaned = {key: text(proposed, key, 5000) for key in (*TEXT_KEYS, "img", "cat", "date")}
        if cleaned["cat"] not in {cat["id"] for cat in catalog["categories"]}:
            raise ValueError("請選擇有效的文章分類。")
        if cleaned["date"]:
            try:
                valid_date = date.fromisoformat(cleaned["date"]).isoformat() == cleaned["date"]
            except ValueError:
                valid_date = False
            if not valid_date:
                raise ValueError("日期格式請用 YYYY-MM-DD。")
        cover = cleaned["img"]
        if cover:
            url = urlsplit(cover)
            if re.search(r"""[\s"'<>`\\]""", cover):
                raise ValueError("圖片網址格式錯誤，空格請使用 %20。")
            if url.scheme or url.netloc:
                if url.scheme != "https" or not url.hostname or url.username or url.password:
                    raise ValueError("外部封面請使用 HTTPS。")
            elif require_content:
                self.asset(unquote(url.path.removeprefix("./")))

        for group, keys in (("sections", SECTION_KEYS), ("faqs", FAQ_KEYS)):
            rows = proposed.get(group, [])
            if not isinstance(rows, list) or len(rows) > 100 or any(not isinstance(row, dict) for row in rows):
                raise ValueError(f"欄位格式錯誤：{group}")
            cleaned[group] = [{key: text(row, key) for key in keys} for row in rows]
        if require_content:
            for key in ("titleZh", "titleEn", "summaryZh", "summaryEn", "geoFactZh", "geoFactEn", "date", "img"):
                if not cleaned[key]:
                    raise ValueError(f"產生發布檔或預覽前請填寫 {key}。")
            if not cleaned["sections"] or not any(row["bodyZh"] for row in cleaned["sections"]) or not any(row["bodyEn"] for row in cleaned["sections"]):
                raise ValueError("請至少填寫一段中文與英文正文。")
        return cleaned

    def build(self, overrides, *, preview_slug=None, lang="zh"):
        with tempfile.TemporaryDirectory(prefix="nsnz-editor-") as folder:
            stage = Path(folder)
            candidate = stage / "overrides.json"
            candidate.write_text(json_text(overrides), encoding="utf-8")
            self.node("--stage", stage, "--overrides", candidate, "--language", lang)
            if preview_slug:
                raw = (stage / f"article-{preview_slug}.html").read_text(encoding="utf-8")
                # Preview the article without the site's tracking, background requests or interactive JS.
                raw = re.sub(r"<script\b[^>]*>.*?</script\s*>",
                             lambda m: m[0] if re.match(r'<script src="https://cdn\.tailwindcss\.com"></script>', m[0]) else "",
                             raw, flags=re.IGNORECASE | re.DOTALL)
                return raw.replace("<head>", '<head><base href="/preview/assets/">', 1)
            files = {}
            for path in stage.glob("*.html"):
                dest = self.root / path.name
                contents = path.read_bytes()
                if not dest.is_file() or dest.read_bytes() != contents:
                    files[dest] = contents
            sitemap = stage / "sitemap.xml"
            ElementTree.parse(sitemap)
            contents = sitemap.read_bytes()
            if (self.root / sitemap.name).read_bytes() != contents:
                files[self.root / sitemap.name] = contents
            override_source = (stage / "published-overrides.js").read_bytes()
            dest = self.root / OVERRIDES
            if dest.read_bytes() != override_source:
                files[dest] = override_source
            return files

    def candidate(self, slug, article, catalog, *, prior=None):
        overrides = self.overrides()
        entry = overrides.get(slug, {})
        edited = dict(article)
        if entry.get("withdrawn") and prior:
            # Restore the original reader data (photos, recommendations and numeric ID).
            edited = {**prior, **edited}
        else:
            edited = {**entry.get("fields", {}), **edited}
        if not prior:
            used = [a["id"] for a in catalog["articles"]]
            for record in overrides.values():
                if record.get("id"):
                    used.append(record["id"])
            edited["id"] = max(used, default=0) + 1
            edited.setdefault("perspective", "")
        edited["dateModified"] = datetime.now(ZoneInfo("Asia/Taipei")).date().isoformat()
        overrides[slug] = {"fields": edited}
        return overrides

    def change(self, slug, request, mode):
        catalog = self.catalog()
        current = self.get(slug, catalog)
        if request.get("version") != current["version"]:
            raise ValueError("文章或草稿已變更。請重新整理後再編輯。")
        draft = self.draft_path(slug)
        archive = self.archive(slug)
        previous = self.get(slug, catalog, include_draft=False)["article"]
        if mode == "discard":
            draft.unlink(missing_ok=True)
        elif mode == "withdraw":
            if not current["published"] or current["draft"]:
                raise ValueError("請先處理尚未發布的草稿，再下架已發布文章。")
            overrides = self.overrides()
            overrides[slug] = {"withdrawn": True, "id": previous["id"]}
            files = self.build(overrides)
            files[archive] = json_text(previous)
            atomic_batch(files)
        else:
            fields = self.fields(request.get("article"), catalog, require_content=mode == "publish")
            if draft.is_file() and read_json(draft).get("base") != digest(previous):
                raise ValueError("草稿儲存後，發布版本已變更。請先另存草稿內容，再捨棄這份草稿並重新編輯。")
            if mode == "save":
                atomic_batch({draft: json_text({"article": fields, "base": digest(previous)})})
            elif mode == "publish":
                overrides = self.candidate(slug, fields, catalog, prior=previous)
                files = self.build(overrides)
                for image in image_references(fields):
                    path = self.root / image
                    if not path.is_file():
                        files[path] = self.asset(image).read_bytes()
                files.update({draft: None, archive: None})
                atomic_batch(files)
        return self.get(slug)

    def preview(self, slug, lang):
        catalog = self.catalog()
        current = self.get(slug, catalog)
        if current["article"] is None:
            raise FileNotFoundError("找不到文章。")
        previous = self.get(slug, catalog, include_draft=False)["article"]
        fields = self.fields(current["article"], catalog, require_content=True)
        for image in image_references(fields):
            self.asset(image)
        overrides = self.candidate(slug, fields, catalog, prior=previous)
        return self.build(overrides, preview_slug=slug, lang=lang)


class EditorServer(ThreadingHTTPServer):
    def __init__(self, port, workspace):
        super().__init__(("127.0.0.1", port), Handler)
        self.workspace = workspace
        self.token = secrets.token_urlsafe(32)
        self.origin = f"http://127.0.0.1:{self.server_port}"


class Handler(BaseHTTPRequestHandler):
    def reply(self, payload, code=200, mime="application/json; charset=utf-8", *, csp=None):
        data = payload if isinstance(payload, bytes) else (
            payload.encode("utf-8") if isinstance(payload, str) else json_text(payload).encode("utf-8"))
        self.send_response(code)
        self.send_header("Content-Type", mime)
        self.send_header("Content-Length", str(len(data)))
        self.send_header("Cache-Control", "no-store")
        self.send_header("X-Content-Type-Options", "nosniff")
        self.send_header("Referrer-Policy", "no-referrer")
        self.send_header("X-Frame-Options", "DENY")
        if csp:
            self.send_header("Content-Security-Policy", csp)
        self.end_headers()
        self.wfile.write(data)

    def dispatch(self, write=False):
        try:
            self.handle_request(write)
        except (ValueError, KeyError, TypeError) as error:
            self.reply({"error": str(error)}, 400)
        except FileNotFoundError as error:
            self.reply({"error": str(error) or "找不到資源。"}, 404)
        except OSError as error:
            self.log_error("%s", error)
            self.reply({"error": "無法讀寫本機檔案。請檢查終端機訊息。"}, 500)

    def handle_request(self, write):
        ws = self.server.workspace
        origin = self.server.origin
        if self.headers.get("Host") != urlsplit(origin).netloc:
            return self.reply({"error": f"請用 {origin} 開啟後台。"}, 403)
        parsed = urlsplit(self.path)
        path = unquote(parsed.path)
        if path == "/" and not write:
            doc = (ws.root / "admin.html").read_text(encoding="utf-8")
            return self.reply(doc.replace("__EDITOR_TOKEN__", self.server.token), mime="text/html; charset=utf-8",
                              csp="default-src 'none'; script-src 'unsafe-inline'; style-src 'unsafe-inline'; "
                                  "connect-src 'self'; img-src 'self'; frame-ancestors 'none'; base-uri 'none'; form-action 'none'")
        if not write and path.startswith("/preview/assets/"):
            asset = ws.asset(path.removeprefix("/preview/assets/"))
            mime = mimetypes.guess_type(asset.name)[0] or MIME.get(asset.suffix[1:]) or "application/octet-stream"
            return self.reply(asset.read_bytes(), mime=mime, csp="sandbox; default-src 'none'")
        if not write and (match := re.fullmatch(r"/preview/([a-z0-9-]+)", path)):
            lang = "en" if parse_qs(parsed.query).get("lang") == ["en"] else "zh"
            with ws.lock:
                doc = ws.preview(match[1], lang)
            return self.reply(doc, mime="text/html; charset=utf-8",
                              csp=f"sandbox allow-scripts; default-src 'none'; "
                                  f"script-src https://cdn.tailwindcss.com; img-src {origin} https: data:; "
                                  f"style-src {origin} 'unsafe-inline' https://fonts.googleapis.com; "
                                  f"font-src https://fonts.gstatic.com; base-uri {origin}; frame-ancestors 'none'")
        if not path.startswith("/api/"):
            raise FileNotFoundError("找不到頁面。")
        if self.headers.get("X-Editor-Token") != self.server.token or (write and self.headers.get("Origin") != origin):
            return self.reply({"error": "後台連線已失效，請重新整理頁面。"}, 403)
        with ws.lock:
            if not write and path == "/api/articles":
                return self.reply(ws.listing())
            match = re.fullmatch(r"/api/articles/([a-z0-9-]+)(?:/(save|publish|discard|withdraw))?", path)
            if not write and match and not match[2]:
                return self.reply(ws.get(match[1]))
            if write and (path == "/api/upload" or (match and match[2])):
                length = int(self.headers.get("Content-Length") or 0)
                if not 0 < length <= LIMIT:
                    return self.reply({"error": "檔案或請求太大，上限 12 MB。"}, 413)
                body = self.rfile.read(length)
                if path == "/api/upload":
                    return self.reply({"path": ws.upload(body)}, 201)
                data = json.loads(body)
                if not isinstance(data, dict):
                    raise ValueError("文章資料必須是 JSON 物件。")
                return self.reply(ws.change(match[1], data, match[2]))
        raise FileNotFoundError("找不到編輯端點。")

    def do_GET(self):
        self.dispatch()

    def do_POST(self):
        self.dispatch(write=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8766)
    parser.add_argument("--open", action="store_true", help="在瀏覽器開啟後台")
    args = parser.parse_args()
    with EditorServer(args.port, Workspace()) as server:
        print(f"紐西蘭文章後台 {server.origin} （Ctrl+C 關閉）", flush=True)
        if args.open:
            threading.Thread(target=webbrowser.open, args=(server.origin,), daemon=True).start()
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


if __name__ == "__main__":
    main()
