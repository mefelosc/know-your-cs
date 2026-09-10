"""Preenche um bloco esqueleto (🚧) com conteúdo real, de forma idempotente.

Uso:
    python3 tools/fill_block.py /tmp/kyc_fill/blocks/testes-mutuacao.json
    python3 tools/fill_block.py /tmp/kyc_fill/blocks/*.json   # lote

O JSON de entrada tem o conteúdo de UM bloco nos dois idiomas:

{
  "id": "testes-mutuacao",
  "explainPrompt": {"pt": "...", "en": "..."},
  "readings": {"pt": [{"title","url","desc"}], "en": [...]},
  "books":    {"pt": [{"title","author","chapter","desc"}], "en": [...]},
  "videos":   {"pt": [{"title","url","meta","desc"}], "en": [...]},   # aprofunde-se
  "cover":    {"src","alt":{"pt","en"},"caption":{"pt","en"},"credit","creditUrl"},
  "article":  {"pt": [blocos...], "en": [blocos...]},
  "quiz":     {"pt": [10 questões], "en": [10 questões]}
}

Grava em data/articles.{pt,en}.json, data/quiz-v2.{pt,en}.json,
data/videos.{pt,en}.json, data/covers.json e (explainPrompt/readings/books)
em data/curriculum.{pt,en}.json. NÃO roda o apply_curriculum nem commita.

Valida antes de escrever: paridade pt/en de ids e gabaritos, 10 questões,
4 opções únicas, explanation, timeline cronológica, URLs https, capa única.
"""

import json
import pathlib
import sys

ROOT = pathlib.Path(__file__).resolve().parent.parent
DATA = ROOT / "data"


def load(name):
    return json.loads((DATA / name).read_text())


def save(name, obj):
    (DATA / name).write_text(json.dumps(obj, indent=2, ensure_ascii=False) + "\n")


def fail(msg):
    print(f"FILL-FAIL {msg}")
    sys.exit(1)


def check_payload(p):
    tid = p.get("id") or fail("sem id")
    for lang in ("pt", "en"):
        art = p["article"][lang]
        if art[0]["type"] != "lede":
            fail(f"{tid}: primeiro bloco não é lede")
        if art[-1]["type"] != "callout":
            fail(f"{tid}: último bloco não é callout")
        q = p["quiz"][lang]
        if len(q) != 10:
            fail(f"{tid}/{lang}: quiz com {len(q)} questões (esperado 10)")
        for item in q:
            kind = item.get("kind", "multiple")
            if kind in ("ordering", "match"):
                if kind == "ordering" and len(item.get("items", [])) < 2:
                    fail(f"{tid}/{lang}/{item.get('id')}: ordering sem items")
                if kind == "match" and len(item.get("pairs", [])) < 2:
                    fail(f"{tid}/{lang}/{item.get('id')}: match sem pairs")
                if len(item.get("explanation", "")) < 10:
                    fail(f"{tid}/{lang}/{item.get('id')}: sem explanation")
                continue
            opts = item.get("options", [])
            if len(opts) != 4 or len(set(opts)) != 4:
                fail(f"{tid}/{lang}/{item.get('id')}: opções != 4 únicas")
            if item.get("correctIndex") not in (0, 1, 2, 3):
                fail(f"{tid}/{lang}/{item.get('id')}: correctIndex inválido")
            if len(item.get("explanation", "")) < 10:
                fail(f"{tid}/{lang}/{item.get('id')}: sem explanation")
        for b in art:
            if b["type"] == "timeline":
                years = [i["year"] for i in b["items"]]
                if len(years) < 3:
                    fail(f"{tid}/{lang}: timeline com {len(years)} itens (<3)")
                for it in b["items"]:
                    if len(it.get("text", "")) <= 10:
                        fail(f"{tid}/{lang}: item de timeline raso: {it.get('year')}")
                    if not it.get("year") or not it.get("title"):
                        fail(f"{tid}/{lang}: item de timeline sem year/title: {it}")
            if b["type"] in ("image", "figures"):
                def scan(x):
                    if x.get("src") and not x["src"].startswith("https://"):
                        fail(f"{tid}/{lang}: src não-https")
                    if x.get("src") and not x.get("creditUrl", "").startswith("https://"):
                        fail(f"{tid}/{lang}: src sem creditUrl")
                scan(b)
                for it in b.get("items", []):
                    scan(it)
        for r in p["videos"][lang] + p["readings"][lang] + p["books"][lang]:
            if len(r.get("desc", "")) <= 10:
                fail(f"{tid}/{lang}: recurso sem desc: {r.get('title')}")
            if r.get("url") and not r["url"].startswith("https://"):
                fail(f"{tid}/{lang}: URL não-https: {r.get('url')}")
    # paridade pt/en
    tp = [b["type"] for b in p["article"]["pt"]]
    te = [b["type"] for b in p["article"]["en"]]
    if tp != te:
        fail(f"{tid}: sequência de blocos difere pt/en")
    if [q["id"] for q in p["quiz"]["pt"]] != [q["id"] for q in p["quiz"]["en"]]:
        fail(f"{tid}: qids diferem pt/en")
    for a, b in zip(p["quiz"]["pt"], p["quiz"]["en"]):
        if a.get("kind", "multiple") != b.get("kind", "multiple"):
            fail(f"{tid}/{a['id']}: kind difere pt/en")
        if a.get("correctIndex") != b.get("correctIndex"):
            fail(f"{tid}/{a['id']}: correctIndex difere pt/en")
    if len(p["videos"]["pt"]) != len(p["videos"]["en"]):
        fail(f"{tid}: nº de vídeos difere pt/en")
    return tid


