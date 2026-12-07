#!/usr/bin/env python3
"""Aplica um rascunho de bloco do C0 nas fontes (sem commitar).

Lê bot/kyc-editor/notes/c0-<id>.{article.pt,article.en,quiz.pt,quiz.en,meta}.json,
valida tudo (lint de artigo, tell do quiz, dedup de URLs, paridade pt/en,
indentação por arquivo) e grava nas fontes:
data/articles.*.json, data/quiz-v2.*.json, data/videos.*.json,
data/covers.json, data/requires.json.

NÃO roda apply_curriculum.py nem commita: o dono faz isso depois dos gates.

Uso: python3 bot/kyc-editor/tools/kyc_bloco_apply.py <block-id> [--dry]
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
NOTES = ROOT / "bot" / "kyc-editor" / "notes"
sys.path.insert(0, str(ROOT / "tools"))
import lint_articles_v3  # noqa: E402


def load(p: pathlib.Path):
    return json.loads(p.read_text(encoding="utf-8"))


def detect_indent(path: pathlib.Path) -> int:
    raw = path.read_text(encoding="utf-8")
    data = json.loads(raw)
    for indent in (1, 2):
        if json.dumps(data, ensure_ascii=False, indent=indent) + "\n" == raw:
            return indent
    raise SystemExit(f"indent desconhecido em {path} (round-trip 1 e 2 falharam)")


def dump(path: pathlib.Path, data) -> None:
    path.write_text(
        json.dumps(data, ensure_ascii=False, indent=detect_indent(path)) + "\n",
        encoding="utf-8",
    )


def tell(options: list[str], ci: int) -> float:
    lens = [len(o) for o in options]
    others = [l for n, l in enumerate(lens) if n != ci]
    return lens[ci] / (sum(others) / len(others))


def main() -> None:
    dry = "--dry" in sys.argv
    args = [a for a in sys.argv[1:] if not a.startswith("--")]
    if len(args) != 1:
        raise SystemExit(
            "uso: kyc_bloco_apply.py <block-id> [--dry] [--fora=X,Y] [--prefix=c0|c1]"
        )
    bid = args[0]
    fora = set()
    pref = "c0"
    for a in sys.argv[1:]:
        if a.startswith("--fora="):
            fora = set(a.split("=", 1)[1].split(","))
        elif a.startswith("--prefix="):
            pref = a.split("=", 1)[1]
    errs: list[str] = []

    art_pt = load(NOTES / f"{pref}-{bid}.article.pt.json")
    art_en = load(NOTES / f"{pref}-{bid}.article.en.json")
    quiz_pt = load(NOTES / f"{pref}-{bid}.quiz.pt.json")
    quiz_en = load(NOTES / f"{pref}-{bid}.quiz.en.json")
    meta = load(NOTES / f"{pref}-{bid}.meta.json")

    # 1. Lint de artigo nos dois idiomas.
    for lang, art in (("pt", art_pt), ("en", art_en)):
        for e in lint_articles_v3.check_topic(bid, art, lang):
            errs.append(f"artigo {lang}: {e}")

    # 2. Quiz: paridade, tell, gabarito.
    if len(quiz_pt) != 10 or len(quiz_en) != 10:
        errs.append(f"quiz precisa de 10q (pt={len(quiz_pt)}, en={len(quiz_en)})")
    for qp, qe in zip(quiz_pt, quiz_en):
        if qp.get("id") != qe.get("id"):
            errs.append(f"qid diverge pt/en: {qp.get('id')} x {qe.get('id')}")
        if qp.keys() != qe.keys():
            errs.append(f"chaves divergem em {qp.get('id')}")
        if qp.get("kind", "multiple") in ("multiple", "editing"):
            if qe.get("correctIndex") != qp.get("correctIndex"):
                errs.append(f"correctIndex diverge em {qp.get('id')}")
            for lang, q in (("pt", qp), ("en", qe)):
                t = tell(q["options"], q["correctIndex"])
                if t >= 1.15:
                    errs.append(f"tell {t:.2f} em {q['id']} ({lang})")
                if not q.get("explanation", "").strip():
                    errs.append(f"sem explanation em {q['id']} ({lang})")
    # 8 multiple no padrão antigo; 7 desde o lote c3 (6 multiple + 1 editing).
    ci = [q.get("correctIndex", -1) for q in quiz_pt
          if q.get("kind", "multiple") in ("multiple", "editing")]
    if len(ci) not in (7, 8):
        errs.append(f"esperava 7 ou 8 questões com correctIndex, achei {len(ci)}")

    # 3. Paridade de tipos artigo pt/en.
    tp = [i.get("type") for i in art_pt]
    te = [i.get("type") for i in art_en]
    if tp != te:
        errs.append(f"tipos divergem pt/en: {tp} x {te}")

    # 4. Embed difere da lista de vídeos; dedup global.
    embed = set()
    for art in (art_pt, art_en):
        for i in art:
            if i.get("type") == "video":
                embed.add(i["youtubeId"])
    listed = set()
    for lang in ("Pt", "En"):
        for v in meta.get(f"videos{lang}", []):
            if "watch?v=" not in v["url"] and not v.get("thumb"):
                errs.append(f"playlist/canal sem thumb em {bid}: {v['title'][:50]}")
            m = re.search(r"v=([A-Za-z0-9_-]{6,})", v["url"])
            if m:
                listed.add(m.group(1))
            elif "list=" in v["url"]:
                listed.add(v["url"])  # playlist herdada: chave é a URL cheia
            else:
                errs.append(f"url de vídeo inválida: {v['url']}")
    if embed & listed:
        errs.append(f"embed repete aprofunde-se: {embed & listed}")
    pool = set()
    own = set()
    for f in ("articles.pt.json", "articles.en.json"):
        d = load(ROOT / "data" / f)
        for b, items in d.items():
            if b in fora:
                continue  # fonte em remoção no commit estrutural: colisão some junto
            for i in items:
                if i.get("type") == "video":
                    (own if b == bid else pool).add(i["youtubeId"])
    for f in ("videos.pt.json", "videos.en.json"):
        d = load(ROOT / "data" / f)
        for b, vs in d.items():
            if b in fora:
                continue
            for v in vs:
                m = re.search(r"v=([A-Za-z0-9_-]{6,})", v["url"])
                key = m.group(1) if m else v["url"]
                (own if b == bid else pool).add(key)
    if (embed | listed) & pool:
        nova = (embed | listed) - own
        if nova & pool:
            errs.append(f"vídeo NOVO repete outro bloco: {nova & pool}")
        else:
            print(f"aviso: colisão herdada do dado atual (não introduzida): {(embed | listed) & pool}")

    # 5. Capa única (fora a própria, em reescrita).
    covers = load(ROOT / "data" / "covers.json")
    for b, c in covers.items():
        if b != bid and b not in fora and c.get("src") == meta["cover"]["src"]:
            errs.append(f"capa repete a de {b}")

    # 6. Travessão em prosa nova (fora headings Etapa/Step e Campo N — X).
    for lang, art in (("pt", art_pt), ("en", art_en)):
        for i in art:
            t = i.get("text") or i.get("title") or ""
            head = i.get("type") == "heading"
            if "—" in t and not head:
                errs.append(f"travessão em prosa ({lang}): {t[:60]}")

    if errs:
        print("REPROVADO:")
        for e in errs:
            print(" -", e)
        raise SystemExit(1)
    print("OK: artigo, quiz, vídeos, capa e prosa passam nas réguas.")

    if dry:
        return

    ap = ROOT / "data" / "articles.pt.json"
    d = load(ap)
    d[bid] = art_pt
    dump(ap, d)
    ap = ROOT / "data" / "articles.en.json"
    d = load(ap)
    d[bid] = art_en
    dump(ap, d)
    for lang in ("pt", "en"):
        qp = ROOT / "data" / f"quiz-v2.{lang}.json"
        d = load(qp)
        d[bid] = quiz_pt if lang == "pt" else quiz_en
        dump(qp, d)
        vp = ROOT / "data" / f"videos.{lang}.json"
        d = load(vp)
        d[bid] = meta[f"videos{lang.capitalize()}"]
        dump(vp, d)
    cp = ROOT / "data" / "covers.json"
    d = load(cp)
    d[bid] = meta["cover"]
    try:
        dump(cp, d)
    except SystemExit:
        raw = cp.read_text(encoding="utf-8")
        indent = 2 if '\n  "' in raw[:2000] else 1
        cp.write_text(json.dumps(d, ensure_ascii=False, indent=indent) + "\n", encoding="utf-8")
    rp = ROOT / "data" / "requires.json"
    d = load(rp)
    req = meta["requires"] if isinstance(meta.get("requires"), dict) else {
        "requires": meta["requires"],
        "buildsOn": meta["buildsOn"],
        "depth": meta["depth"],
    }
    if not (1 <= req.get("depth", 0) <= 4):
        errs.append(f"depth inválido em {bid}: {req.get('depth')}")
    if len(req.get("requires", [])) > 3:
        errs.append(f"requires>3 em {bid}")
    d[bid] = req
    dump(rp, d)
    print(f"Fontes atualizadas para {bid}. Rode apply_curriculum.py + gates.")


if __name__ == "__main__":
    main()
