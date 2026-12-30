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
  3. Consistencia gabarito x explicacao e qualidade de quizzes/recursos:
     - zero explicacoes boilerplate ('Isso mesmo... volte em Conceitos-chave', 'That's right... revisit');
     - zero placeholders Python nao interpolados ({yr}, {focus}, {node}, {title}, {slug}) em recursos;
     - zero meta-notas internas de bot ('replaces the generic', 'focus on that section', 'Substitui o video anterior')
       e zero mistura PT/EN em descricoes de videos/leituras/livros;
     - zero vazamento de portugues em descricoes EN de recursos.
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

BOILERPLATE_PT = re.compile(
    r"(Isso mesmo|Correto[!,.]|Exato[!,.]|volte em|reveja |Conceitos-chave|Aprofundamento|"
    r"Na pr[aá]tica do verbete|releia a se[cç][aã]o|na explica[cç][aã]o do bloco|"
    r"como mostrado no verbete|volta no texto|Veja a se[cç][aã]o|"
    r"^\s*(?:Quase!|N[aã]o exatamente|Ops!)|Errou\?|Se marcou errado|se[cç][aã]o de Uso|se[cç][aã]o de Contexto)",
    re.I,
)
BOILERPLATE_EN = re.compile(
    r"(That's right|Exactly[!,.]|Correct[!,.]|go back to|revisit |review the section|"
    r"Key terms|Deep dive|re-read the section|as shown in the article|See the section|"
    r"^\s*(?:Almost!|Close!|Not quite|Oops!)|Got it wrong\?|Missed it\?|in Usage|Usage section|Context section)",
    re.I,
)
PLACEHOLDER_RE = re.compile(r"\{[a-z_]+\}")
PT_META_RE = re.compile(
    r"(o foco [eé] |substitui o verbete|substitui o v[ií]deo|foque em Todo o resto|"
    r"foque nessa se[cç][aã]o|porque [eé] a refer[eê]ncia prim[aá]ria|Leitura de base:\s*o verbete|"
    r"— leia a se[cç][aã]o|— foco em|— concentre-se|fonte anterior)",
    re.I,
)
EN_META_RE = re.compile(
    r"(replaces the generic|focus on that section|primary/academic reference for|"
    r"Background reading:\s*the .* article\.?$|— focus on|foque em|o foco [eé]|"
    r"leia a se[cç][aã]o|replaces the previous video)",
    re.I,
)
EN_PT_LEAK_WORDS = re.compile(
    r"\b(para|sobre|como|pelo|pela|nesse|nessa|desta|deste|apresenta|explica|mostra|aula|"
    r"verbete|leitura|cap[ií]tulo|introdu[cç][aã]o|implementa[cç][aã]o|fundamentos|refer[eê]ncia|"
    r"exemplos|pr[aá]tica|guia|onde|quando|uma|dos|das|nos|nas|sem|que|por que|n[aã]o|s[aã]o|"
    r"est[aá]|tamb[eé]m|at[eé]|ap[oó]s|entre|atrav[eé]s|desde|usando|mostrando|detalhando|"
    r"em portugu[eê]s|com exemplos|medido|mostrados|ganho)\b",
    re.I,
)
PT_DIACRITICS = re.compile(r"[ãõçáéíóúâêôàÃÕÇÁÉÍÓÚÂÊÔÀ]")
PROPER_NOUNS = re.compile(
    r"(Gödel|Poincaré|Erdős|Böhm|Café|Naïve|Résumé|Méthode|über|François|Bézier|"
    r"Ångström|Schrödinger|Ørsted|Évariste|César|São|Jos[eé]|Andr[eé]|Jo[aã]o|B[oó]son|"
    r"Ot[aá]vio|Ci[eê]ncia|Matem[aá]tica|C[oó]digo|F[ií]sica|Alo[ií]sio|L’Hôpital|"
    r"Mössbauer|Niels|Rényi|Łukasiewicz|Pólya|Sierpiński|Möbius|Brønsted|Château|Noël|"
    r"Cl[eé]ment|[EÉ]douard|Holm[eé]r|L[’']Hôpital|D[’']Alembert)"
)
COMMERCIAL_STORE_RE = re.compile(r"https?://(?:www\.)?(?:loja\.|mercadolivre\.|saraiva\.|submarino\.)", re.I)
EN_PT_META_LEAK_RE = re.compile(
    r"\b(em portugu[eê]s|site oficial|livro gratuito|interativo|aula \d|curso completo|"
    r"curso de |s[eé]rie visual|ritmo de sala|fun[çc][õo]es|cole[çc][õo]es|dicion[aá]rios|"
    r"mem[oó]ria compartilhada|transa[çc][õo]es|replica[çc][aã]o|toler[aâ]ncia a falhas|"
    r"automa[çc][aã]o|se[çc][õo]es \d|cap[ií]tulos? \d|introdu[çc][aã]o|padr[õo]es criacionais|"
    r"endere[çc]ando|contando em bin[aá]rio|bits e bin[aá]rio|em \d+\s*minutos|curto e direto|explainer curto)\b",
    re.I,
)


def has_pt_leak(text: str) -> bool:
    clean = PROPER_NOUNS.sub("", text or "")
    hits = len(EN_PT_LEAK_WORDS.findall(clean))
    has_dia = bool(PT_DIACRITICS.search(clean))
    return hits >= 2 or (has_dia and hits >= 1)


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
        allowed_sections = (
            {"Fundamentos", "Aplicação", "Armadilhas"}
            if lang == "pt"
            else {"Foundations", "Application", "Traps"}
        )
        for bid, qlist in corpus.items():
            for q in qlist:
                qid = q.get("id", "?")
                for sec_key in ("section", "quizSection"):
                    sec_val = q.get(sec_key)
                    if sec_val is not None and sec_val != "" and sec_val not in allowed_sections:
                        errors.append(
                            f"quiz-section-invalid {lang}/{bid}/{qid}.{sec_key}: {sec_val!r}"
                        )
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
                exp = q.get("explanation", "")
                bp = BOILERPLATE_PT if lang == "pt" else BOILERPLATE_EN
                if bp.search(exp):
                    errors.append(f"quiz-boilerplate {lang}/{bid}/{qid}: {exp[:80]!r}")
            # Trava anti-monopolio de gabarito por bloco (>=6 questoes com mesmo correctIndex)
            cis = [q["correctIndex"] for q in qlist if "correctIndex" in q]
            if len(cis) >= 6:
                for k in range(4):
                    if cis.count(k) >= 6:
                        errors.append(f"quiz-key-monopoly {lang}/{bid}: correctIndex={k} em {cis.count(k)}/{len(cis)} questoes")


def check_resources(errors: list[str]) -> None:
    for lang in ("pt", "en"):
        cur = json.loads((DATA / f"curriculum.{lang}.json").read_text(encoding="utf-8"))
        meta_re = PT_META_RE if lang == "pt" else EN_META_RE
        for area in cur:
            for b in area["blocks"]:
                bid = b["id"]
                readings = b.get("readings") or []
                if readings and all("wikipedia.org" in (r.get("url") or "") for r in readings):
                    errors.append(f"readings-wiki-only {lang}/{bid}: todas as {len(readings)} leituras sao Wikipedia")
                for kind in ("videos", "readings", "books"):
                    for idx, item in enumerate(b.get(kind, [])):
                        url = item.get("url", "") or ""
                        if kind == "readings" and COMMERCIAL_STORE_RE.search(url):
                            errors.append(f"res-commercial-store {lang}/{bid}/readings[{idx}]: {url}")
                        desc = item.get("desc", "") or ""
                        if PLACEHOLDER_RE.search(desc):
                            errors.append(f"res-placeholder {lang}/{bid}/{kind}[{idx}]: {desc[:80]!r}")
                        if meta_re.search(desc):
                            errors.append(f"res-meta {lang}/{bid}/{kind}[{idx}]: {desc[:80]!r}")
                        if lang == "en" and has_pt_leak(desc):
                            errors.append(f"res-pt-leak en/{bid}/{kind}[{idx}].desc: {desc[:80]!r}")
                        if lang == "en":
                            for f in ("title", "meta", "chapter"):
                                val = item.get(f, "") or ""
                                if val and (EN_PT_META_LEAK_RE.search(val) or (f == "chapter" and has_pt_leak(val))):
                                    errors.append(f"res-pt-leak en/{bid}/{kind}[{idx}].{f}: {val[:80]!r}")


EMBED_META_RE = re.compile(
    r"(substitui o v[ií]deo|replaces the previous video|\bfoque em\b|\bfocus on\b|"
    r"fonte t[eé]cnica/universit[aá]ria|technical/university source)",
    re.I,
)
INTERNAL_LINK_RE = re.compile(r"\]\(/(bloco|campo)/([a-z0-9-]+)\)")


def check_embed_meta_and_internal_links(field_order: list[str], errors: list[str]) -> None:
    valid_fields = set(field_order)
    cur_pt = json.loads((DATA / "curriculum.pt.json").read_text(encoding="utf-8"))
    valid_blocks = {b["id"] for a in cur_pt for b in a["blocks"]}
    for lang in ("pt", "en"):
        arts = json.loads((DATA / f"articles.{lang}.json").read_text(encoding="utf-8"))
        for bid, items in arts.items():
            for idx, it in enumerate(items):
                if it.get("type") == "video":
                    cap = (it.get("caption") or "") + " " + (it.get("text") or "")
                    if EMBED_META_RE.search(cap):
                        errors.append(f"embed-meta {lang}/{bid}[{idx}]: {cap.strip()[:90]!r}")
                raw = json.dumps(it, ensure_ascii=False)
                for m in INTERNAL_LINK_RE.finditer(raw):
                    kind, slug = m.group(1), m.group(2)
                    if kind == "bloco" and slug not in valid_blocks:
                        errors.append(f"broken-internal-link {lang}/{bid}[{idx}]: /bloco/{slug}")
                    elif kind == "campo" and slug not in valid_fields:
                        errors.append(f"broken-internal-link {lang}/{bid}[{idx}]: /campo/{slug}")


FN_DECL_RE = re.compile(r"^\s*function\s+([A-Za-z_$][A-Za-z0-9_$]*)\s*\(", re.M)


def check_rebuild_starters(errors: list[str]) -> None:
    v3 = json.loads((DATA / "v3-meta.json").read_text(encoding="utf-8"))
    for bid, entry in v3.items():
        rb = entry.get("rebuild")
        if not isinstance(rb, dict):
            continue
        for key in ("starterCode", "starterCodeEn"):
            code = rb.get(key) or ""
            if not code:
                continue
            names = FN_DECL_RE.findall(code)
            dups = sorted({n for n in names if names.count(n) > 1})
            if dups:
                errors.append(f"rebuild-dup-fn {bid}.{key}: {dups}")
        if not rb.get("solutionCheckEn"):
            errors.append(f"rebuild-missing-solutionCheckEn {bid}")


def check_pt_diacritics(errors: list[str]) -> None:
    """Trava anti-ASCII: mastery.pt, deepDive.pt e table.pt (>80 chars) devem ter acentuacao PT."""
    v3 = json.loads((DATA / "v3-meta.json").read_text(encoding="utf-8"))
    for bid, entry in v3.items():
        m = entry.get("mastery")
        if not isinstance(m, dict):
            continue
        pt_parts: list[str] = []
        for val in m.values():
            if isinstance(val, dict) and "pt" in val:
                pt_parts.append(json.dumps(val["pt"], ensure_ascii=False))
        joined = " ".join(pt_parts)
        if len(joined) > 80 and not PT_DIACRITICS.search(joined):
            errors.append(f"pt-no-diacritics mastery/{bid}: {len(joined)} chars sem acentos")

    arts_pt = json.loads((DATA / "articles.pt.json").read_text(encoding="utf-8"))
    for bid, items in arts_pt.items():
        for idx, it in enumerate(items):
            t = it.get("type")
            if t not in ("deepDive", "table"):
                continue
            raw = json.dumps(it, ensure_ascii=False)
            if len(raw) > 80 and not PT_DIACRITICS.search(raw):
                errors.append(f"pt-no-diacritics {t}/{bid}[{idx}]: {len(raw)} chars sem acentos")


def check_v2_sidecars(field_order: list[str], errors: list[str]) -> None:
    """Travas permanentes para minimum-path, field-essentials, field-bridges e marginalia."""
    idx_by_field = {fid: i for i, fid in enumerate(field_order)}
    cur_pt = json.loads((DATA / "curriculum.pt.json").read_text(encoding="utf-8"))
    cur_en = json.loads((DATA / "curriculum.en.json").read_text(encoding="utf-8"))
    blocks_pt = {b["id"]: b for a in cur_pt for b in a["blocks"]}
    blocks_en = {b["id"]: b for a in cur_en for b in a["blocks"]}
    areas_pt = {a["id"]: a for a in cur_pt}
    areas_en = {a["id"]: a for a in cur_en}

    # 1) minimum-path.json (393/393 PT+EN)
    mp_path = DATA / "minimum-path.json"
    if not mp_path.exists():
        errors.append("sidecar-missing: data/minimum-path.json")
    else:
        mp = json.loads(mp_path.read_text(encoding="utf-8"))
        if set(mp) != set(blocks_pt):
            errors.append(f"minpath-keys-mismatch: delta={len(set(mp) ^ set(blocks_pt))}")
        for bid, b_pt in blocks_pt.items():
            entry = mp.get(bid)
            if not isinstance(entry, dict):
                continue
            b_en = blocks_en[bid]
            for lang, blk in (("pt", b_pt), ("en", b_en)):
                le = entry.get(lang)
                if not isinstance(le, dict):
                    errors.append(f"minpath-missing-lang {bid}.{lang}")
                    continue
                rurl = le.get("readingUrl", "")
                if not any(r.get("url") == rurl for r in (blk.get("readings") or [])):
                    errors.append(f"minpath-bad-reading {lang}/{bid}: {rurl!r}")
                ma = le.get("modelAnswer") or {}
                summ = (ma.get("summary") or "").strip()
                crit = ma.get("criteria") or []
                if len(summ) < 60 or len(crit) != 3 or any(len((c or "").strip()) < 10 for c in crit):
                    errors.append(f"minpath-bad-modelAnswer {lang}/{bid}")
                joined = summ + " " + " ".join(crit)
                if lang == "pt" and len(joined) > 80 and not PT_DIACRITICS.search(joined):
                    errors.append(f"pt-no-diacritics minpath/{bid}")
                if lang == "en" and has_pt_leak(joined):
                    errors.append(f"res-pt-leak minpath en/{bid}: {joined[:80]!r}")

    # 2) field-essentials.json (32/32 PT+EN)
    fe_path = DATA / "field-essentials.json"
    fb_path = ROOT / "static" / "dados" / "field-books.json"
    if not fe_path.exists():
        errors.append("sidecar-missing: data/field-essentials.json")
    else:
        fe = json.loads(fe_path.read_text(encoding="utf-8"))
        fb = json.loads(fb_path.read_text(encoding="utf-8"))
        if set(fe) != set(field_order):
            errors.append(f"field-essentials-keys-mismatch: {set(fe) ^ set(field_order)}")
        for fid in field_order:
            entry = fe.get(fid) or {}
            pt_cb = (entry.get("pt") or {}).get("coreBooks") or []
            en_cb = (entry.get("en") or {}).get("coreBooks") or []
            if not (1 <= len(pt_cb) <= 3) or len(pt_cb) != len(en_cb):
                errors.append(f"field-essentials-coreBooks-count {fid}: pt={len(pt_cb)} en={len(en_cb)}")
            for lang, areas_map in (("pt", areas_pt), ("en", areas_en)):
                le = entry.get(lang) or {}
                valid_books = {
                    (b["title"].strip().lower(), (b.get("author") or "").strip().lower())
                    for b in fb.get(fid, {}).get(lang, [])
                }
                for cb in le.get("coreBooks") or []:
                    key = ((cb.get("title") or "").strip().lower(), (cb.get("author") or "").strip().lower())
                    if key not in valid_books:
                        errors.append(f"field-essentials-book-miss {lang}/{fid}: {key!r}")
                valid_urls = {
                    item.get("url")
                    for b in areas_map[fid]["blocks"]
                    for item in (b.get("videos") or []) + (b.get("readings") or [])
                }
                if le.get("courseUrl") not in valid_urls:
                    errors.append(f"field-essentials-course-miss {lang}/{fid}: {le.get('courseUrl')!r}")

    # 3) field-bridges.json (32/32 PT+EN, direção bottom-up)
    br_path = DATA / "field-bridges.json"
    if not br_path.exists():
        errors.append("sidecar-missing: data/field-bridges.json")
    else:
        br = json.loads(br_path.read_text(encoding="utf-8"))
        if set(br) != set(field_order):
            errors.append(f"field-bridges-keys-mismatch: {set(br) ^ set(field_order)}")
        for fid in field_order:
            src_idx = idx_by_field[fid]
            entry = br.get(fid) or {}
            pt_to = [a.get("fieldId") for a in ((entry.get("pt") or {}).get("appliesTo") or [])]
            en_to = [a.get("fieldId") for a in ((entry.get("en") or {}).get("appliesTo") or [])]
            if pt_to != en_to:
                errors.append(f"field-bridges-parity {fid}: pt={pt_to} en={en_to}")
            for tid in pt_to:
                if tid not in idx_by_field or idx_by_field[tid] <= src_idx:
                    errors.append(f"field-bridges-direction {fid}->{tid}")
            for lang in ("pt", "en"):
                le = entry.get(lang) or {}
                joined = (
                    (le.get("fromPrev") or "")
                    + " "
                    + (le.get("handoffToNext") or "")
                    + " "
                    + " ".join(a.get("how") or "" for a in (le.get("appliesTo") or []))
                )
                if lang == "pt" and len(joined) > 80 and not PT_DIACRITICS.search(joined):
                    errors.append(f"pt-no-diacritics bridge/{fid}")
                if lang == "en" and has_pt_leak(joined):
                    errors.append(f"res-pt-leak bridge en/{fid}: {joined[:80]!r}")

    # 4) marginalia.json (32 flagship: 1 por campo)
    mg_path = DATA / "marginalia.json"
    if not mg_path.exists():
        errors.append("sidecar-missing: data/marginalia.json")
    else:
        mg = json.loads(mg_path.read_text(encoding="utf-8"))
        valid_kinds = {"skip", "intuition", "trap", "leak", "why"}
        for fid in field_order:
            fblocks = [b["id"] for b in areas_pt[fid]["blocks"]]
            hits = [bid for bid in fblocks if bid in mg]
            if len(hits) != 1:
                errors.append(f"marginalia-field-count {fid}: {len(hits)} ({hits})")
        for bid, entry in mg.items():
            for lang in ("pt", "en"):
                le = entry.get(lang) or {}
                notes = le.get("notes") or []
                if len(notes) != 3:
                    errors.append(f"marginalia-notes-count {lang}/{bid}: {len(notes)}")
                joined = (le.get("brutalTruth") or "") + " " + " ".join(
                    (n.get("title") or "") + " " + (n.get("body") or "") for n in notes
                )
                for n in notes:
                    if n.get("kind") not in valid_kinds:
                        errors.append(f"marginalia-kind {lang}/{bid}: {n.get('kind')!r}")
                    si = n.get("stepIndex")
                    if not isinstance(si, int) or not (0 <= si <= 6):
                        errors.append(f"marginalia-stepIndex {lang}/{bid}: {si!r}")
                if lang == "pt" and len(joined) > 80 and not PT_DIACRITICS.search(joined):
                    errors.append(f"pt-no-diacritics marginalia/{bid}")
                if lang == "en" and has_pt_leak(joined):
                    errors.append(f"res-pt-leak marginalia en/{bid}: {joined[:80]!r}")


def main() -> int:
    field_order = load_field_order()
    errors: list[str] = []
    check_campo_refs(field_order, errors)
    check_guided_steps(errors)
    check_quizzes(errors)
    check_resources(errors)
    check_embed_meta_and_internal_links(field_order, errors)
    check_rebuild_starters(errors)
    check_pt_diacritics(errors)
    check_v2_sidecars(field_order, errors)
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
