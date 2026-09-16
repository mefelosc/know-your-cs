"""Aplica a escada didática de 6 degraus a um bloco, a partir de um spec.

Uso:  python3 bot/kyc-editor/tools/kyc_escada.py spec.json            # aplica
      python3 bot/kyc-editor/tools/kyc_escada.py spec.json --dry      # mostra, não escreve
      python3 bot/kyc-editor/tools/kyc_escada.py --selftest           # testa a mecânica em /tmp

O spec NÃO escreve títulos de etapa: o aplicador compõe "Etapa N — {nome da régua}: {sub}"
(pt) e "Step N — {nome da régua}: {sub}" (en), a partir da ESCADA em tools/lint_didatica.py.
Assim o título nunca sai da régua, e o agente só decide o SUBTÍTULO e o conteúdo.

Formato do spec:

{
  "<topic>": {
    "pt": {
      "steps": [
        {"sub": "subtítulo do degrau 1", "elements": [1, 2], "novos": [{"type": "paragraph", "text": "..."}]},
        ... 6 degraus, na ordem ...
      ],
      "drop": [5]              # elementos existentes que somem (ex.: heading antigo absorvido)
    },
    "en": { "steps": [...], "drop": [...] }
  }
}

Regras validadas antes de escrever (falha = exit 1, nada é gravado):
  - 6 degraus, com subtítulo não vazio em cada um;
  - todo índice usado no máximo uma vez; o que não é usado tem de estar em "drop";
  - elementos "novos" em formato de bloco válido (type + conteúdo);
  - o lede (índice 0) e o fecho canônico (timeline/keyTerms/figures/video/callout) intactos;
  - paridade pt/en: mesma sequência de tipos no resultado final.
"""

import argparse
import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent.parent.parent

import importlib  # noqa: E402

sys.path.insert(0, str(ROOT / "tools"))
_lint = importlib.import_module("lint_didatica")
ESCADA_PT, ESCADA_EN, ESCADA_TOPICS = _lint.ESCADA_PT, _lint.ESCADA_EN, _lint.ESCADA_TOPICS

FECHO = ("timeline", "keyTerms", "figures", "video", "callout")
TIPOS_VALIDOS = {"lede", "heading", "paragraph", "list", "image", "video", "callout",
                 "code", "timeline", "keyTerms", "figures"}
URL_RE = re.compile(r"\[[^\]]+\]\((https:[^)\s]+)\)")


def falha(msg):
    print(f"SPEC-INVÁLIDO: {msg}")
    sys.exit(1)


def validar(topic, spec, blocos):
    n = len(blocos)
    for lang in ("pt", "en"):
        if lang not in spec:
            falha(f"{topic}: falta o idioma {lang}")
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
                if e in usados:
                    falha(f"{topic} [{lang}]: índice {e} usado duas vezes")
                if e == 0:
                    falha(f"{topic} [{lang}] degrau {i}: índice 0 é o lede e não entra em degrau")
                if blocos[e].get("type") == "heading":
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
            if e in usados:
                falha(f"{topic} [{lang}]: índice {e} está nos degraus e no drop")
        nao_usados = [i for i in range(1, n) if i not in usados and i not in drop]
        tipos_fora = [blocos[i].get("type") for i in nao_usados]
        if len(nao_usados) != 5 or sorted(tipos_fora) != sorted(FECHO):
            falha(f"{topic} [{lang}]: fecho canônico quebrado; índices livres {nao_usados} "
                  f"têm tipos {tipos_fora} (esperado {list(FECHO)})")


def montar(topic, spec, blocos):
    saida = {}
    for lang, nomes in (("pt", ESCADA_PT), ("en", ESCADA_EN)):
        d = spec[lang]
        prefixo = "Etapa" if lang == "pt" else "Step"
        novo = [blocos[0]]  # lede
        for i, st in enumerate(d["steps"], 1):
            rotulo = nomes[i - 1]
            titulo = rotulo[0].upper() + rotulo[1:] if lang == "pt" else rotulo[0].upper() + rotulo[1:]
            novo.append({"type": "heading", "text": f"{prefixo} {i} — {titulo}: {st['sub'].strip()}"})
            for e in st.get("elements", []):
                novo.append(blocos[e])
            novo.extend(st.get("novos", []))
        for i in range(1, len(blocos)):
            if blocos[i].get("type") in FECHO and i not in [
                e for st in d["steps"] for e in st.get("elements", [])
            ]:
                novo.append(blocos[i])
        saida[lang] = novo
    return saida


