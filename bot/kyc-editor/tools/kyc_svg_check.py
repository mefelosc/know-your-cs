#!/usr/bin/env python3
"""Gate dos diagramas SVG e dos playgrounds registrados.

Uso:
    python3 bot/kyc-editor/tools/kyc_svg_check.py

Checa, sem argumentos:
  1. todo arquivo em src/lib/components/svg/*.svelte esta importado e registrado
     em SVG_REGISTRY, e todo id registrado e usado em >= 1 bloco `svg`;
  2. todo SVG tem viewBox, um nome acessivel (<title> ou aria-label) e usa o tema
     (currentColor / classes dark) em vez de cor fixa pura (#000/#fff);
     o papel role="img" pode vir do wrapper InlineSvg, que entrega aria-label;
  3. todo playground em src/lib/components/playgrounds/*.svelte esta registrado,
     todo id registrado e usado em >= 1 bloco `interactive` (orfao = registro sem uso)
     e todo id usado existe no registro.

Sai com codigo 1 ao encontrar falha e 2 em argumento invalido.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
SVG_DIR = ROOT / "src/lib/components/svg"
SVG_REGISTRY = ROOT / "src/lib/components/svgRegistry.ts"
INLINE_SVG = ROOT / "src/lib/components/InlineSvg.svelte"
PLAYGROUND_DIR = ROOT / "src/lib/components/playgrounds"
PLAYGROUND_REGISTRY = PLAYGROUND_DIR / "playgroundRegistry.ts"
ARTICLES_PT = ROOT / "data/articles.pt.json"
ARTICLES_EN = ROOT / "data/articles.en.json"

IMPORT_RE = re.compile(r"import\s+(\w+)\s+from\s+['\"]\./(?:svg/)?([\w.-]+)\.svelte['\"]")
ENTRY_RE = re.compile(r"['\"]([\w-]+)['\"]\s*:\s*(\w+)")
PURE_BLACK = re.compile(r"#[fF]{3,6}\b|['\"]white['\"]")
PURE_WHITE = re.compile(r"#[0]{3,6}\b|['\"]black['\"]")


def parse_registry(path: Path, export_name: str) -> tuple[dict[str, str], dict[str, str]]:
    text = path.read_text()
    imports = {component: module for component, module in IMPORT_RE.findall(text)}
    block = re.search(rf"export const {export_name}[^=]*=\s*\{{(.*?)\}}", text, re.S)
    if not block:
        raise SystemExit(f"nao achei {export_name} em {path}")
    entries = dict(ENTRY_RE.findall(block.group(1)))
    return entries, imports


def article_uses(lang: str, block_type: str) -> dict[str, list[str]]:
    with (ROOT / f"data/articles.{lang}.json").open() as handle:
        corpus = json.load(handle)
    uses: dict[str, list[str]] = {}
    for block_id, blocks in corpus.items():
        for block in blocks:
            if block.get("type") == block_type:
                uses.setdefault(block["id"], []).append(block_id)
    return uses


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Checa SVGs e playgrounds registrados.")
    parser.parse_args(argv)

    findings: list[str] = []
    files = sorted(path.name for path in SVG_DIR.glob("*.svelte"))
    entries, imports = parse_registry(SVG_REGISTRY, "SVG_REGISTRY")

    for filename in files:
        component = filename.removesuffix(".svelte")
        if component not in imports:
            findings.append(f"svg/{filename}: nao importado no svgRegistry")
        if component not in entries.values():
            findings.append(f"svg/{filename}: nao registrado no SVG_REGISTRY")
    for entry_id, component in entries.items():
        if f"{component}.svelte" not in files:
            findings.append(f"SVG_REGISTRY['{entry_id}'] aponta para {component}.svelte inexistente")

    wrapper = INLINE_SVG.read_text()
    wrapper_a11y = 'role="img"' in wrapper and "aria-label" in wrapper

    uses = article_uses("pt", "svg")
    for entry_id, component in entries.items():
        if entry_id not in uses:
            findings.append(f"SVG_REGISTRY['{entry_id}'] ({component}) sem uso em articles.pt.json")
    for used_id, block_ids in uses.items():
        if used_id not in entries:
            findings.append(f"bloco svg usa id '{used_id}' fora do SVG_REGISTRY ({block_ids[0]})")

    for filename in files:
        text = (SVG_DIR / filename).read_text()
        if "viewBox" not in text:
            findings.append(f"svg/{filename}: sem viewBox")
        self_a11y = ('role="img"' in text and "aria-label" in text) or "<title>" in text
        if not self_a11y and not wrapper_a11y:
            findings.append(f"svg/{filename}: sem <title>/aria-label e o wrapper InlineSvg nao supre")
        if "currentColor" not in text:
            findings.append(f"svg/{filename}: sem currentColor (nao segue o tema)")
        if PURE_BLACK.search(text) or PURE_WHITE.search(text):
            findings.append(f"svg/{filename}: cor fixa pura (#000/#fff) sem variante de tema")

    play_entries, play_imports = parse_registry(PLAYGROUND_REGISTRY, "PLAYGROUND_REGISTRY")
    play_files = sorted(path.name for path in PLAYGROUND_DIR.glob("*.svelte"))
    for filename in play_files:
        component = filename.removesuffix(".svelte")
        if component not in play_imports:
            findings.append(f"playgrounds/{filename}: nao importado no playgroundRegistry")
        if component not in play_entries.values():
            findings.append(f"playgrounds/{filename}: nao registrado no PLAYGROUND_REGISTRY")
    for entry_id, component in play_entries.items():
        if f"{component}.svelte" not in play_files:
            findings.append(f"PLAYGROUND_REGISTRY['{entry_id}'] aponta para {component}.svelte inexistente")

    play_uses = article_uses("pt", "interactive")
    for entry_id in play_entries:
        if entry_id not in play_uses:
            findings.append(f"playground orfao: PLAYGROUND_REGISTRY['{entry_id}'] sem uso em articles.pt.json")
    for lang in ("pt", "en"):
        for used_id, block_ids in article_uses(lang, "interactive").items():
            if used_id not in play_entries:
                findings.append(f"bloco interactive usa id '{used_id}' fora do registry ({lang}/{block_ids[0]})")

    print(f"svg: {len(files)} arquivos, {len(entries)} registros, {len(uses)} ids em uso")
    print(f"playgrounds: {len(play_files)} arquivos, {len(play_entries)} registros, {len(play_uses)} ids em uso")
    if findings:
        for finding in findings:
            print(f"  FALHA {finding}")
        print(f"VERMELHO: {len(findings)} falha(s) em SVG/playgrounds")
        return 1
    print("OK: SVGs e playgrounds registrados, acessiveis e usados")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
