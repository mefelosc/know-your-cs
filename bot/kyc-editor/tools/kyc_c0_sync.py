#!/usr/bin/env python3
"""Sincroniza somente a ordem/trilhas do Campo 0 já migrado.

A migração entre campos é feita por ``tools/apply_curriculum.py`` e pelo
manifesto de estrutura; este utilitário não tenta reconstruir a topologia
histórica de 31 blocos. Ele apenas verifica o conjunto atual de 16 IDs e
mantém curriculum, fields.ts e trilhas.ts em sincronia.
"""
from __future__ import annotations

import json
import pathlib
import re

ROOT = pathlib.Path(__file__).resolve().parents[3]

ORDER = [
    "historia-da-computacao", "como-estudar", "o-que-e-computacao",
    "numeros-e-operacoes", "numeros-codigos", "anatomia-do-computador",
    "o-que-e-um-programa", "instalacao-ambiente", "terminal-git",
    "proposicoes-e-conectivos", "pensamento-computacional", "historia-do-git",
    "introducao-ao-git", "ingles-tecnico", "pesquisa-eficaz", "comunidade-oss",
]

CATS = [
    ("mapa", "Mapa da computação", "A orientação que diz onde cada assunto mora antes de entrar nele.", "The computing map", "Orientation that says where each subject lives before entering it.", ["historia-da-computacao"]),
    ("metodo", "Método de estudo", "Ritual, recuperação e revisão para transformar leitura em competência.", "Study method", "Ritual, retrieval and review that turn reading into competence.", ["como-estudar"]),
    ("computacao", "Computação", "Problema, regra, algoritmo e abstração: o que significa calcular.", "Computation", "Problem, rule, algorithm and abstraction: what calculating means.", ["o-que-e-computacao"]),
    ("aritmetica", "Aritmética mínima", "Estimativa, operação e unidade antes de automatizar a conta.", "Minimum arithmetic", "Estimate, operation and unit before automating a calculation.", ["numeros-e-operacoes"]),
    ("representacao", "Representação", "Bits, bytes e convenções: como o mundo vira algo que a máquina guarda.", "Representation", "Bits, bytes and conventions: how the world becomes something a machine can store.", ["numeros-codigos"]),
    ("maquina", "Anatomia da máquina", "CPU, memória e I/O: as peças mínimas e a conversa entre elas.", "Machine anatomy", "CPU, memory and I/O: the minimum parts and the conversation between them.", ["anatomia-do-computador"]),
    ("programa", "Programa", "Do algoritmo ao código-fonte, do interpretador ao processo observável.", "Programs", "From algorithm to source code, from interpreter to observable process.", ["o-que-e-um-programa"]),
    ("bancada", "Bancada", "Editor, interpretador e terminal montados e verificados no mesmo dia.", "Workbench", "Editor, interpreter and terminal assembled and verified on the same day.", ["instalacao-ambiente", "terminal-git"]),
    ("logica", "Lógica de decisões", "Condições, conectivos e tabelas para ler o comportamento do código.", "Decision logic", "Conditions, connectives and tables for reading code behaviour.", ["proposicoes-e-conectivos"]),
    ("pensamento", "Pensamento computacional", "Decomposição e pseudocódigo antes da sintaxe.", "Computational thinking", "Decomposition and pseudocode before syntax.", ["pensamento-computacional"]),
    ("git", "Git básico", "História, snapshot e o ciclo mínimo que protege o trabalho.", "Basic Git", "History, snapshots and the minimum loop that protects work.", ["historia-do-git", "introducao-ao-git"]),
    ("pesquisa", "Documentação e pesquisa", "Ler a fonte original, isolar a pergunta e registrar o caminho.", "Documentation and search", "Read the original source, isolate the question and record the path.", ["ingles-tecnico", "pesquisa-eficaz"]),
    ("comunidade", "Comunidade", "Pedir ajuda com contexto e contribuir com uma mudança pequena.", "Community", "Ask for help with context and contribute a small change.", ["comunidade-oss"]),
]


def sync() -> list[str]:
    for lang in ("pt", "en"):
        path = ROOT / "data" / f"curriculum.{lang}.json"
        areas = json.loads(path.read_text())
        area = next(a for a in areas if a["id"] == "c0")
        by_id = {b["id"]: b for b in area["blocks"]}
        if set(by_id) != set(ORDER):
            raise SystemExit(
                "C0 não tem o conjunto de 16 IDs esperado; "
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