def aplicar(spec_path, dry=False, selftest=False):
    spec = json.loads(pathlib.Path(spec_path).read_text()) if spec_path else {}
    arquivos = {lang: ROOT / f"data/articles.{lang}.json" for lang in ("pt", "en")}
    dados = {lang: json.loads(p.read_text()) for lang, p in arquivos.items()}

    for topic, sp in spec.items():
        if topic not in dados["pt"]:
            falha(f"{topic}: não existe em articles.pt.json")
        if topic in ESCADA_TOPICS and not selftest:
            falha(f"{topic}: já está em ESCADA_TOPICS (use --force depois de remover de lá)")
        validar(topic, sp, dados["pt"][topic])
        if len(dados["pt"][topic]) != len(dados["en"][topic]):
            falha(f"{topic}: pt tem {len(dados['pt'][topic])} itens e en tem {len(dados['en'][topic])}")
        saida = montar(topic, sp, dados["pt"][topic])
        tipos_pt = [x["type"] for x in saida["pt"]]
        tipos_en = [x["type"] for x in saida["en"]]
        if tipos_pt != tipos_en:
            falha(f"{topic}: paridade quebrada\n pt={tipos_pt}\n en={tipos_en}")
        voltar = dados["en"][topic]
        saida["en"][topic] = montar(topic, sp, voltar)["en"]
        if dry:
            print(f"== {topic} (dry)")
            for x in saida["pt"]:
                if x["type"] == "heading":
                    print("   ", x["text"])
                elif x["type"] in ("paragraph", "lede"):
                    print(f"      [{x['type']}] {x['text'][:70]}...")
                else:
                    print(f"      [{x['type']}]")
            continue
        for lang in ("pt", "en"):
            dados[lang][topic] = saida[lang][topic]
            arquivos[lang].write_text(json.dumps(dados[lang], ensure_ascii=False, indent=2) + "\n")
        print(f"aplicado: {topic} ({len(saida['pt'][topic])} itens pt/en)")


def selftest():
    """Exercita validação e montagem num repo falso em /tmp."""
    blocos = ([{"type": "lede", "text": "lede"}]
              + [{"type": "heading", "text": "Etapa 1 — velho"}, {"type": "paragraph", "text": "p1"}]
              + [{"type": "heading", "text": "Etapa 2 — velho"}, {"type": "paragraph", "text": "p2"}]
              + [{"type": "timeline", "items": []}, {"type": "keyTerms", "items": []},
                 {"type": "figures", "items": []}, {"type": "video", "url": "https://x"},
                 {"type": "callout", "text": "c"}])
    mudos = [{"sub": "d", "elements": [], "novos": [{"type": "paragraph", "text": "novo"}]} for _ in range(4)]
    spec_ok = {"t": {"pt": {"steps": [{"sub": "a", "elements": [2]}, {"sub": "b", "elements": [4]}] + mudos,
                           "drop": [1, 3]},
                     "en": {"steps": [{"sub": "a", "elements": [2]}, {"sub": "b", "elements": [4]}] + mudos,
                           "drop": [1, 3]}}}
    spec_ruim = {"t": {"pt": {"steps": [{"sub": "a", "elements": [1]}] + mudos, "drop": []},
                       "en": {"steps": [], "drop": []}}}
    ok = True
    # 1. spec incompleto tem de ser recusado
    try:
        validar("t", spec_ruim["t"], blocos)
        ok = False
    except SystemExit:
        pass
    # 2. heading antigo dentro de "elements" tem de ser recusado
    ruim2 = {"pt": {"steps": [{"sub": "a", "elements": [1, 2]}] + mudos, "drop": []},
             "en": {"steps": [{"sub": "a", "elements": [2]}, {"sub": "b", "elements": [4]}] + mudos, "drop": [1, 3]}}
    try:
        validar("t", ruim2, blocos)
        ok = False
    except SystemExit:
        pass
    # 3. spec válido passa e a montagem sai na escada
    try:
        validar("t", spec_ok["t"], blocos)
    except SystemExit:
        ok = False
    saida = montar("t", spec_ok["t"], blocos)
    heads = [x["text"] for x in saida["pt"] if x["type"] == "heading"]
    tipos = [x["type"] for x in saida["pt"]]
    esperado = ["lede"] + ["heading", "paragraph"] * 6 + ["timeline", "keyTerms", "figures", "video", "callout"]
    if tipos != esperado:
        ok = False
        print("  montagem fora do esperado:", tipos)
    if len(heads) != 6 or not heads[0].startswith("Etapa 1 — A história primeiro:"):
        ok = False
        print("  títulos fora da régua:", heads)
    print("selftest:", "OK" if ok else "FALHOU", "|", len(heads), "degraus montados")
    return 0 if ok else 1


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("spec", nargs="?")
    ap.add_argument("--dry", action="store_true")
    ap.add_argument("--force", action="store_true")
    ap.add_argument("--selftest", action="store_true")
    a = ap.parse_args()
    if a.selftest:
        return selftest()
    if not a.spec:
        falha("informe o arquivo de spec")
    aplicar(a.spec, dry=a.dry)
    return 0


if __name__ == "__main__":
    sys.exit(main())
