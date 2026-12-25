#!/usr/bin/env python3
"""Sincroniza a ordem dos campos de `src/lib/fields.ts` com o currículo (v3, B0).

Por que existe: `data/curriculum.{pt,en}.json` é a fonte da verdade dos dados, mas
a ordem dos campos e dos blocos mora em `src/lib/fields.ts` (é ela que governa
cadeado, progresso e a lei de pré-requisitos). `apply_curriculum.py` lê o próprio
JSON como esqueleto e `split_curriculum.py` só recorta — nenhum dos dois aplica a
ordem dos campos. Até o B0 da v3 isso era feito à mão, e o `curriculum.test.ts`
cobrava a divergência no mesmo commit.

O que faz, em ordem:

  1. lê `FIELDS` de `src/lib/fields.ts` (id, part, level, papel, unlockAfter,
     icon, `pt`/`en` name/tagline e a ordem exata de `blockIds`);
  2. reagrupa os blocos já presentes no currículo nos campos declarados, na
     ordem declarada, sem criar nem descartar bloco (`areaId` é reescrito);
  3. regrava `data/curriculum.{pt,en}.json`;
  4. roda `apply_curriculum.py` (artigos, quiz, vídeos, capas, v3-meta, requires)
     e `split_curriculum.py` (índice leve + payload por bloco).

Idempotente: rodar duas vezes seguidas dá diff zero (o teste do B0 exige isso).

Uso:
    python3 tools/apply_fields_order.py
"""

from __future__ import annotations

import json
import pathlib
import re
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"
FIELDS_TS = ROOT / "src" / "lib" / "fields.ts"

ENTRY_RE = re.compile(r"\n  \{\n(.*?)\n  \},?", re.S)
NAME_RE = re.compile(r"^(?:Campo|Field)\s+\d+\s+—\s+(.+)$")


class FieldError(RuntimeError):
    pass


def _campo(entry: str, chave: str, padrao: str = r"(.+)"):
    m = re.search(rf"^    {chave}: {padrao},$", entry, re.M)
    if not m:
        raise FieldError(f"campo '{chave}' ausente ou fora do formato em:\n{entry[:200]}")
    return m.group(1)


def _texto(entry: str, lang: str) -> dict[str, str]:
    m = re.search(rf"^    {lang}: \{{\n(.*?)^    \}},", entry, re.M | re.S)
    if not m:
        raise FieldError(f"bloco '{lang}' ausente em:\n{entry[:200]}")
    corpo = m.group(1)
    out = {}
    for chave in ("name", "tagline", "milestone"):
        mm = re.search(rf"^      {chave}: '([^']*)',?$", corpo, re.M)
        if not mm:
            raise FieldError(f"'{lang}.{chave}' ausente em:\n{entry[:200]}")
        out[chave] = mm.group(1)
    return out


def _lista(entry: str, chave: str) -> list[str]:
    bruto = _campo(entry, chave, r"\[([^\]]*)\]")
    return re.findall(r"'([^']+)'", bruto)


