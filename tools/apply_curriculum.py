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


def seeded_perm(qid: str) -> list[int]:
    seed = int(hashlib.md5(qid.encode()).hexdigest(), 16)
    rng = random.Random(seed)
    perm = [0, 1, 2, 3]
    rng.shuffle(perm)
    return perm


def main() -> None:
    for lang in ("pt", "en"):
        cur_path = ROOT / "data" / f"curriculum.{lang}.json"
        articles = json.loads((ROOT / "data" / f"articles.{lang}.json").read_text())
        quiz_v2 = json.loads((ROOT / "data" / f"quiz-v2.{lang}.json").read_text())
        curriculum = json.loads(cur_path.read_text())

        n_articles = n_rewritten = n_shuffled = 0
        for area in curriculum:
            for topic in area["topics"]:
                tid = topic["id"]
                if tid in articles:
                    topic["content"] = articles[tid]
                    n_articles += 1
                if tid in quiz_v2:
                    new_quiz = quiz_v2[tid]
                    old_ids = [q["id"] for q in topic["quiz"]]
                    new_ids = [q["id"] for q in new_quiz]
                    assert old_ids == new_ids, f"qid mismatch in {tid} ({lang})"
                    topic["quiz"] = new_quiz
                    n_rewritten += 1
                else:
                    for q in topic["quiz"]:
                        perm = seeded_perm(q["id"])
                        q["options"] = [q["options"][i] for i in perm]
                        q["correctIndex"] = perm.index(q["correctIndex"])
                        n_shuffled += 1
                if tid in VIDEO_FIX:
                    fix = VIDEO_FIX[tid]
                    topic["videos"][0] = {
                        "title": fix["title"][lang],
                        "url": fix["url"],
                        "meta": fix["meta"][lang],
                    }

        cur_path.write_text(
            json.dumps(curriculum, indent=2, ensure_ascii=False) + "\n"
        )

        dist = [0, 0, 0, 0]
        for area in curriculum:
            for topic in area["topics"]:
                for q in topic["quiz"]:
                    dist[q["correctIndex"]] += 1
        print(f"[{lang}] articles={n_articles} rewritten={n_rewritten} "
              f"shuffled={n_shuffled} correctIndex dist={dist}")


if __name__ == "__main__":
    main()
