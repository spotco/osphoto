#!/usr/bin/env python3
"""Standalone static HTTP server for OSPhoto (Python 3 stdlib only).

Serves the directory containing this script with optional font prefix swap
(rsrc/fonts/fs/* <-> gf/*) and missing-font fallback to bundled core faces.

Usage:
  python3 serve.py [--port 8766] [--bind 127.0.0.1] [--no-font-fallback]
"""
from __future__ import annotations

import argparse
import os
import sys
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import unquote, urlparse

FONT_EXTS = {".otf", ".ttf", ".woff", ".woff2", ".eot"}


def _norm_rel(raw_path: str) -> str:
    parsed = unquote(urlparse(raw_path).path)
    parts: list[str] = []
    for part in parsed.replace("\\", "/").split("/"):
        if part in ("", "."):
            continue
        if part == "..":
            if parts:
                parts.pop()
            continue
        parts.append(part)
    return "/".join(parts)


def _swap_font_prefix(rel: str) -> str | None:
    if rel.startswith("rsrc/fonts/fs/"):
        return "rsrc/fonts/gf/" + rel[len("rsrc/fonts/fs/") :]
    if rel.startswith("rsrc/fonts/gf/"):
        return "rsrc/fonts/fs/" + rel[len("rsrc/fonts/gf/") :]
    return None


def _pick_default_fonts(root: Path) -> dict[str, Path]:
    candidates = {
        ".otf": [root / "rsrc/fonts/fs/DejaVuSans.otf", root / "rsrc/fonts/fs/LiberationSans-Regular.ttf"],
        ".ttf": [root / "rsrc/fonts/fs/DejaVuSans.otf", root / "rsrc/fonts/fs/LiberationSans-Regular.ttf"],
    }
    defaults: dict[str, Path] = {}
    for ext, paths in candidates.items():
        for candidate in paths:
            if candidate.is_file():
                defaults[ext] = candidate.resolve()
                break
    return defaults


class OSPhotoHandler(SimpleHTTPRequestHandler):
    root_dir: Path = Path(".")
    font_defaults: dict[str, Path] = {}
    enable_font_fallback: bool = True
    extensions_map = {
        **SimpleHTTPRequestHandler.extensions_map,
        ".wasm": "application/wasm",
        ".webp": "image/webp",
        ".woff2": "font/woff2",
        ".otf": "font/otf",
    }

    def translate_path(self, path: str) -> str:  # noqa: N802
        rel = _norm_rel(path)
        if "\x00" in rel:
            return ""
        root = self.root_dir.resolve()
        try:
            direct = (root / rel).resolve() if rel else root
        except (OSError, ValueError):
            return ""
        if not self._inside_root(direct, root):
            return ""
        if direct.exists():
            return str(direct)

        if self.enable_font_fallback and rel:
            swapped = _swap_font_prefix(rel)
            if swapped:
                try:
                    alt = (root / swapped).resolve()
                except (OSError, ValueError):
                    alt = None
                if alt is not None and self._inside_root(alt, root) and alt.is_file():
                    return str(alt)
            ext = Path(rel).suffix.lower()
            if ext in FONT_EXTS:
                fallback = self.font_defaults.get(ext) or next(iter(self.font_defaults.values()), None)
                if fallback is not None and fallback.is_file():
                    return str(fallback)

        return str(direct)

    @staticmethod
    def _inside_root(target: Path, root: Path) -> bool:
        try:
            target.relative_to(root)
            return True
        except ValueError:
            return False


def main(argv: list[str] | None = None) -> int:
    parser = argparse.ArgumentParser(description="Run standalone local OSPhoto server.")
    parser.add_argument(
        "--port",
        type=int,
        default=int(os.environ.get("OSPHOTO_PORT", "8766")),
        help="TCP port (default: 8766 or OSPHOTO_PORT)",
    )
    parser.add_argument(
        "--bind",
        default=os.environ.get("OSPHOTO_BIND", "127.0.0.1"),
        help="Bind address (default: 127.0.0.1)",
    )
    parser.add_argument(
        "--no-font-fallback",
        action="store_true",
        help="Disable missing-font fallback substitution",
    )
    args = parser.parse_args(argv)

    root = Path(__file__).resolve().parent
    OSPhotoHandler.root_dir = root
    OSPhotoHandler.enable_font_fallback = not args.no_font_fallback
    OSPhotoHandler.font_defaults = {} if args.no_font_fallback else _pick_default_fonts(root)

    httpd = ThreadingHTTPServer((args.bind, args.port), OSPhotoHandler)
    display_host = "127.0.0.1" if args.bind in ("", "0.0.0.0") else args.bind
    print(f"OSPhoto standalone server: http://{display_host}:{args.port}/", flush=True)
    print(f"Serving: {root}", flush=True)
    print("Press Ctrl+C to stop.", flush=True)
    try:
        httpd.serve_forever()
    except KeyboardInterrupt:
        print("\nServer stopped.")
    finally:
        httpd.server_close()
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
