#!/usr/bin/env python3
"""Pré-checagem dos rascunhos do C2 (antes do apply/estrutura).

Lê os c2-<id>.* que existirem em bot/kyc-editor/notes e reporta:
- arquivos faltando por bloco;
- requires/depth do meta contra o plano (c2-plano.md §1);
- vídeos: chaves duplicadas entre rascunhos (cross-lote) e embed repetindo a lista;
- imagens: srcs de imagem inline e capas repetidos entre blocos;
- quiz: contagem de kinds, paridade pt/en de qids e qids duplicados no bloco.

Uso: python3 bot/kyc-editor/tools/kyc_c2_precheck.py
"""
from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
N = ROOT / "bot" / "kyc-editor" / "notes"

ORDER = [
    "python-basico", "controle-de-fluxo", "strings-e-texto", "funcoes",
    "estruturas-essenciais", "arquivos-e-io", "debug-erros", "pacotes-ambientes",
    "testes-design", "orientacao-objetos", "tipos-memoria",
    "iteradores-e-geradores", "regex", "projeto-python",
]

EXPECTED = {
    "python-basico": ([], 1),
    "controle-de-fluxo": (["python-basico"], 1),
    "strings-e-texto": (["controle-de-fluxo"], 1),
    "funcoes": (["controle-de-fluxo", "strings-e-texto"], 2),
    "estruturas-essenciais": (["funcoes", "strings-e-texto", "big-o"], 2),
    "arquivos-e-io": (["strings-e-texto", "controle-de-fluxo"], 2),
    "debug-erros": (["arquivos-e-io", "terminal-e-shell"], 2),
    "pacotes-ambientes": (["funcoes", "python-basico"], 2),
    "testes-design": (["debug-erros", "pacotes-ambientes"], 2),
    "orientacao-objetos": (["python-basico", "funcoes"], 2),
    "tipos-memoria": (["python-basico", "orientacao-objetos"], 2),
    "iteradores-e-geradores": (["orientacao-objetos", "estruturas-essenciais"], 2),
    "regex": (["strings-e-texto", "arquivos-e-io"], 2),
    "projeto-python": (["testes-design", "arquivos-e-io", "regex"], 2),
}

QID_PREFIX = {
    "python-basico": "py", "controle-de-fluxo": "cf", "strings-e-texto": "st",
    "funcoes": "fn", "estruturas-essenciais": "es", "arquivos-e-io": "arq",
    "debug-erros": "dbg", "pacotes-ambientes": "pa", "testes-design": "td",
    "orientacao-objetos": "oo", "tipos-memoria": "tm",
    "iteradores-e-geradores": "itg", "regex": "rx", "projeto-python": "prj",
}

SUFIXOS = ["article.pt.json", "article.en.json", "quiz.pt.json", "quiz.en.json", "meta.json"]


def load(p: pathlib.Path):
    return json.loads(p.read_text(encoding="utf-8"))


