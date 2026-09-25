#!/usr/bin/env python3
"""Sincroniza somente a ordem/trilhas do Campo 0 redesenhado (17 blocos).

A migração entre campos é feita por ``tools/apply_curriculum.py`` e pelo
manifesto de estrutura; este utilitário não tenta reconstruir topologias
históricas. Ele apenas verifica o conjunto atual de 17 IDs e mantém
curriculum, fields.ts e trilhas.ts em sincronia.
"""
from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[3]

ORDER = [
    "por-que-computar", "historia-da-computacao", "como-estudar",
    "o-que-e-computacao", "numeros-e-operacoes", "numeros-codigos",
    "anatomia-do-computador", "o-que-e-um-programa", "proposicoes-e-conectivos",
    "pensamento-computacional", "instalacao-ambiente", "terminal-e-shell",
    "git-essencial", "ingles-tecnico", "pesquisa-eficaz", "comunidade-oss",
    "primeiro-repositorio",
]

CATS = [
    ("prologo", "O porquê", "Por que a computação existe e por que ela importa.", "The why", "Why computing exists and why it matters.", ["por-que-computar"]),
    ("mapa", "Mapa dos marcos", "Os marcos da história antes de entrar em cada um.", "Landmark map", "The history landmarks before entering each one.", ["historia-da-computacao"]),
    ("metodo", "Método de estudo", "Ritual, recuperação e revisão para transformar leitura em competência.", "Study method", "Ritual, retrieval and review that turn reading into competence.", ["como-estudar"]),
    ("computacao", "Computação", "Problema, regra, algoritmo e abstração: o que significa calcular.", "Computation", "Problem, rule, algorithm and abstraction: what calculating means.", ["o-que-e-computacao"]),
    ("aritmetica", "Aritmética mínima", "Estimativa, operação e unidade antes de automatizar a conta.", "Minimum arithmetic", "Estimate, operation and unit before automating a calculation.", ["numeros-e-operacoes"]),
    ("representacao", "Representação", "Bits, bytes e convenções: como o mundo vira algo que a máquina guarda.", "Representation", "Bits, bytes and conventions: how the world becomes something a machine can store.", ["numeros-codigos"]),
    ("maquina", "Anatomia da máquina", "CPU, memória e I/O: as peças mínimas e a conversa entre elas.", "Machine anatomy", "CPU, memory and I/O: the minimum parts and the conversation between them.", ["anatomia-do-computador"]),
    ("programa", "Programa", "Do algoritmo ao código-fonte, do texto parado ao processo observável.", "Programs", "From algorithm to source code, from still text to observable process.", ["o-que-e-um-programa"]),
    ("logica", "Lógica de decisões", "Condições, conectivos e tabelas para ler o comportamento do código.", "Decision logic", "Conditions, connectives and tables for reading code behaviour.", ["proposicoes-e-conectivos"]),
    ("pensamento", "Pensamento computacional", "Decomposição e pseudocódigo antes da sintaxe.", "Computational thinking", "Decomposition and pseudocode before syntax.", ["pensamento-computacional"]),
    ("bancada", "Bancada", "Editor e terminal montados e verificados no mesmo dia.", "Workbench", "Editor and terminal assembled and verified on the same day.", ["instalacao-ambiente", "terminal-e-shell"]),
    ("git", "Git essencial", "Fotos do estado do trabalho e o ciclo que protege tudo.", "Essential Git", "Snapshots of the work and the loop that protects it.", ["git-essencial"]),
    ("leitura", "Ler e pesquisar", "Inglês técnico, dúvida reproduzível e fonte primária.", "Read and research", "Technical English, reproducible questions and primary sources.", ["ingles-tecnico", "pesquisa-eficaz"]),
    ("comunidade", "Comunidade", "Pedir ajuda com contexto e contribuir com uma mudança pequena.", "Community", "Ask for help with context and contribute a small change.", ["comunidade-oss"]),
    ("capstone", "Primeiro repositório", "Suas notas virando um repositório com história.", "First repository", "Your notes becoming a repository with history.", ["primeiro-repositorio"]),
]


def sync() -> list[str]:
    for lang in ("pt", "en"):
        path = ROOT / "data" / f"curriculum.{lang}.json"
        areas = json.loads(path.read_text())
        area = next(a for a in areas if a["id"] == "c0")
        by_id = {b["id"]: b for b in area["blocks"]}
        if set(by_id) != set(ORDER):
            raise SystemExit(
                "C0 não tem o conjunto de 17 IDs esperado; "
                "use a migração estrutural antes deste sincronizador"
            )
        area["blocks"] = [by_id[bid] for bid in ORDER]
        path.write_text(json.dumps(areas, ensure_ascii=False, indent=2) + "\n")

    fields = ROOT / "src" / "lib" / "fields.ts"
    text = fields.read_text()
    line = "    blockIds: [" + ", ".join(f"'{bid}'" for bid in ORDER) + "],"
    text, n = re.subn(
        r"(id: 'c0',\n(?:    papel: '[a-z]+',\n)?)    blockIds: \[[^\]]*\],",
        lambda m: m.group(1) + line,
        text,
        count=1,
    )
    if n != 1:
        raise SystemExit("fields.ts: Campo 0 não casou")
    fields.write_text(text)

    trilhas = ROOT / "src" / "lib" / "trilhas.ts"
    text = trilhas.read_text()
    out = ["  c0: ["]
    pos = 0
    for cid, npt, tpt, nen, ten, ids in CATS:
        frm = pos
        pos += len(ids)
        out.append(
            f"    {{ id: '{cid}', from: {frm}, to: {pos}, "
            f"pt: {{ name: '{npt}', tagline: '{tpt}' }}, "
            f"en: {{ name: '{nen}', tagline: '{ten}' }} }},"
        )
    out.append("  ],")
    text, n = re.subn(r"  c0: \[\n(?:.*?\n)*?  \],\n  c1: \[", "\n".join(out) + "\n  c1: [", text, count=1)
    if n != 1:
        raise SystemExit("trilhas.ts: Campo 0 não casou")
    trilhas.write_text(text)
    return ORDER


if __name__ == "__main__":
    print("C0 sincronizado:", len(sync()), "blocos")
