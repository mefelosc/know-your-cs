#!/usr/bin/env python3
"""Pré-checagem dos rascunhos do C1 (antes do apply/estrutura).

Lê os c1-<id>.* que existirem em bot/kyc-editor/notes e reporta:
- arquivos faltando por bloco;
- requires/depth do meta contra o plano da pesquisa (§8.3 da c1-pesquisa-ordem);
- vídeos: chaves duplicadas entre rascunhos (cross-lote) e embed repetindo a lista;
- imagens: srcs de imagem inline e capas repetidos entre blocos;
- quiz: contagem de kinds, paridade pt/en de qids e qids duplicados no bloco.

Uso: python3 bot/kyc-editor/tools/kyc_c1_precheck.py
"""
from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
N = ROOT / "bot" / "kyc-editor" / "notes"

ORDER = [
    "fracoes-razoes-porcentagem", "potencias-raizes-logaritmos", "algebra-basica",
    "funcoes-e-graficos", "somas-e-series", "logica-e-quantificadores",
    "provas-e-contraexemplos", "conjuntos-relacoes-funcoes", "inducao-e-recursao",
    "contagem-e-combinatoria", "teoria-numeros", "grafos-intro",
    "prob-estatistica", "algebra-linear", "calculo-otimizacao", "big-o",
    "recorrencias-divide-conquer",
]

EXPECTED = {
    "fracoes-razoes-porcentagem": ([], 1),
    "potencias-raizes-logaritmos": (["fracoes-razoes-porcentagem"], 1),
    "algebra-basica": (["potencias-raizes-logaritmos"], 1),
    "funcoes-e-graficos": (["algebra-basica"], 2),
    "somas-e-series": (["algebra-basica", "funcoes-e-graficos"], 2),
    "logica-e-quantificadores": (["proposicoes-e-conectivos"], 1),
    "provas-e-contraexemplos": (["logica-e-quantificadores"], 2),
    "conjuntos-relacoes-funcoes": (["logica-e-quantificadores", "funcoes-e-graficos"], 2),
    "inducao-e-recursao": (["provas-e-contraexemplos", "conjuntos-relacoes-funcoes"], 2),
    "contagem-e-combinatoria": (["conjuntos-relacoes-funcoes"], 2),
    "teoria-numeros": (["inducao-e-recursao", "contagem-e-combinatoria"], 2),
    "grafos-intro": (["conjuntos-relacoes-funcoes", "inducao-e-recursao"], 2),
    "prob-estatistica": (["contagem-e-combinatoria", "somas-e-series"], 2),
    "algebra-linear": (["algebra-basica", "funcoes-e-graficos"], 2),
    "calculo-otimizacao": (["algebra-linear", "funcoes-e-graficos"], 2),
    "big-o": (["somas-e-series", "logica-e-quantificadores", "funcoes-e-graficos"], 2),
    "recorrencias-divide-conquer": (["inducao-e-recursao", "big-o"], 2),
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
        faltando = [s for s in SUFIXOS if not (N / f"c1-{bid}.{s}").exists()]
        if faltando:
            avisos.append(f"{bid}: faltam {faltando}")
            continue
        try:
            art_pt = load(N / f"c1-{bid}.article.pt.json")
            art_en = load(N / f"c1-{bid}.article.en.json")
            quiz_pt = load(N / f"c1-{bid}.quiz.pt.json")
            quiz_en = load(N / f"c1-{bid}.quiz.en.json")
            meta = load(N / f"c1-{bid}.meta.json")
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

        # embeds
        for art in (art_pt, art_en):
            for i in art:
                if i.get("type") == "video":
                    k = i["youtubeId"]
                    if k in embed_owner and embed_owner[k] != bid:
                        problemas.append(f"embed {k} em {bid} E {embed_owner[k]}")
                    embed_owner[k] = bid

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

        # quiz: kinds + qids
        for lang, quiz in (("pt", quiz_pt), ("en", quiz_en)):
            kinds = [q.get("kind", "multiple") for q in quiz]
            if sorted(kinds) != ["match"] + ["multiple"] * 8 + ["ordering"]:
                problemas.append(f"{bid} ({lang}): kinds {kinds}")
            ids = [q.get("id") for q in quiz]
            if len(set(ids)) != len(ids):
                problemas.append(f"{bid} ({lang}): qid duplicado no bloco")
        if [q.get("id") for q in quiz_pt] != [q.get("id") for q in quiz_en]:
            problemas.append(f"{bid}: ordem de qids diverge pt/en")

    print(f"rascunhos presentes: {len(presentes)}/17")
    if avisos:
        print("\nAVISOS:")
        for a in avisos:
            print("  -", a)
    if problemas:
        print("\nPROBLEMAS:")
        for p in problemas:
            print("  -", p)
        sys.exit(1)
    print("pré-check OK" if len(presentes) == 17 else "pré-check parcial OK (aguardando lotes)")


if __name__ == "__main__":
    main()