def main() -> None:
    problemas: list[str] = []
    avisos: list[str] = []
    video_owner: dict[str, str] = {}
    embed_owner: dict[str, str] = {}
    img_owner: dict[str, str] = {}
    cover_owner: dict[str, str] = {}
    presentes: list[str] = []

    for bid in ORDER:
        faltando = [s for s in SUFIXOS if not (N / f"c2-{bid}.{s}").exists()]
        if faltando:
            avisos.append(f"{bid}: faltam {faltando}")
            continue
        try:
            art_pt = load(N / f"c2-{bid}.article.pt.json")
            art_en = load(N / f"c2-{bid}.article.en.json")
            quiz_pt = load(N / f"c2-{bid}.quiz.pt.json")
            quiz_en = load(N / f"c2-{bid}.quiz.en.json")
            meta = load(N / f"c2-{bid}.meta.json")
        except json.JSONDecodeError as e:
            avisos.append(f"{bid}: JSON inválido no momento ({e})")
            continue
        presentes.append(bid)

        # requires/depth vs plano
        req = meta["requires"] if isinstance(meta.get("requires"), dict) else {
            "requires": meta.get("requires", []), "depth": meta.get("depth")
        }
        exp_req, exp_depth = EXPECTED[bid]
        if sorted(req.get("requires", [])) != sorted(exp_req):
            problemas.append(f"{bid}: requires {req.get('requires')} != plano {exp_req}")
        if req.get("depth") != exp_depth:
            problemas.append(f"{bid}: depth {req.get('depth')} != plano {exp_depth}")

        # vídeos do meta
        for lang in ("Pt", "En"):
            for v in meta.get(f"videos{lang}", []):
                m = re.search(r"v=([A-Za-z0-9_-]{6,})", v.get("url", ""))
                key = m.group(1) if m else v.get("url", "")
                if key in video_owner and video_owner[key] != bid:
                    problemas.append(f"vídeo {key} em {bid} E {video_owner[key]}")
                video_owner[key] = bid
                if "watch?v=" not in v.get("url", "") and not v.get("thumb"):
                    problemas.append(f"{bid}: playlist/canal sem thumb: {v.get('url','')[:60]}")

        # embeds
        embed_ids = set()
        for art in (art_pt, art_en):
            for i in art:
                if i.get("type") == "video":
                    k = i["youtubeId"]
                    if k in embed_owner and embed_owner[k] != bid:
                        problemas.append(f"embed {k} em {bid} E {embed_owner[k]}")
                    embed_owner[k] = bid
                    embed_ids.add(k)
        # embed não repete a própria lista
        for lang in ("Pt", "En"):
            for v in meta.get(f"videos{lang}", []):
                m = re.search(r"v=([A-Za-z0-9_-]{6,})", v.get("url", ""))
                if m and m.group(1) in embed_ids:
                    problemas.append(f"{bid}: embed repete aprofunde-se ({m.group(1)})")

        # imagens inline + capas
        for i in art_pt + art_en:
            if i.get("type") == "image":
                s = i["src"]
                if s in img_owner and img_owner[s] != bid:
                    avisos.append(f"imagem repetida entre {bid} e {img_owner[s]}: {s[-60:]}")
                img_owner[s] = bid
            if i.get("type") == "figures":
                for it in i.get("items", []):
                    if it.get("src"):
                        problemas.append(f"{bid}: figures com src (proibido): {it['src'][-50:]}")
        cs = meta["cover"]["src"]
        if cs in cover_owner and cover_owner[cs] != bid:
            problemas.append(f"capa repetida: {bid} x {cover_owner[cs]}")
        cover_owner[cs] = bid

        # quiz: kinds + qids + prefixo
        for lang, quiz in (("pt", quiz_pt), ("en", quiz_en)):
            kinds = [q.get("kind", "multiple") for q in quiz]
            if sorted(kinds) != ["match"] + ["multiple"] * 8 + ["ordering"]:
                problemas.append(f"{bid} ({lang}): kinds {kinds}")
            ids = [q.get("id") for q in quiz]
            if len(set(ids)) != len(ids):
                problemas.append(f"{bid} ({lang}): qid duplicado no bloco")
            pref = QID_PREFIX[bid]
            for qid in ids:
                if not qid.startswith(f"{pref}-"):
                    problemas.append(f"{bid} ({lang}): qid fora do prefixo {pref}: {qid}")
        if [q.get("id") for q in quiz_pt] != [q.get("id") for q in quiz_en]:
            problemas.append(f"{bid}: ordem de qids diverge pt/en")

    print(f"rascunhos presentes: {len(presentes)}/{len(ORDER)}")
    if avisos:
        print("\nAVISOS:")
        for a in avisos:
            print("  -", a)
    if problemas:
        print("\nPROBLEMAS:")
        for p in problemas:
            print("  -", p)
        sys.exit(1)
    print("pré-chec OK" if len(presentes) == len(ORDER) else "pré-check parcial OK (aguardando lotes)")


if __name__ == "__main__":
    main()
