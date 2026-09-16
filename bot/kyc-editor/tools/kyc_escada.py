"""Aplica a escada didática de 6 degraus a um bloco, a partir de um spec.

Uso:  python3 bot/kyc-editor/tools/kyc_escada.py spec.json                  # aplica
      python3 bot/kyc-editor/tools/kyc_escada.py spec.json --dry           # mostra, não escreve
      python3 bot/kyc-editor/tools/kyc_escada.py spec.json --dry --refs    # + prévia do remap de referências
      python3 bot/kyc-editor/tools/kyc_escada.py --selftest                # testa a mecânica em memória

O spec NÃO escreve títulos de etapa: o aplicador compõe "Etapa N — {nome da régua}: {sub}"
(pt) e "Step N — {nome da régua}: {sub}" (en), a partir da ESCADA em tools/lint_didatica.py.
Assim o título nunca sai da régua, e quem escreve o spec decide só o SUBTÍTULO e o conteúdo.

Formato do spec:

{
  "<topic>": {
    "pt": {
      "steps": [
        {"sub": "subtítulo do degrau 1", "elements": [2, 3], "novos": [{"type": "paragraph", "text": "..."}]},
        ... 6 degraus, na ordem ...
      ],
      "drop": [1, 4]           # itens que somem do bloco (os headings antigos, sempre)
    },
    "en": { "steps": [...], "drop": [...] }
  }
}

Regras validadas antes de escrever (falha = exit 1, nada é gravado):
  - 6 degraus, com subtítulo não vazio, em pt e en;
  - índices de "elements" são itens existentes, sem repetição, e nenhum é heading nem o lede;
  - o que não é usado nos degraus nem está em "drop" tem de ser o fecho do verbete,
    contíguo no fim e só com tipos de fecho (timeline, keyTerms, figures, video, callout);
  - paridade pt/en: mesma sequência de tipos no resultado final.

Além disso o aplicador reescreve as referências numéricas internas ("Etapa 3",
"Etapas 1–4", "Step 3"): o texto que já existia fala da numeração antiga, e sem isso
um bloco reordenado passa a mentir sobre si mesmo. O remap sai de onde o conteúdo de
cada etapa antiga foi parar na escada nova.
"""

import argparse
import importlib
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent.parent

sys.path.insert(0, str(ROOT / "tools"))
_lint = importlib.import_module("lint_didatica")
ESCADA_PT, ESCADA_EN, ESCADA_TOPICS = _lint.ESCADA_PT, _lint.ESCADA_EN, _lint.ESCADA_TOPICS

FECHO_TIPOS = ("timeline", "keyTerms", "figures", "video", "callout")
TIPOS_VALIDOS = {"lede", "heading", "paragraph", "list", "image", "video", "callout",
                 "code", "timeline", "keyTerms", "figures", "svg", "interactive"}
REF_RE = re.compile(r"(Etapas?\s+|Steps?\s+)(\d+)(?:(\s*(?:a|–|-|to)\s*)(\d+))?")


def falha(msg):
    print(f"SPEC-INVÁLIDO: {msg}")
    sys.exit(1)


def _titulo(lang, i, nome):
    prefixo = "Etapa" if lang == "pt" else "Step"
    return f"{prefixo} {i} — {nome[0].upper()}{nome[1:]}"


