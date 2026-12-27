#!/usr/bin/env python3
"""Fiscaliza a metodologia v3 (docs/metodologia-v3.md).

Uso:
    python3 tools/lint_ladder.py                     # invariantes de transição
    python3 tools/lint_ladder.py --report <arquivo>  # + relatório de dívida v3
    python3 tools/lint_ladder.py --strict            # régua da Fase E (100% coberto)

Modo padrão — o que já precisa passar hoje nos 250 blocos atuais:
  * data/caixas-pretas.json bem formado (piso, ids únicos, termo/descrição pt+en);
  * bloco citado existe, salvo promissória `planned: true` (fases B/C/D);
  * nenhuma promissória paga antes de aberta: o pagamento não pode ser
    pré-requisito da abertura (equivale a existir ordem topológica válida) e a
    abertura vem antes do pagamento na ordem do currículo;
  * data/v3-meta.json com ids existentes, chaves conhecidas e campos válidos;
  * layer 0–7, part 0–6, kind no enum, era com 4 dígitos, asOf YYYY-MM ≤ 12 meses;
  * paridade pt/en em predecessor, rebuild e aiLab (mesma quantidade de pitfalls);
  * requires acíclico; layer não-decrescente ao longo de requires já migradas.

Modo --strict (Fase E) acrescenta: 100% dos blocos com layer/part/kind, rebuild em
todo mecanismo/ferramenta, asOf em toda ferramenta, aiLab em todo bloco e nenhuma
promissória planejada.
"""

from __future__ import annotations

import json
import pathlib
import re
import sys
from datetime import date

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"

KINDS = ("ideia", "mecanismo", "ferramenta", "teoria", "projeto")
RUNTIMES = ("js", "cpu-sim", "c-wasm", "pyodide", "sql", "regex", "none")
META_KEYS = (
    "layer", "kind", "part", "era", "asOf", "mathRole", "mathJustInTime",
    "blackBoxesOpened", "blackBoxesPaid", "predecessor", "rebuild", "aiLab", "aiEra", "mastery",
)
# Trilho paralelo de matemática: só c1 pode ser chamado, nunca o próprio bloco.
MATH_FIELD = "c1"
BOX_KEYS = ("id", "term", "openedIn", "paidIn", "description", "planned")
ASOF_RE = re.compile(r"^\d{4}-(0[1-9]|1[0-2])$")
ERA_RE = re.compile(r"^\d{4}$")
SLUG_RE = re.compile(r"^[a-z0-9-]+$")
MAX_AGE_MONTHS = 12


# ---------------------------------------------------------------- carregamento


def load(name: str, default=None):
    path = DATA / name
    if not path.exists():
        return default
    return json.loads(path.read_text())


def texto(valor) -> str:
    if isinstance(valor, str):
        return valor
    if isinstance(valor, list):
        return " ".join(texto(v) for v in valor)
    if isinstance(valor, dict):
        return " ".join(texto(v) for v in valor.values())
    return ""


# ------------------------------------------------------------------- grafo


class Grafo:
    """Ordem, pais e ancestralidade do `requires` (fonte: data/requires.json)."""

    def __init__(self, ordem: list[str], requires: dict):
        self.ordem = ordem
        self.pos = {bid: i for i, bid in enumerate(ordem)}
        self.requires = {bid: list(requires.get(bid, {}).get("requires") or []) for bid in ordem}
        self.topo = self._kahn()
        self.tpos = {bid: i for i, bid in enumerate(self.topo)}
        self._anc: dict[str, set[str]] = {}

    def _kahn(self) -> list[str]:
        indeg = {bid: 0 for bid in self.ordem}
        filhos: dict[str, list[str]] = {bid: [] for bid in self.ordem}
        for bid in self.ordem:
            for pai in self.requires[bid]:
                filhos[pai].append(bid)
                indeg[bid] += 1
        fila = sorted((bid for bid in self.ordem if indeg[bid] == 0), key=self.pos.get)
        saida: list[str] = []
        while fila:
            atual = fila.pop(0)
            saida.append(atual)
            for filho in filhos[atual]:
                indeg[filho] -= 1
                if indeg[filho] == 0:
                    fila.append(filho)
                    fila.sort(key=self.pos.get)
        return saida

    def aciclico(self) -> bool:
        return len(self.topo) == len(self.ordem)

    def ancestrais(self, bid: str) -> set[str]:
        if bid in self._anc:
            return self._anc[bid]
        visto: set[str] = set()
        for pai in self.requires.get(bid, []):
            visto.add(pai)
            visto |= self.ancestrais(pai)
        self._anc[bid] = visto
        return visto


