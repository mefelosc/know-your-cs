#!/usr/bin/env python3
"""Redesenho estrutural do Campo 1: 15 -> 17 blocos.

Aplica os rascunhos (kyc_bloco_apply.py --prefix=c1), remove os 7 IDs antigos
das fontes, cria as 9 conchas no curriculum (5 novos + 4 renomeados, estes
herdando books/readings do bloco antigo por COPY), reordena, remapeia as 4
arestas externas + o conserto do C13, sincroniza fields.ts e trilhas.ts e roda
o scrub de menções. NÃO commita; NÃO roda gates.

Uso: python3 bot/kyc-editor/tools/kyc_c1_estrutura.py [--dry]
Depois: python3 tools/apply_curriculum.py && python3 tools/split_curriculum.py
        && bash bot/kyc-editor/tools/kyc_gates.sh
"""

from __future__ import annotations

import json
import pathlib
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
DRY = "--dry" in sys.argv

ORDER = [
    "fracoes-razoes-porcentagem", "potencias-raizes-logaritmos", "algebra-basica",
    "funcoes-e-graficos", "somas-e-series", "logica-e-quantificadores",
    "provas-e-contraexemplos", "conjuntos-relacoes-funcoes", "inducao-e-recursao",
    "contagem-e-combinatoria", "teoria-numeros", "grafos-intro",
    "prob-estatistica", "algebra-linear", "calculo-otimizacao", "big-o",
    "recorrencias-divide-conquer",
]

RENAMED = {
    "fracoes-razoes-porcentagem": "fracoes-porcentagem",
    "potencias-raizes-logaritmos": "potencias-raizes",
    "logica-e-quantificadores": "logica-discreta",
    "conjuntos-relacoes-funcoes": "conjuntos-funcoes",
}
DISSOLVED = ["notacao-matematica", "combinatoria-inducao", "recorrencias-series"]
REMOVED = [*RENAMED.values(), *DISSOLVED]

# Colisões herdadas permitidas no apply (blocos que saem das fontes no commit).
FORA = {
    "fracoes-razoes-porcentagem": "fracoes-porcentagem",
    "potencias-raizes-logaritmos": "potencias-raizes",
    "logica-e-quantificadores": "logica-discreta",
    "conjuntos-relacoes-funcoes": "conjuntos-funcoes",
    "somas-e-series": "notacao-matematica,recorrencias-series",
    "inducao-e-recursao": "combinatoria-inducao",
    "contagem-e-combinatoria": "combinatoria-inducao",
    "recorrencias-divide-conquer": "recorrencias-series",
}

EXTERNAL_REMAP = {
    "recursao": {"combinatoria-inducao": "inducao-e-recursao"},
    "algebra-booleana": {"logica-discreta": "logica-e-quantificadores"},
    "automatos": {"logica-discreta": "logica-e-quantificadores"},
    "computabilidade": {"logica-discreta": "logica-e-quantificadores"},
}
C13_ADD = {"nlp-classico": "estruturas-essenciais"}

