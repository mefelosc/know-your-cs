#!/usr/bin/env python3
"""
lint_scripts_v4.py — Trava anti-genérico e de qualidade editorial para data/video-scripts-v4.json.

Valida todos os 32 campos (PT-BR e EN) contra:
  1. Metadados exatos de data/video-scripts-v2.json (ordem 00..31, ids, nomes, primeiro bloco).
  2. Estrutura obrigatória: hookType, diagramArchetype, closingTheme, footagePlan (4-5), 6 cenas, diagramSpec.
  3. Banimento de aberturas clichê ("Em mil...", "Antes de existir...", "In nineteen...", etc.).
  4. Banimento de finais de IA reciclados fora de c13 e c18.
  5. Anti-repetição entre os 32 campos (adjacência de hookType/diagramArchetype, 4 palavras iniciais únicas
     nas cenas 1/2/5, limite <= 3 para "Este é o Campo" / "This is Field").
  6. Presença do nome do campo e do primeiro bloco exato na cena 6.
  7. Limites saudáveis para TTS e tela (135-205 palavras/idioma, 14-50/cena, zero travessões, zero
     URLs/HTML/Markdown/slugs crus com hífen, title <= 54 chars, kicker <= 48 chars).

Uso:
  python3 tools/video_serie/lint_scripts_v4.py [caminho/para/arquivo.json]
  python3 tools/video_serie/lint_scripts_v4.py --shard caminho/para/shard.json
"""
import json
import re
import sys
import unicodedata
from collections import Counter
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
V2_PATH = ROOT / "data/video-scripts-v2.json"
V4_DEFAULT = ROOT / "data/video-scripts-v4.json"
CURRICULUM_PT = ROOT / "data/curriculum.pt.json"

ALLOWED_AI_ENDING = {"c13", "c18"}

CLICHE_OPEN_PT = re.compile(
    r"^(em\s+(mil|\d{3,4})|antes\s+de\s+(existir|mil|\d{3,4})|nos\s+primeiros|"
    r"no\s+(in[ií]cio|come[cç]o|fim)\s+dos\s+anos|durante\s+d[eé]cadas|por\s+mil[eê]nios)\b",
    re.IGNORECASE,
)
CLICHE_OPEN_EN = re.compile(
    r"^(in\s+(sixteen|seventeen|eighteen|nineteen|\d{4})|before\s+there\s+(was|were)|"
    r"in\s+the\s+(early|late)\s+(fifties|sixties|seventies|eighties|nineties|19\d0s)|"
    r"for\s+(decades|millennia)|on\s+the\s+first)\b",
    re.IGNORECASE,
)

BANNED_AI_PHRASES = (
    "era da inteligência artificial",
    "era da inteligencia artificial",
    "servidores de ia",
    "age of artificial intelligence",
    "ai servers",
    "ai-nvidia-gpus",
    "grace hopper",
    "2026 ·",
)

GENERIC_CLOSING_PT = re.compile(r"^este\s+[eé]\s+o\s+campo\b", re.IGNORECASE)
GENERIC_CLOSING_EN = re.compile(r"^this\s+is\s+field\b", re.IGNORECASE)

URL_RE = re.compile(r"https?://", re.IGNORECASE)
HTML_RE = re.compile(r"<[a-zA-Z/][^>]*>")
MD_LINK_RE = re.compile(r"\[[^\]]+\]\([^)]+\)")


def norm_text(s: str) -> str:
    s = unicodedata.normalize("NFD", s.lower())
    s = "".join(ch for ch in s if unicodedata.category(ch) != "Mn")
    s = re.sub(r"[“”\"'‘’`.,;:!?()\[\]{}/\\]", " ", s)
    s = re.sub(r"\s+", " ", s).strip()
    return s


def first_n_words(s: str, n: int = 4) -> str:
    return " ".join(norm_text(s).split()[:n])


def word_count(s: str) -> int:
    return len(re.findall(r"[A-Za-zÀ-ÿ0-9]+(?:[-'][A-Za-zÀ-ÿ0-9]+)*", s))