# ------------------------------------------------------------------ caixas


def check_caixas(doc, ids: set[str], grafo: Grafo):
    erros: list[str] = []
    avisos: list[str] = []

    if not isinstance(doc, dict):
        return ["caixas-pretas.json deve ser um objeto {version, piso, boxes}"], avisos

    if doc.get("version") != 1:
        erros.append(f"caixas-pretas.json: version deve ser 1 (achou {doc.get('version')!r})")
    piso = doc.get("piso")
    if not isinstance(piso, dict):
        erros.append("caixas-pretas.json: falta o piso declarado")
    else:
        for campo in ("term", "note"):
            valor = piso.get(campo)
            for lang in ("pt", "en"):
                if not isinstance(valor, dict) or not str(valor.get(lang, "")).strip():
                    erros.append(f"caixas-pretas.json: piso.{campo}.{lang} vazio")
    boxes = doc.get("boxes")
    if not isinstance(boxes, list) or not boxes:
        return erros + ["caixas-pretas.json: 'boxes' deve ser uma lista não vazia"], avisos

    vistos: set[str] = set()
    for i, box in enumerate(boxes):
        if not isinstance(box, dict):
            erros.append(f"caixas-pretas.json: item #{i} não é objeto")
            continue
        bid = box.get("id")
        onde = bid if isinstance(bid, str) and bid else f"#{i}"
        if not isinstance(bid, str) or not SLUG_RE.match(bid):
            erros.append(f"caixas-pretas.json: id inválido em {onde} (use a-z, 0-9 e hífen)")
            continue
        if bid in vistos:
            erros.append(f"caixas-pretas.json: id duplicado {bid}")
        vistos.add(bid)
        for chave in ("term", "description"):
            valor = box.get(chave)
            for lang in ("pt", "en"):
                if not isinstance(valor, dict) or not str(valor.get(lang, "")).strip():
                    erros.append(f"caixa {bid}: {chave}.{lang} vazio")
        abertura = box.get("openedIn")
        pagamento = box.get("paidIn")
        for chave, valor in (("openedIn", abertura), ("paidIn", pagamento)):
            if not isinstance(valor, str) or not valor.strip():
                erros.append(f"caixa {bid}: {chave} vazio")
        if abertura == pagamento and isinstance(abertura, str):
            erros.append(f"caixa {bid}: abre e paga no mesmo bloco ({abertura})")
        planned = box.get("planned", False)
        if not isinstance(planned, bool):
            erros.append(f"caixa {bid}: planned deve ser booleano")
            planned = False
        for chave, valor in (("openedIn", abertura), ("paidIn", pagamento)):
            if isinstance(valor, str) and valor and valor not in ids and not planned:
                erros.append(
                    f"caixa {bid}: {chave} '{valor}' não existe no currículo "
                    "(crie o bloco ou marque planned: true)"
                )
        if isinstance(abertura, str) and isinstance(pagamento, str) and abertura in ids and pagamento in ids:
            if pagamento in grafo.ancestrais(abertura):
                erros.append(
                    f"caixa {bid}: paga em {pagamento}, que é pré-requisito da abertura em {abertura}"
                )
            if grafo.pos[abertura] >= grafo.pos[pagamento]:
                erros.append(
                    f"caixa {bid}: aberta em {abertura}, que vem depois do pagamento em {pagamento} "
                    "na ordem do currículo"
                )
            if grafo.tpos[abertura] > grafo.tpos[pagamento]:
                avisos.append(
                    f"caixa {bid}: a ordem topológica canônica paga antes de abrir "
                    f"({abertura} → {pagamento}); a ordem do currículo está correta"
                )
        if planned and abertura in ids and pagamento in ids:
            avisos.append(f"caixa {bid}: planned, mas os dois blocos já existem (remova a marca)")
    return erros, avisos


# ----------------------------------------------------------------- v3-meta


def idade_meses(asof: str, hoje: date) -> int:
    ano, mes = int(asof[:4]), int(asof[5:])
    return (hoje.year - ano) * 12 + (hoje.month - mes)


def check_l10n(valor, nome: str, erros: list[str], permitir_lista: bool = False) -> None:
    if not isinstance(valor, dict):
        erros.append(f"{nome}: deve ser {{pt, en}}")
        return
    for lang in ("pt", "en"):
        item = valor.get(lang)
        if permitir_lista:
            if not isinstance(item, list) or not item:
                erros.append(f"{nome}.{lang}: lista vazia")
            elif any(not isinstance(x, str) or not x.strip() for x in item):
                erros.append(f"{nome}.{lang}: item vazio")
        elif not isinstance(item, str) or not item.strip():
            erros.append(f"{nome}.{lang}: vazio")


