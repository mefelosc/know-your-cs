#!/usr/bin/env python3
"""Reformulação do Campo 2 (Programação) — aplica o desenho de 14 blocos.

Clonado de kyc_c1_estrutura.py, sem dissoluções (nenhum bloco sai) e com um
único renome (`regex-ferramentas` -> `regex`). Faz, em ordem:

1. aplica os 14 rascunhos (`c2-<id>.*`) com `kyc_bloco_apply.py --prefix=c2`;
2. remove o id antigo das fontes (renome);
3. atualiza o curriculum: título/why/explainPrompt (c2-curriculum-fields.json),
   leituras/livros (c2-leituras.json), conchas dos 6 novos, ordem dos 14;
4. requires.json: confere o renome e a ordem (as arestas externas não mudam);
5. fields.ts (blockIds do c2) + trilhas.ts (3 movimentos do c2).

Uso: python3 bot/kyc-editor/tools/kyc_c2_estrutura.py [--dry]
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
    "python-basico", "controle-de-fluxo", "strings-e-texto", "funcoes",
    "estruturas-essenciais", "arquivos-e-io", "debug-erros", "pacotes-ambientes",
    "testes-design", "orientacao-objetos", "tipos-memoria",
    "iteradores-e-geradores", "regex", "projeto-python",
]

RENAMED = {"regex": "regex-ferramentas"}  # novo -> antigo
REMOVED = ["regex-ferramentas"]
# Colisões herdadas permitidas no apply (blocos que saem das fontes no commit).
FORA = {"regex": "regex-ferramentas"}

# Categorias do trilhas.ts (três movimentos).
CATS = [
    ("lingua", "A língua",
     "Do pseudocódigo ao Python de verdade: guardar, decidir, repetir e decompor.",
     "The language",
     "From pseudocode to real Python: store, decide, repeat and decompose.",
     ["python-basico", "controle-de-fluxo", "strings-e-texto", "funcoes"]),
    ("dados", "Os dados e o que pode dar errado",
     "Coleções, arquivos, erro tratado, ambiente e prova: o programa vira ferramenta.",
     "Data and what can go wrong",
     "Collections, files, handled errors, environment and proof: the program becomes a tool.",
     ["estruturas-essenciais", "arquivos-e-io", "debug-erros", "pacotes-ambientes",
      "testes-design"]),
    ("modelo", "O modelo e as ferramentas",
     "Classe, memória, iteração, regex e o projeto que fecha o campo.",
     "The model and the tools",
     "Class, memory, iteration, regex and the project that closes the field.",
     ["orientacao-objetos", "tipos-memoria", "iteradores-e-geradores", "regex",
      "projeto-python"]),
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


def _id_bounds_ok(s: str, j: int, n: int) -> bool:
    """Fronteira de palavra em torno de s[j:j+n] para ids (sem regex)."""
    left_ok = j == 0 or not (s[j - 1].isalnum() or s[j - 1] in "-_")
    right_ok = j + n >= len(s) or not (s[j + n].isalnum() or s[j + n] in "-_")
    return left_ok and right_ok


def _replace_id(s: str, old: str, new: str, replaced: list, original: str) -> str:
    out, i = [], 0
    while True:
        j = s.find(old, i)
        if j == -1:
            out.append(s[i:])
            return "".join(out)
        if _id_bounds_ok(s, j, len(old)):
            out.append(s[i:j] + new)
            replaced.append(original)
            i = j + len(old)
        else:
            out.append(s[i:j + len(old)])
            i = j + len(old)


def scrub(obj, pairs: dict[str, str], replaced: list, hits: list):
    if isinstance(obj, str):
        for old, new in pairs.items():
            if old in obj:
                s = _replace_id(obj, old, new, replaced, old)
                if s != obj:
                    return s
        return obj
    if isinstance(obj, list):
        return [scrub(x, pairs, replaced, hits) for x in obj]
    if isinstance(obj, dict):
        return {k: scrub(v, pairs, replaced, hits) for k, v in obj.items()}
    return obj


def check_readings_unique(areas, lang: str) -> None:
    seen: dict[str, str] = {}
    for area in areas:
        for b in area["blocks"]:
            urls = [(r.get("url"), "reading") for r in b.get("readings", [])]
            urls += [(k.get("url"), "book") for k in b.get("books", []) if k.get("url")]
            for url, kind in urls:
                if not url:
                    continue
                if url in seen:
                    raise SystemExit(
                        f"URL duplicada ({lang}): {url} em {seen[url]} e {b['id']} ({kind})")
                seen[url] = b["id"]


def check_requires_order(areas, req: dict) -> None:
    blocks = next(a for a in areas if a["id"] == "c2")["blocks"]
    pos = {b["id"]: i for i, b in enumerate(blocks)}
    for bid, i in pos.items():
        for r in req[bid]["requires"]:
            if r in pos and pos[r] > i:
                raise SystemExit(f"requires fora de ordem: {bid} <- {r}")


def main() -> None:
    fields = load(NOTES / "c2-curriculum-fields.json")
    leituras = load(NOTES / "c2-leituras.json")

    # 1. Aplica os 14 rascunhos.
    for bid in ORDER:
        cmd = [sys.executable, "bot/kyc-editor/tools/kyc_bloco_apply.py", bid, "--prefix=c2"]
        if bid in FORA:
            cmd.append(f"--fora={FORA[bid]}")
        print(">>", " ".join(cmd[2:]))
        if not DRY:
            r = subprocess.run(cmd, cwd=ROOT, capture_output=True, text=True)
            print(r.stdout.strip() or r.stderr.strip())
            if r.returncode != 0:
                raise SystemExit(f"apply falhou em {bid}")

    # 2. Remove o id antigo das fontes (renome).
    for fname in ("articles.pt.json", "articles.en.json", "quiz-v2.pt.json",
                  "quiz-v2.en.json", "videos.pt.json", "videos.en.json",
                  "covers.json", "requires.json"):
        p = ROOT / "data" / fname
        d = load(p)
        for bid in REMOVED:
            d.pop(bid, None)
        if not DRY:
            dump(p, d)
    print(">> id antigo removido das fontes:", REMOVED)

    # 3. Curriculum: campos novos + leituras + conchas + ordem.
    pairs = {old: new for new, old in RENAMED.items()}
    replaced: list = []
    areas_by_lang = {}
    for lang in ("pt", "en"):
        p = ROOT / "data" / f"curriculum.{lang}.json"
        areas = load(p)
        area = next(a for a in areas if a["id"] == "c2")
        have = {b["id"]: b for b in area["blocks"]}
        if "regex-ferramentas" in have:
            blk = have.pop("regex-ferramentas")
            blk["id"] = "regex"
            have["regex"] = blk
        for bid in ORDER:
            shell = have.get(bid)
            if shell is None:
                shell = {"id": bid, "areaId": "c2", "quiz": []}
            shell["title"] = fields[lang][bid]["title"]
            shell["why"] = fields[lang][bid]["why"]
            shell["explainPrompt"] = fields[lang][bid]["explainPrompt"]
            lk = leituras[lang][bid]
            shell["readings"] = lk["readings"]
            shell["books"] = lk["books"]
            have[bid] = shell
        area["blocks"] = [have[bid] for bid in ORDER]
        areas = scrub(areas, pairs, replaced, [])
        check_readings_unique(areas, lang)
        areas_by_lang[lang] = areas
        if not DRY:
            dump(p, areas)
    print(f">> curriculum: 14 campos + leituras + ordem (scrub: {len(replaced)} replaces)")

    # 4. requires.json: o renome + conferência de ordem.
    rp = ROOT / "data" / "requires.json"
    if DRY:
        req_all = load(rp)
        for bid in REMOVED:
            req_all.pop(bid, None)
        for bid in ORDER:
            m = load(NOTES / f"c2-{bid}.meta.json")
            req_all[bid] = (m["requires"] if isinstance(m.get("requires"), dict) else {
                "requires": m.get("requires", []), "buildsOn": m["buildsOn"], "depth": m["depth"]})
    else:
        req_all = load(rp)
    req_all = scrub(req_all, pairs, replaced, [])
    check_requires_order(areas_by_lang["pt"], req_all)
    if not DRY:
        dump(rp, req_all)
    print(">> requires.json: renome conferido, ordem ok")

    # 5. fields.ts + trilhas.ts.
    fields_path = ROOT / "src" / "lib" / "fields.ts"
    text = fields_path.read_text(encoding="utf-8")
    start = text.index("id: 'c2',")
    b0 = text.index("blockIds: [", start)
    b1 = text.index("],", b0)
    text = text[:b0] + "blockIds: [" + ", ".join(f"'{bid}'" for bid in ORDER) + text[b1:]
    if not DRY:
        fields_path.write_text(text, encoding="utf-8")

    trilhas = ROOT / "src" / "lib" / "trilhas.ts"
    ttext = trilhas.read_text(encoding="utf-8")
    s0 = ttext.index("  c2: [")
    s1 = ttext.index("  c14: [", s0)
    out = ["  c2: ["]
    pos = 0
    for cid, npt, tpt, nen, ten, ids in CATS:
        frm = pos
        pos += len(ids)
        out.append(
            f"    {{ id: '{cid}', from: {frm}, to: {pos}, "
            f"pt: {{ name: '{npt}', tagline: '{tpt}' }}, "
            f"en: {{ name: '{nen}', tagline: '{ten}' }} }},")
    assert pos == len(ORDER), "CATS não cobrem os 14 blocos"
    out.append("  ],")
    ttext = ttext[:s0] + "\n".join(out) + "\n" + ttext[s1:]
    if not DRY:
        trilhas.write_text(ttext, encoding="utf-8")
    print(">> fields.ts + trilhas.ts sincronizados")
    print("PRÓXIMO: ESCADA_TOPICS/V3_TOPICS (+6) + faq.ts + apply_curriculum.py + "
          "split_curriculum.py + gates")


if __name__ == "__main__":
    main()