def load_banned_slugs() -> list[str]:
    if not CURRICULUM_PT.exists():
        return []
    cur = json.loads(CURRICULUM_PT.read_text(encoding="utf-8"))
    slugs = set()
    for field in cur:
        fid = field.get("id", "")
        if "-" in fid:
            slugs.add(fid)
        for blk in field.get("blocks", []):
            bid = blk.get("id", "")
            if "-" in bid:
                slugs.add(bid)
    # Remove palavras que colidiriam com termos legítimos isolados (nenhum slug com hífen é palavra comum)
    return sorted(slugs, key=len, reverse=True)


def field_name_present(narration: str, name: str) -> bool:
    n_nar = norm_text(narration)
    n_name = norm_text(name)
    if n_name in n_nar:
        return True
    # Aceita forma curta natural removendo artigos iniciais ("O ", "A ", "The ", "Da ", "Do ")
    stripped = re.sub(r"^(o|a|os|as|the|da|do)\s+", "", n_name)
    if stripped and stripped in n_nar:
        return True
    # Fallback: todas as palavras significativas (>= 4 letras) aparecem na narração
    sig = [w for w in n_name.split() if len(w) >= 4 and w not in {"como", "para", "with", "from"}]
    if sig and all(w in n_nar for w in sig):
        return True
    return False