def check_meta(
    meta, ids: set[str], boxes: dict, grafo: Grafo, hoje: date, strict: bool,
    area_of: dict[str, str] | None = None,
):
    erros: list[str] = []
    avisos: list[str] = []
    if not isinstance(meta, dict):
        return ["v3-meta.json deve ser um objeto {topicId: {...}}"], avisos

    for bid, entry in meta.items():
        if bid not in ids:
            erros.append(f"v3-meta: bloco inexistente '{bid}'")
            continue
        if not isinstance(entry, dict):
            erros.append(f"v3-meta[{bid}]: entrada deve ser objeto")
            continue
        for chave in entry:
            if chave not in META_KEYS:
                avisos.append(f"v3-meta[{bid}]: chave desconhecida '{chave}'")
        if strict:
            for chave in ("layer", "part", "kind"):
                if chave not in entry:
                    erros.append(f"v3-meta[{bid}]: --strict exige '{chave}'")

        if "layer" in entry:
            layer = entry["layer"]
            if not isinstance(layer, int) or isinstance(layer, bool) or not 0 <= layer <= 7:
                erros.append(f"v3-meta[{bid}].layer deve ser inteiro 0–7 (achou {layer!r})")
        if "part" in entry:
            part = entry["part"]
            if not isinstance(part, int) or isinstance(part, bool) or not 0 <= part <= 6:
                erros.append(f"v3-meta[{bid}].part deve ser inteiro 0–6 (achou {part!r})")
        if "kind" in entry and entry["kind"] not in KINDS:
            erros.append(f"v3-meta[{bid}].kind inválido: {entry['kind']!r}")
        if "era" in entry and not (isinstance(entry["era"], str) and ERA_RE.match(entry["era"])):
            erros.append(f"v3-meta[{bid}].era deve ter 4 dígitos (achou {entry['era']!r})")
        if "asOf" in entry:
            asof = entry["asOf"]
            if not isinstance(asof, str) or not ASOF_RE.match(asof):
                erros.append(f"v3-meta[{bid}].asOf deve ser YYYY-MM (achou {asof!r})")
            else:
                meses = idade_meses(asof, hoje)
                if meses < 0:
                    erros.append(f"v3-meta[{bid}].asOf {asof} está no futuro")
                elif meses > MAX_AGE_MONTHS:
                    erros.append(
                        f"v3-meta[{bid}].asOf {asof} venceu ({meses} meses > {MAX_AGE_MONTHS})"
                    )
        if "mathRole" in entry and not (
            isinstance(entry["mathRole"], str) and entry["mathRole"].strip()
        ):
            erros.append(f"v3-meta[{bid}].mathRole vazio")

        if "mathJustInTime" in entry:
            trilho = entry["mathJustInTime"]
            if not isinstance(trilho, list) or any(not isinstance(x, str) for x in trilho):
                erros.append(f"v3-meta[{bid}].mathJustInTime deve ser lista de ids")
            else:
                if len(set(trilho)) != len(trilho):
                    erros.append(f"v3-meta[{bid}].mathJustInTime tem id repetido")
                if bid in trilho:
                    erros.append(f"v3-meta[{bid}].mathJustInTime aponta para si mesmo")
                for chamado in trilho:
                    if chamado not in ids:
                        erros.append(
                            f"v3-meta[{bid}].mathJustInTime: bloco inexistente '{chamado}'"
                        )
                    elif area_of and area_of.get(chamado) != MATH_FIELD:
                        erros.append(
                            f"v3-meta[{bid}].mathJustInTime: '{chamado}' mora em "
                            f"{area_of.get(chamado)!r}, não no trilho {MATH_FIELD}"
                        )

        for chave, campo in (("blackBoxesOpened", "openedIn"), ("blackBoxesPaid", "paidIn")):
            if chave not in entry:
                continue
            lista = entry[chave]
            if not isinstance(lista, list) or any(not isinstance(x, str) for x in lista):
                erros.append(f"v3-meta[{bid}].{chave} deve ser lista de ids")
                continue
            if len(set(lista)) != len(lista):
                erros.append(f"v3-meta[{bid}].{chave} tem id repetido")
            for box_id in lista:
                box = boxes.get(box_id)
                if box is None:
                    erros.append(f"v3-meta[{bid}].{chave}: promissória inexistente '{box_id}'")
                elif box.get(campo) != bid:
                    erros.append(
                        f"v3-meta[{bid}].{chave}: {box_id} tem {campo}={box.get(campo)!r}, "
                        "fora de sincronia com o livro-razão"
                    )

        if "predecessor" in entry:
            pred = entry["predecessor"]
            if not isinstance(pred, dict):
                erros.append(f"v3-meta[{bid}].predecessor deve ser objeto")
            else:
                if "era" in pred and not (
                    isinstance(pred["era"], str) and ERA_RE.match(pred["era"])
                ):
                    erros.append(f"v3-meta[{bid}].predecessor.era deve ter 4 dígitos")
                for chave in ("before", "pain", "invention"):
                    if chave not in pred:
                        erros.append(f"v3-meta[{bid}].predecessor: falta '{chave}'")
                    else:
                        check_l10n(pred[chave], f"v3-meta[{bid}].predecessor.{chave}", erros)

        if "rebuild" in entry:
            rebuild = entry["rebuild"]
            if not isinstance(rebuild, dict):
                erros.append(f"v3-meta[{bid}].rebuild deve ser objeto")
            else:
                if rebuild.get("runtime") not in RUNTIMES:
                    erros.append(
                        f"v3-meta[{bid}].rebuild.runtime inválido: {rebuild.get('runtime')!r}"
                    )
                for chave in ("title", "prompt"):
                    if chave not in rebuild:
                        erros.append(f"v3-meta[{bid}].rebuild: falta '{chave}'")
                    else:
                        check_l10n(rebuild[chave], f"v3-meta[{bid}].rebuild.{chave}", erros)
                for chave in ("starterCode", "starterCodeEn", "solutionCheck"):
                    if chave in rebuild and not isinstance(rebuild[chave], str):
                        erros.append(f"v3-meta[{bid}].rebuild.{chave} deve ser texto")
                testes = rebuild.get("tests", [])
                if not isinstance(testes, list):
                    erros.append(f"v3-meta[{bid}].rebuild.tests deve ser lista")
                else:
                    for j, teste in enumerate(testes):
                        if not isinstance(teste, dict) or not str(teste.get("name", "")).strip() \
                                or not str(teste.get("expected", "")).strip():
                            erros.append(
                                f"v3-meta[{bid}].rebuild.tests[{j}]: nome e expected obrigatórios"
                            )
                if "testsEn" in rebuild:
                    testes_en = rebuild["testsEn"]
                    if not isinstance(testes_en, list):
                        erros.append(f"v3-meta[{bid}].rebuild.testsEn deve ser lista")
                    else:
                        if isinstance(testes, list) and len(testes_en) != len(testes):
                            erros.append(
                                f"v3-meta[{bid}].rebuild.testsEn: tamanho {len(testes_en)} != tests {len(testes)}"
                            )
                        for j, teste in enumerate(testes_en):
                            if not isinstance(teste, dict) or not str(teste.get("name", "")).strip() \
                                    or not str(teste.get("expected", "")).strip():
                                erros.append(
                                    f"v3-meta[{bid}].rebuild.testsEn[{j}]: nome e expected obrigatórios"
                                )

        if "aiLab" in entry:
            lab = entry["aiLab"]
            if not isinstance(lab, dict):
                erros.append(f"v3-meta[{bid}].aiLab deve ser objeto")
            else:
                if not str(lab.get("conceptKey", "")).strip():
                    erros.append(f"v3-meta[{bid}].aiLab.conceptKey vazio")
                for chave in ("goal", "promptTemplate"):
                    if chave not in lab:
                        erros.append(f"v3-meta[{bid}].aiLab: falta '{chave}'")
                    else:
                        check_l10n(lab[chave], f"v3-meta[{bid}].aiLab.{chave}", erros)
                pitfalls = lab.get("pitfalls")
                check_l10n(pitfalls, f"v3-meta[{bid}].aiLab.pitfalls", erros, permitir_lista=True)
                if isinstance(pitfalls, dict) and isinstance(pitfalls.get("pt"), list) \
                        and isinstance(pitfalls.get("en"), list) \
                        and len(pitfalls["pt"]) != len(pitfalls["en"]):
                    erros.append(
                        f"v3-meta[{bid}].aiLab.pitfalls: {len(pitfalls['pt'])} pt × "
                        f"{len(pitfalls['en'])} en (paridade rígida)"
                    )
                if "verifyCommand" in lab and not isinstance(lab["verifyCommand"], str):
                    erros.append(f"v3-meta[{bid}].aiLab.verifyCommand deve ser texto")

        if "aiEra" in entry:
            check_l10n(entry["aiEra"], f"v3-meta[{bid}].aiEra", erros)

        if "mastery" in entry:
            m = entry["mastery"]
            if not isinstance(m, dict):
                erros.append(f"v3-meta[{bid}].mastery deve ser objeto")
            else:
                for chave in ("inProduction", "masteryCheck"):
                    if chave not in m:
                        erros.append(f"v3-meta[{bid}].mastery: falta '{chave}'")
                    else:
                        check_l10n(m[chave], f"v3-meta[{bid}].mastery.{chave}", erros)
                drills = m.get("drills")
                check_l10n(drills, f"v3-meta[{bid}].mastery.drills", erros, permitir_lista=True)
                if isinstance(drills, dict) and isinstance(drills.get("pt"), list) \
                        and isinstance(drills.get("en"), list) \
                        and len(drills["pt"]) != len(drills["en"]):
                    erros.append(
                        f"v3-meta[{bid}].mastery.drills: {len(drills['pt'])} pt × "
                        f"{len(drills['en'])} en (paridade rígida)"
                    )

    # lei do degrau nas arestas já migradas
    quedas = 0
    for bid, entry in meta.items():
        if not isinstance(entry, dict) or "layer" not in entry or bid not in ids:
            continue
        for pai in grafo.requires.get(bid, []):
            pai_entry = meta.get(pai)
            if isinstance(pai_entry, dict) and "layer" in pai_entry:
                if pai_entry["layer"] > entry["layer"]:
                    quedas += 1
                    erros.append(
                        f"v3-meta: camada cai em {bid} (layer {entry['layer']}) "
                        f"→ requer {pai} (layer {pai_entry['layer']})"
                    )
    if strict:
        faltando = sorted(ids - set(meta))
        for bid in faltando:
            erros.append(f"v3-meta: --strict exige metadado em '{bid}'")
        for bid, entry in meta.items():
            if not isinstance(entry, dict):
                continue
            if entry.get("kind") in ("mecanismo", "ferramenta") and "rebuild" not in entry:
                erros.append(f"v3-meta[{bid}]: --strict exige rebuild (lei da reconstrução)")
            if entry.get("kind") == "ferramenta" and "asOf" not in entry:
                erros.append(f"v3-meta[{bid}]: --strict exige asOf (lei do carimbo)")
            if "aiLab" not in entry:
                erros.append(f"v3-meta[{bid}]: --strict exige aiLab (laboratório em toda aula)")
    return erros, avisos