def validar(topic, spec, blocos):
    """blocos = {"pt": [...], "en": [...]}. Recusa spec inconsistente."""
    for lang in ("pt", "en"):
        if lang not in spec:
            falha(f"{topic}: falta o idioma {lang}")
        if lang not in blocos:
            falha(f"{topic}: sem blocos em {lang}")
        b = blocos[lang]
        n = len(b)
        d = spec[lang]
        steps = d.get("steps") or []
        if len(steps) != 6:
            falha(f"{topic} [{lang}]: {len(steps)} degraus (esperado 6)")
        usados = []
        for i, st in enumerate(steps, 1):
            if not (st.get("sub") or "").strip():
                falha(f"{topic} [{lang}] degrau {i}: subtítulo vazio")
            for e in st.get("elements", []):
                if not isinstance(e, int) or not 0 <= e < n:
                    falha(f"{topic} [{lang}] degrau {i}: índice inválido {e!r} (bloco tem {n} itens)")
                if e == 0:
                    falha(f"{topic} [{lang}] degrau {i}: índice 0 é o lede e não entra em degrau")
                if e in usados:
                    falha(f"{topic} [{lang}]: índice {e} usado duas vezes")
                if b[e].get("type") == "heading":
                    falha(f"{topic} [{lang}] degrau {i}: índice {e} é um heading antigo; "
                          f"headings vão em \"drop\" (o título novo é composto pela régua)")
                usados.append(e)
            for novo in st.get("novos", []):
                if novo.get("type") not in TIPOS_VALIDOS:
                    falha(f"{topic} [{lang}] degrau {i}: elemento novo sem type válido ({novo.get('type')!r})")
                if novo.get("type") in ("paragraph", "heading") and not (novo.get("text") or "").strip():
                    falha(f"{topic} [{lang}] degrau {i}: parágrafo novo vazio")
                if novo.get("type") == "list" and not novo.get("items"):
                    falha(f"{topic} [{lang}] degrau {i}: lista nova vazia")
        drop = d.get("drop", [])
        for e in drop:
            if not isinstance(e, int) or not 0 <= e < n:
                falha(f"{topic} [{lang}]: índice inválido no drop: {e!r}")
            if e in usados:
                falha(f"{topic} [{lang}]: índice {e} está nos degraus e no drop")
            if b[e].get("type") not in ("heading",):
                print(f"AVISO {topic} [{lang}]: drop do índice {e} descarta um {b[e].get('type')} existente")
        livres = [i for i in range(1, n) if i not in usados and i not in drop]
        fora = [(i, b[i].get("type")) for i in livres if b[i].get("type") not in FECHO_TIPOS]
        if fora:
            falha(f"{topic} [{lang}]: itens sem destino (nem degrau, nem drop, nem fecho): {fora}")
        if livres and livres != list(range(min(livres), n)):
            # tolerado: um item de conteúdo no meio do fecho foi para um degrau (ex.: imagem
            # que estava entre a timeline e o vídeo). A montagem põe o conteúdo antes do fecho.
            print(f"nota {topic} [{lang}]: fecho não contíguo, itens de conteúdo no meio dele "
                  f"(livres={livres}) — o conteúdo desses degraus vai para antes do fecho")


def _etapa_antiga(blocos):
    """Para cada índice de conteúdo, em que etapa antiga ele estava (1..k)."""
    etapa, atual = {}, 0
    for i, x in enumerate(blocos):
        if x.get("type") == "heading":
            atual += 1
        else:
            etapa[i] = atual
    return etapa


def _troca_texto(texto, remap):
    """Reescreve "Etapa 3" / "Etapas 1 a 4" / "Step 3" segundo o remap."""
    def repl(m):
        ini, a, sep, b_ = m.group(1), int(m.group(2)), m.group(3), m.group(4)
        if b_ is None:
            return f"{ini}{remap.get(a, a)}"
        b2 = int(b_)
        return f"{ini}{remap.get(a, a)}{sep or ' a '}{remap.get(b2, b2)}"
    return REF_RE.sub(repl, texto)


def _remap(blocos, spec_lang):
    """(remap, refs): etapa antiga → nova, e os textos com referência numérica."""
    antigas = _etapa_antiga(blocos)
    novo = {}
    for m, st in enumerate(spec_lang["steps"], 1):
        for e in st.get("elements", []):
            novo[e] = m
    votos = {}
    for i, k in antigas.items():
        if i in novo:
            votos.setdefault(k, {})
            votos[k][novo[i]] = votos[k].get(novo[i], 0) + 1
    remap = {k: max(v, key=v.get) for k, v in votos.items() if v}

    refs = []
    for i, x in enumerate(blocos):
        if x.get("type") in ("paragraph", "lede", "callout") and isinstance(x.get("text"), str):
            depois = _troca_texto(x["text"], remap)
            if depois != x["text"]:
                refs.append((i, x["text"], depois))
    return remap, refs