def validate_field(field: dict, expected: dict, banned_slugs: list[str], errors: list[str]) -> None:
    fid = field.get("id", "<missing>")
    tag = f"[{expected['num']:02d} {fid}]"

    for key in ("num", "id", "part", "namePt", "nameEn", "firstBlockId", "firstBlockPt", "firstBlockEn"):
        if field.get(key) != expected[key]:
            errors.append(f"{tag} metadata mismatch em '{key}': obtido {field.get(key)!r}, esperado {expected[key]!r}")

    for key in ("hookType", "diagramArchetype", "closingTheme"):
        val = field.get(key)
        if not isinstance(val, str) or not val.strip():
            errors.append(f"{tag} campo obrigatório '{key}' ausente ou vazio")

    fp = field.get("footagePlan")
    if not isinstance(fp, list) or not (4 <= len(fp) <= 5):
        errors.append(f"{tag} footagePlan deve ter entre 4 e 5 itens (atual: {len(fp) if isinstance(fp, list) else type(fp).__name__})")
    else:
        for idx, item in enumerate(fp):
            if isinstance(item, dict):
                if not any(isinstance(v, str) and v.strip() for v in item.values()):
                    errors.append(f"{tag} footagePlan[{idx}] vazio")
            elif not (isinstance(item, str) and item.strip()):
                errors.append(f"{tag} footagePlan[{idx}] inválido")

    fp_text = json.dumps(fp, ensure_ascii=False).lower() if fp else ""
    if fid not in ALLOWED_AI_ENDING:
        for phrase in BANNED_AI_PHRASES:
            if phrase in fp_text:
                errors.append(f"{tag} footagePlan contém termo banido de IA reciclada: {phrase!r}")

    for lang in ("pt", "en"):
        L = field.get(lang)
        if not isinstance(L, dict):
            errors.append(f"{tag}.{lang} ausente ou inválido")
            continue

        scenes = L.get("scenes")
        if not isinstance(scenes, list) or len(scenes) != 6:
            errors.append(f"{tag}.{lang}.scenes deve ter exatamente 6 itens")
            continue

        dspec = L.get("diagramSpec")
        if not isinstance(dspec, dict):
            errors.append(f"{tag}.{lang}.diagramSpec ausente ou inválido")
        else:
            for dk in ("kicker", "title"):
                if not isinstance(dspec.get(dk), str) or not dspec[dk].strip():
                    errors.append(f"{tag}.{lang}.diagramSpec.{dk} ausente ou vazio")
            if len(dspec.keys()) < 3:
                errors.append(f"{tag}.{lang}.diagramSpec precisa de campos específicos além de kicker/title")

        total_words = 0
        for idx, sc in enumerate(scenes):
            sid = f"{idx + 1:02d}"
            stag = f"{tag}.{lang}.s{sid}"
            if not isinstance(sc, dict):
                errors.append(f"{stag} não é objeto")
                continue
            if sc.get("id") != sid:
                errors.append(f"{stag} id esperado {sid!r}, obtido {sc.get('id')!r}")
            for sk in ("role", "kicker", "title", "visualNote", "narration"):
                if not isinstance(sc.get(sk), str) or not sc[sk].strip():
                    errors.append(f"{stag}.{sk} ausente ou vazio")
            kicker = sc.get("kicker", "")
            title = sc.get("title", "")
            nar = sc.get("narration", "")
            vnote = sc.get("visualNote", "")

            if len(kicker) > 48:
                errors.append(f"{stag}.kicker excede 48 chars ({len(kicker)}): {kicker!r}")
            if len(title) > 54:
                errors.append(f"{stag}.title excede 54 chars ({len(title)}): {title!r}")

            wc = word_count(nar)
            total_words += wc
            if not (14 <= wc <= 50):
                errors.append(f"{stag}.narration tem {wc} palavras (limite 14-50)")

            if "—" in nar:
                errors.append(f"{stag}.narration contém travessão '—' proibido")
            if URL_RE.search(nar):
                errors.append(f"{stag}.narration contém URL")
            if HTML_RE.search(nar):
                errors.append(f"{stag}.narration contém HTML")
            if MD_LINK_RE.search(nar):
                errors.append(f"{stag}.narration contém link Markdown")

            nar_lower = nar.lower()
            for slug in banned_slugs:
                if re.search(rf"(?<![a-z0-9-]){re.escape(slug)}(?![a-z0-9-])", nar_lower):
                    errors.append(f"{stag}.narration contém slug cru {slug!r}")
                    break

            if idx == 0:
                pat = CLICHE_OPEN_PT if lang == "pt" else CLICHE_OPEN_EN
                if pat.search(nar.strip()):
                    errors.append(f"{stag}.narration abre com clichê proibido: {nar[:60]!r}")

            if idx == 4 and fid not in ALLOWED_AI_ENDING:
                blob = f"{kicker}\n{title}\n{vnote}\n{nar}".lower()
                for phrase in BANNED_AI_PHRASES:
                    if phrase in blob:
                        errors.append(f"{stag} contém final de IA reciclado banido: {phrase!r}")

            if idx == 5:
                f_name = expected["namePt"] if lang == "pt" else expected["nameEn"]
                f_blk = expected["firstBlockPt"] if lang == "pt" else expected["firstBlockEn"]
                if not field_name_present(nar, f_name):
                    errors.append(f"{stag}.narration não menciona o nome do campo {f_name!r}")
                if norm_text(f_blk) not in norm_text(nar):
                    errors.append(f"{stag}.narration não menciona o primeiro bloco exato {f_blk!r}")

        if not (135 <= total_words <= 205):
            errors.append(f"{tag}.{lang} total de palavras = {total_words} (limite 135-205)")


