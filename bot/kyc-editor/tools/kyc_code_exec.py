#!/usr/bin/env python3
"""Executa os blocos de codigo Python dos verbetes em subprocesso isolado.

Uso:
    python3 bot/kyc-editor/tools/kyc_code_exec.py --all
    python3 bot/kyc-editor/tools/kyc_code_exec.py kyc_c0_sync grafos-avancados

O gate so executa o que e script autocontido: blocos que parseiam, nao pedem
stdin/rede/arquivo, nao importam biblioteca de terceiros e nao dependem de nomes
definidos em outro bloco (fragmento conceitual). Todo o resto vira "ignorado"
com motivo, e o resumo lista os ids ignorados para ninguem achar que passaram.

Falha (exit 1) quando um bloco Python:
  - nao parseia (erro de sintaxe);
  - estoura o timeout de 3 s;
  - sai com codigo != 0 (NameError de traducao pela metade, TypeError, etc.).
"""
from __future__ import annotations

import argparse
import ast
import builtins
import json
import re
import subprocess
import sys
import tempfile
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parents[3]
DATA = ROOT / "data"
LANGS = ("pt", "en")
TIMEOUT = 3
STDLIB = set(sys.stdlib_module_names)
CONCURRENCY = {"multiprocessing", "threading", "asyncio", "concurrent", "signal"}
NETWORK = {"socket", "requests", "urllib", "http", "ftplib", "smtplib", "websockets", "paramiko"}
SAFE_GLOBALS = {"__name__", "__file__", "__doc__", "__package__", "__spec__", "__builtins__"}
SHELL_START = re.compile(
    r"^\s*(\$|>>>|python3?\b|pip\b|npm\b|node\b|bash\b|sh\b|curl\b|wget\b|git\b|"
    r"docker\b|sqlite3\b|psql\b|gcc\b|clang\b|make\b|openssl\b|ssh\b|ls\b|cat\b|grep\b|sed\b|awk\b|"
    r"chmod\b|sudo\b|apt\b|brew\b)",
    re.MULTILINE,
)
HEREDOC = re.compile(r"<<-?\s*['\"]?[A-Z_]+['\"]?")
EXPECTED_ERROR = re.compile(
    r"#.*\b(AssertionError|ValueError|TypeError|KeyError|IndexError|ZeroDivisionError|"
    r"AttributeError|NameError|RuntimeError|raises|expected (error|exception)|erro esperado)\b",
    re.IGNORECASE,
)
SAIDA_COMMENT = re.compile(r"^\s*#\s*(?:sa[íi]da|output)\s*[:=]\s*(.+)$", re.IGNORECASE | re.MULTILINE)
NONDETERMINISTIC_HINT = re.compile(
    r"(variam|varies|random|aleat[oó]ri|semente|seed|approx|~|≈)",
    re.IGNORECASE,
)


def collect_bindings(node: ast.AST, out: set[str], descend_functions: bool = False) -> None:
    """Nomes ligados em um escopo, sem entrar no corpo de funcoes/classes aninhadas."""
    if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.ClassDef)):
        out.add(node.name)
        return
    if isinstance(node, (ast.Import, ast.ImportFrom)):
        for alias in node.names:
            out.add((alias.asname or alias.name).split(".")[0])
        return
    if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Store):
        out.add(node.id)
    for child in ast.iter_child_nodes(node):
        collect_bindings(child, out, descend_functions)


def function_locals(node: ast.AST) -> set[str]:
    """Locais de uma funcao/lambda: parametros e nomes armazenados no corpo."""
    names: set[str] = set()
    args = node.args
    for arg in list(args.posonlyargs) + list(args.args) + list(args.kwonlyargs):
        names.add(arg.arg)
    if args.vararg:
        names.add(args.vararg.arg)
    if args.kwarg:
        names.add(args.kwarg.arg)
    body = node.body if isinstance(node.body, list) else [node.body]
    for stmt in body:
        collect_bindings(stmt, names)
        for child in ast.walk(stmt):
            if isinstance(child, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)):
                for arg in list(child.args.posonlyargs) + list(child.args.args) + list(child.args.kwonlyargs):
                    names.add(arg.arg)
                if child.args.vararg:
                    names.add(child.args.vararg.arg)
                if child.args.kwarg:
                    names.add(child.args.kwarg.arg)
            if isinstance(child, ast.comprehension):
                for sub in ast.walk(child.target):
                    if isinstance(sub, ast.Name):
                        names.add(sub.id)
    return names


