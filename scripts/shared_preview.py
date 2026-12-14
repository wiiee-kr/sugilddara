"""Serve shared prototype data on the preview's LAN, alongside its static files."""
import argparse
from contextlib import closing
from functools import partial
import hmac
from http import HTTPStatus
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
import json
from pathlib import Path
import re
import secrets
import sqlite3
from urllib.parse import parse_qs, urlsplit

ROOT = Path(__file__).resolve().parents[1]
DB = ROOT / ".preview" / "state.sqlite3"
LIMIT = 24 * 1024 * 1024
APP_KEYS = re.compile(
    r"(?:sugilddara\.manager\.trip\.[a-z0-9-]+|sugilddara\.bookmarks\.country\.[a-z]+"
    r"|sugilddara\.bookmarks\.trip\.(?:la|jp)\.[a-z-]+"
    r"|sugilddara\.bookmarks\.scene\.[A-Za-z0-9_-]+\.[a-z0-9-]+"
    r"|sugilddara\.notification-settings\.v1|sugilddara-packing-v1|chabak-profile-v1"
    r"|chabak-community-(?:v1|latest-v2(?:-draft)?))"
)


def initialize(path):
    path.parent.mkdir(mode=0o700, parents=True, exist_ok=True)
    with closing(sqlite3.connect(path)) as db, db:
        db.execute("CREATE TABLE IF NOT EXISTS access (id INTEGER PRIMARY KEY, code TEXT NOT NULL)")
        db.execute("INSERT OR IGNORE INTO access VALUES (1, ?)", (secrets.token_urlsafe(24),))
        db.execute("CREATE TABLE IF NOT EXISTS entries (key TEXT PRIMARY KEY, value TEXT, revision INTEGER NOT NULL)")
        return db.execute("SELECT code FROM access WHERE id=1").fetchone()[0]


def changes(db, after):
    rows = db.execute("SELECT key, value, revision FROM entries WHERE revision > ? ORDER BY revision", (after,))
    return {key: {"value": value, "revision": revision} for key, value, revision in rows}


def import_missing(db, entries):
    # Keep deleted keys as tombstones so that an older phone cannot restore them.
    if not isinstance(entries, dict) or not all(APP_KEYS.fullmatch(k) and isinstance(v, str) for k, v in entries.items()):
        raise ValueError("invalid import")
    for key, value in entries.items():
        db.execute("INSERT OR IGNORE INTO entries SELECT ?, ?, COALESCE(MAX(revision), 0) + 1 FROM entries",
                   (key, value))


class Conflict(Exception):
    pass


def save(db, entry):
    key, value, expected = entry["key"], entry["value"], entry["revision"]
    if not APP_KEYS.fullmatch(key) or (value is not None and not isinstance(value, str)) or type(expected) is not int:
        raise ValueError("invalid entry")
    row = db.execute("SELECT value, revision FROM entries WHERE key=?", (key,)).fetchone()
    previous, revision = row if row else (None, 0)
    if previous != value:
        if expected != revision:
            raise Conflict()
        revision = db.execute("SELECT COALESCE(MAX(revision), 0) + 1 FROM entries").fetchone()[0]
        db.execute("INSERT OR REPLACE INTO entries VALUES (?, ?, ?)", (key, value, revision))
    return {key: {"value": value, "revision": revision}}


class StateHandler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Referrer-Policy", "no-referrer")
        super().end_headers()

    def respond(self, status, data):
        body = json.dumps(data, ensure_ascii=False).encode()
        self.send_response(status)
        self.send_header("Cache-Control", "no-store")
        self.send_header("Content-Type", "application/json; charset=utf-8")
        self.send_header("Content-Length", str(len(body)))
        self.end_headers()
        self.wfile.write(body)

    def authorized(self):
        token = self.headers.get("X-Preview-Key", "")
        origin = self.headers.get("Origin")
        if origin and origin != "http://" + self.headers.get("Host", ""):
            self.respond(HTTPStatus.FORBIDDEN, {})
            return False
        if hmac.compare_digest(token.encode(), self.server.access_code.encode()):
            return True
        self.respond(HTTPStatus.FORBIDDEN, {})
        return False

    def do_GET(self):
        url = urlsplit(self.path)
        if not url.path.startswith("/__preview/"):
            return super().do_GET()
        if url.path != "/__preview/changes":
            self.respond(HTTPStatus.NOT_FOUND, {})
            return
        if not self.authorized():
            return
        try:
            after = int(parse_qs(url.query).get("after", ["0"])[0])
            with closing(sqlite3.connect(self.server.db_path)) as db:
                result = changes(db, after)
        except (ValueError, OverflowError):
            self.respond(HTTPStatus.BAD_REQUEST, {})
            return
        self.respond(HTTPStatus.OK, result)

    def do_POST(self):
        if not self.authorized():
            return
        if self.path not in ("/__preview/connect", "/__preview/save"):
            self.respond(HTTPStatus.NOT_FOUND, {})
            return
        try:
            size = int(self.headers.get("Content-Length", "-1"))
            if not 0 <= size <= LIMIT:
                self.respond(HTTPStatus.REQUEST_ENTITY_TOO_LARGE, {})
                return
            data = json.loads(self.rfile.read(size))
            with closing(sqlite3.connect(self.server.db_path)) as db, db:
                db.execute("BEGIN IMMEDIATE")
                if self.path == "/__preview/connect":
                    import_missing(db, data)
                    result = changes(db, 0)
                else:
                    result = save(db, data)
        except Conflict:
            self.respond(HTTPStatus.CONFLICT, {})
            return
        except (ValueError, KeyError, TypeError):
            self.respond(HTTPStatus.BAD_REQUEST, {})
            return
        self.respond(HTTPStatus.OK, result)

    def log_request(self, code="-", size="-"):
        # Share URLs are bearer links; keep their query strings out of logs.
        if str(code) != "200":
            self.log_message("%s %s %s", self.command, urlsplit(self.path).path, code)


def run(port):
    import subprocess
    import sys
    handler = partial(StateHandler, directory=str(ROOT / "prototype"))
    with ThreadingHTTPServer(("", port), handler) as server:
        server.db_path = DB
        server.access_code = initialize(DB)
        print("같은 Wi-Fi에서 아래 링크를 열면 컴퓨터와 폰에 같은 데이터가 표시됩니다.", flush=True)
        subprocess.run([sys.executable, str(ROOT / "scripts/preview-link.py"), "--shared",
                        f"http://localhost:{port}/index.html#guide"], check=True)
        server.serve_forever()


if __name__ == "__main__":
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument("--port", type=int, default=8767)
    args = parser.parse_args()
    try:
        run(args.port)
    except KeyboardInterrupt:
        pass
    except OSError as exc:
        parser.exit(1, f"공유 미리보기 서버를 시작하지 못했어요. {exc}\n")
