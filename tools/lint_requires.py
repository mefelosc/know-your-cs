#!/usr/bin/env python3
"""Fiscaliza a lei de pré-requisitos e faixas (docs/pre-requisitos.md).

Uso:
    python3 tools/lint_requires.py              # fiscaliza tudo; sai 1 se houver violação
    python3 tools/lint_requires.py --onde big-o
    python3 tools/lint_requires.py --novo <pai> [<pai> ...]
    python3 tools/lint_requires.py --ladder

Regras: P1 todo bloco tem lugar · P2 máx 3 pais · P3 pai não é mais avançado ·
P4 pai vem antes (campo anterior ou o mesmo) · P5 acíclico · P6 básico antes de
avançado no mesmo campo · P7 escada de faixas dos campos · P8 uma porta por campo.
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
RAMPA, FINAL = "rampa", "final"


def carrega():
    cur = json.loads((ROOT / "data" / "curriculum.pt.json").read_text())
    req = json.loads((ROOT / "data" / "requires.json").read_text())
    papeis = {}
    src = (ROOT / "src" / "lib" / "fields.ts").read_text()
    # Ids de campo deixaram de ser só `cNN` na v3 (aprender-a-aprender, bancada…):
    # o papel tem de ser lido de qualquer slug, senão a Parte 0 deixa de ser rampa
    # e o P7 acusa queda de faixa entre campos de entrada.
    for m in re.finditer(r"id: '([a-z0-9-]+)',[^}]*?papel: '(\w+)'", src, re.S):
        papeis[m.group(1)] = m.group(2)
    return cur, req, papeis


def profundidades(cur, req):
    campo = {b["id"]: a["id"] for a in cur for b in a["blocks"]}
    prof: dict[str, int] = {}

    def calc(bid, seen=()):
        if bid in prof:
            return prof[bid]
        if bid in seen:
            return 0
        prof[bid] = max(
            [calc(r, seen + (bid,)) for r in (req[bid].get("requires") or [])], default=-1
        ) + 1
        return prof[bid]

    for a in cur:
        for b in a["blocks"]:
            calc(b["id"])
    return campo, prof


def faixa(prof: int) -> int:
    return 1 if prof <= 2 else (2 if prof <= 7 else 3)


def valida(cur, req, papeis):
    campo, prof = profundidades(cur, req)
    ordem = {a["id"]: i for i, a in enumerate(cur)}
    pos = {b["id"]: (ordem[a["id"]], i) for a in cur for i, b in enumerate(a["blocks"])}
    erros: list[str] = []

    for a in cur:
        blocos = a["blocks"]
        ids = [b["id"] for b in blocos]
        raizes = [i for i, b in enumerate(blocos) if not req[b["id"]].get("requires")]
        transversais = papeis.get(a["id"]) is not None

        # P8 — uma porta por campo
        if not transversais and len(raizes) > 1:
            erros.append(f"P8 {a['id']} ({a['title']}) tem {len(raizes)} blocos sem pré-requisito: {[ids[i] for i in raizes]}")
        if not transversais and raizes and raizes[0] != 0:
            erros.append(f"P8 {a['id']}: a raiz {ids[raizes[0]]} não é o primeiro bloco do campo")

        # P6 — básico antes de avançado no mesmo campo
        vi = [faixa(prof[b]) for b in ids]
        for i in range(1, len(vi)):
            if vi[i] == 1 and 3 in vi[:i]:
                erros.append(f"P6 {a['id']}: bloco de faixa 1 ({ids[i]}) depois de bloco de faixa 3")

        for b in blocos:
            pais = req[b["id"]].get("requires") or []
            # P1 — todo bloco tem lugar
            if not pais and not transversais and b["id"] not in [ids[i] for i in raizes]:
                erros.append(f"P1 {b['id']} sem pré-requisito e não é abertura de campo")
            if not pais and not transversais and len(raizes) == 1 and b["id"] != ids[0]:
                erros.append(f"P1 {b['id']} sem pré-requisito no meio do campo")
            # P2 — máx 3 pais
            if len(pais) > 3:
                erros.append(f"P2 {b['id']} tem {len(pais)} pré-requisitos")
            if len(set(pais)) != len(pais):
                erros.append(f"P2 {b['id']} tem pré-requisito repetido")
            if b["id"] in pais:
                erros.append(f"P5 {b['id']} é pré-requisito de si mesmo")
            for r in pais:
                if r not in campo:
                    erros.append(f"P4 {b['id']} requer {r}, que não existe")
                    continue
                # P3 — pai não é mais avançado
                if faixa(prof[r]) > faixa(prof[b["id"]]):
                    erros.append(f"P3 {b['id']} (faixa {faixa(prof[b['id']])}) requer {r} (faixa {faixa(prof[r])})")
                # P4 — pai vem antes
                if ordem[campo[r]] > ordem[campo[b["id"]]]:
                    erros.append(f"P4 {b['id']} ({campo[b['id']]}) requer {r} de campo posterior ({campo[r]})")
                elif ordem[campo[r]] == ordem[campo[b["id"]]] and pos[r][1] > pos[b["id"]][1]:
                    erros.append(f"P4 {b['id']} requer {r}, que vem depois no mesmo campo")

    # P5 — aciclicidade (Kahn)
    graus = {i: 0 for i in campo}
    filhos = {i: [] for i in campo}
    for i in campo:
        for r in req[i].get("requires") or []:
            graus[i] += 1
            filhos[r].append(i)
    fila = [i for i, g in graus.items() if g == 0]
    vistos = 0
    while fila:
        i = fila.pop()
        vistos += 1
        for f in filhos[i]:
            graus[f] -= 1
            if graus[f] == 0:
                fila.append(f)
    if vistos != len(campo):
        erros.append("P5 há ciclo nos pré-requisitos")

    # P7 — escada de faixas
    faixas = [(a["id"], a["title"], max(faixa(prof[b["id"]]) for b in a["blocks"])) for a in cur]
    trilha = [f for f in faixas if papeis.get(f[0]) not in (RAMPA, FINAL)]
    for i in range(1, len(trilha)):
        if trilha[i][2] < trilha[i - 1][2]:
            erros.append(f"P7 a faixa cai de {trilha[i-1][0]} ({trilha[i-1][2]}) para {trilha[i][0]} ({trilha[i][2]})")
    return erros, (campo, prof, faixas, papeis)


def main() -> int:
    cur, req, papeis = carrega()
    args = sys.argv[1:]
    if args and args[0] == "--onde":
        campo, prof = profundidades(cur, req)
        bid = args[1]
        if bid not in campo:
            print(f"bloco desconhecido: {bid}")
            return 1
        t = req[bid]
        print(f"{bid}")
        print(f"  campo      : {campo[bid]}")
        print(f"  profundidade: {prof[bid]}")
        print(f"  faixa      : {faixa(prof[bid])}")
        print(f"  pais       : {t.get('requires') or '— (raiz)'}")
        print(f"  filhos     : {[k for k, v in req.items() if bid in (v.get('requires') or [])]}")
        return 0
    if args and args[0] == "--novo":
        pais = args[1:]
        campo, prof = profundidades(cur, req)
        if not pais:
            print("informe ao menos um pai: --novo <id> [<id> ...]")
            return 1
        faltando = [p for p in pais if p not in campo]
        if faltando:
            print(f"pai inexistente: {faltando}")
            return 1
        p = max(prof[x] for x in pais) + 1
        campo_alvo = max((campo[x] for x in pais), key=lambda c: [a["id"] for a in cur].index(c))
        print(f"com pais {pais}:")
        print(f"  profundidade {p} → faixa {faixa(p)}")
        print(f"  entra no campo {campo_alvo} ({[a['title'] for a in cur if a['id'] == campo_alvo][0]})")
        return 0

    erros, (campo, prof, faixas, papeis) = valida(cur, req, papeis)
    if args and args[0] == "--ladder":
        print("escada de faixas dos campos:")
        for cid, titulo, f in faixas:
            marca = papeis.get(cid, "")
            print(f"  {cid:>4} faixa {f}  {titulo}" + (f"  [{marca}]" if marca else ""))
        print()
    if erros:
        print(f"FALHOU — {len(erros)} violação(ões):")
        for e in erros:
            print("  •", e)
        return 1
    print(f"OK — {len(campo)} blocos e {len(faixas)} campos seguem a lei (P1–P8).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