# ------------------------------------------------------------------ relatório


def cobertura_conteudo(curriculum: list) -> dict:
    tipos: dict[str, int] = {}
    paragrafos = etapas = interativos = svgs = videos = 0
    blocos_ia = 0
    for area in curriculum:
        for bloco in area["blocks"]:
            conteudo = bloco.get("content") or []
            texto_bloco = " ".join(
                texto(item.get("text")) + " " + texto(item.get("title")) for item in conteudo
            )
            if re.search(r"\b(IA|LLM|LLMs|GPT|transformer|inteligência artificial)\b", texto_bloco):
                blocos_ia += 1
            for item in conteudo:
                tipo = item.get("type", "?")
                tipos[tipo] = tipos.get(tipo, 0) + 1
                if tipo == "paragraph":
                    paragrafos += 1
                elif tipo == "heading":
                    titulo = str(item.get("text", ""))
                    if titulo.startswith(("Etapa ", "Step ")):
                        etapas += 1
                elif tipo == "interactive":
                    interativos += 1
                elif tipo == "svg":
                    svgs += 1
                elif tipo == "video":
                    videos += 1
    return {
        "tipos": tipos,
        "paragrafos": paragrafos,
        "etapas": etapas,
        "interativos": interativos,
        "svgs": svgs,
        "videos": videos,
        "blocos_ia": blocos_ia,
    }