def montar(topic, spec, blocos):
    """blocos = {"pt": [...], "en": [...]} → {"pt": [...], "en": [...]}"""
    saida = {}
    for lang, nomes in (("pt", ESCADA_PT), ("en", ESCADA_EN)):
        b = blocos[lang]
        d = spec[lang]
        novo = [b[0]]  # lede
        for i, st in enumerate(d["steps"], 1):
            novo.append({"type": "heading", "text": f"{_titulo(lang, i, nomes[i - 1])}: {st['sub'].strip()}"})
            for e in st.get("elements", []):
                novo.append(b[e])
            novo.extend(st.get("novos", []))
        usados = {e for st in d["steps"] for e in st.get("elements", [])}
        drop = set(d.get("drop", []))
        for i in range(1, len(b)):
            if i not in usados and i not in drop:
                novo.append(b[i])
        saida[lang] = novo
    return saida


def aplicar(spec_path, dry=False, force=False, mostrar_refs=False):
    spec = json.loads(pathlib.Path(spec_path).read_text())
    arquivos = {lang: ROOT / f"data/articles.{lang}.json" for lang in ("pt", "en")}
    dados = {lang: json.loads(p.read_text()) for lang, p in arquivos.items()}

    for topic, sp in spec.items():
        if topic not in dados["pt"]:
            falha(f"{topic}: não existe em articles.pt.json")
        if topic in ESCADA_TOPICS and not force:
            falha(f"{topic}: já está em ESCADA_TOPICS (rode com --force se for reaproveitar)")
        blocos = {"pt": dados["pt"][topic], "en": dados["en"][topic]}
        if len(blocos["pt"]) != len(blocos["en"]):
            falha(f"{topic}: pt tem {len(blocos['pt'])} itens e en tem {len(blocos['en'])}")
        validar(topic, sp, blocos)
        saida = montar(topic, sp, blocos)
        tipos_pt = [x["type"] for x in saida["pt"]]
        tipos_en = [x["type"] for x in saida["en"]]
        if tipos_pt != tipos_en:
            falha(f"{topic}: paridade quebrada\n pt={tipos_pt}\n en={tipos_en}")

        for lang in ("pt", "en"):
            remap, refs = _remap(blocos[lang], sp[lang])
            if mostrar_refs:
                mapa = ", ".join(f"{k}→{v}" for k, v in sorted(remap.items())) or "sem etapas antigas"
                print(f"   remap {lang} {topic}: {mapa}")
                for _, antes, depois in refs:
                    a = REF_RE.search(antes)
                    d2 = REF_RE.search(depois)
                    print(f"      {a.group(0) if a else '?'} → {d2.group(0) if d2 else '?'}")
            if remap:
                velhos = {id(x) for x in blocos[lang]}
                for x in saida[lang]:
                    if not isinstance(x, dict) or id(x) not in velhos:
                        continue  # texto novo não se mexe
                    if isinstance(x.get("text"), str):
                        x["text"] = _troca_texto(x["text"], remap)
                    if isinstance(x.get("items"), list):
                        itens = []
                        for it in x["items"]:
                            if isinstance(it, str):
                                itens.append(_troca_texto(it, remap))
                            elif isinstance(it, dict):
                                itens.append({k: (_troca_texto(v, remap) if isinstance(v, str) else v)
                                              for k, v in it.items()})
                            else:
                                itens.append(it)
                        x["items"] = itens

        if dry:
            print(f"== {topic} (dry) — {len(saida['pt'])} itens pt/en")
            for x in saida["pt"]:
                if x["type"] == "heading":
                    print("   ", x["text"])
                elif x["type"] in ("paragraph", "lede"):
                    print(f"      [{x['type']}] {x['text'][:70]}")
                else:
                    print(f"      [{x['type']}]")
            continue
        for lang in ("pt", "en"):
            dados[lang][topic] = saida[lang]
            arquivos[lang].write_text(json.dumps(dados[lang], ensure_ascii=False, indent=2) + "\n")
        print(f"aplicado: {topic} ({len(saida['pt'])} itens pt/en)")


