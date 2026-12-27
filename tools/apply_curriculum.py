"""Curriculum maintenance (one-shot, re-runnable).

Merges data/articles.{pt,en}.json + data/quiz-v2.{pt,en}.json +
data/videos.{pt,en}.json + data/covers.json + data/v3-meta.json into
data/curriculum.{pt,en}.json, and seeded-shuffles
the options of every quiz NOT covered by quiz-v2 (same permutation in
pt/en, since question ids are stable across languages).

data/v3-meta.json é o sidecar dos metadados estruturais da metodologia v3
(layer, kind, part, era, asOf, predecessor, rebuild, aiLab, livro-razão de
caixas-pretas). Ele é language-neutral: a mesma entrada entra nos dois
currículos. Blocos sem entrada ficam sem nenhum campo v3 — retrocompatível.

Run:  python3 tools/apply_curriculum.py
"""

import hashlib
import json
import pathlib
import random

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Legado removido: vídeos vêm de data/videos.{pt,en}.json (BR em pt, EN em en).
# Manter VIDEO_FIX vazio garante que o script nunca sobrescreva essa fonte.


def seeded_perm(qid: str, salt: str = "") -> list[int]:
    seed = int(hashlib.md5((qid + salt).encode()).hexdigest(), 16)
    rng = random.Random(seed)
    perm = [0, 1, 2, 3]
    rng.shuffle(perm)
    return perm


def balanced(counts: list[int], total: int) -> bool:
    return all(total * 0.14 <= c <= total * 0.4 for c in counts)


# Época compartilhada pt/en ou entre tópicos (exceção documentada do dedup).
SHARED_URLS = {
    "https://www.youtube.com/watch?v=r2SCpzXqmP8",  # ENIAC 1946 (Hagley, domínio público)
}


def apply_requires(curriculum: list, lang: str) -> None:
    """Funde data/requires.json no currículo (§4): requires + buildsOn.

    Valida: máx 3 pré-reqs, todo id existe, buildsOn presente e grafo acíclico.
    """
    deps = json.loads((ROOT / "data" / "requires.json").read_text())
    ids = {t["id"] for area in curriculum for t in area["blocks"]}
    assert set(deps) == ids, f"requires fora de sincronia: {set(deps) ^ ids}"
    for area in curriculum:
        for block in area["blocks"]:
            d = deps[block["id"]]
            req = d.get("requires", [])
            assert len(req) <= 3, f"requires>3 em {block['id']}"
            assert len(set(req)) == len(req), f"requires duplicado em {block['id']}"
            assert block["id"] not in req, f"auto-require em {block['id']}"
            for r in req:
                assert r in ids, f"requires inexistente em {block['id']}: {r}"
            assert d.get("buildsOn", {}).get(lang), f"sem buildsOn.{lang} em {block['id']}"
            depth = d.get("depth", 2)
            assert depth in (1, 2, 3, 4), f"depth inválido em {block['id']}"
            block["requires"] = req
            block["buildsOn"] = d["buildsOn"][lang]
            block["depth"] = depth
    # aciclicidade (Kahn)
    order = [t["id"] for area in curriculum for t in area["blocks"]]
    indeg = {tid: 0 for tid in order}
    outs: dict[str, list[str]] = {tid: [] for tid in order}
    for tid in order:
        for r in deps[tid]["requires"]:
            outs[r].append(tid)
            indeg[tid] += 1
    queue = [tid for tid in order if indeg[tid] == 0]
    seen = 0
    while queue:
        cur = queue.pop()
        seen += 1
        for nxt in outs[cur]:
            indeg[nxt] -= 1
            if indeg[nxt] == 0:
                queue.append(nxt)
    assert seen == len(order), "ciclo em requires!"


