#!/usr/bin/env python3
"""Локальный сервер учебника ACADEM_SQL (с корректным MIME для .wasm)."""
import mimetypes
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer

mimetypes.add_type("application/wasm", ".wasm")


class Handler(SimpleHTTPRequestHandler):
    def end_headers(self):
        self.send_header("Cache-Control", "no-store")
        super().end_headers()

    def log_message(self, *args):
        pass


port = int(sys.argv[1]) if len(sys.argv) > 1 else 8080
print(f"ACADEM_SQL server on http://0.0.0.0:{port}")
ThreadingHTTPServer(("0.0.0.0", port), Handler).serve_forever()