def selftest():
    """Exercita validação, montagem e remap de referências em memória."""
    def bloco(lang):
        n1, n2 = ("Etapa 1", "Etapa 2") if lang == "pt" else ("Step 1", "Step 2")
        return ([{"type": "lede", "text": "lede"}]
                + [{"type": "heading", "text": f"{n1} — velho"},
                   {"type": "paragraph", "text": f"p1 da {n1}"}]
                + [{"type": "heading", "text": f"{n2} — velho"},
                   {"type": "paragraph", "text": f"p2 da {n1} e da {n2}"}]
                + [{"type": "timeline", "items": []}, {"type": "keyTerms", "items": []},
                   {"type": "figures", "items": []}, {"type": "video", "url": "https://x"},
                   {"type": "callout", "text": "c"}])

    blocos = {"pt": bloco("pt"), "en": bloco("en")}
    mudos = [{"sub": "d", "elements": [], "novos": [{"type": "paragraph", "text": "novo"}]} for _ in range(4)]
    ok_spec = {"pt": {"steps": [{"sub": "a", "elements": [2]}, {"sub": "b", "elements": [4]}] + mudos, "drop": [1, 3]},
               "en": {"steps": [{"sub": "a", "elements": [2]}, {"sub": "b", "elements": [4]}] + mudos, "drop": [1, 3]}}
    ruim = {"pt": {"steps": [{"sub": "a", "elements": [1, 2]}] + mudos, "drop": []},
            "en": ok_spec["en"]}
    ok = True
    try:  # heading antigo dentro de elements tem de ser recusado
        validar("t", ruim, blocos)
        ok = False
    except SystemExit:
        pass
    try:
        validar("t", ok_spec, blocos)
    except SystemExit:
        ok = False
    saida = montar("t", ok_spec, blocos)
    if [x["type"] for x in saida["pt"]] != ["lede"] + ["heading", "paragraph"] * 6 + list(FECHO_TIPOS):
        ok = False
        print("  montagem fora do esperado:", [x["type"] for x in saida["pt"]])
    heads = [x["text"] for x in saida["pt"] if x["type"] == "heading"]
    if len(heads) != 6 or not heads[0].startswith("Etapa 1 — A história primeiro:") \
            or not heads[1].startswith("Etapa 2 — Por dentro:"):
        ok = False
        print("  títulos fora da régua:", heads)
    if not [x["text"] for x in saida["en"] if x["type"] == "heading"][0].startswith("Step 1 — History first:"):
        ok = False
        print("  título en fora da régua")
    # o texto do en não pode ter vindo do pt
    if "p1 da Step 1" not in [x.get("text") for x in saida["en"] if x["type"] == "paragraph"]:
        ok = False
        print("  montagem en usou os blocos pt")
    # remap: mantendo a ordem, nada muda; movendo o p2 para o degrau 1, "Etapa 2" vira "Etapa 1"
    spec2 = {"pt": {"steps": [{"sub": "a", "elements": [2, 4]}] + mudos, "drop": [1, 3]}, "en": ok_spec["en"]}
    remap2, refs2 = _remap(blocos["pt"], spec2["pt"])
    if remap2.get(2) != 1 or not refs2:
        ok = False
        print("  remap errado:", remap2, len(refs2))
    print("selftest:", "OK" if ok else "FALHOU", "|", len(heads), "degraus montados")
    return 0 if ok else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec", nargs="?")
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--refs", action="store_true", help="mostra a prévia do remap de referências")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    if a.selftest:
        return selftest()
    if not a.spec:
        falha("informe o arquivo de spec")
    aplicar(a.spec, dry=a.dry, force=a.force, mostrar_refs=a.refs)
    return 0


if __name__ == "__main__":
    sys.exit(main())