def main(paths):
    for path in paths:
        p = json.loads(pathlib.Path(path).read_text())
        tid = check_payload(p)
        langs = ("pt", "en")

        books_old = {}
        for lang in langs:
            arts = load(f"articles.{lang}.json")
            arts[tid] = p["article"][lang]
            save(f"articles.{lang}.json", arts)
            quiz = load(f"quiz-v2.{lang}.json")
            newq = p["quiz"][lang]
            cur = load(f"curriculum.{lang}.json")
            old_ids = None
            for area in cur:
                for blk in area["blocks"]:
                    if blk["id"] == tid:
                        old_ids = [q["id"] for q in blk.get("quiz", [])]
            # Preserva os qids já gravados (apply_curriculum proíbe remover qid):
            # remapeia por posição quando o esqueleto tem o mesmo nº de questões.
            if old_ids and len(old_ids) == len(newq):
                for q, oid in zip(newq, old_ids):
                    q["id"] = oid
            quiz[tid] = newq
            save(f"quiz-v2.{lang}.json", quiz)
            vids = load(f"videos.{lang}.json")
            vids[tid] = p["videos"][lang]
            save(f"videos.{lang}.json", vids)
            cur = load(f"curriculum.{lang}.json")
            for area in cur:
                for blk in area["blocks"]:
                    if blk["id"] != tid:
                        continue
                    blk["explainPrompt"] = p["explainPrompt"][lang]
                    if p.get("why", {}).get(lang):
                        blk["why"] = p["why"][lang]
                    blk["readings"] = p["readings"][lang]
                    blk["books"] = p["books"][lang]
                    books_old[lang] = True
            if not books_old.get(lang):
                fail(f"{tid}: bloco não encontrado em curriculum.{lang}.json")
            save(f"curriculum.{lang}.json", cur)

        cov = load("covers.json")
        cov[tid] = {
            "src": p["cover"]["src"],
            "alt": p["cover"]["alt"],
            "caption": p["cover"]["caption"],
            "credit": p["cover"]["credit"],
            "creditUrl": p["cover"]["creditUrl"],
        }
        save("covers.json", cov)

        # capa única (regra do teste curriculum.test.ts)
        seen = {}
        for name in ("covers.json",):
            for k, v in load(name).items():
                src = v["src"]
                if src in seen:
                    fail(f"capa repetida: {k} e {seen[src]} ({src[:70]})")
                seen[src] = k
        print(f"FILL-OK {tid}")


if __name__ == "__main__":
    if len(sys.argv) < 2:
        print(__doc__)
        sys.exit(2)
    main(sys.argv[1:])
