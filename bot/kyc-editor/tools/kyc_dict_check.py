#!/usr/bin/env python3
"""Gate de dicionario e vazamentos bilingues (artigos + quizzes).

Uso:
    python3 bot/kyc-editor/tools/kyc_dict_check.py --all
    python3 bot/kyc-editor/tools/kyc_dict_check.py grafos-avancados criptografia-informacao

Checagens (nas duas linguas, quando faz sentido):
  1. CJK (\\u4e00-\\u9fff, \\u3040-\\u30ff) e U+FFFD fora de exemplos intencionais;
  2. virgula/ponto colados sem espaco fora de URL/codigo/numero;
  3. travessao em prosa (ignora titulos canonicos "Etapa N - ..." e creditos);
  4. marcadores de PT vazando no EN (palavra acentuada, titulo de video em PT);
  5. palavras corrompidas: colagem PT+PT e camelCase com funcao PT (ex.: masLimited).

Allowlist: cada excecao tem motivo declarado em ALLOW_*; o relatorio imprime
quantas ocorrencias foram allowlistadas, para a divida nao sumir do radar.
Sai com codigo 1 quando ha falha e 2 quando o CLI e invalido.
"""
from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / "data"
LANGS = ("pt", "en")

# ---------- allowlists (motivo obrigatorio) ----------
CJK_ALLOW = {
    "strings-e-texto": "exemplo intencional de kana/ideograma no verbete de Unicode",
    "numeros-codigos": "exemplo intencional de UTF-8 (U+3042 = 'あ') no bloco de código",
}
FFFD_ALLOW = {
    "bits-bytes": "exemplo intencional do caractere de substituicao (encoding errada)",
}
# Palavras acentuadas legititas em texto EN: nomes proprios, emprestimos e titulos.
ACCENT_ALLOW_TOKENS = {
    "résumé", "résumés", "café",
    "édouard", "rené", "françois", "jürgen", "lászló", "lovász", "radó",
    "corbató", "büttner", "josé", "joão", "são", "galápagos", "traité",
    "géométrie", "arithmétique", "língua", "Ã©", "Ã",
    # Emprestimos/termos tecnicos correntes em ingles (grafia canonica com acento).
    "bézier", "moiré",
    # Nome próprio frances (identidade de Bézout) citado no verbete EN de RSA.
    "bézout",
    # Nome proprio citado no verbete de animacao.
    "holmér",
    # Nomes proprios (pai de Pascal, cidade de Kepler) de contar-e-calcular.
    "étienne", "tübingen",
    # Nome proprio alemao (a linguagem de Zuse, 1940s) citado no verbete EN de
    # cobol-lisp-algol; a grafia canonica leva trema.
    "plankalkül",
}
ACCENT_ALLOW_BLOCKS = {
    "ascii-unicode": "os acentos sao o proprio dado do verbete (é, ã, ç, José, JoÃ)",
    "nlp-classico": "classe de caracteres acentuados e o dado do tokenizador",
    "bits-bytes": "acentos usados como exemplo de encoding no texto",
    "controle-de-fluxo": "explica o keyword PT (se/senao/para cada) ao traduzir para Python",
}
# Rotulos curtos de quiz (pairs.left/items) em PT: lista de termos inequivocos,
# segura nesses campos porque nao ha citacao de termos PT legitima.
PT_TERMS = re.compile(
    r"\b(camada|camadas|encapsulamento|protocolo|tabela de rotas|janela deslizante|"
    r"largura de banda|cadeia de cust[oó]dia|cadeia de confian[cç]a|chave p[uú]blica|"
    r"inje[cç][aã]o|revoga[cç][aã]o|minimiza[cç][aã]o|anonimiza[cç][aã]o|"
    r"crit[eé]rio de pronto|licen[cç]a|revis[aã]o|hist[oó]ria de erro|"
    r"instru[cç][aã]o de setup|sistema aut[oô]nomo|endere[cç]o ip|m[aá]scara|certificado|"
    r"lat[eê]ncia|aut[oô]nomo|confian[cç]a|p[uú]blica|cust[oó]dia|pol[ií]tica)\b",
    re.IGNORECASE,
)
# Titulo de video EN ainda em PT: divida de curadoria declarada, fora da Fase 0.
VIDEO_TITLE_ALLOW = {
    ("en", "paginacao-segmentacao"): "embed EN ainda em PT; troca de video fora do escopo",
}
# Argumentos de comando em prosa, nao prosa com virgula colada.
GLUED_ALLOW_SUBSTR = ("brk,mmap,munmap",)