def relatorio(curriculum: list, meta: dict, boxes: list, grafo: Grafo,
              hoje: date) -> str:
    ids = [b["id"] for area in curriculum for b in area["blocks"]]
    total = len(ids)
    cobertos = [bid for bid in ids if bid in meta]
    linhas: list[str] = []
    add = linhas.append

    add("# Relatório de dívida v3 — know-your-cs")
    add("")
    add(f"Gerado em {hoje.isoformat()} por `python3 tools/lint_ladder.py --report`. "
        "Mede os 250 blocos atuais contra a constituição (`docs/metodologia-v3.md`).")
    add("")

    # placar
    planejadas = [b for b in boxes if b.get("planned")]
    com_destino = [b for b in boxes if not b.get("planned")]
    add("## 1. Placar")
    add("")
    add(f"- blocos no currículo: **{total}**")
    add(f"- blocos com metadado v3: **{len(cobertos)}** ({len(cobertos) / total * 100:.1f}%)")
    add(f"- promissórias: **{len(boxes)}** ({len(com_destino)} com bloco de quitação, "
        f"{len(planejadas)} planejadas para fases B/C/D)")
    add(f"- arestas de `requires`: **{sum(len(v) for v in grafo.requires.values())}** "
        f"(grafo acíclico: {'sim' if grafo.aciclico() else 'NÃO'})")
    add("")

    # cobertura por campo
    add("## 2. Cobertura por campo")
    add("")
    add("| campo | blocos | v3 | layer | kind | era | asOf | predecessor | rebuild | aiLab |")
    add("|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|")
    for area in curriculum:
        blocos = [b["id"] for b in area["blocks"]]
        entradas = [meta[b] for b in blocos if b in meta]

        def conta(chave: str) -> int:
            return sum(1 for e in entradas if chave in e)

        add(f"| {area['id']} {area['title']} | {len(blocos)} | {len(entradas)} | "
            f"{conta('layer')} | {conta('kind')} | {conta('era')} | {conta('asOf')} | "
            f"{conta('predecessor')} | {conta('rebuild')} | {conta('aiLab')} |")
    add("")

    # dívida por lei
    mecanismos = [b for b in cobertos if meta[b].get("kind") in ("mecanismo", "ferramenta")]
    ferramentas = [b for b in cobertos if meta[b].get("kind") == "ferramenta"]
    sem_predecessor = [b for b in mecanismos if "predecessor" not in meta[b]]
    sem_rebuild = [b for b in mecanismos if "rebuild" not in meta[b]]
    sem_asof = [b for b in ferramentas if "asOf" not in meta[b]]
    sem_layer = [b for b in ids if b not in meta or "layer" not in meta[b]]
    sem_ailab = [b for b in ids if b not in meta or "aiLab" not in meta[b]]
    emitem = {b for box in boxes for b in [box.get("openedIn")] if b in ids}
    pagam = {b for box in boxes for b in [box.get("paidIn")] if b in ids}

    add("## 3. Dívida por lei")
    add("")
    add("| lei | régua | medido | dívida |")
    add("|---|---|---:|---|")
    add(f"| 1. Degrau | todo bloco com `layer` | {total - len(sem_layer)}/{total} | "
        f"{len(sem_layer)} blocos sem andar declarado |")
    add(f"| 2. Promissória | promissória com bloco que paga | {len(com_destino)}/{len(boxes)} | "
        f"{len(planejadas)} aguardam a Fase B/C/D; {len(emitem)} blocos emitem, {len(pagam)} pagam |")
    add(f"| 3. Predecessor | em todo `mecanismo`/`ferramenta` | "
        f"{len(mecanismos) - len(sem_predecessor)}/{len(mecanismos)} | "
        f"{len(sem_predecessor)} sem predecessor (só mensurável no que já tem `kind`) |")
    add(f"| 4. Reconstrução | em todo `mecanismo`/`ferramenta` | "
        f"{len(mecanismos) - len(sem_rebuild)}/{len(mecanismos)} | "
        f"{len(sem_rebuild)} sem `rebuild` |")
    add(f"| 5. Carimbo | `asOf` em toda `ferramenta` | "
        f"{len(ferramentas) - len(sem_asof)}/{len(ferramentas)} | "
        f"{len(sem_asof)} sem data |")
    add(f"| 6. Laboratório | `aiLab` em todo bloco | {total - len(sem_ailab)}/{total} | "
        f"{len(sem_ailab)} sem laboratório com IA |")
    add("")
    if sem_rebuild:
        add(f"Reconstrução pendente (amostra): {', '.join(f'`{b}`' for b in sem_rebuild[:12])}"
            + (" …" if len(sem_rebuild) > 12 else ""))
        add("")
    if sem_predecessor:
        add(f"Predecessor pendente (amostra): {', '.join(f'`{b}`' for b in sem_predecessor[:12])}"
            + (" …" if len(sem_predecessor) > 12 else ""))
        add("")

    # livro-razão
    add("## 4. Livro-razão de caixas-pretas")
    add("")
    add("| id | termo (pt) | abre em | paga em | situação |")
    add("|---|---|---|---|---|")
    for box in sorted(boxes, key=lambda b: (grafo.pos.get(b.get("openedIn"), 10**6), b["id"])):
        situacao = "planejada (Fase B/C/D)" if box.get("planned") else "quitável hoje"
        add(f"| `{box['id']}` | {box['term']['pt']} | `{box['openedIn']}` | "
            f"`{box['paidIn']}` | {situacao} |")
    add("")
    add(f"Blocos que emitem promissória: **{len(emitem)}** · blocos que pagam: **{len(pagam)}**.")
    add("")

    # ordem
    add("## 5. Ordem do currículo × escada de andares")
    add("")
    inversoes = []
    for bid in cobertos:
        for pai in grafo.requires.get(bid, []):
            if pai in meta and "layer" in meta[pai] and "layer" in meta[bid]:
                if grafo.pos[pai] > grafo.pos[bid]:
                    inversoes.append((pai, bid, meta[pai]["layer"], meta[bid]["layer"]))
    add(f"Pares em que o pré-requisito aparece **depois** do filho no JSON: **{len(inversoes)}**.")
    if inversoes:
        add("A ordem do JSON ainda é a antiga nesses pares; a Fase C remapeia.")
    add("")
    migrados_em_ordem = [bid for bid in ids if bid in meta and "layer" in meta[bid]]
    quedas_leitura = [
        (a, b, meta[a]["layer"], meta[b]["layer"])
        for a, b in zip(migrados_em_ordem, migrados_em_ordem[1:])
        if meta[b]["layer"] < meta[a]["layer"]
    ]
    add(f"Quedas de andar na ordem de leitura (entre blocos migrados consecutivos): "
        f"**{len(quedas_leitura)}**.")
    if quedas_leitura:
        add("")
        add("| bloco anterior | layer | bloco seguinte | layer |")
        add("|---|---:|---|---:|")
        for a, b, la, lb in quedas_leitura[:12]:
            add(f"| `{a}` | {la} | `{b}` | {lb} |")
        if len(quedas_leitura) > 12:
            add(f"| … | | mais {len(quedas_leitura) - 12} quedas | |")
    add("")
    if inversoes:
        add("| pai | filho | layer pai | layer filho |")
        add("|---|---|---:|---:|")
        for pai, filho, lp, lf in inversoes[:20]:
            add(f"| `{pai}` | `{filho}` | {lp} | {lf} |")
        if len(inversoes) > 20:
            add(f"| … | mais {len(inversoes) - 20} pares | | |")
        add("")

    # distribuições
    add("## 6. Distribuição v3")
    add("")
    for chave, nome in (("kind", "tipo de bloco"), ("part", "parte da Jornada"),
                        ("layer", "andar")):
        contagem: dict[str, int] = {}
        for bid in cobertos:
            if chave in meta[bid]:
                contagem[str(meta[bid][chave])] = contagem.get(str(meta[bid][chave]), 0) + 1
        pares = ", ".join(f"{k}: {v}" for k, v in sorted(contagem.items()))
        add(f"- **{nome}** — {pares or 'nenhum bloco migrado'}")
    add("")

    # diagnóstico do conteúdo
    diag = cobertura_conteudo(curriculum)
    total_quiz = sum(len(b.get("quiz") or []) for area in curriculum for b in area["blocks"])
    add("## 7. Diagnóstico medido do conteúdo atual")
    add("")
    add("| medida | valor |")
    add("|---|---:|")
    add(f"| elementos de conteúdo | {sum(diag['tipos'].values())} |")
    add(f"| parágrafos | {diag['paragrafos']} |")
    add(f"| títulos de etapa (`Etapa N`/`Step N`) | {diag['etapas']} |")
    add(f"| blocos `interactive` | {diag['interativos']} |")
    add(f"| diagramas `svg` | {diag['svgs']} |")
    add(f"| blocos `video` inline | {diag['videos']} |")
    add(f"| questões de quiz | {total_quiz} |")
    add(f"| verbetes que citam IA/LLM | {diag['blocos_ia']} |")
    add(f"| parágrafos por interativo | "
        f"{diag['paragrafos'] / diag['interativos']:.1f} |" if diag["interativos"] else "| — |")
    add("")

    # próximos passos
    add("## 8. Próximos passos sugeridos")
    add("")
    passos = []
    if len(cobertos) < total:
        passos.append(
            f"migrar os {total - len(cobertos)} blocos restantes para `v3-meta.json` "
            "(1 bloco = 1 commit, começando pela Parte 2)"
        )
    if sem_rebuild:
        passos.append(f"escrever o Reconstrua dos {len(sem_rebuild)} mecanismos/ferramentas já migrados")
    if sem_predecessor:
        passos.append(f"escrever o predecessor dos {len(sem_predecessor)} blocos de ferramenta/mecanismo")
    if len(planejadas):
        passos.append(
            f"fechar as {len(planejadas)} promissórias planejadas quando os blocos das fases B/C/D existirem"
        )
    if inversoes:
        passos.append(f"corrigir a ordem de {len(inversoes)} arestas na Fase C")
    if sem_ailab:
        passos.append(
            f"laboratório com IA nos {len(sem_ailab)} blocos que ainda não têm "
            "(`aiLab` é a régua da Fase E)"
        )
    for passo in passos:
        add(f"- {passo}")
    add("")

    add("## 9. Anexo: blocos ainda sem metadado v3")
    add("")
    for area in curriculum:
        pendentes = [b["id"] for b in area["blocks"] if b["id"] not in meta]
        if pendentes:
            add(f"- **{area['id']}** ({len(pendentes)}/{len(area['blocks'])}): "
                + ", ".join(f"`{b}`" for b in pendentes))
    add("")
    return "\n".join(linhas)


