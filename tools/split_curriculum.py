"""Fatiar o currículo: índice leve + payload por bloco.

Por que existe: `data/curriculum.{pt,en}.json` inteiros (5,3 + 5,2 MB) entram no bundle e
são baixados em TODA página — 8,27 MB de um único chunk. Mas 89% disso é `content` (61%)
e `quiz` (28%), que só a página do bloco aberto precisa.

Este script gera, a partir dos arquivos completos (que continuam sendo a fonte da verdade
para testes e ferramentas):

  1) src/lib/dados/index.{pt,en}.json  — currículo sem `content`/`quiz`/listas de recursos:
     id, areaId, title, why, explainPrompt, depth, cover, requires, buildsOn e as CONTAGENS
     de vídeos/leituras/livros (o progresso depende dessas contagens, não das listas).
  2) static/dados/t/<id>.json — payload do bloco com os DOIS idiomas:
     {"pt": {content, quiz, videos, readings, books, v3?}, "en": {...}, "v3"?}
     O `v3` do topo traz os metadados v3 completos (predecessor, rebuild, aiLab),
     que são language-neutral; o `v3` de cada idioma traz só o recorte estrutural
     (layer, kind, part, era, asOf, mathRole, mathJustInTime, livro-razão de caixas-pretas).
  3) static/dados/field-books.json — livros por CAMPO (decisão 2026-12-11): um campo é
     um tema, então o mesmo livro citado em 20 blocos vira UMA entrada no campo, com os
     capítulos/blocos que o citam como refs. A página do campo lê este arquivo; a do bloco
     não lista mais livros (nem os conta nos "vistos" — `resourceCounts` é nv+nr).

Assim o cliente baixa `~25 KB` ao abrir um bloco (não 8 MB), e trocar de idioma nesse
bloco não custa requisição nova. Idempotente: pode rodar quantas vezes quiser.
"""

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[1]
DATA = ROOT / "data"
OUT_LIB = ROOT / "src" / "lib" / "dados"
OUT_TOPICS = ROOT / "static" / "dados" / "t"
KEEP = ("id", "areaId", "title", "why", "explainPrompt", "depth", "cover", "requires", "buildsOn")
# Metodologia v3 (docs/metodologia-v3.md): o índice leve leva o recorte estrutural;
# o payload do bloco leva o recorte + os textos completos no topo.
V3_INDEX = ("layer", "kind", "part", "era", "asOf", "mathRole", "mathJustInTime", "blackBoxesOpened", "blackBoxesPaid")
V3_FULL = V3_INDEX + ("predecessor", "rebuild", "aiLab", "aiEra", "mastery")


def slim_block(b: dict) -> dict:
    out = {k: b.get(k) for k in KEEP if k in b}
    for k in V3_INDEX:
        if k in b:
            out[k] = b[k]
    out["nv"] = len(b.get("videos") or [])
    out["nr"] = len(b.get("readings") or [])
    out["nb"] = len(b.get("books") or [])
    out["nq"] = len(b.get("quiz") or [])
    return out


def main() -> None:
    OUT_LIB.mkdir(parents=True, exist_ok=True)
    OUT_TOPICS.mkdir(parents=True, exist_ok=True)

    full = {l: json.loads((DATA / f"curriculum.{l}.json").read_text()) for l in ("pt", "en")}
    ids = [b["id"] for a in full["pt"] for b in a["blocks"]]

    # 1) índice por idioma
    for l in ("pt", "en"):
        idx = []
        for a in full[l]:
            idx.append({**{k: v for k, v in a.items() if k != "blocks"},
                        "blocks": [slim_block(b) for b in a["blocks"]]})
        p = OUT_LIB / f"index.{l}.json"
        p.write_text(json.dumps(idx, ensure_ascii=False, separators=(",", ":")) + "\n")

    # 2) payload por bloco (dois idiomas no mesmo arquivo)
    min_path_file = DATA / "minimum-path.json"
    min_path = json.loads(min_path_file.read_text(encoding="utf-8")) if min_path_file.exists() else {}
    index_by_lang = {}
    for l in ("pt", "en"):
        m = {}
        for a in full[l]:
            for b in a["blocks"]:
                m[b["id"]] = b
        index_by_lang[l] = m
    for bid in ids:
        payload = {}
        for l in ("pt", "en"):
            b = index_by_lang[l][bid]
            payload[l] = {
                "content": b.get("content") or [],
                "quiz": b.get("quiz") or [],
                "videos": b.get("videos") or [],
                "readings": b.get("readings") or [],
                "books": b.get("books") or [],
            }
            mp_entry = min_path.get(bid, {}).get(l)
            if isinstance(mp_entry, dict):
                payload[l]["minimumPath"] = mp_entry
            slim_v3 = {k: b[k] for k in V3_INDEX if k in b}
            if slim_v3:
                payload[l]["v3"] = slim_v3
        block_pt = index_by_lang["pt"][bid]
        full_v3 = {k: block_pt[k] for k in V3_FULL if k in block_pt}
        if full_v3:
            payload["v3"] = full_v3
        (OUT_TOPICS / f"{bid}.json").write_text(
            json.dumps(payload, ensure_ascii=False, separators=(",", ":")) + "\n"
        )

    # 3) livros por campo, deduplicados por (título, autor), com refs por bloco
    field_books = {}
    for area in full["pt"]:
        per_lang = {}
        for l in ("pt", "en"):
            books = {}
            for block in area["blocks"]:
                eb = index_by_lang[l][block["id"]]
                for bk in eb.get("books") or []:
                    key = (bk["title"].strip().lower(), (bk.get("author") or "").strip().lower())
                    entry = books.setdefault(
                        key,
                        {
                            "title": bk["title"],
                            "author": bk.get("author") or "",
                            "url": bk.get("url") or "",
                            "refs": [],
                        },
                    )
                    entry["refs"].append(
                        {
                            "blockId": block["id"],
                            "chapter": bk.get("chapter") or "",
                            "desc": bk.get("desc") or "",
                        }
                    )
            per_lang[l] = sorted(books.values(), key=lambda e: e["title"].lower())
        field_books[area["id"]] = per_lang
    (ROOT / "static" / "dados" / "field-books.json").write_text(
        json.dumps(field_books, ensure_ascii=False, separators=(",", ":")) + "\n"
    )

    # relatório
    tot_idx = sum((OUT_LIB / f"index.{l}.json").stat().st_size for l in ("pt", "en"))
    sizes = [(p.stat().st_size, p) for p in OUT_TOPICS.glob("*.json")]
    tot_top = sum(s for s, _ in sizes)
    print(f"índice: {tot_idx/1048576:.2f} MB em 2 arquivos")
    print(f"tópicos: {len(sizes)} arquivos, {tot_top/1048576:.2f} MB no total "
          f"(média {tot_top//len(sizes)//1024} KB, maior {max(s for s,_ in sizes)//1024} KB)")
    print(f"antes (bundle com tudo): ~8.27 MB · agora carga inicial: {tot_idx/1048576:.2f} MB + "
          f"{tot_top//len(sizes)//1024} KB por bloco aberto")


if __name__ == "__main__":
    main()
