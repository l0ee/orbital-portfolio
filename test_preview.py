"""Standard-library checks for the local preview's asset boundary."""
import tempfile
import threading
import unittest
from http.client import HTTPConnection
from http.server import ThreadingHTTPServer
from pathlib import Path
from unittest import mock

import preview
from preview import Preview


class PreviewTests(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.server = ThreadingHTTPServer(("127.0.0.1", 0), Preview)
        cls.thread = threading.Thread(target=cls.server.serve_forever, daemon=True)
        cls.thread.start()

    @classmethod
    def tearDownClass(cls):
        cls.server.shutdown()
        cls.server.server_close()
        cls.thread.join()

    def request(self, method, path):
        connection = HTTPConnection("127.0.0.1", self.server.server_port, timeout=3)
        try:
            connection.request(method, path)
            response = connection.getresponse()
            return response.status, dict(response.getheaders()), response.read()
        finally:
            connection.close()

    def test_assets_and_security_headers(self):
        for path, mime in [
            ("/", "text/html"),
            ("/index.html", "text/html"),
            ("/styles.css", "text/css"),
            ("/site-config.js", "text/javascript"),
            ("/app.js", "text/javascript"),
        ]:
            with self.subTest(path=path):
                status, headers, body = self.request("GET", path)
                self.assertEqual(status, 200)
                self.assertTrue(headers["Content-Type"].startswith(mime))
                self.assertEqual(headers["X-Content-Type-Options"], "nosniff")
                self.assertIn("connect-src 'none'", headers["Content-Security-Policy"])
                self.assertTrue(body)

    def test_favicon_no_content(self):
        status, _headers, body = self.request("GET", "/favicon.ico")
        self.assertEqual(status, 204)
        self.assertEqual(body, b"")

    def test_head(self):
        status, headers, body = self.request("HEAD", "/")
        self.assertEqual(status, 200)
        self.assertGreater(int(headers["Content-Length"]), 0)
        self.assertEqual(body, b"")

    def test_private_files_are_not_served(self):
        for path in [
            "/README.md",
            "/LICENSE",
            "/docs/customization-guide.md",
            "/docs/screenshots/hero-desktop.png",
            "/preview.py",
            "/test_preview.py",
            "/test_browser.cjs",
            "/../README.md",
            "/%2e%2e/README.md",
            "/.git/config",
        ]:
            with self.subTest(path=path):
                self.assertEqual(self.request("GET", path)[0], 404)

    def test_missing_and_symlinked_assets_return_404(self):
        with tempfile.TemporaryDirectory() as tmp:
            root = Path(tmp)
            outside = root.parent / f"{root.name}-outside.js"
            outside.write_text("console.log('outside');", encoding="utf-8")
            try:
                (root / "site-config.js").symlink_to(outside)
                with mock.patch.object(preview, "ROOT", root):
                    self.assertEqual(self.request("GET", "/app.js")[0], 404)
                    self.assertEqual(self.request("GET", "/site-config.js")[0], 404)
            finally:
                outside.unlink(missing_ok=True)


if __name__ == "__main__":
    unittest.main()
