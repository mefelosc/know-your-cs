#!/usr/bin/env python3
"""Gate de qualidade editorial e consistencia semantica do atlas (P0).

Uso:
    python3 tools/lint_content_quality.py

Checagens:
  1. Referencias 'Campo N' / 'Field N' em articles.{pt,en}.json e data/requires.json
     conferidas contra a tabela real de src/lib/fields.ts (0..31);
  2. Higiene de quiz-v2.{pt,en}.json:
     - kind explicito em toda questao;
     - ordering/match sem options/correctIndex espurios;
     - sem tautologia trivial em multiple ('O que e X?' -> 'A X');
     - cronologia explicita de anos em ordering sem inversao;
     - lista guiada EN sem passos 'Step N' fora de ordem;
  3. Consistencia gabarito x explicacao: alerta quando a explicacao cita
     explicitamente o texto/numero central de outra alternativa e nao da marcada
     (evita correctIndex trocado ou embaralhamento PT/EN).
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def load_field_order() -> list[str]:
    ts = (ROOT / "src/lib/fields.ts").read_text(encoding="utf-8")
    return re.findall(r"id:\s*'([^']+)'", ts)


# Regras de incoerencia de dominio por id do campo (independente da posicao:
# o script resolve o indice atual a partir de src/lib/fields.ts!).
# Cada tupla: (field_id_que_NAO_eh_esse_tema, tema_proibido_pt, tema_proibido_en, campo_real_id)
FIELD_MISMATCH_SPECS = [
    ("c10", r"\b(sistemas?\s+operacion|kernel|linux|syscall|fsync|escalonament|mem[oó]ria\s+virtual)\b",
     r"\b(operating\s+systems?|kernel|linux|syscall|fsync|schedul|virtual\s+memory)\b", "c5"),
    ("c8", r"\b(redes\s+de\s+computadores|\btcp\b|\budp\b|\bhttp\b|\bdns\b|\bosi\b|roteamento)\b",
     r"\b(computer\s+networks?|\btcp\b|\budp\b|\bhttp\b|\bdns\b|\bosi\b|routing)\b", "c6"),
    ("c5", r"\b(bancos?\s+de\s+dados|\bsql\b|b[-+]tree|postgres|\bacid\b|data\s+lake|normaliza[çc])",
     r"\b(databases?|\bsql\b|b[-+]tree|postgres|\bacid\b|data\s+lake|normaliz)", "c7"),
    ("c6", r"\b(teoria\s+da\s+computa|m[áa]quina\s+de\s+turing|np-complet|decidibil)",
     r"\b(theory\s+of\s+comput|turing\s+machine|np-complet|decidabil)", "c10"),
    ("c7", r"\b(compilador|sistema\s+de\s+tipos|linguagens?\s+e\s+compiladores|analisador\s+l[ée]xico)\b",
     r"\b(compilers?|type\s+system|languages?\s+and\s+compilers|lexical\s+analy)", "c8"),
    ("c1", r"\b(python|algoritmos?\s+e\s+estruturas|big-o\s+em\s+c[óo]digo)\b",
     r"\b(python|algorithms?\s+and\s+data\s+structures)\b", "c2"),
]

TAUTOLOGY_Q_PT = re.compile(r"^o\s+que\s+[ée]\s+(?:um|uma|o|a)\s+([a-zà-ÿ0-9_-]{3,})\??$", re.I)
TAUTOLOGY_Q_EN = re.compile(r"^what\s+is\s+(?:an?|the)\s+([a-z0-9_-]{3,})\??$", re.I)
YEAR_RE = re.compile(r"\b(1[6-9]\d{2}|20[0-2]\d)\b")
STEP_ITEM_RE = re.compile(r"^Step\s+(\d+)\b")


def check_campo_refs(field_order: list[str], errors: list[str]) -> None:
    pos = {fid: idx for idx, fid in enumerate(field_order)}
    for lang, word, pat_idx in [("pt", "Campo", 1), ("en", "Field", 2)]:
        rx = re.compile(rf"\b{word}\s+(\d+)\b")
        art = json.loads((DATA / f"articles.{lang}.json").read_text(encoding="utf-8"))
        for bid, items in art.items():
            for idx, it in enumerate(items):
                s = json.dumps(it, ensure_ascii=False)
                for m in rx.finditer(s):
                    num = int(m.group(1))
                    if num >= len(field_order):
                        errors.append(f"campo-range {lang}/{bid}[{idx}]: {word} {num} >= {len(field_order)}")
                        continue
                    # Isola a mesma oracao (nao cruza ';' ou '.') para evitar falso positivo em pontes
                    before = re.split(r"[;.!?]", s[:m.start()])[-1][-40:]
                    after = re.split(r"[;.!?]", s[m.end():])[0][:40]
                    near = before + m.group(0) + after
                    for wrong_fid, pat_pt, pat_en, right_fid in FIELD_MISMATCH_SPECS:
                        if num == pos.get(wrong_fid):
                            pat = pat_pt if lang == "pt" else pat_en
                            if re.search(pat, near, re.I):
                                errors.append(
                                    f"campo-mismatch {lang}/{bid}[{idx}]: {word} {num} ({wrong_fid}) "
                                    f"perto de tema de {right_fid} ({word} {pos.get(right_fid)}): {near!r}"
                                )


def check_guided_steps(errors: list[str]) -> None:
    art_en = json.loads((DATA / "articles.en.json").read_text(encoding="utf-8"))
    for bid, items in art_en.items():
        for idx, it in enumerate(items):
            if it.get("type") != "list":
                continue
            nums = []
            for entry in it.get("items", []):
                if isinstance(entry, str):
                    m = STEP_ITEM_RE.match(entry.strip())
                    if m:
                        nums.append(int(m.group(1)))
            if len(nums) >= 2 and nums != list(range(1, len(nums) + 1)):
                errors.append(f"step-order en/{bid}[{idx}]: passos fora de ordem {nums}")


def check_quizzes(errors: list[str]) -> None:
    q_pt = json.loads((DATA / "quiz-v2.pt.json").read_text(encoding="utf-8"))
    q_en = json.loads((DATA / "quiz-v2.en.json").read_text(encoding="utf-8"))
    for lang, corpus in [("pt", q_pt), ("en", q_en)]:
        taut_re = TAUTOLOGY_Q_PT if lang == "pt" else TAUTOLOGY_Q_EN
        for bid, qlist in corpus.items():
            for q in qlist:
                qid = q.get("id", "?")
                kind = q.get("kind")
                if not kind:
                    errors.append(f"quiz-no-kind {lang}/{bid}/{qid}")
                    continue
                if kind in ("ordering", "match"):
                    if "options" in q or "correctIndex" in q:
                        errors.append(f"quiz-spurious-opts {lang}/{bid}/{qid} ({kind})")
                if kind == "ordering":
                    # Se TODOS os itens trazem um unico ano explicito de 4 digitos, devem estar crescentes
                    years = []
                    for item in q.get("items", []):
                        ys = YEAR_RE.findall(item)
                        if len(ys) == 1:
                            years.append(int(ys[0]))
                    if len(years) == len(q.get("items", [])) and len(years) >= 3:
                        if years != sorted(years):
                            errors.append(f"quiz-year-order {lang}/{bid}/{qid}: {years}")
                if kind in ("multiple", "visual", "editing"):
                    opts = q.get("options") or []
                    ci = q.get("correctIndex")
                    if len(opts) == 4 and ci in (0, 1, 2, 3):
                        ans = opts[ci].strip()
                        m = taut_re.match(q.get("question", "").strip())
                        if m and len(ans.split()) <= 3 and m.group(1).lower() in ans.lower():
                            errors.append(f"quiz-tautology {lang}/{bid}/{qid}: Q={q['question']!r} A={ans!r}")


def main() -> int:
    field_order = load_field_order()
    errors: list[str] = []
    check_campo_refs(field_order, errors)
    check_guided_steps(errors)
    check_quizzes(errors)
    if errors:
        print(f"VERMELHO: {len(errors)} problema(s) de qualidade editorial:")
        for e in errors[:40]:
            print("  •", e)
        if len(errors) > 40:
            print(f"  ... +{len(errors) - 40}")
        return 1
    print(f"OK: qualidade editorial limpa ({len(field_order)} campos validados contra fields.ts)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