def apply_v3_meta(curriculum: list) -> int:
    """Funde data/v3-meta.json no currículo (metodologia v3, docs/metodologia-v3.md).

    Idempotente: todo campo v3 é apagado e reescrito a partir do sidecar, então
    rodar duas vezes gera diff zero e remover uma entrada do sidecar limpa o
    currículo. Chave desconhecida = erro (evita metadado órfão).
    """
    V3_KEYS = (
        "layer", "part", "kind", "era", "asOf", "mathRole", "mathJustInTime",
        "blackBoxesOpened", "blackBoxesPaid",
        "predecessor", "rebuild", "aiLab", "aiEra", "mastery",
    )
    path = ROOT / "data" / "v3-meta.json"
    meta = json.loads(path.read_text()) if path.exists() else {}
    ids = {t["id"] for area in curriculum for t in area["blocks"]}
    unknown = sorted(set(meta) - ids)
    assert not unknown, f"v3-meta para blocos inexistentes: {unknown}"
    n = 0
    for area in curriculum:
        for block in area["blocks"]:
            for key in V3_KEYS:
                block.pop(key, None)
            entry = meta.get(block["id"])
            if entry is None:
                continue
            assert isinstance(entry, dict), f"v3-meta inválido em {block['id']}"
            extra = sorted(set(entry) - set(V3_KEYS))
            assert not extra, f"v3-meta com chave extra em {block['id']}: {extra}"
            for key in V3_KEYS:
                if key in entry:
                    block[key] = entry[key]
            n += 1
    return n


def check_no_duplicate_resources(curriculum: list, lang: str) -> None:
    """Nenhuma URL de vídeo/leitura/livro em 2 blocos (dedup §7).

    Retratos com teto próprio (máx 2 tópicos, teste em curriculum.test.ts) e
    capas únicas (idem) — ver regra anti-repetição no AGENTS.md.
    """
    seen: dict[str, str] = {}
    for area in curriculum:
        for block in area["blocks"]:
            tid = block["id"]
            urls = (
                [(v["url"], "video") for v in block.get("videos", [])]
                + [(r["url"], "reading") for r in block.get("readings", [])]
                + [(b["url"], "book") for b in block.get("books", []) if b.get("url")]
            )
            for url, kind in urls:
                if url in SHARED_URLS:
                    continue
                if url in seen:
                    raise AssertionError(
                        f"URL duplicada ({lang}): {url} em {seen[url]} e {tid} ({kind})"
                    )
                seen[url] = tid


def apply_perm(q: dict, perm: list[int]) -> None:
    q["options"] = [q["options"][i] for i in perm]
    q["correctIndex"] = perm.index(q["correctIndex"])


