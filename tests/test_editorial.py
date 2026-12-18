import base64
import http.client
import json
from pathlib import Path
import shutil
import tempfile
import threading
import unittest

from admin import EditorServer, ROOT, Workspace


class EditorialTests(unittest.TestCase):
    def setUp(self):
        self.temp = tempfile.TemporaryDirectory()
        self.addCleanup(self.temp.cleanup)
        self.root = Path(self.temp.name)
        for folder in ("js", "scripts", "templates"):
            shutil.copytree(ROOT / folder, self.root / folder)
        for source in (*ROOT.glob("*.html"), ROOT / "sitemap.xml"):
            shutil.copy2(source, self.root / source.name)
        self.workspace = Workspace(self.root)

    def test_edit_create_preview_publish_withdraw_and_restore(self):
        ws = self.workspace
        listing = ws.listing()
        self.assertIn("family-south-10-days", {row["slug"] for row in listing["articles"]})
        slug = "family-south-10-days"
        current = ws.get(slug)
        page_path = self.root / f"article-{slug}.html"
        original = page_path.read_bytes()
        img = base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jFr0AAAAASUVORK5CYII=")
        upload = ws.upload(img)
        fields = {**current["article"], "titleZh": "本機測試旅誌", "titleEn": "Test Article", "img": upload}
        gif = base64.b64decode("R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7")
        inline_upload = ws.upload(gif)
        fields["sections"][0]["bodyEn"] += f'<p><img src="./{inline_upload}" alt="Test inline"></p>'
        draft = ws.change(slug, {"version": current["version"], "article": fields}, "save")
        self.assertTrue(draft["draft"])
        self.assertEqual(page_path.read_bytes(), original)
        with self.assertRaises(ValueError):
            ws.change(slug, {"version": current["version"]}, "discard")
        preview = ws.preview(slug, "en")
        self.assertIn('lang="en"', preview)
        self.assertIn("Test Article", preview)
        self.assertNotIn("tracking.js", preview)
        self.assertIn(f'src="./{inline_upload}"', preview)
        self.assertEqual(ws.asset(inline_upload).read_bytes(), gif)
        self.assertFalse((self.root / inline_upload).exists())
        published = ws.change(slug, {"version": draft["version"], "article": fields}, "publish")
        self.assertFalse(published["draft"])
        self.assertIn("本機測試旅誌", page_path.read_text())
        self.assertEqual((self.root / upload).read_bytes(), img)
        self.assertEqual((self.root / inline_upload).read_bytes(), gif)
        self.assertIn(f'src="./{inline_upload}"', ws.get(slug)["article"]["sections"][0]["bodyEn"])
        self.assertEqual(published["article"]["stays"], current["article"]["stays"])
        self.assertEqual(published["article"]["galleryImages"][0]["url"], upload)
        self.assertEqual(len(published["article"]["galleryImages"]), len(current["article"]["galleryImages"]))
        ws.node("--check")

        sitemap_path = self.root / "sitemap.xml"
        withdrawn = ws.change(slug, {"version": published["version"]}, "withdraw")
        self.assertTrue(withdrawn["withdrawn"])
        self.assertNotIn(f"article-{slug}.html", sitemap_path.read_text())
        self.assertNotIn("本機測試旅誌", page_path.read_text())
        self.assertIn("noindex", page_path.read_text())
        self.assertNotIn("本機測試旅誌", (self.root / "js/editorial-overrides.js").read_text())
        self.assertFalse(any(a["slug"] == slug for a in ws.catalog()["articles"]))
        restored = ws.change(slug, {"version": withdrawn["version"], "article": withdrawn["article"]}, "publish")
        self.assertTrue(restored["published"])
        self.assertIn(f"article-{slug}.html", sitemap_path.read_text())
        self.assertIn("本機測試旅誌", page_path.read_text())
        self.assertEqual(restored["article"]["id"], current["article"]["id"])
        ws.node("--check")

        new_slug = "test-local-editor-new"
        new = ws.get(new_slug)
        added = ws.change(new_slug, {"version": new["version"], "article": fields}, "publish")
        self.assertTrue(added["published"])
        self.assertIn(f"article-{new_slug}.html", sitemap_path.read_text())
        self.assertIn(new_slug, (self.root / "article.html").read_text())
        self.assertTrue((self.root / f"article-{new_slug}.html").is_file())
        ws.node("--check")

    def test_input_and_http_guards(self):
        ws = self.workspace
        with self.assertRaises(ValueError):
            ws.draft_path("../index")
        with self.assertRaises(FileNotFoundError):
            ws.asset("../../admin.py")
        with self.assertRaises(ValueError):
            ws.upload(b"<svg></svg>")

        with EditorServer(0, ws) as server:
            thread = threading.Thread(target=server.serve_forever, daemon=True)
            thread.start()
            try:
                conn = http.client.HTTPConnection("127.0.0.1", server.server_port, timeout=10)
                self.addCleanup(conn.close)
                conn.request("GET", "/")
                response = conn.getresponse()
                self.assertEqual(response.status, 200)
                self.assertIn(server.token.encode(), response.read())
                conn.request("GET", "/api/articles")
                response = conn.getresponse()
                self.assertEqual(response.status, 403)
                response.read()
                conn.request("GET", "/api/articles", headers={"X-Editor-Token": server.token})
                response = conn.getresponse()
                self.assertEqual(response.status, 200)
                self.assertIn("family-south-10-days", {row["slug"] for row in json.loads(response.read())["articles"]})
                conn.request("POST", "/api/upload", body=b"image",
                             headers={"X-Editor-Token": server.token, "Origin": "https://example.com"})
                response = conn.getresponse()
                self.assertEqual(response.status, 403)
                response.read()
                conn.request("GET", "/", headers={"Host": "example.com"})
                response = conn.getresponse()
                self.assertEqual(response.status, 403)
                response.read()
            finally:
                server.shutdown()
                thread.join()


if __name__ == "__main__":
    unittest.main()