SHELLS = {
    # ------------------------------------------------------------- novos
    "somas-e-series": {
        "title": {"pt": "Somas e séries", "en": "Sums and series"},
        "why": {
            "pt": "Somar muitos termos sem somar um por um: notação, atalhos e o fecho da conta.",
            "en": "Adding many terms without adding them one by one: notation, shortcuts and closing the count.",
        },
        "explainPrompt": {
            "pt": "Ensine somatório e produtório, índices e limites, progressões e a série geométrica, do caso concreto ao fecho da soma.",
            "en": "Teach summation and product notation, indices and bounds, progressions and the geometric series, from the concrete case to closing the sum.",
        },
        "books": {
            "pt": [
                {"title": "Concrete Mathematics", "author": "Graham, Knuth e Patashnik",
                 "chapter": "Cap. 1 e 2: problemas recorrentes e somas",
                 "desc": "A técnica clássica de manipular somas, escrita com o humor de quem inventou o gênero."},
                {"title": "Mathematics for Computer Science", "author": "Lehman, Leighton e Meyer",
                 "chapter": "Cap. 14: somas e assintótica",
                 "desc": "O capítulo que transforma somatório em ferramenta e prepara o big-O."},
            ],
            "en": [
                {"title": "Concrete Mathematics", "author": "Graham, Knuth and Patashnik",
                 "chapter": "Ch. 1 and 2: recurrent problems and sums",
                 "desc": "The classic craft of manipulating sums, written with the humour of the people who created the genre."},
                {"title": "Mathematics for Computer Science", "author": "Lehman, Leighton and Meyer",
                 "chapter": "Ch. 14: sums and asymptotics",
                 "desc": "The chapter that turns summation into a tool and sets up big-O."},
            ],
        },
        "readings": {
            "pt": [
                {"title": "Somatório (Wikipédia)", "url": "https://pt.wikipedia.org/wiki/Somat%C3%B3rio",
                 "desc": "A notação de soma explicada devagar, do termo ao limite."},
                {"title": "Progressões e Matemática Financeira (SBM)",
                 "url": "https://loja.sbm.org.br/progressoes-e-matematica-financeira.html",
                 "desc": "O tratamento brasileiro de PA, PG e juros compostos."},
            ],
            "en": [
                {"title": "Summation (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Summation",
                 "desc": "The summation notation explained slowly, from the term to the limit."},
                {"title": "MIT 6.042J: Sums and Asymptotics (OCW)",
                 "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/",
                 "desc": "The free course page whose chapter on sums and asymptotics prepares big-O."},
            ],
        },
    },
    "provas-e-contraexemplos": {
        "title": {"pt": "Provas e contraexemplos", "en": "Proofs and counterexamples"},
        "why": {
            "pt": "A prova como argumento público e o contraexemplo como teste: o hábito que o resto do atlas cobra.",
            "en": "Proof as a public argument and the counterexample as a test: the habit the rest of the atlas charges.",
        },
        "explainPrompt": {
            "pt": "Ensine a escrever prova curta (direta, contrapositiva, contradição, casos) e a derrubar afirmações com contraexemplos, com o rascunho antes da redação.",
            "en": "Teach writing a short proof (direct, contrapositive, contradiction, cases) and taking statements down with counterexamples, drafting before writing it out.",
        },
        "books": {
            "pt": [
                {"title": "Book of Proof", "author": "Richard Hammack",
                 "chapter": "Cap. 4 a 9: técnicas de prova e desprova",
                 "desc": "O livro que ensina a escrever prova como quem ensina a nadar: dentro da água, capítulo a capítulo."},
                {"title": "How to Prove It", "author": "Daniel J. Velleman",
                 "chapter": "Cap. 3: provas",
                 "desc": "A abordagem sistemática: cada técnica de prova tem forma e gatilho."},
            ],
            "en": [
                {"title": "Book of Proof", "author": "Richard Hammack",
                 "chapter": "Ch. 4 to 9: proof techniques and disproof",
                 "desc": "The book that teaches proof writing like swimming lessons: in the water, chapter by chapter."},
                {"title": "How to Prove It", "author": "Daniel J. Velleman",
                 "chapter": "Ch. 3: proofs",
                 "desc": "The systematic approach: every proof technique has a shape and a trigger."},
            ],
        },
        "readings": {
            "pt": [
                {"title": "Book of Proof (PDF gratuito)", "url": "https://richardhammack.github.io/BookOfProof/Main.pdf",
                 "desc": "O PDF completo, com a seção de soluções no fim."},
                {"title": "Um Convite à Matemática (SBM)",
                 "url": "https://loja.sbm.org.br/um-convite-a-matematica-com-tecnicas-de-demonstrac-o-e-notas-historicas.html",
                 "desc": "Técnicas de demonstração com notas históricas, em português."},
            ],
            "en": [
                {"title": "Book of Proof (site oficial)", "url": "https://richardhammack.github.io/BookOfProof/",
                 "desc": "The free book home, with exercises and solutions."},
                {"title": "How to Prove It (Cambridge)",
                 "url": "https://www.cambridge.org/highereducation/books/how-to-prove-it/6D2965D625C6836CD4A785A2C843B3DA",
                 "desc": "The structured approach to proof writing."},
            ],
        },
    },
    "inducao-e-recursao": {
        "title": {"pt": "Indução e recursão", "en": "Induction and recursion"},
        "why": {
            "pt": "Dominó e recursão: provar para infinitos casos e definir o que chama a si mesmo.",
            "en": "Dominoes and recursion: proving infinitely many cases and defining what calls itself.",
        },
        "explainPrompt": {
            "pt": "Ensine indução fraca e forte, boa ordenação e definição recursiva, com os exemplos canônicos (ímpares, Fibonacci, Hanói) e um laço provado.",
            "en": "Teach weak and strong induction, well-ordering and recursive definition, with the canonical examples (odd numbers, Fibonacci, Hanoi) and a proved loop.",
        },
        "books": {
            "pt": [
                {"title": "Mathematics for Computer Science", "author": "Lehman, Leighton e Meyer",
                 "chapter": "Cap. 5: indução",
                 "desc": "Indução apresentada como domino, com os exemplos canônicos resolvidos."},
                {"title": "Book of Proof", "author": "Richard Hammack",
                 "chapter": "Cap. 10: indução matemática",
                 "desc": "Indução e indução forte no livro de provas mais direto que existe."},
            ],
            "en": [
                {"title": "Mathematics for Computer Science", "author": "Lehman, Leighton and Meyer",
                 "chapter": "Ch. 5: induction",
                 "desc": "Induction presented as dominoes, with the canonical examples worked out."},
                {"title": "Book of Proof", "author": "Richard Hammack",
                 "chapter": "Ch. 10: mathematical induction",
                 "desc": "Simple and strong induction in the most direct proof book there is."},
            ],
        },
        "readings": {
            "pt": [
                {"title": "Indução matemática (Wikipédia)", "url": "https://pt.wikipedia.org/wiki/Indu%C3%A7%C3%A3o_matem%C3%A1tica",
                 "desc": "O princípio, os exemplos clássicos e as armadilhas mais famosas."},
                {"title": "Book of Proof (site oficial)", "url": "https://richardhammack.github.io/BookOfProof/",
                 "desc": "O capítulo 10 de graça, com as listas de exercício e as soluções."},
            ],
            "en": [
                {"title": "Mathematical induction (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Mathematical_induction",
                 "desc": "The principle, the classical examples and the most famous pitfalls."},
                {"title": "MIT 6.042J: Induction (OCW)",
                 "url": "https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/",
                 "desc": "The free course whose lectures build induction from the ground up."},
            ],
        },
    },
    "contagem-e-combinatoria": {
        "title": {"pt": "Contagem e combinatória", "en": "Counting and combinatorics"},
        "why": {
            "pt": "Contar sem listar: casos, escolhas e as fórmulas que fecham a conta.",
            "en": "Counting without listing: cases, choices and the formulas that close the count.",
        },
        "explainPrompt": {
            "pt": "Ensine princípios de produto e soma, permutação, combinação, binomiais, casa dos pombos e inclusão-exclusão, sempre pelo caso pequeno antes da fórmula.",
            "en": "Teach product and sum principles, permutation, combination, binomial coefficients, pigeonhole and inclusion-exclusion, always from the small case to the formula.",
        },
        "books": {
            "pt": [
                {"title": "Análise Combinatória e Probabilidade",
                 "author": "Morgado, Pitombeira, Carvalho e Fernandez",
                 "chapter": "Cap. 1 a 3: princípios e contagens",
                 "desc": "O clássico brasileiro da contagem, do princípio de produto à combinatória com repetição."},
                {"title": "Book of Proof", "author": "Richard Hammack",
                 "chapter": "Cap. 3: contagem",
                 "desc": "Contagem dentro do livro de provas: contar como argumento, não como receita."},
            ],
            "en": [
                {"title": "Book of Proof", "author": "Richard Hammack",
                 "chapter": "Ch. 3: counting",
                 "desc": "Counting inside the proof book: counting as argument, not as recipe."},
                {"title": "Concrete Mathematics", "author": "Graham, Knuth and Patashnik",
                 "chapter": "Ch. 5 and 6: binomial coefficients and special numbers",
                 "desc": "Binomial coefficients treated with the tools of technique, for when you want more depth."},
            ],
        },
        "readings": {
            "pt": [
                {"title": "Combinatória (Wikipédia)", "url": "https://pt.wikipedia.org/wiki/Combinat%C3%B3ria",
                 "desc": "O mapa da contagem: princípios, técnicas e onde cada uma morde."},
                {"title": "Análise Combinatória e Probabilidade (SBM)",
                 "url": "https://loja.sbm.org.br/analise-combinatoria-e-probabilidade.html",
                 "desc": "O livro brasileiro clássico, direto ao ponto."},
            ],
            "en": [
                {"title": "Combinatorics (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Combinatorics",
                 "desc": "The map of counting: principles, techniques and when each one bites."},
                {"title": "Concrete Mathematics (amostra oficial)",
                 "url": "https://ptgmedia.pearsoncmg.com/images/9780201558029/samplepages/9780201558029.pdf",
                 "desc": "The official sample with the chapter on binomial coefficients."},
            ],
        },
    },
    "recorrencias-divide-conquer": {
        "title": {"pt": "Recorrências e divisão e conquista", "en": "Recurrences and divide and conquer"},
        "why": {
            "pt": "O preço do algoritmo que se chama: resolver T(n) no papel antes de otimizar.",
            "en": "The price of an algorithm that calls itself: solving T(n) on paper before optimising.",
        },
        "explainPrompt": {
            "pt": "Ensine a modelar custo recursivo, a expandir a recorrência e a usar o teorema mestre, com busca binária e merge sort resolvidos passo a passo.",
            "en": "Teach modelling recursive cost, expanding the recurrence and using the master theorem, with binary search and merge sort solved step by step.",
        },
        "books": {
            "pt": [
                {"title": "Concrete Mathematics", "author": "Graham, Knuth e Patashnik",
                 "chapter": "Cap. 1: problemas recorrentes",
                 "desc": "A recorrência apresentada como problema de verdade, com Hanói e companhia."},
                {"title": "Mathematics for Computer Science", "author": "Lehman, Leighton e Meyer",
                 "chapter": "Cap. 22: recorrências",
                 "desc": "O capítulo que resolve T(n) com árvore de recursão e teorema mestre."},
            ],
            "en": [
                {"title": "Concrete Mathematics", "author": "Graham, Knuth and Patashnik",
                 "chapter": "Ch. 1: recurrent problems",
                 "desc": "Recurrences presented as real problems, with Hanoi and company."},
                {"title": "Mathematics for Computer Science", "author": "Lehman, Leighton and Meyer",
                 "chapter": "Ch. 22: recurrences",
                 "desc": "The chapter that solves T(n) with recursion trees and the master theorem."},
            ],
        },
        "readings": {
            "pt": [
                {"title": "Relação de recorrência (Wikipédia)",
                 "url": "https://pt.wikipedia.org/wiki/Rela%C3%A7%C3%A3o_de_recorr%C3%AAncia",
                 "desc": "O vocabulário da recorrência, do primeiro termo à solução fechada."},
                {"title": "Teorema mestre (Wikipédia)",
                 "url": "https://pt.wikipedia.org/wiki/Teorema_mestre_(an%C3%A1lise_de_algoritmos)",
                 "desc": "O atalho para resolver recorrências de divisão e conquista."},
            ],
            "en": [
                {"title": "Recurrence relation (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Recurrence_relation",
                 "desc": "The vocabulary of recurrences, from the first term to the closed form."},
                {"title": "Master theorem (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Master_theorem_(analysis_of_algorithms)",
                 "desc": "The shortcut for divide and conquer recurrences."},
            ],
        },
    },
    # -------------------------------------------------------- renomeados
    "fracoes-razoes-porcentagem": {
        "title": {"pt": "Frações, razões e porcentagem", "en": "Fractions, ratios and percentages"},
        "why": {
            "pt": "Fração, razão e porcentagem: comparar grandezas e resolver a conta do mundo real.",
            "en": "Fraction, ratio and percentage: comparing magnitudes and solving real-world arithmetic.",
        },
        "explainPrompt": {
            "pt": "Explique fração, decimal e porcentagem como escritas do mesmo número; depois razão, proporção, regra de três e variação percentual, com exemplos de compra, receita e medição.",
            "en": "Explain fraction, decimal and percentage as writings of the same number; then ratio, proportion, the rule of three and percentage change, with shopping, recipe and measurement examples.",
        },
        "books": "COPY:fracoes-porcentagem",
        "readings": "COPY:fracoes-porcentagem",
    },
    "potencias-raizes-logaritmos": {
        "title": {"pt": "Potências, raízes e logaritmos", "en": "Powers, roots and logarithms"},
        "why": {
            "pt": "Crescer e encolher números: potência, raiz, notação científica e a escala logarítmica.",
            "en": "Growing and shrinking numbers: powers, roots, scientific notation and the logarithmic scale.",
        },
        "explainPrompt": {
            "pt": "Explique potência como multiplicação repetida, raiz como inversa, as leis dos expoentes e a notação científica; depois logaritmo como contagem de multiplicações e as escalas log, com exemplos de magnitude.",
            "en": "Explain powers as repeated multiplication, roots as the inverse, exponent laws and scientific notation; then logarithms as counting multiplications and log scales, with magnitude examples.",
        },
        "books": "COPY:potencias-raizes",
        "readings": "COPY:potencias-raizes",
    },
    "logica-e-quantificadores": {
        "title": {"pt": "Lógica e quantificadores", "en": "Logic and quantifiers"},
        "why": {
            "pt": "O rigor começa no símbolo: predicados, quantificadores e inferência válida.",
            "en": "Rigor starts with the symbol: predicates, quantifiers and valid inference.",
        },
        "explainPrompt": {
            "pt": "Revise conectivos e tabelas-verdade e ensine predicado, quantificador universal e existencial, negação de quantificador e inferência válida, com a ponte para condições e invariantes no código.",
            "en": "Review connectives and truth tables and teach predicates, universal and existential quantifiers, quantifier negation and valid inference, bridging to conditions and invariants in code.",
        },
        "books": "COPY:logica-discreta",
        "readings": "COPY:logica-discreta",
    },
    "conjuntos-relacoes-funcoes": {
        "title": {"pt": "Conjuntos, relações e funções", "en": "Sets, relations and functions"},
        "why": {
            "pt": "A estrutura mais simples da matemática, do pertencer à relação de equivalência.",
            "en": "The simplest structure in mathematics, from membership to equivalence relations.",
        },
        "explainPrompt": {
            "pt": "Ensine conjunto e operações, produto cartesiano, relação e propriedades, classes de equivalência e ordens, e a função formal (injetora, sobrejetora, composição), olhando cada uma como tipo de dado.",
            "en": "Teach sets and their operations, Cartesian product, relations and their properties, equivalence classes and orders, and the formal function (injective, surjective, composition), each one as a data type.",
        },
        "books": "COPY:conjuntos-funcoes",
        "readings": "COPY:conjuntos-funcoes",
    },
}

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