def ler_fields() -> list[dict]:
    """Lê FIELDS do TypeScript por regex estrita (27 objetos, chaves validadas)."""
    src = FIELDS_TS.read_text()
    m = re.search(r"export const FIELDS: FieldMeta\[\] = \[(.*?)\n\];", src, re.S)
    if not m:
        raise FieldError("não achei `export const FIELDS: FieldMeta[] = [...];` em fields.ts")
    campos = []
    for entrada in ENTRY_RE.finditer(m.group(1)):
        corpo = entrada.group(1)
        item = {
            "id": _campo(corpo, "id", r"'([^']+)'"),
            "part": int(_campo(corpo, "part", r"(\d+)")),
            "level": _campo(corpo, "level", r"'([^']+)'"),
            "icon": _campo(corpo, "icon", r"'([^']+)'"),
            "unlockAfter": _lista(corpo, "unlockAfter"),
            "blockIds": _lista(corpo, "blockIds"),
            "pt": _texto(corpo, "pt"),
            "en": _texto(corpo, "en"),
        }
        papel = re.search(r"^    papel: '(\w+)',$", corpo, re.M)
        item["papel"] = papel.group(1) if papel else None
        campos.append(item)
    if not campos:
        raise FieldError("FIELDS vazio: parser não encontrou nenhum campo")
    ids = [c["id"] for c in campos]
    if len(set(ids)) != len(ids):
        raise FieldError(f"ids de campo repetidos: {sorted({i for i in ids if ids.count(i) > 1})}")
    for c in campos:
        num_pt = NAME_RE.match(c["pt"]["name"])
        num_en = NAME_RE.match(c["en"]["name"])
        if not num_pt or not num_en:
            raise FieldError(f"{c['id']}: nome sem o formato 'Campo N — Título' / 'Field N — Title'")
        if c["level"] not in ("intro", "core", "avancado"):
            raise FieldError(f"{c['id']}: level inválido {c['level']!r}")
        if not 0 <= c["part"] <= 6:
            raise FieldError(f"{c['id']}: part fora de 0–6 ({c['part']})")
        if c["papel"] not in (None, "rampa", "final"):
            raise FieldError(f"{c['id']}: papel inválido {c['papel']!r}")
        for dep in c["unlockAfter"]:
            if dep not in ids:
                raise FieldError(f"{c['id']}: unlockAfter aponta para campo inexistente {dep!r}")
            if dep == c["id"]:
                raise FieldError(f"{c['id']}: unlockAfter aponta para si mesmo")
    return campos


def regrava(lang: str, campos: list[dict]) -> tuple[int, int]:
    """Reagrupa os blocos do currículo nos campos de FIELDS (na ordem declarada)."""
    caminho = DATA / f"curriculum.{lang}.json"
    areas = json.loads(caminho.read_text())
    blocos: dict[str, dict] = {}
    for area in areas:
        for bloco in area["blocks"]:
            if bloco["id"] in blocos:
                raise FieldError(f"{lang}: bloco duplicado {bloco['id']}")
            blocos[bloco["id"]] = bloco

    declarados = [bid for c in campos for bid in c["blockIds"]]
    if len(set(declarados)) != len(declarados):
        repetidos = sorted({b for b in declarados if declarados.count(b) > 1})
        raise FieldError(f"{lang}: bloco em dois campos ou repetido: {repetidos}")
    faltando = sorted(set(blocos) - set(declarados))
    sobrando = sorted(set(declarados) - set(blocos))
    if faltando or sobrando:
        raise FieldError(
            f"{lang}: FIELDS e currículo fora de sincronia "
            f"(fora de FIELDS: {faltando}; sem bloco no currículo: {sobrando})"
        )

    antigas = {a["id"]: a for a in areas}
    novas = []
    for c in campos:
        texto = c[lang]
        titulo = NAME_RE.match(texto["name"]).group(1)
        anterior = antigas.get(c["id"], {})
        area = {
            "id": c["id"],
            "icon": c["icon"],
            "title": titulo,
            "tagline": texto["tagline"],
            # Descrição longa: preserva a curadoria existente; campo novo nasce
            # com a tagline (o campo de descrição próprio entra na curadoria da Fase C).
            "description": anterior.get("description") or texto["tagline"],
            "blocks": [],
        }
        for bid in c["blockIds"]:
            bloco = blocos[bid]
            bloco["areaId"] = c["id"]
            area["blocks"].append(bloco)
        novas.append(area)

    caminho.write_text(json.dumps(novas, indent=2, ensure_ascii=False) + "\n")
    return len(novas), len(declarados)


def main() -> int:
    campos = ler_fields()
    for lang in ("pt", "en"):
        n_campos, n_blocos = regrava(lang, campos)
        print(f"[{lang}] campos={n_campos} blocos={n_blocos}")

    sys.path.insert(0, str(ROOT / "tools"))
    import apply_curriculum  # noqa: E402
    import split_curriculum  # noqa: E402
    import gen_tempos  # noqa: E402

    apply_curriculum.main()
    split_curriculum.main()
    # Estimador de ritmo: regenera os minutos de leitura por bloco a partir dos
    # verbetes recém-aplicados (src/lib/dados/tempos.json, fonte leve).
    gen_tempos.main()
    print("OK — ordem dos campos aplicada (apply_curriculum + split_curriculum + gen_tempos).")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
