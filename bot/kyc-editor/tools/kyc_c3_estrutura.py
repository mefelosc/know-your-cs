#!/usr/bin/env python3
"""Reformulação do Campo 3 (Estruturas de Dados e Algoritmos) — 12 -> 16 blocos.

Clonado de kyc_c2_estrutura.py. Faz, em ordem:

1. aplica os 8 rascunhos novos/renomeados (`c3-<id>.*`) com `kyc_bloco_apply.py`;
2. remove os ids antigos das fontes (renomes + dissolvidos);
3. atualiza o curriculum: ordem dos 16, título/why/explain e leituras/livros;
4. requires.json: DAG interno dos 16, sem arestas velhas;
5. fields.ts (blockIds do c3) + trilhas.ts (7 trilhas);
6. remove os payloads estáticos dos ids mortos.

Uso: python3 bot/kyc-editor/tools/kyc_c3_estrutura.py [--dry]
Depois: apply_curriculum.py + split_curriculum.py + knobs (ESCADA/V3/faq) + gates.
"""
from __future__ import annotations

import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
NOTES = ROOT / "bot" / "kyc-editor" / "notes"
DRY = "--dry" in sys.argv

ORDER = [
    "estruturas-lineares", "pilhas-filas-deques", "recursao",
    "busca-binaria-divisao", "two-pointers", "hash-dinamica",
    "ordenacao-algoritmos", "arvores-binarias-bst", "heaps-prioridade",
    "arvores-avancadas", "algoritmos-strings", "grafos-travessia",
    "union-find", "grafos-avancados", "dp-greedy", "fluxo-np-pratica",
]

RENAMED = {
    "ordenacao-algoritmos": "ordenacao-grafos",
    "arvores-binarias-bst": "arvores-heaps",
}
REMOVED = ["ordenacao-grafos", "arvores-heaps", "coloracao-grafos", "treewidth-fpt"]
FORA = ",".join(REMOVED)

