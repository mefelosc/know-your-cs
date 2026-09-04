"""Curriculum maintenance (one-shot, re-runnable).

Merges data/articles.{pt,en}.json + data/quiz-v2.{pt,en}.json into
data/curriculum.{pt,en}.json, fixes known video URLs, and seeded-shuffles
the options of every quiz NOT covered by quiz-v2 (same permutation in
pt/en, since question ids are stable across languages).

Run:  python3 tools/apply_curriculum.py
"""

import hashlib
import json
import pathlib
import random

ROOT = pathlib.Path(__file__).resolve().parent.parent

VIDEO_FIX = {
    "historia-da-computacao": {
        "url": "https://www.youtube.com/watch?v=O5nskjZ_GoI",
        "title": {
            "pt": "Early Computing: Crash Course Computer Science #1",
            "en": "Early Computing: Crash Course Computer Science #1",
        },
        "meta": {"pt": "YouTube · ~11 min", "en": "YouTube · ~11 min"},
    },
    "hardware-software": {
        "url": "https://www.youtube.com/watch?v=FZGugFqdr60",
        "title": {
            "pt": "The Central Processing Unit (CPU): Crash Course Computer Science #7",
            "en": "The Central Processing Unit (CPU): Crash Course Computer Science #7",
        },
        "meta": {"pt": "YouTube · ~12 min", "en": "YouTube · ~12 min"},
    },
}


def seeded_perm(qid: str, salt: str = "") -> list[int]:
    seed = int(hashlib.md5((qid + salt).encode()).hexdigest(), 16)
    rng = random.Random(seed)
    perm = [0, 1, 2, 3]
    rng.shuffle(perm)
    return perm


def balanced(counts: list[int], total: int) -> bool:
    return all(total * 0.14 <= c <= total * 0.4 for c in counts)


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
        curriculum = json.loads(cur_path.read_text())

        n_articles = n_rewritten = n_shuffled = n_videos = 0
        pending: list[dict] = []
        for area in curriculum:
            for topic in area["topics"]:
                tid = topic["id"]
                if tid in videos:
                    assert videos[tid], f"empty videos for {tid} ({lang})"
                    topic["videos"] = videos[tid]
                    n_videos += 1
                if tid in articles:
                    topic["content"] = articles[tid]
                    n_articles += 1
                if tid in quiz_v2:
                    new_quiz = quiz_v2[tid]
                    old_ids = [q["id"] for q in topic["quiz"]]
                    new_ids = [q["id"] for q in new_quiz]
                    assert old_ids == new_ids, f"qid mismatch in {tid} ({lang})"
                    topic["quiz"] = new_quiz
                    topic.pop("quizShuffled", None)
                    n_rewritten += 1
                elif not topic.get("quizShuffled"):
                    pending.extend(topic["quiz"])
                    topic["quizShuffled"] = True
                if tid in VIDEO_FIX:
                    fix = VIDEO_FIX[tid]
                    topic["videos"][0] = {
                        "title": fix["title"][lang],
                        "url": fix["url"],
                        "meta": fix["meta"][lang],
                    }

        if pending and attempt is None:
            # encontra o salt que equilibra a distribuição total
            fixed = [0, 0, 0, 0]
            total = 0
            for area in curriculum:
                for topic in area["topics"]:
                    if topic["id"] in quiz_v2:
                        for q in topic["quiz"]:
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

        cur_path.write_text(
            json.dumps(curriculum, indent=2, ensure_ascii=False) + "\n"
        )

        dist = [0, 0, 0, 0]
        for area in curriculum:
            for topic in area["topics"]:
                for q in topic["quiz"]:
                    dist[q["correctIndex"]] += 1
        print(f"[{lang}] articles={n_articles} rewritten={n_rewritten} "
              f"shuffled={n_shuffled} videos={n_videos} correctIndex dist={dist}")


if __name__ == "__main__":
    main()
