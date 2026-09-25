#!/usr/bin/env python3
"""Redesenho estrutural do Campo 0: 16 -> 17 blocos (aplica rascunhos, remove 3 IDs,
cria 4 conchas, reordena, reescreve fields/trilhas/sync). NÃO commita; NÃO roda gates.

Uso: python3 bot/kyc-editor/tools/kyc_c0_estrutura.py [--dry]
Depois: python3 tools/apply_curriculum.py && python3 tools/split_curriculum.py + gates.
"""

from __future__ import annotations

import json
import pathlib
import re
import subprocess
import sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
NOTES = ROOT / "bot" / "kyc-editor" / "notes"
DRY = "--dry" in sys.argv

ORDER = [
    "por-que-computar", "historia-da-computacao", "como-estudar",
    "o-que-e-computacao", "numeros-e-operacoes", "numeros-codigos",
    "anatomia-do-computador", "o-que-e-um-programa", "proposicoes-e-conectivos",
    "pensamento-computacional", "instalacao-ambiente", "terminal-e-shell",
    "git-essencial", "ingles-tecnico", "pesquisa-eficaz", "comunidade-oss",
    "primeiro-repositorio",
]
REMOVED = ["terminal-git", "historia-do-git", "introducao-ao-git"]
FORA = ",".join(REMOVED)

CATS = [
    ("prologo", "O porquê", "Por que a computação existe e por que ela importa.",
     "The why", "Why computing exists and why it matters.", ["por-que-computar"]),
    ("mapa", "Mapa dos marcos", "Os marcos da história antes de entrar em cada um.",
     "Landmark map", "The history landmarks before entering each one.", ["historia-da-computacao"]),
    ("metodo", "Método de estudo", "Ritual, recuperação e revisão para transformar leitura em competência.",
     "Study method", "Ritual, retrieval and review that turn reading into competence.", ["como-estudar"]),
    ("computacao", "Computação", "Problema, regra, algoritmo e abstração: o que significa calcular.",
     "Computation", "Problem, rule, algorithm and abstraction: what calculating means.", ["o-que-e-computacao"]),
    ("aritmetica", "Aritmética mínima", "Estimativa, operação e unidade antes de automatizar a conta.",
     "Minimum arithmetic", "Estimate, operation and unit before automating a calculation.", ["numeros-e-operacoes"]),
    ("representacao", "Representação", "Bits, bytes e convenções: como o mundo vira algo que a máquina guarda.",
     "Representation", "Bits, bytes and conventions: how the world becomes something a machine can store.", ["numeros-codigos"]),
    ("maquina", "Anatomia da máquina", "CPU, memória e I/O: as peças mínimas e a conversa entre elas.",
     "Machine anatomy", "CPU, memory and I/O: the minimum parts and the conversation between them.", ["anatomia-do-computador"]),
    ("programa", "Programa", "Do algoritmo ao código-fonte, do texto parado ao processo observável.",
     "Programs", "From algorithm to source code, from still text to observable process.", ["o-que-e-um-programa"]),
    ("logica", "Lógica de decisões", "Condições, conectivos e tabelas para ler o comportamento do código.",
     "Decision logic", "Conditions, connectives and tables for reading code behaviour.", ["proposicoes-e-conectivos"]),
    ("pensamento", "Pensamento computacional", "Decomposição e pseudocódigo antes da sintaxe.",
     "Computational thinking", "Decomposition and pseudocode before syntax.", ["pensamento-computacional"]),
    ("bancada", "Bancada", "Editor e terminal montados e verificados no mesmo dia.",
     "Workbench", "Editor and terminal assembled and verified on the same day.", ["instalacao-ambiente", "terminal-e-shell"]),
    ("git", "Git essencial", "Fotos do estado do trabalho e o ciclo que protege tudo.",
     "Essential Git", "Snapshots of the work and the loop that protects it.", ["git-essencial"]),
    ("leitura", "Ler e pesquisar", "Inglês técnico, dúvida reproduzível e fonte primária.",
     "Read and research", "Technical English, reproducible questions and primary sources.", ["ingles-tecnico", "pesquisa-eficaz"]),
    ("comunidade", "Comunidade", "Pedir ajuda com contexto e contribuir com uma mudança pequena.",
     "Community", "Ask for help with context and contribute a small change.", ["comunidade-oss"]),
    ("capstone", "Primeiro repositório", "Suas notas virando um repositório com história.",
     "First repository", "Your notes becoming a repository with history.", ["primeiro-repositorio"]),
]