# ---------- regexes ----------
CJK = re.compile(r"[\u4e00-\u9fff\u3040-\u30ff]")
CTRL_CHAR = re.compile(r"[\x00-\x08\x0b\x0c\x0e-\x1f]")
PIPE_CALLOUT_PREFIX = re.compile(
    r"^(?:Como estudar este verbete|How to study this (?:entry|article))\s*\|"
)
PT_CREDIT_IN_EN = re.compile(
    r"(dom[ií]nio\s+p[uú]blico|an[oô]nimo|imagem:|foto:|ilustra[cç][aã]o|"
    r"vers[aã]o|diagrama\s+d|mapa\s+de|cadinhos|wikipédia)",
    re.IGNORECASE,
)
GLUED = re.compile(r"(?<=[a-zà-ÿ]{2}),(?=[a-zà-ÿ]{2})|(?<=[a-zà-ÿ]{2})\.(?=[A-ZÀ-Ý][a-zà-ÿ])")
DASH = re.compile(r"—")
STEP_TITLE = re.compile(r"^(Etapa|Step|Campo|Field)\s+\d+[A-Za-z]?\s+—")
ACCENTED = re.compile(r"\b[A-Za-zÀ-ÿ]*[áàâãéêíóôõúüçÁÀÂÃÉÊÍÓÔÕÚÜÇ][A-Za-zÀ-ÿ]*\b")
# camelCase onde o prefixo e uma funcao PT (masLimited) ou colagem PT+PT (herdadasexplainam)
GLUED_CAMEL = re.compile(
    r"\b(?:mas|dos|das|uma|não|nao|que|com|por|para|este|esta|esse|essa|sempre|nunca)"
    r"[A-Z][a-zà-ÿ]{2,}\b"
)
PT_WORDS = {
    "herdadas", "herdada", "explicam", "explica", "funcao", "função", "funcoes",
    "funções", "dados", "dado", "valor", "valores", "arquivo", "arquivos",
    "usuario", "usuário", "usuarios", "usuários", "memoria", "memória",
    "endereco", "endereço", "palavra", "palavras", "texto", "textos",
    "codigo", "código", "codigos", "códigos", "sempre", "nunca", "depois",
    "antes", "quando", "enquanto", "porque", "assim", "apenas", "tambem",
    "também", "todos", "todas", "outros", "outras", "mesmo", "mesma",
    "coisa", "coisas", "tempo", "tempos", "linha", "linhas", "coluna",
    "colunas", "tabela", "tabelas", "campo", "campos", "bloco", "blocos",
}

LINK = re.compile(r"\[([^\]]*)\]\([^)]*\)")
URL = re.compile(r"https?://\S+")
CODE_SPAN = re.compile(r"`[^`]*`")
SINGLE_QUOTED = re.compile(r"'[^'\n]{1,80}'")
MEDIA_KEYS = {"youtubeId", "src", "credit", "creditUrl", "id", "type", "language", "kind"}
MEDIA_TYPES = {"video", "image", "figure"}


def clean_prose(text: str) -> str:
    """Remove o que nao e prosa: links (mantem rotulo), URL, codigo inline, citacao curta."""
    text = LINK.sub(r"\1", text)
    text = URL.sub(" ", text)
    text = CODE_SPAN.sub(" ", text)
    text = SINGLE_QUOTED.sub(" ", text)
    for snippet in GLUED_ALLOW_SUBSTR:
        text = text.replace(snippet, " ")
    return text


def walk_block(block: dict):
    """Produz (chave, valor) para cada string do bloco, com listas e dicts achatados."""
    for key, value in block.items():
        if key in MEDIA_KEYS:
            continue
        if isinstance(value, str):
            yield key, value
        elif isinstance(value, list):
            for item in value:
                if isinstance(item, str):
                    yield key, item
                elif isinstance(item, dict):
                    for subkey, subvalue in item.items():
                        if isinstance(subvalue, str) and subkey != "id":
                            yield f"{key}.{subkey}", subvalue