def unresolved_names(tree: ast.Module) -> list[str]:
    globals_bound: set[str] = set()
    for stmt in tree.body:
        collect_bindings(stmt, globals_bound)

    def walk(node: ast.AST, scopes: list[set[str]], missing: set[str]) -> None:
        if isinstance(node, (ast.FunctionDef, ast.AsyncFunctionDef, ast.Lambda)):
            walk_children(node, scopes + [function_locals(node)], missing)
            return
        if isinstance(node, ast.Name) and isinstance(node.ctx, ast.Load):
            name = node.id
            known = name in builtins.__dict__ or name in SAFE_GLOBALS or name in globals_bound
            if not known and not any(name in scope for scope in scopes):
                missing.add(name)
        for child in ast.iter_child_nodes(node):
            walk(child, scopes, missing)

    def walk_children(fn: ast.AST, scopes: list[set[str]], missing: set[str]) -> None:
        for field in ("args", "decorator_list", "returns"):
            value = getattr(fn, field, None)
            if value is None:
                continue
            nodes = value if isinstance(value, list) else [value]
            for item in nodes:
                walk(item, scopes, missing)
        body = fn.body if isinstance(fn.body, list) else [fn.body]
        for stmt in body:
            walk(stmt, scopes, missing)

    missing: set[str] = set()
    walk(tree, [], missing)
    return sorted(missing)


def imported_modules(tree: ast.Module) -> set[str]:
    modules: set[str] = set()
    for node in ast.walk(tree):
        if isinstance(node, ast.Import):
            modules.update(alias.name.split(".")[0] for alias in node.names)
        elif isinstance(node, ast.ImportFrom) and node.module and node.level == 0:
            modules.add(node.module.split(".")[0])
    return modules


def skip_reason(code: str, tree: ast.Module | None) -> str | None:
    if SHELL_START.search(code) or HEREDOC.search(code):
        return "transcript/shell"
    if "input(" in code:
        return "stdin"
    if re.search(r"\bopen\s*\(", code) or re.search(r"\.(write_text|write_bytes)\s*\(", code):
        return "file-io"
    if re.search(r"\b(while\s+True)\b", code):
        return "unbounded"
    if EXPECTED_ERROR.search(code):
        return "expected-exception"
    if tree is not None:
        modules = imported_modules(tree)
        if modules & NETWORK:
            return "network"
        if modules & CONCURRENCY:
            return "concurrency"
        third_party = modules - STDLIB
        if third_party:
            return "non-stdlib:" + ",".join(sorted(third_party))
        missing = unresolved_names(tree)
        if missing:
            return "fragment:" + ",".join(missing[:3])
    return None


def run_block(code: str) -> tuple[int, str, str]:
    with tempfile.TemporaryDirectory(prefix="kyc-exec-") as cwd:
        env = {"PATH": "/usr/bin:/bin", "PYTHONIOENCODING": "utf-8",
               "PYTHONHASHSEED": "0", "LANG": "C.UTF-8"}
        try:
            done = subprocess.run([sys.executable, "-c", code], capture_output=True,
                                  text=True, timeout=TIMEOUT, cwd=cwd, env=env)
        except subprocess.TimeoutExpired:
            return 124, f"timeout de {TIMEOUT}s", ""
        last = ""
        if done.returncode != 0 and done.stderr:
            last = done.stderr.strip().splitlines()[-1][:200]
        return done.returncode, last, done.stdout


def check_saida_comment(code: str, stdout: str) -> str | None:
    """Confere comentarios '# saida: ...' / '# output: ...' contra o stdout real."""
    m = SAIDA_COMMENT.search(code)
    if not m:
        return None
    expected_raw = m.group(1).strip()
    if NONDETERMINISTIC_HINT.search(expected_raw) or "..." in expected_raw or "…" in expected_raw:
        return None
    if re.search(r"\bimport\s+random\b", code) and "seed(" not in code:
        return None
    actual = " ".join(stdout.strip().split())
    if not actual or expected_raw in actual:
        return None
    nums_exp = re.findall(r"-?\d+(?:\.\d+)?", expected_raw)
    if nums_exp:
        if all(n in actual for n in nums_exp):
            return None
        return f"esperado {expected_raw!r} != real {actual[:120]!r}"
    # Sem numeros: se for resumo com '/' (ex.: 'a True / b False'), checa booleanos na ordem
    if " / " in expected_raw:
        bools_exp = re.findall(r"\b(True|False)\b", expected_raw)
        bools_act = re.findall(r"\b(True|False)\b", actual)
        if bools_exp and bools_exp == bools_act:
            return None
    return f"esperado {expected_raw!r} != real {actual[:120]!r}"