# DAG interno: <= 3 pais, todos antes no campo.
REQUIRES = {
    "estruturas-lineares": {
        "requires": ["estruturas-essenciais", "big-o"],
        "buildsOn": {
            "pt": "Usa estruturas básicas e big-o para separar array de lista ligada pelo custo de cada gesto.",
            "en": "Uses basic structures and big-O to separate arrays from linked lists by the cost of each gesture."},
        "depth": 2},
    "pilhas-filas-deques": {
        "requires": ["estruturas-lineares"],
        "buildsOn": {
            "pt": "Restringe o array de estruturas-lineares a LIFO, FIFO e duas pontas, comprando custo previsível.",
            "en": "Restricts the array from linear structures to LIFO, FIFO and two ends, buying predictable cost."},
        "depth": 2},
    "recursao": {
        "requires": ["inducao-e-recursao", "tipos-memoria"],
        "buildsOn": {
            "pt": "Usa provas por indução e a pilha de chamadas para executar base+passo.",
            "en": "Uses induction proofs and the call stack to run base-plus-step."},
        "depth": 2},
    "busca-binaria-divisao": {
        "requires": ["estruturas-lineares", "big-o"],
        "buildsOn": {
            "pt": "Usa o array de estruturas-lineares e a régua de big-o para trocar a varredura linear pelo corte pela metade.",
            "en": "Uses the array from linear structures and the big-O ruler to trade linear scanning for halving."},
        "depth": 2},
    "two-pointers": {
        "requires": ["estruturas-essenciais"],
        "buildsOn": {
            "pt": "Aplica big-o e ordenação para trocar O(n²) por O(n).",
            "en": "Applies big-O and sorting to trade O(n²) for O(n)."},
        "depth": 2},
    "hash-dinamica": {
        "requires": ["estruturas-essenciais", "big-o"],
        "buildsOn": {
            "pt": "Usa dicts e big-O para calcular onde está em vez de procurar.",
            "en": "Uses dicts and big-O to compute where instead of searching."},
        "depth": 2},
    "ordenacao-algoritmos": {
        "requires": ["estruturas-lineares", "big-o"],
        "buildsOn": {
            "pt": "Usa o array e a régua de big-o para comparar as famílias de ordenação pelo piso de comparação.",
            "en": "Uses the array and the big-O ruler to compare sorting families by the comparison floor."},
        "depth": 2},
    "arvores-binarias-bst": {
        "requires": ["estruturas-lineares", "recursao"],
        "buildsOn": {
            "pt": "Usa o array e a recursão para descer a árvore por comparação e devolver a ordem na travessia em ordem.",
            "en": "Uses the array and recursion to descend the tree by comparison and return order in the in-order traversal."},
        "depth": 2},
    "heaps-prioridade": {
        "requires": ["arvores-binarias-bst", "estruturas-lineares"],
        "buildsOn": {
            "pt": "Usa a árvore binária e o vetor para guardar o extremo no topo e pagar logaritmo por atualização.",
            "en": "Uses the binary tree and the array to keep the extreme at the top and pay a logarithm per update."},
        "depth": 2},
    "arvores-avancadas": {
        "requires": ["arvores-binarias-bst", "hash-dinamica"],
        "buildsOn": {
            "pt": "Usa a BST e o hash para abrir o balanceamento, as rotações e as árvores de banco.",
            "en": "Uses the BST and hashing to open balancing, rotations and database trees."},
        "depth": 3},
    "algoritmos-strings": {
        "requires": ["ordenacao-algoritmos", "hash-dinamica"],
        "buildsOn": {
            "pt": "Usa ordenação, hash rolante e big-o para provar o ganho do KMP e do Rabin-Karp.",
            "en": "Uses sorting, rolling hashes and big-O to prove the gain of KMP and Rabin-Karp."},
        "depth": 3},
    "grafos-travessia": {
        "requires": ["pilhas-filas-deques", "grafos-intro", "recursao"],
        "buildsOn": {
            "pt": "Usa fila e pilha para atravessar o grafo que grafos-intro desenhou e responder distância, ciclo e ordem.",
            "en": "Uses queue and stack to traverse the graph drawn by graph intro and answer distance, cycle and order."},
        "depth": 2},
    "union-find": {
        "requires": ["arvores-binarias-bst"],
        "buildsOn": {
            "pt": "Usa árvores achatadas e a prova de big-o amortizado para juntar conjuntos quase de graça.",
            "en": "Uses flattened trees and the amortized big-O proof to join sets almost for free."},
        "depth": 3},
    "grafos-avancados": {
        "requires": ["grafos-travessia", "union-find", "heaps-prioridade"],
        "buildsOn": {
            "pt": "Usa travessia, union-find e fila de prioridade para Dijkstra, Bellman-Ford e a MST.",
            "en": "Uses traversal, union-find and a priority queue for Dijkstra, Bellman-Ford and the MST."},
        "depth": 3},
    "dp-greedy": {
        "requires": ["recursao", "big-o"],
        "buildsOn": {
            "pt": "Usa recursão e análise de custo para memorizar e escolher gulosamente.",
            "en": "Uses recursion and cost analysis to memoize and choose greedily."},
        "depth": 3},
    "fluxo-np-pratica": {
        "requires": ["grafos-avancados", "dp-greedy"],
        "buildsOn": {
            "pt": "Usa grafos com peso e DP para separar o que tem algoritmo polinomial do que se ataca com solver ou heurística.",
            "en": "Uses weighted graphs and DP to separate what has a polynomial algorithm from what is attacked with a solver or heuristic."},
        "depth": 3},
}