def load_blocks():
    for lang in LANGS:
        with (DATA / f"articles.{lang}.json").open() as handle:
            for block_id, blocks in json.load(handle).items():
                yield lang, "article", block_id, blocks
        with (DATA / f"quiz-v2.{lang}.json").open() as handle:
            for block_id, blocks in json.load(handle).items():
                yield lang, "quiz", block_id, blocks


def pick(ids: set[str], known: set[str]) -> set[str]:
    unknown = sorted(ids - known)
    if unknown:
        print(f"bloco(s) desconhecido(s): {', '.join(unknown)}", file=sys.stderr)
        print("use --all para varrer o corpus inteiro", file=sys.stderr)
        raise SystemExit(2)
    return ids


def scan_string(lang: str, block_id: str, block_type: str, kind: str,
                key: str, text: str, findings: list, allowed: list):
    """Checa uma string. Codigo so passa por CJK/U+FFFD/ctrl e acento; prosa passa por tudo."""
    if CTRL_CHAR.search(text):
        m = CTRL_CHAR.search(text)
        findings.append((lang, block_id, kind, "ctrl-char", key,
                         f"ord={ord(m.group(0))} em {text[max(0, m.start() - 15):m.start() + 25]!r}"))
    if CJK.search(text):
        target = allowed if block_id in CJK_ALLOW else findings
        match = CJK.search(text)
        target.append((lang, block_id, kind, "cjk", key,
                       text[max(0, match.start() - 25):match.start() + 25]))
    if "\ufffd" in text:
        target = allowed if block_id in FFFD_ALLOW else findings
        target.append((lang, block_id, kind, "ufffd", key, text[:60]))

    if key == "code":
        haystack = text
    else:
        haystack = clean_prose(text)
        for match in GLUED.finditer(haystack):
            findings.append((lang, block_id, kind, "glued-punct", key,
                             haystack[max(0, match.start() - 30):match.end() + 25]))
        if not STEP_TITLE.match(text.strip()):
            for match in DASH.finditer(haystack):
                findings.append((lang, block_id, kind, "em-dash", key,
                                 haystack[max(0, match.start() - 35):match.end() + 30]))
        for match in GLUED_CAMEL.finditer(haystack):
            findings.append((lang, block_id, kind, "corrupt-word", key, match.group(0)))
        for token in re.findall(r"\b[a-zà-ÿ]{13,}\b", haystack):
            for cut in range(5, len(token) - 4):
                if token[:cut] in PT_WORDS and token[cut:] in PT_WORDS:
                    findings.append((lang, block_id, kind, "corrupt-word", key, token))
                    break
        if lang == "en" and kind == "quiz" and key in ("pairs.left", "items"):
            for match in PT_TERMS.finditer(haystack):
                findings.append((lang, block_id, kind, "pt-term", key, match.group(0)))

    if lang != "en":
        return
    pt_tokens = [tok for tok in ACCENTED.findall(haystack)
                 if tok.lower() not in ACCENT_ALLOW_TOKENS]
    if not pt_tokens:
        return
    detail = ", ".join(sorted(set(pt_tokens)))
    if block_id in ACCENT_ALLOW_BLOCKS:
        allowed.append((lang, block_id, kind, "pt-leak", key, detail))
    elif block_type == "video" and ("en", block_id) in VIDEO_TITLE_ALLOW:
        allowed.append((lang, block_id, kind, "video-pt", key, detail))
    else:
        findings.append((lang, block_id, kind, "pt-leak", key, detail))


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(
        description="Checa dicionario/vazamentos bilingues em articles.*.json e quiz-v2.*.json.",
    )
    parser.add_argument("blocks", nargs="*", metavar="block_id", help="ids de bloco (sem --all)")
    parser.add_argument("--all", action="store_true", help="varre o corpus inteiro")
    args = parser.parse_args(argv)

    if args.all and args.blocks:
        parser.error("use --all OU uma lista de block_id, nao os dois")
    if not args.all and not args.blocks:
        parser.error("informe --all ou pelo menos um block_id")

    corpus = list(load_blocks())
    known = {block_id for _, _, block_id, _ in corpus}
    wanted = None if args.all else pick(set(args.blocks), known)

    findings: list = []
    allowed: list = []
    seen_blocks = set()
    for lang, kind, block_id, blocks in corpus:
        if wanted is not None and block_id not in wanted:
            continue
        seen_blocks.add((kind, block_id))
        prev_para = None
        for idx, block in enumerate(blocks):
            btype = block.get("type", "")
            # Paragrafo consecutivo duplicado
            if kind == "article" and btype == "paragraph":
                txt = (block.get("text") or "").strip()
                if prev_para is not None and txt and txt == prev_para:
                    findings.append((lang, block_id, kind, "dup-paragraph", f"[{idx}].text", txt[:60]))
                prev_para = txt
            else:
                prev_para = None
            # Callout com titulo vazado ("Como estudar este verbete | ...")
            if kind == "article" and btype == "callout":
                ctext = (block.get("text") or "").strip()
                if PIPE_CALLOUT_PREFIX.match(ctext):
                    findings.append((lang, block_id, kind, "leaked-callout-title", f"[{idx}].text", ctext[:60]))
            # Credito de imagem EN com portugues ou travessao
            if kind == "article" and btype == "image" and lang == "en":
                cr = (block.get("credit") or "").strip()
                if PT_CREDIT_IN_EN.search(cr):
                    findings.append((lang, block_id, kind, "pt-credit-en", f"[{idx}].credit", cr[:70]))
                if DASH.search(cr):
                    findings.append((lang, block_id, kind, "em-dash-credit", f"[{idx}].credit", cr[:70]))
            for key, text in walk_block(block):
                scan_string(lang, block_id, btype, kind, key, text,
                            findings, allowed)

    # Varredura adicional em curriculum.{pt,en}.json (why, explainPrompt) e requires.json (buildsOn)
    for lang in LANGS:
        cur_path = DATA / f"curriculum.{lang}.json"
        if cur_path.exists():
            for area in json.loads(cur_path.read_text(encoding="utf-8")):
                for b in area.get("blocks", []):
                    bid = b["id"]
                    if wanted is not None and bid not in wanted:
                        continue
                    for fld in ("why", "explainPrompt"):
                        val = b.get(fld)
                        if isinstance(val, str) and val:
                            scan_string(lang, bid, "meta", "meta", fld, val, findings, allowed)
    req_path = DATA / "requires.json"
    if req_path.exists():
        for bid, entry in json.loads(req_path.read_text(encoding="utf-8")).items():
            if wanted is not None and bid not in wanted:
                continue
            bo = entry.get("buildsOn") or {}
            for lang in LANGS:
                val = bo.get(lang)
                if isinstance(val, str) and val:
                    if CTRL_CHAR.search(val):
                        findings.append((lang, bid, "requires", "ctrl-char", "buildsOn", val[:60]))
                    if "\ufffd" in val:
                        findings.append((lang, bid, "requires", "ufffd", "buildsOn", val[:60]))

    by_block = {}
    for item in findings:
        by_block.setdefault((item[1], item[0]), []).append(item)
    print(f"blocos varridos: {len(seen_blocks)} | falhas: {len(findings)} | allowlisted: {len(allowed)}")
    for (block_id, lang), items in sorted(by_block.items()):
        checks = ", ".join(sorted({item[3] for item in items}))
        print(f"  FALHA {lang}/{block_id}: {checks}")
        for item in items[:6]:
            print(f"    - {item[3]} em {item[4]}: {item[5]!r}")
        if len(items) > 6:
            print(f"    ... +{len(items) - 6}")
    if allowed:
        counts = {}
        for item in allowed:
            counts[item[3]] = counts.get(item[3], 0) + 1
        print("allowlisted: " + ", ".join(f"{check}={count}" for check, count in sorted(counts.items())))
    if findings:
        print(f"VERMELHO: {len(findings)} falha(s) de dicionario")
        return 1
    print("OK: dicionario e vazamentos bilingues limpos")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
