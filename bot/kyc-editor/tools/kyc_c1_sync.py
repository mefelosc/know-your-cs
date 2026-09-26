#!/usr/bin/env python3
"""Sincroniza ordem/trilhas do Campo 1 (17 blocos) — reexecutável.

Verifica o conjunto de IDs redesenhado e mantém curriculum.{pt,en}, fields.ts
e trilhas.ts em sincronia. A migração estrutural (aplicar rascunhos, remover
IDs, conchas) é do kyc_c1_estrutura.py; este utilitário só reafirma o estado.

Uso: python3 bot/kyc-editor/tools/kyc_c1_sync.py
"""
from __future__ import annotations

import json
import pathlib

ROOT = pathlib.Path(__file__).resolve().parents[3]

ORDER = [
    "fracoes-razoes-porcentagem", "potencias-raizes-logaritmos", "algebra-basica",
    "funcoes-e-graficos", "somas-e-series", "logica-e-quantificadores",
    "provas-e-contraexemplos", "conjuntos-relacoes-funcoes", "inducao-e-recursao",
    "contagem-e-combinatoria", "teoria-numeros", "grafos-intro",
    "prob-estatistica", "algebra-linear", "calculo-otimizacao", "big-o",
    "recorrencias-divide-conquer",
]

CATS = [
    ("grandezas", "Grandezas", "Comparar, crescer e resolver: fração, potência e letra.",
     "Magnitudes", "Compare, grow and solve: fraction, power and letter.",
     ["fracoes-razoes-porcentagem", "potencias-raizes-logaritmos", "algebra-basica"]),
    ("funcoes", "Funções e somas", "A máquina de entrada e saída e a arte de somar muitos termos.",
     "Functions and sums", "The input-output machine and the art of adding many terms.",
     ["funcoes-e-graficos", "somas-e-series"]),
    ("prova", "Lógica e prova", "Do quantificador ao argumento que convence qualquer leitor.",
     "Logic and proof", "From quantifier to the argument that convinces any reader.",
     ["logica-e-quantificadores", "provas-e-contraexemplos"]),
    ("discretos", "Estruturas discretas", "Conjuntos, indução e contagem: o vocabulário do resto do atlas.",
     "Discrete structures", "Sets, induction and counting: the vocabulary of the rest of the atlas.",
     ["conjuntos-relacoes-funcoes", "inducao-e-recursao", "contagem-e-combinatoria"]),
    ("numeros", "Teoria dos números", "Primos, congruências e o algoritmo mais antigo que ainda roda.",
     "Number theory", "Primes, congruences and the oldest algorithm still running.",
     ["teoria-numeros"]),
    ("grafos", "Grafos", "Nós, arestas e quando o problema pede um grafo.",
     "Graphs", "Nodes, edges and when the problem asks for a graph.",
     ["grafos-intro"]),
    ("incerteza", "Probabilidade e estatística", "Descrever antes de apostar: dados, chance e a regra de Bayes.",
     "Probability and statistics", "Describe before betting: data, chance and Bayes rule.",
     ["prob-estatistica"]),
    ("ferramentas", "Álgebra linear e cálculo", "Vetores, matrizes e derivadas: as ferramentas do aprendizado de máquina.",
     "Linear algebra and calculus", "Vectors, matrices and derivatives: the tools of machine learning.",
     ["algebra-linear", "calculo-otimizacao"]),
    ("custo", "Custo do algoritmo", "Big-O e recorrências: precificar antes de programar.",
     "Algorithm cost", "Big-O and recurrences: pricing before programming.",
     ["big-o", "recorrencias-divide-conquer"]),
]


def sync() -> list[str]:
    for lang in ("pt", "en"):
        path = ROOT / "data" / f"curriculum.{lang}.json"
        areas = json.loads(path.read_text(encoding="utf-8"))
        area = next(a for a in areas if a["id"] == "c1")
        by_id = {b["id"]: b for b in area["blocks"]}
        if set(by_id) != set(ORDER):
            raise SystemExit(
                "C1 não tem o conjunto de 17 IDs esperado; "
                "use kyc_c1_estrutura.py antes deste sincronizador")
        area["blocks"] = [by_id[bid] for bid in ORDER]
        path.write_text(json.dumps(areas, ensure_ascii=False, indent=2) + "\n",
                        encoding="utf-8")

    fields = ROOT / "src" / "lib" / "fields.ts"
    text = fields.read_text(encoding="utf-8")
    start = text.index("id: 'c1',")
    b0 = text.index("blockIds: [", start)
    b1 = text.index("],", b0)
    text = text[:b0] + "blockIds: [" + ", ".join(f"'{bid}'" for bid in ORDER) + text[b1:]
    fields.write_text(text, encoding="utf-8")

    trilhas = ROOT / "src" / "lib" / "trilhas.ts"
    ttext = trilhas.read_text(encoding="utf-8")
    s0 = ttext.index("  c1: [")
    s1 = ttext.index("  c2: [", s0)
    out = ["  c1: ["]
    pos = 0
    for cid, npt, tpt, nen, ten, ids in CATS:
        frm = pos
        pos += len(ids)
        out.append(
            f"    {{ id: '{cid}', from: {frm}, to: {pos}, "
            f"pt: {{ name: '{npt}', tagline: '{tpt}' }}, "
            f"en: {{ name: '{nen}', tagline: '{ten}' }} }},")
    if pos != len(ORDER):
        raise SystemExit("CATS não cobrem os 17 blocos")
    out.append("  ],")
    ttext = ttext[:s0] + "\n".join(out) + "\n" + ttext[s1:]
    trilhas.write_text(ttext, encoding="utf-8")
    return ORDER


if __name__ == "__main__":
    print("C1 sincronizado:", len(sync()), "blocos")