CATS = [
    ("lineares", "Estruturas lineares",
     "Array, lista ligada, pilha e fila: o formato que decide o preço de cada gesto.",
     "Linear structures",
     "Array, linked list, stack and queue: the shape that decides the price of every gesture.",
     ["estruturas-lineares", "pilhas-filas-deques"]),
    ("recursao-busca", "Recursão, busca e ponteiros",
     "Caso base, corte pela metade e dois índices: três formas de não repetir trabalho.",
     "Recursion, search and pointers",
     "Base case, halving and two indices: three ways to avoid repeated work.",
     ["recursao", "busca-binaria-divisao", "two-pointers"]),
    ("hash-ordenacao", "Hash e ordenação",
     "Calcular o endereço e comparar pouco: as duas trocas que abrem o resto do campo.",
     "Hashing and sorting",
     "Computing the address and comparing less: the two trades that open the rest of the field.",
     ["hash-dinamica", "ordenacao-algoritmos"]),
    ("arvores", "Árvores e prioridade",
     "BST, heap e árvores balanceadas: hierarquia, extremo e altura sob controle.",
     "Trees and priority",
     "BST, heap and balanced trees: hierarchy, extreme and height under control.",
     ["arvores-binarias-bst", "heaps-prioridade", "arvores-avancadas"]),
    ("strings", "Strings e busca em texto",
     "KMP, Rabin-Karp e tries: procurar padrão sem reler tudo.",
     "Strings and text search",
     "KMP, Rabin-Karp and tries: finding patterns without rereading everything.",
     ["algoritmos-strings"]),
    ("grafos", "Grafos",
     "Travessia, conjuntos disjuntos e caminhos: conexão que vira distância e ordem.",
     "Graphs",
     "Traversal, disjoint sets and paths: connection that becomes distance and order.",
     ["grafos-travessia", "union-find", "grafos-avancados"]),
    ("dp-limites", "DP e problemas difíceis",
     "Guardar subresultados e reconhecer o NP-difícil: o que resolve e o que se ataca na prática.",
     "DP and hard problems",
     "Storing subresults and recognising NP-hard: what solves and what is attacked in practice.",
     ["dp-greedy", "fluxo-np-pratica"]),
]


def load(p: pathlib.Path):
    return json.loads(p.read_text(encoding="utf-8"))


def dump(path: pathlib.Path, data) -> None:
    raw = path.read_text(encoding="utf-8")
    for indent in (2, 1):
        try:
            if json.dumps(json.loads(raw), ensure_ascii=False, indent=indent) + "\n" == raw:
                path.write_text(json.dumps(data, ensure_ascii=False, indent=indent) + "\n",
                                encoding="utf-8")
                return
        except json.JSONDecodeError:
            break
    path.write_text(json.dumps(data, ensure_ascii=False, indent=2) + "\n", encoding="utf-8")


def check_requires_order(areas, req: dict) -> None:
    blocks = next(a for a in areas if a["id"] == "c3")["blocks"]
    pos = {b["id"]: i for i, b in enumerate(blocks)}
    for bid, i in pos.items():
        for r in req[bid]["requires"]:
            if r in pos and pos[r] > i:
                raise SystemExit(f"requires fora de ordem: {bid} <- {r}")