def main() -> None:
    attempt: int | None = None  # mesmo salt para pt/en (qid estáveis)
    for lang in ("pt", "en"):
        cur_path = ROOT / "data" / f"curriculum.{lang}.json"
        articles = json.loads((ROOT / "data" / f"articles.{lang}.json").read_text())
        quiz_v2 = json.loads((ROOT / "data" / f"quiz-v2.{lang}.json").read_text())
        videos_path = ROOT / "data" / f"videos.{lang}.json"
        videos = json.loads(videos_path.read_text()) if videos_path.exists() else {}
        covers_path = ROOT / "data" / "covers.json"
        covers = json.loads(covers_path.read_text()) if covers_path.exists() else {}
        curriculum = json.loads(cur_path.read_text())

        n_articles = n_rewritten = n_shuffled = n_videos = n_covers = 0
        pending: list[dict] = []
        for area in curriculum:
            for block in area["blocks"]:
                tid = block["id"]
                if tid in videos:
                    assert videos[tid], f"empty videos for {tid} ({lang})"
                    block["videos"] = videos[tid]
                    n_videos += 1
                if tid in covers:
                    c = covers[tid]
                    src = c.get("src", "")
                    assert src.startswith("https://") or src.startswith("/covers/"), f"cover sem src em {tid}"
                    block["cover"] = {
                        "src": c["src"],
                        "alt": c["alt"][lang],
                        "caption": c.get("caption", {}).get(lang, ""),
                        "credit": c.get("credit", ""),
                        "creditUrl": c.get("creditUrl", ""),
                    }
                    if c.get("fit") in ("cover", "contain"):
                        block["cover"]["fit"] = c["fit"]
                    n_covers += 1
                if tid in articles:
                    block["content"] = articles[tid]
                    n_articles += 1
                if tid in quiz_v2:
                    new_quiz = quiz_v2[tid]
                    old_ids = [q["id"] for q in block["quiz"]]
                    new_ids = [q["id"] for q in new_quiz]
                    removed = set(old_ids) - set(new_ids)
                    assert not removed, f"qid removido em {tid} ({lang}): {removed}"
                    assert len(new_ids) == len(set(new_ids)), f"qid duplicado em {tid} ({lang})"
                    for q in new_quiz:
                        kind = q.get("kind", "multiple")
                        assert kind in ("multiple", "ordering", "match", "visual", "editing"), f"qtype inválido em {tid}/{q.get('id')}"
                        assert q.get("explanation"), f"sem explanation em {tid}/{q.get('id')}"
                        if kind == "ordering":
                            assert len(q.get("items", [])) >= 2, f"ordering sem items em {tid}/{q.get('id')}"
                        if kind == "match":
                            pairs = q.get("pairs", [])
                            assert len(pairs) >= 2, f"match sem pairs em {tid}/{q.get('id')}"
                            assert len({p["id"] for p in pairs}) == len(pairs), f"pair id duplicado em {tid}/{q.get('id')}"
                        if kind in ("multiple", "visual", "editing"):
                            assert len(q.get("options", [])) == 4, f"options!=4 em {tid}/{q.get('id')}"
                            assert q.get("correctIndex") in (0, 1, 2, 3), f"correctIndex inválido em {tid}/{q.get('id')}"
                    block["quiz"] = new_quiz
                    block.pop("quizShuffled", None)
                    n_rewritten += 1
                elif not block.get("quizShuffled"):
                    pending.extend(block["quiz"])
                    block["quizShuffled"] = True

        if pending and attempt is None:
            # encontra o salt que equilibra a distribuição total
            fixed = [0, 0, 0, 0]
            total = 0
            for area in curriculum:
                for block in area["blocks"]:
                    if block["id"] in quiz_v2:
                        for q in block["quiz"]:
                            # ordering/match não têm correctIndex (regra do quiz v3):
                            # só quem tem posição de gabarito entra no balanço.
                            if "correctIndex" in q:
                                fixed[q["correctIndex"]] += 1
                                total += 1
            total += len(pending)
            attempt = 0
            while attempt < 500:
                sim = fixed.copy()
                for q in pending:
                    sim[seeded_perm(q["id"], f"#{attempt}").index(q["correctIndex"])] += 1
                if balanced(sim, total):
                    break
                attempt += 1
            assert attempt < 500, "no balanced shuffle found"
        if pending:
            assert attempt is not None
            for q in pending:
                apply_perm(q, seeded_perm(q["id"], f"#{attempt}"))
                n_shuffled += 1

        n_v3 = apply_v3_meta(curriculum)
        apply_requires(curriculum, lang)
        check_no_duplicate_resources(curriculum, lang)
        cur_path.write_text(
            json.dumps(curriculum, indent=2, ensure_ascii=False) + "\n"
        )

        dist = [0, 0, 0, 0]
        for area in curriculum:
            for block in area["blocks"]:
                for q in block["quiz"]:
                    if "correctIndex" in q:
                        dist[q["correctIndex"]] += 1
        print(f"[{lang}] articles={n_articles} rewritten={n_rewritten} "
              f"shuffled={n_shuffled} videos={n_videos} covers={n_covers} v3={n_v3} "
              f"correctIndex dist={dist}")


if __name__ == "__main__":
    main()