def load(p):
    return json.loads(pathlib.Path(p).read_text(encoding="utf-8"))


def dump(path, data):
    raw = pathlib.Path(path).read_text(encoding="utf-8")
    current = json.loads(raw)
    indent = None
    for i in (1, 2):
        if json.dumps(current, ensure_ascii=False, indent=i) + "\n" == raw:
            indent = i
            break
    if indent is None:
        indent = 2
    pathlib.Path(path).write_text(
        json.dumps(data, ensure_ascii=False, indent=indent) + "\n", encoding="utf-8")


def _id_bounds_ok(s, j, n):
    """True se o match em s[j:j+n] está isolado (fronteira de id kebab)."""
    before = s[j - 1] if j > 0 else ""
    after = s[j + n] if j + n < len(s) else ""
    return not (before.isalnum() or before == "-") and not (after.isalnum() or after == "-")


def _replace_id(s, old, new, replaced, original):
    """Substitui old->new apenas em ocorrências isoladas (não corrompe nomes
    novos que contêm o antigo como prefixo, ex.: potencias-raizes-logaritmos)."""
    if old not in s:
        return s
    out, i, n, hit = [], 0, len(old), False
    while True:
        j = s.find(old, i)
        if j < 0:
            out.append(s[i:])
            break
        if _id_bounds_ok(s, j, n):
            out.append(s[i:j])
            out.append(new)
            i = j + n
            hit = True
        else:
            out.append(s[i:j + n])
            i = j + n
    if hit:
        replaced.append((old, new, original[:120]))
    return "".join(out)