def validate_collection(fields: list[dict], expected_map: dict[str, dict], is_shard: bool) -> list[str]:
    errors: list[str] = []
    banned_slugs = load_banned_slugs()

    if not is_shard:
        if len(fields) != 32:
            errors.append(f"Esperados 32 campos, encontrados {len(fields)}")
            return errors
        expected_order = sorted(expected_map.values(), key=lambda x: x["num"])
        for i, (f, exp) in enumerate(zip(fields, expected_order)):
            if f.get("id") != exp["id"] or f.get("num") != exp["num"]:
                errors.append(f"Ordem inválida na posição {i}: obtido ({f.get('num')}, {f.get('id')}), esperado ({exp['num']}, {exp['id']})")
            validate_field(f, exp, banned_slugs, errors)
    else:
        for f in fields:
            fid = f.get("id")
            if fid not in expected_map:
                errors.append(f"Campo desconhecido no shard: {fid!r}")
                continue
            validate_field(f, expected_map[fid], banned_slugs, errors)

    # Checagens cruzadas (adjacência e unicidade de aberturas)
    sorted_fields = sorted(fields, key=lambda x: x.get("num", 0))
    for i in range(1, len(sorted_fields)):
        prev_f, cur_f = sorted_fields[i - 1], sorted_fields[i]
        if cur_f.get("num") == prev_f.get("num", -99) + 1:
            if prev_f.get("hookType") and prev_f.get("hookType") == cur_f.get("hookType"):
                errors.append(f"Adjacentes {prev_f['id']} -> {cur_f['id']} repetem hookType={cur_f['hookType']!r}")
            if prev_f.get("diagramArchetype") and prev_f.get("diagramArchetype") == cur_f.get("diagramArchetype"):
                errors.append(f"Adjacentes {prev_f['id']} -> {cur_f['id']} repetem diagramArchetype={cur_f['diagramArchetype']!r}")

    for lang in ("pt", "en"):
        for s_idx in (0, 1, 4):
            seen: dict[str, str] = {}
            for f in sorted_fields:
                scenes = (f.get(lang) or {}).get("scenes") or []
                if len(scenes) != 6:
                    continue
                key = first_n_words(scenes[s_idx].get("narration", ""), 4)
                if not key:
                    continue
                if key in seen:
                    errors.append(f"Abertura repetida ({lang}.s{s_idx+1:02d}): {seen[key]} e {f['id']} começam com {key!r}")
                else:
                    seen[key] = f["id"]

        gen_pat = GENERIC_CLOSING_PT if lang == "pt" else GENERIC_CLOSING_EN
        gen_hits = [
            f["id"] for f in sorted_fields
            if len(((f.get(lang) or {}).get("scenes") or [])) == 6
            and gen_pat.search(f[lang]["scenes"][5].get("narration", "").strip())
        ]
        if len(gen_hits) > 3:
            errors.append(f"Muitos fechos genéricos ({lang}.s06, {len(gen_hits)} > 3): {gen_hits}")

    return errors


def main() -> None:
    args = sys.argv[1:]
    is_shard = "--shard" in args
    paths = [a for a in args if a != "--shard"]
    target = Path(paths[0]) if paths else V4_DEFAULT
    if not target.exists():
        print(f"FAIL: arquivo não encontrado: {target}", file=sys.stderr)
        sys.exit(1)

    v2 = json.loads(V2_PATH.read_text(encoding="utf-8"))
    expected_map = {
        f["id"]: {k: f[k] for k in ("num", "id", "part", "namePt", "nameEn", "firstBlockId", "firstBlockPt", "firstBlockEn")}
        for f in v2["fields"]
    }

    data = json.loads(target.read_text(encoding="utf-8"))
    fields = data["fields"] if isinstance(data, dict) and "fields" in data else data
    if not isinstance(fields, list):
        print("FAIL: formato inválido (esperada lista de fields ou objeto com 'fields')", file=sys.stderr)
        sys.exit(1)

    errors = validate_collection(fields, expected_map, is_shard=is_shard)
    if errors:
        print(f"FAIL {target.name}: {len(errors)} erro(s):", file=sys.stderr)
        for e in errors:
            print(f"  - {e}", file=sys.stderr)
        sys.exit(1)

    wc_pt = [sum(word_count(s["narration"]) for s in f["pt"]["scenes"]) for f in fields]
    wc_en = [sum(word_count(s["narration"]) for s in f["en"]["scenes"]) for f in fields]
    hooks = len(Counter(f["hookType"] for f in fields))
    diags = len(Counter(f["diagramArchetype"] for f in fields))
    label = f"{len(fields)}/{len(fields)}" if is_shard else f"{len(fields)}/32"
    print(
        f"PASS {label} | hooks únicos={hooks} | diagramas únicos={diags} | "
        f"PT palavras={min(wc_pt)}-{max(wc_pt)} | EN palavras={min(wc_en)}-{max(wc_en)}"
    )


if __name__ == "__main__":
    main()
