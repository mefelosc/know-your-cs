#!/usr/bin/env python3
"""Gera static/sitemap.xml a partir de data/curriculum.pt.json.

Uso:
    python3 tools/gen_sitemap.py [--base https://knowyourcs.dev]
"""
from __future__ import annotations

import argparse
import json
import pathlib
from xml.sax.saxutils import escape

ROOT = pathlib.Path(__file__).resolve().parents[1]
CURRICULUM = ROOT / "data" / "curriculum.pt.json"
OUT = ROOT / "static" / "sitemap.xml"

STATIC_ROUTES = ("/", "/campos", "/faq", "/diagnostico")


def build_urls(base: str) -> list[str]:
    base = base.rstrip("/")
    curriculum = json.loads(CURRICULUM.read_text(encoding="utf-8"))
    urls = [f"{base}{route}" for route in STATIC_ROUTES]
    for field in curriculum:
        urls.append(f"{base}/campo/{field['id']}")
    for field in curriculum:
        for block in field.get("blocks", []):
            urls.append(f"{base}/bloco/{block['id']}")
    return urls


def render_xml(urls: list[str]) -> str:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for url in urls:
        lines.append(f"  <url><loc>{escape(url)}</loc></url>")
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def main() -> None:
    parser = argparse.ArgumentParser(description="Gera static/sitemap.xml")
    parser.add_argument("--base", default="https://knowyourcs.dev", help="URL base canônica")
    args = parser.parse_args()

    urls = build_urls(args.base)
    OUT.write_text(render_xml(urls), encoding="utf-8")
    print(f"sitemap gerado: {OUT.relative_to(ROOT)} ({len(urls)} URLs)")


if __name__ == "__main__":
    main()