def scrub(obj, pairs, replaced, dissolved_hits):
    if isinstance(obj, dict):
        return {k: scrub(v, pairs, replaced, dissolved_hits) for k, v in obj.items()}
    if isinstance(obj, list):
        return [scrub(v, pairs, replaced, dissolved_hits) for v in obj]
    if isinstance(obj, str):
        s = obj
        for old, new in pairs.items():
            s = _replace_id(s, old, new, replaced, obj)
        for name in DISSOLVED:
            j = s.find(name)
            while j >= 0:
                if _id_bounds_ok(s, j, len(name)):
                    dissolved_hits.append((name, obj[:160]))
                    break
                j = s.find(name, j + len(name))
        return s
    return obj


def check_readings_unique(areas, lang):
    seen = {}
    for a in areas:
        for b in a["blocks"]:
            for r in b.get("readings", []):
                u = r.get("url")
                if not u:
                    continue
                if u in seen:
                    raise SystemExit(f"leitura duplicada ({lang}): {u} em {seen[u]} e {b['id']}")
                seen[u] = b["id"]
            for bk in b.get("books", []):
                u = bk.get("url")
                if not u:
                    continue
                if u in seen:
                    raise SystemExit(f"URL duplicada ({lang}): {u} em {seen[u]} e {b['id']}")
                seen[u] = b["id"]