SHELLS = {
    "por-que-computar": {
        "title": {"pt": "Por que computar", "en": "Why compute"},
        "why": {"pt": "A necessidade que inventou a computação e por que ela importa antes de qualquer código.",
                "en": "The need that invented computing and why it matters before any code."},
        "explainPrompt": {"pt": "Explique por que a computação surgiu: que necessidades geraram máquinas de calcular e por que entender isso orienta todo o resto do atlas.",
                          "en": "Explain why computing emerged: which needs created calculating machines and why grasping that guides everything else in the atlas."},
        "books": {"pt": [{"title": "Computer Science from the Bottom Up", "author": "Ian Wienand", "chapter": "Prefácio e cap. 2", "desc": "A defesa do caminho de baixo para cima e a base de representação, em leitura aberta."}],
                  "en": [{"title": "Computer Science from the Bottom Up", "author": "Ian Wienand", "chapter": "Preface and ch. 2", "desc": "The case for the bottom-up path and the representation base, in open reading."}]},
        "readings": {"pt": [{"title": "Ciência da computação (Wikipédia)", "url": "https://pt.wikipedia.org/wiki/Ci%C3%AAncia_da_computa%C3%A7%C3%A3o", "desc": "O mapa geral da área para situar o porquê antes dos detalhes."},
                           {"title": "Bottom Up CS (site oficial)", "url": "https://www.bottomupcs.com/", "desc": "A espinha bottom-up do atlas, em leitura aberta e direta."}],
                     "en": [{"title": "Computer science (Wikipedia)", "url": "https://en.wikipedia.org/wiki/Computer_science", "desc": "The big map of the field to place the why before the details."},
                            {"title": "Bottom Up CS (official site)", "url": "https://www.bottomupcs.com/", "desc": "The bottom-up spine of the atlas, in open and direct reading."}]},
    },
    "terminal-e-shell": {
        "title": {"pt": "Terminal e shell", "en": "Terminal and shell"},
        "why": {"pt": "A primeira ferramenta de poder: conversar com a máquina por texto e automatizar repetição.",
                "en": "The first power tool: talking to the machine in text and automating repetition."},
        "explainPrompt": {"pt": "Ensine o shell do zero: navegar, criar, mover, ler, redirecionar, encadear com pipe e guardar um script de duas linhas.",
                          "en": "Teach the shell from zero: navigate, create, move, read, redirect, chain with pipes and keep a two-line script."},
        "books": "COPY:terminal-git", "readings": "COPY:terminal-git",
    },
    "git-essencial": {
        "title": {"pt": "Git essencial", "en": "Essential Git"},
        "why": {"pt": "Fotos do estado do seu trabalho: registrar, inspecionar e desfazer sem medo.",
                "en": "Snapshots of your work state: record, inspect and undo without fear."},
        "explainPrompt": {"pt": "Ensine o ciclo do git: a história distribuída, os três estados, status, add, commit, log, clone e push.",
                          "en": "Teach the git loop: the distributed history, the three states, status, add, commit, log, clone and push."},
        "books": "COPYBOOK:introducao-ao-git",
        "readings": "PICK:historia-do-git:Git:introducao-ao-git:git-scm",
    },
    "primeiro-repositorio": {
        "title": {"pt": "Primeiro repositório", "en": "First repository"},
        "why": {"pt": "Suas notas de estudo virando um repositório com história: o ensaio do projeto final.",
                "en": "Your study notes becoming a repository with history: the final project rehearsal."},
        "explainPrompt": {"pt": "Guie a criação de um repositório de notas em markdown: estrutura, mensagens de commit que explicam o porquê, README e gitignore.",
                          "en": "Guide creating a markdown notes repository: structure, commit messages that explain the why, README and gitignore."},
        "books": {"pt": [{"title": "The Pragmatic Programmer", "author": "David Thomas e Andrew Hunt", "chapter": "Seção 1: filosofia pragmática", "desc": "Cuidar do portfólio de conhecimento e comunicar cedo: o repo de notas como primeiro portfólio."}],
                  "en": [{"title": "The Pragmatic Programmer", "author": "David Thomas and Andrew Hunt", "chapter": "Section 1: pragmatic philosophy", "desc": "Tend the knowledge portfolio and communicate early: the notes repo as a first portfolio."}]},
        "readings": {"pt": [{"title": "Atlassian: o que é controle de versão", "url": "https://www.atlassian.com/br/git/tutorials/what-is-version-control", "desc": "O controle de versão explicado como memória do trabalho em equipe."},
                           {"title": "GitHub (Wikipédia)", "url": "https://pt.wikipedia.org/wiki/GitHub", "desc": "Onde os repositórios moram e por que publicar o seu."}],
                     "en": [{"title": "Atlassian: what is version control", "url": "https://www.atlassian.com/git/tutorials/what-is-version-control", "desc": "Version control explained as the memory of teamwork."},
                            {"title": "GitHub (Wikipedia)", "url": "https://en.wikipedia.org/wiki/GitHub", "desc": "Where repositories live and why publishing yours matters."}]},
    },
}


def load(p):
    return json.loads(pathlib.Path(p).read_text(encoding="utf-8"))


def dump(path, data):
    raw = pathlib.Path(path).read_text(encoding="utf-8")
    current = json.loads(raw)
    for indent in (1, 2):
        if json.dumps(current, ensure_ascii=False, indent=indent) + "\n" == raw:
            break
    else:
        indent = 2
    pathlib.Path(path).write_text(
        json.dumps(data, ensure_ascii=False, indent=indent) + "\n", encoding="utf-8")


