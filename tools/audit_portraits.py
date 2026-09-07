"""Auditoria offline de retratos (figures): o sobrenome da pessoa deve
constar no nome do arquivo — pega troca de arquivo e homônimos óbvios
(caso real: File:John McCarthy.jpg era o jogador de hóquei, não o
cientista; verificado ainda via descrições da API em 111/111).

Uso: python3 tools/audit_portraits.py  (exit 1 se houver suspeito)
"""

import json
import pathlib
import re
import unicodedata

ROOT = pathlib.Path(__file__).resolve().parent.parent

# Arquivos legítimos cujo nome não traz o sobrenome.
ALLOW = {
    "960px-Guido-portrait-2014-drc.jpg",  # Guido van Rossum
}


def norm(s: str) -> str:
    s = unicodedata.normalize("NFD", s).encode("ascii", "ignore").decode()
    return re.sub(r"[^a-z]", "", s.lower())


def main() -> None:
    cur = json.loads((ROOT / "data" / "curriculum.pt.json").read_text())
    bad: list[str] = []
    n = 0
    for a in cur:
        for t in a["topics"]:
            for b in (t.get("content") or []):
                if b.get("type") != "figures":
                    continue
                for it in b["items"]:
                    src = it.get("src") or ""
                    if not src:
                        continue
                    n += 1
                    name = re.sub(r"\[([^\]]+)\]\([^)]+\)", r"\1", it["name"])
                    surnames = []
                    for part in re.split(r",| e | and | & ", name):
                        ws = [
                            x
                            for x in re.findall(r"[A-Za-zÀ-ú]+", part)
                            if len(x) > 2 and x.lower() not in ("von", "van", "de", "da", "dos", "das", "sir")
                        ]
                        if ws:
                            surnames.append(norm(ws[-1]))
                    fn = src.split("/")[-1].split("960px-")[-1]
                    if fn in ALLOW:
                        continue
                    if not any(s and s in norm(fn) for s in surnames):
                        bad.append(f"{t['id']}: {name[:40]} <- {fn[:70]}")
    print(f"retratos={n} suspeitos={len(bad)}")
    for b in bad:
        print("  FLAG", b)
    raise SystemExit(1 if bad else 0)


if __name__ == "__main__":
    main()