def check_requires_order(areas, req):
    idx = {}
    for fi, a in enumerate(areas):
        for bi, b in enumerate(a["blocks"]):
            idx[b["id"]] = (fi, bi)
    ids = set(idx)
    if set(req) != ids:
        raise SystemExit(f"requires fora de sincronia: {sorted(set(req) ^ ids)[:8]}")
    for bid in ORDER:
        ps = req[bid].get("requires") or []
        if len(ps) > 3:
            raise SystemExit(f"requires>3 em {bid}")
        if len(set(ps)) != len(ps):
            raise SystemExit(f"requires duplicado em {bid}")
        for r in ps:
            if r not in ids:
                raise SystemExit(f"requires inexistente em {bid}: {r}")
            if idx[r] >= idx[bid]:
                raise SystemExit(f"requires fora de ordem: {bid} <- {r}")
    for bid, d in req.items():
        for r in d.get("requires") or []:
            if r in REMOVED:
                raise SystemExit(f"id removido em requires: {bid} <- {r}")


def main():
    # 1. Aplica os 17 rascunhos nas fontes.
    for bid in ORDER:
        cmd = [sys.executable, "bot/kyc-editor/tools/kyc_bloco_apply.py", bid, "--prefix=c1"]
        if bid in FORA:
            cmd.append(f"--fora={FORA[bid]}")
        print(">>", " ".join(cmd[2:]))
        if not DRY:
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
            print(r.stdout.strip() or r.stderr.strip())
            if r.returncode != 0:
                raise SystemExit(f"apply falhou em {bid}")

    # 2. Remove os 7 IDs antigos das fontes.
    for fname in ("articles.pt.json", "articles.en.json", "quiz-v2.pt.json",
                  "quiz-v2.en.json", "videos.pt.json", "videos.en.json",
                  "covers.json", "requires.json"):
        p = ROOT / "data" / fname
        d = load(p)
        for bid in REMOVED:
            d.pop(bid, None)
        if not DRY:
            dump(p, d)
    print(">> 7 IDs removidos das fontes")

    # 3. Conchas + ordem + scrub no curriculum.
    pairs = {old: new for new, old in RENAMED.items()}
    replaced, dissolved_hits = [], []
    areas_by_lang = {}
    for lang in ("pt", "en"):
        p = ROOT / "data" / f"curriculum.{lang}.json"
        areas = load(p)
        area = next(a for a in areas if a["id"] == "c1")
        have = {b["id"]: b for b in area["blocks"]}
        built = {}
        for bid, shell in SHELLS.items():
            books, readings = shell["books"], shell["readings"]
            if isinstance(books, str):
                assert books.startswith("COPY:"), f"books inválido em {bid}"
                old = books.split(":", 1)[1]
                assert old in have, f"COPY sem fonte: {old} ({lang})"
                src = have[old]
                books, readings = src["books"], src["readings"]
            else:
                books, readings = books[lang], readings[lang]
            built[bid] = {
                "id": bid, "areaId": "c1", "quiz": [],
                "title": shell["title"][lang], "why": shell["why"][lang],
                "explainPrompt": shell["explainPrompt"][lang],
                "books": books, "readings": readings,
            }
        have.update(built)
        area["blocks"] = [have[bid] for bid in ORDER]
        areas = scrub(areas, pairs, replaced, dissolved_hits)
        check_readings_unique(areas, lang)
        areas_by_lang[lang] = areas
        if not DRY:
            dump(p, areas)
    print(f">> conchas + ordem no curriculum (scrub: {len(replaced)} replaces renomeados, "
          f"{len(dissolved_hits)} hits de dissolvidos)")

    # 4. Arestas externas + conserto do C13 no requires.json.
    rp = ROOT / "data" / "requires.json"
    if DRY:
        # Rehearsal: sintetiza o requires.json como ficaria após os applies.
        NOTES = ROOT / "bot" / "kyc-editor" / "notes"
        req_all = load(rp)
        for bid in REMOVED:
            req_all.pop(bid, None)
        for bid in ORDER:
            m = load(NOTES / f"c1-{bid}.meta.json")
            req_all[bid] = (
                m["requires"] if isinstance(m.get("requires"), dict)
                else {"requires": m.get("requires", []), "buildsOn": m["buildsOn"], "depth": m["depth"]}
            )
    else:
        req_all = load(rp)
    for bid, mapping in EXTERNAL_REMAP.items():
        rs = req_all[bid]["requires"]
        for i, r in enumerate(rs):
            if r in mapping:
                rs[i] = mapping[r]
    for bid, add in C13_ADD.items():
        rs = req_all[bid]["requires"]
        if add not in rs:
            rs.append(add)
    req_all = scrub(req_all, pairs, replaced, dissolved_hits)
    check_requires_order(areas_by_lang["pt"], req_all)
    if not DRY:
        dump(rp, req_all)
    print(">> arestas externas remapeadas + C13; ordem e sincronia conferidas")

    # 5. fields.ts + trilhas.ts.
    fields = ROOT / "src" / "lib" / "fields.ts"
    text = fields.read_text(encoding="utf-8")
    start = text.index("id: 'c1',")
    b0 = text.index("blockIds: [", start)
    b1 = text.index("],", b0)
    text = text[:b0] + "blockIds: [" + ", ".join(f"'{bid}'" for bid in ORDER) + text[b1:]
    if not DRY:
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
    assert pos == len(ORDER), "CATS não cobrem os 17 blocos"
    out.append("  ],")
    ttext = ttext[:s0] + "\n".join(out) + "\n" + ttext[s1:]
    if not DRY:
        trilhas.write_text(ttext, encoding="utf-8")
    print(">> fields.ts + trilhas.ts sincronizados")

    # 6. Relatório final de menções residuais.
    if dissolved_hits:
        print("!! menções a dissolvidos em texto (revisar):")
        for name, ctx in dissolved_hits[:20]:
            print(f"   - {name}: {ctx}")
    print("PRÓXIMO: tools/apply_curriculum.py + tools/split_curriculum.py + gates")


if __name__ == "__main__":
    main()
