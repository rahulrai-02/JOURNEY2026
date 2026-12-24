"""
Local development server for 2026 — The Journey.
Serves static files on http://127.0.0.1:8080/ and provides local-only
endpoints to save edits directly to js/timeline-data.js and push to GitHub.
"""

from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import base64
import json
import os
import re
import subprocess

ROOT_DIR = os.path.dirname(os.path.abspath(__file__))
DATA_FILE = os.path.join(ROOT_DIR, "js", "timeline-data.js")
LOGOS_DIR = os.path.join(ROOT_DIR, "assets", "images", "logos")


class JourneyDevHandler(SimpleHTTPRequestHandler):
    def __init__(self, *args, **kwargs):
        super().__init__(*args, directory=ROOT_DIR, **kwargs)

    def _send_json(self, status, payload):
        body = json.dumps(payload).encode("utf-8")
        self.send_response(status)
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.send_header("Cache-Control", "no-store")
        self.end_headers()
        self.wfile.write(body)

    def do_GET(self):
        if self.path == "/api/health":
            self._send_json(200, {"ok": True, "mode": "local-dev"})
            return
        super().do_GET()

    def do_POST(self):
        length = int(self.headers.get("Content-Length", "0"))
        raw = self.rfile.read(length) if length > 0 else b"{}"

        if self.path == "/api/save-data":
            try:
                payload = json.loads(raw.decode("utf-8"))
                data = payload.get("data")
                if not isinstance(data, dict) or not isinstance(data.get("milestones"), list):
                    self._send_json(400, {"ok": False, "error": "Invalid TIMELINE_DATA payload"})
                    return

                content = (
                    "/**\n"
                    " * ============================================================================\n"
                    " * 2026 — THE JOURNEY | Central Editable Data\n"
                    " * ============================================================================\n"
                    " */\n\n"
                    "window.TIMELINE_DATA = "
                    + json.dumps(data, indent=2, ensure_ascii=False)
                    + ";\n"
                )
                with open(DATA_FILE, "w", encoding="utf-8", newline="\n") as f:
                    f.write(content)

                self._send_json(200, {"ok": True, "file": "js/timeline-data.js"})
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        if self.path == "/api/upload-logo":
            try:
                payload = json.loads(raw.decode("utf-8"))
                filename = os.path.basename(payload.get("filename") or "logo.png")
                safe_name = re.sub(r"[^a-zA-Z0-9._-]", "-", filename)
                data_url = payload.get("dataUrl") or ""
                if "," not in data_url:
                    self._send_json(400, {"ok": False, "error": "Invalid image data"})
                    return
                b64 = data_url.split(",", 1)[1]
                os.makedirs(LOGOS_DIR, exist_ok=True)
                out_path = os.path.join(LOGOS_DIR, safe_name)
                with open(out_path, "wb") as f:
                    f.write(base64.b64decode(b64))
                self._send_json(200, {"ok": True, "path": f"assets/images/logos/{safe_name}"})
            except Exception as exc:
                self._send_json(500, {"ok": False, "error": str(exc)})
            return

        if self.path == "/api/push":
            try:
                subprocess.run(["git", "add", "js/timeline-data.js", "assets/images/logos"], cwd=ROOT_DIR, check=False, capture_output=True, text=True)
                status = subprocess.run(["git", "status", "--porcelain", "js/timeline-data.js", "assets/images/logos"], cwd=ROOT_DIR, check=True, capture_output=True, text=True)
                if status.stdout.strip():
                    subprocess.run(
                        ["git", "commit", "-m", "Update 2026 journey data and logos via local editor"],
                        cwd=ROOT_DIR,
                        check=True,
                        capture_output=True,
                        text=True,
                    )
                push = subprocess.run(["git", "push", "origin", "main"], cwd=ROOT_DIR, check=True, capture_output=True, text=True)
                self._send_json(200, {"ok": True, "output": (push.stdout + push.stderr).strip() or "Pushed to origin/main"})
            except subprocess.CalledProcessError as exc:
                self._send_json(500, {"ok": False, "error": (exc.stderr or exc.stdout or str(exc)).strip()})
            return

        self._send_json(404, {"ok": False, "error": "Unknown endpoint"})


if __name__ == "__main__":
    server = ThreadingHTTPServer(("127.0.0.1", 8080), JourneyDevHandler)
    print("2026 Journey local dev server running at http://127.0.0.1:8080/")
    server.serve_forever()