def main():
    # 1. Aplica os 17 rascunhos nas fontes.
    for bid in ORDER:
        cmd = [sys.executable, "bot/kyc-editor/tools/kyc_bloco_apply.py", bid]
        if bid in ("terminal-e-shell", "git-essencial"):
            cmd.append(f"--fora={FORA}")
        print(">>", " ".join(cmd[2:]))
        if not DRY:
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
            print(r.stdout.strip() or r.stderr.strip())
            if r.returncode != 0:
                raise SystemExit(f"apply falhou em {bid}")

    # 2. Remove os 3 IDs das 5 fontes.
    for fname in ("articles.pt.json", "articles.en.json", "quiz-v2.pt.json",
                  "quiz-v2.en.json", "videos.pt.json", "videos.en.json",
                  "covers.json", "requires.json"):
        p = ROOT / "data" / fname
        d = load(p)
        for bid in REMOVED:
            d.pop(bid, None)
        if not DRY:
            dump(p, d)
    print(">> 3 IDs removidos das fontes")

    # 3. Conchas dos 4 novos no curriculum + reordena o c0.
    for lang in ("pt", "en"):
        p = ROOT / "data" / f"curriculum.{lang}.json"
        areas = load(p)
        area = next(a for a in areas if a["id"] == "c0")
        have = {b["id"]: b for b in area["blocks"]}
        for bid, shell in SHELLS.items():
            books = shell["books"]
            readings = shell["readings"]
            if books == "COPY:terminal-git":
                src = next(b for b in area["blocks"] if b["id"] == "terminal-git")
                books, readings = src["books"], src["readings"]
            elif isinstance(books, str) and books.startswith("COPYBOOK:"):
                src = next(b for b in area["blocks"] if b["id"] == books.split(":")[1])
                books = src["books"]
            if isinstance(readings, str) and readings.startswith("PICK:"):
                parts = readings.split(":")
                readings = []
                for i in range(0, len(parts[1:]), 2):
                    src = next(b for b in area["blocks"] if b["id"] == parts[1 + i])
                    frag = parts[2 + i].lower().replace(" ", "")
                    pick = [r for r in src["readings"] if frag in r["url"].lower() or frag in r["title"].lower()]
                    assert pick, f"pick {frag} vazio em {src['id']} ({lang})"
                    readings.append(pick[0])
            if isinstance(books, dict):
                books = books[lang]
            if isinstance(readings, dict):
                readings = readings[lang]
            if bid not in have:
                have[bid] = {"id": bid, "areaId": "c0", "quiz": [],
                             "title": shell["title"][lang], "why": shell["why"][lang],
                             "explainPrompt": shell["explainPrompt"][lang],
                             "books": books, "readings": readings}
        area["blocks"] = [have[bid] for bid in ORDER]
        if not DRY:
            dump(p, areas)
    print(">> conchas + ordem no curriculum")

    # 4. Valida o mapa de requires na ordem nova.
    req_all = load(ROOT / "data" / "requires.json")
    pos = {b: i for i, b in enumerate(ORDER)}
    for bid in ORDER:
        for r in req_all[bid]["requires"]:
            assert r in pos and pos[r] < pos[bid], f"requires fora de ordem: {bid} <- {r}"
    print(">> requires topológico na ordem nova")

    # 5. fields.ts + trilhas.ts.
    if not DRY:
        fields = ROOT / "src" / "lib" / "fields.ts"
        text = fields.read_text(encoding="utf-8")
        line = "    blockIds: [" + ", ".join(f"'{bid}'" for bid in ORDER) + "],"
        text, n = re.subn(
            r"(id: 'c0',\n(?:    papel: '[a-z]+',\n)?)    blockIds: \[[^\]]*\],",
            lambda m: m.group(1) + line, text, count=1)
        assert n == 1, "fields.ts não casou"
        fields.write_text(text, encoding="utf-8")

        out = ["  c0: ["]
        at = 0
        for cid, npt, tpt, nen, ten, ids in CATS:
            frm = at
            at += len(ids)
            out.append(
                f"    {{ id: '{cid}', from: {frm}, to: {at}, "
                f"pt: {{ name: '{npt}', tagline: '{tpt}' }}, "
                f"en: {{ name: '{nen}', tagline: '{ten}' }} }},")
        out.append("  ],")
        trilhas = ROOT / "src" / "lib" / "trilhas.ts"
        text = trilhas.read_text(encoding="utf-8")
        text, n = re.subn(r"  c0: \[\n(?:.*?\n)*?  \],\n  c1: \[",
                           "\n".join(out) + "\n  c1: [", text, count=1)
        assert n == 1, "trilhas.ts não casou"
        trilhas.write_text(text, encoding="utf-8")
    print(">> fields + trilhas")
    print("PRÓXIMO: tools/apply_curriculum.py + split_curriculum.py + gates")


if __name__ == "__main__":
    main()