def main(argv=None) -> int:
    parser = argparse.ArgumentParser(description="Executa os blocos de codigo Python dos verbetes.")
    parser.add_argument("blocks", nargs="*", metavar="block_id", help="ids de bloco (sem --all)")
    parser.add_argument("--all", action="store_true", help="varre o corpus inteiro")
    parser.add_argument("--list-skipped", action="store_true", help="lista os ids ignorados")
    args = parser.parse_args(argv)
    if args.all and args.blocks:
        parser.error("use --all OU uma lista de block_id, nao os dois")
    if not args.all and not args.blocks:
        parser.error("informe --all ou pelo menos um block_id")

    known = set()
    jobs = []
    for lang in LANGS:
        with (DATA / f"articles.{lang}.json").open() as handle:
            corpus = json.load(handle)
        known.update(corpus)
        if not args.all and not (set(corpus) & set(args.blocks)):
            continue
        for block_id, blocks in corpus.items():
            if not args.all and block_id not in args.blocks:
                continue
            for index, block in enumerate(blocks):
                if block.get("type") != "code":
                    continue
                jobs.append((lang, block_id, index, block))

    if not args.all:
        unknown = sorted(set(args.blocks) - known)
        if unknown:
            print(f"bloco(s) desconhecido(s): {', '.join(unknown)}", file=sys.stderr)
            raise SystemExit(2)

    total = len(jobs)
    python_jobs = [job for job in jobs if job[3].get("language") == "python"]
    skipped: list[tuple[str, str, int, str]] = []
    failures: list[tuple[str, str, int, str, str]] = []
    runnable = []
    for lang, block_id, index, block in python_jobs:
        code = block.get("code", "")
        reason = skip_reason(code, None)  # checagens textuais nao precisam parsear
        if reason:
            skipped.append((lang, block_id, index, reason))
            continue
        try:
            tree = ast.parse(code)
        except SyntaxError as error:
            failures.append((lang, block_id, index, "sintaxe", f"{error.msg} (linha {error.lineno})"))
            continue
        reason = skip_reason(code, tree)
        if reason:
            skipped.append((lang, block_id, index, reason))
        else:
            runnable.append((lang, block_id, index, code))

    with ThreadPoolExecutor(max_workers=8) as pool:
        results = list(pool.map(lambda job: run_block(job[3]), runnable))
    ok = 0
    for (lang, block_id, index, code), (code_rc, detail, stdout) in zip(runnable, results):
        if code_rc != 0:
            failures.append((lang, block_id, index, "runtime" if code_rc != 124 else "timeout", detail))
        else:
            saida_err = check_saida_comment(code, stdout)
            if saida_err:
                failures.append((lang, block_id, index, "saida-mismatch", saida_err))
            else:
                ok += 1

    reasons: dict[str, int] = {}
    for _, _, _, reason in skipped:
        key = reason.split(":")[0]
        reasons[key] = reasons.get(key, 0) + 1

    print(f"blocos varridos: {total} | codigo python: {len(python_jobs)} | "
          f"executados OK: {ok} | ignorados: {len(skipped)} | falhas: {len(failures)}")
    if reasons:
        print("ignorados por motivo: " + ", ".join(f"{key}={count}" for key, count in sorted(reasons.items())))
    if skipped and args.list_skipped:
        print("ignorados (ids): " + ", ".join(
            f"{lang}/{block_id}[{index}]" for lang, block_id, index, _ in skipped))
    if failures:
        for lang, block_id, index, kind, detail in failures:
            print(f"  FALHA {kind} {lang}/{block_id}[{index}]: {detail}")
        print(f"VERMELHO: {len(failures)} bloco(s) python quebrado(s)")
        return 1
    print("OK: todo bloco Python autocontido executou sem erro")
    return 0


if __name__ == "__main__":
    raise SystemExit(main())