# ---------------------------------------------------------------------- main


def main(argv: list[str]) -> int:
    strict = "--strict" in argv
    report_path = None
    if "--report" in argv:
        i = argv.index("--report")
        if i + 1 >= len(argv):
            print("uso: python3 tools/lint_ladder.py [--report <arquivo>] [--strict]")
            return 2
        report_path = pathlib.Path(argv[i + 1])
    if "--help" in argv or "-h" in argv:
        print(__doc__)
        return 0

    curriculum = load("curriculum.pt.json")
    requires = load("requires.json") or {}
    ledger = load("caixas-pretas.json") or {}
    meta = load("v3-meta.json") or {}
    hoje = date.today()

    if curriculum is None:
        print("FALHOU — data/curriculum.pt.json ausente (rode tools/apply_curriculum.py)")
        return 1
    ids = [b["id"] for area in curriculum for b in area["blocks"]]
    idset = set(ids)
    grafo = Grafo(ids, requires)
    boxes = ledger.get("boxes", []) if isinstance(ledger, dict) else []
    boxes_por_id = {b.get("id"): b for b in boxes if isinstance(b, dict)}

    erros: list[str] = []
    avisos: list[str] = []

    if not grafo.aciclico():
        erros.append("requires: há ciclo no grafo")
    e, a = check_caixas(ledger, idset, grafo)
    erros += e
    avisos += a
    area_of = {b["id"]: area["id"] for area in curriculum for b in area["blocks"]}
    e, a = check_meta(meta, idset, boxes_por_id, grafo, hoje, strict, area_of)
    erros += e
    avisos += a

    modo = "strict (Fase E)" if strict else "padrão (transição)"
    print(f"v3 lint — modo {modo}")
    print(f"  currículo: {len(idset)} blocos · requires "
          f"{sum(len(v) for v in grafo.requires.values())} arestas · "
          f"{'acíclico' if grafo.aciclico() else 'COM CICLO'}")
    planejadas = sum(1 for b in boxes if b.get("planned"))
    print(f"  caixas-pretas: {len(boxes)} promissórias "
          f"({len(boxes) - planejadas} com bloco de quitação, {planejadas} planejadas)")
    print(f"  v3-meta: {len([b for b in ids if b in meta])}/{len(idset)} blocos "
          f"({len([b for b in ids if b in meta]) / len(idset) * 100:.1f}%)")
    if report_path is not None:
        report_path.parent.mkdir(parents=True, exist_ok=True)
        report_path.write_text(relatorio(curriculum, meta, boxes, grafo, hoje) + "\n")
        print(f"  relatório: {report_path}")

    for aviso in avisos:
        print(f"  aviso: {aviso}")
    if erros:
        print(f"FALHOU — {len(erros)} violação(ões):")
        for erro in erros[:40]:
            print("  •", erro)
        if len(erros) > 40:
            print(f"  … e mais {len(erros) - 40}")
        return 1
    print(f"OK — 0 violação(ões), {len(avisos)} aviso(s).")
    if strict:
        print("  (--strict é a régua da Fase E; ele só passa com 100% dos blocos migrados)")
    return 0


if __name__ == "__main__":
    raise SystemExit(main(sys.argv[1:]))