def main() -> None:
    fields = load(NOTES / "c3-curriculum-fields.json")
    leituras = load(NOTES / "c3-leituras.json")

    # 1. Aplica os 8 rascunhos novos/renomeados.
    targets = [
        "estruturas-lineares", "pilhas-filas-deques", "busca-binaria-divisao",
        "heaps-prioridade", "grafos-travessia", "fluxo-np-pratica",
        "ordenacao-algoritmos", "arvores-binarias-bst",
    ]
    for bid in targets:
        cmd = [sys.executable, "bot/kyc-editor/tools/kyc_bloco_apply.py", bid,
               "--prefix=c3", f"--fora={FORA}"]
        print(">>", " ".join(cmd[2:]))
        if not DRY:
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
            print(r.stdout.strip() or r.stderr.strip())
            if r.returncode != 0:
                raise SystemExit(f"apply falhou em {bid}")

    # 2. Remove os ids antigos das fontes.
    for fname in ("articles.pt.json", "articles.en.json", "quiz-v2.pt.json",
                  "quiz-v2.en.json", "videos.pt.json", "videos.en.json",
                  "covers.json", "requires.json"):
        p = ROOT / "data" / fname
        d = load(p)
        for bid in REMOVED:
            d.pop(bid, None)
        if not DRY:
            dump(p, d)
    print(">> ids antigos removidos das fontes:", REMOVED)

    # 3. Curriculum: ordem, campos e leituras.
    areas_by_lang = {}
    for lang in ("pt", "en"):
        p = ROOT / "data" / f"curriculum.{lang}.json"
        areas = load(p)
        area = next(a for a in areas if a["id"] == "c3")
        have = {b["id"]: b for b in area["blocks"]}
        for new, old in RENAMED.items():
            if old in have:
                blk = have.pop(old)
                blk["id"] = new
                blk["quiz"] = []
                have[new] = blk
        for bid in ORDER:
            shell = have.get(bid)
            if shell is None:
                shell = {"id": bid, "areaId": "c3", "quiz": []}
            if bid in fields[lang]:
                shell["title"] = fields[lang][bid]["title"]
                shell["why"] = fields[lang][bid]["why"]
                shell["explainPrompt"] = fields[lang][bid]["explainPrompt"]
            if bid in leituras[lang]:
                shell["readings"] = leituras[lang][bid]["readings"]
                shell["books"] = leituras[lang][bid]["books"]
            have[bid] = shell
        area["blocks"] = [have[bid] for bid in ORDER]
        areas_by_lang[lang] = areas

    # 4. requires: DAG completo, sem ids velhos, preservando os outros campos.
    req_all = load(ROOT / "data" / "requires.json")
    for bid in REMOVED:
        req_all.pop(bid, None)
    for bid in ORDER:
        req_all[bid] = REQUIRES[bid]
    check_requires_order(areas_by_lang["pt"], req_all)

    if not DRY:
        for lang in ("pt", "en"):
            dump(ROOT / "data" / f"curriculum.{lang}.json", areas_by_lang[lang])
        dump(ROOT / "data" / "requires.json", req_all)

    # 5. fields.ts + trilhas.ts.
    fp = ROOT / "src" / "lib" / "fields.ts"
    text = fp.read_text(encoding="utf-8")
    start = text.index("id: 'c3',")
    b0 = text.index("blockIds: [", start)
    b1 = text.index("],", b0)
    text = text[:b0] + "blockIds: [" + ", ".join(f"'{bid}'" for bid in ORDER) + text[b1:]
    if not DRY:
        fp.write_text(text, encoding="utf-8")

    tp = ROOT / "src" / "lib" / "trilhas.ts"
    ttext = tp.read_text(encoding="utf-8")
    s0 = ttext.index("  c3: [")
    s1 = ttext.index("  c4: [", s0)
    out = ["  c3: ["]
    pos = 0
    for cid, npt, tpt, nen, ten, ids in CATS:
        frm = pos
        pos += len(ids)
        out.append(
            f"    {{ id: '{cid}', from: {frm}, to: {pos}, "
            f"pt: {{ name: '{npt}', tagline: '{tpt}' }}, "
            f"en: {{ name: '{nen}', tagline: '{ten}' }} }},")
    assert pos == len(ORDER), "CATS não cobrem os 16 blocos"
    out.append("  ],")
    ttext = ttext[:s0] + "\n".join(out) + "\n" + ttext[s1:]
    if not DRY:
        tp.write_text(ttext, encoding="utf-8")
    print(">> fields.ts + trilhas.ts sincronizados")

    # 6. Payloads estáticos dos ids mortos.
    if not DRY:
        for bid in REMOVED:
            for p in (ROOT / "static" / "dados" / "t" / f"{bid}.json",):
                if p.exists():
                    p.unlink()
                    print(">> removido", p.relative_to(ROOT))
    print("PRÓXIMO: ESCADA_TOPICS/V3_TOPICS + apply_curriculum.py + "
          "split_curriculum.py + faq.ts + gates")


if __name__ == "__main__":
    main()
