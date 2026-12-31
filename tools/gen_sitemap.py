#!/usr/bin/env python3
"""Gera static/sitemap.xml e sincroniza a diretiva Sitemap em static/robots.txt
a partir de data/curriculum.pt.json.

Uso:
    python3 tools/gen_sitemap.py [--base https://knowyourcs.pages.dev] [--lastmod YYYY-MM-DD]
"""
from __future__ import annotations

import argparse
import datetime as dt
import json
import os
import pathlib
from xml.sax.saxutils import escape

ROOT = pathlib.Path(__file__).resolve().parents[1]
CURRICULUM = ROOT / "data" / "curriculum.pt.json"
OUT = ROOT / "static" / "sitemap.xml"
ROBOTS = ROOT / "static" / "robots.txt"
DEFAULT_BASE = "https://knowyourcs.pages.dev"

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


def render_xml(urls: list[str], lastmod: str) -> str:
    lines = [
        '<?xml version="1.0" encoding="UTF-8"?>',
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">',
    ]
    for url in urls:
        lines.append(f"  <url><loc>{escape(url)}</loc><lastmod>{escape(lastmod)}</lastmod></url>")
    lines.append("</urlset>")
    return "\n".join(lines) + "\n"


def render_robots(base: str) -> str:
    base = base.rstrip("/")
    return f"User-agent: *\nAllow: /\nDisallow: /dev\n\nSitemap: {base}/sitemap.xml\n"


def main() -> None:
    parser = argparse.ArgumentParser(description="Gera static/sitemap.xml e static/robots.txt")
    parser.add_argument(
        "--base",
        default=os.environ.get("KYC_SITE_URL", DEFAULT_BASE),
        help="URL base canônica",
    )
    parser.add_argument(
        "--lastmod",
        default=dt.datetime.now(dt.timezone.utc).date().isoformat(),
        help="Data ISO (YYYY-MM-DD) para <lastmod>",
    )
    args = parser.parse_args()

    urls = build_urls(args.base)
    OUT.write_text(render_xml(urls, args.lastmod), encoding="utf-8")
    ROBOTS.write_text(render_robots(args.base), encoding="utf-8")
    print(f"sitemap gerado: {OUT.relative_to(ROOT)} ({len(urls)} URLs, lastmod={args.lastmod}) · robots sincronizado ({args.base.rstrip('/')})")


if __name__ == "__main__":
    main()
