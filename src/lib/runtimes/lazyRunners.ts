/**
 * lazyRunners — carregamento sob demanda dos runtimes "de verdade".
 *
 * Regra do projeto: **runtime só carrega no bloco que precisa dele**. Por isso
 * nada aqui importa peso no topo do módulo:
 *
 * - `pyodide` vem do CDN oficial (jsDelivr) no clique de "Executar" e, se a
 *   rede falhar, devolve mensagem amigável em vez de quebrar a página;
 * - `c-wasm` não compila no navegador de forma honesta neste projeto: devolve
 *   o comando local (`gcc`) e marca os testes como manuais;
 * - `sql` roda num motor mínimo em memória (CREATE/INSERT/SELECT/WHERE/ORDER),
 *   determinístico e local — dá para reconstruir índice sem servidor.
 *
 * Nenhum desses caminhos roda na pré-renderização: sem `window`, eles voltam
 * com a mensagem "roda no navegador" e o build estático segue verde.
 */
import { browser } from '$app/environment';
import type { RebuildTest } from '../types';
import { matchesExpected } from './jsRunner';
import { manualResults, truncate, type RuntimeRun, type RuntimeTestResult } from './types';

/* ------------------------------------------------------------------ *
 * Python (Pyodide via CDN)
 * ------------------------------------------------------------------ */

export const PYODIDE_VERSION = '0.26.4';
export const PYODIDE_CDN = `https://cdn.jsdelivr.net/pyodide/v${PYODIDE_VERSION}/full/pyodide.mjs`;

export interface PyodideLike {
  runPython: (code: string) => unknown;
  runPythonAsync?: (code: string) => Promise<unknown>;
  loadPackagesFromImports?: (code: string) => Promise<void>;
}

export const OFFLINE_PT =
  'Não consegui baixar o Python do CDN. Sem internet não dá para rodar aqui: leia o código, preveja a saída e conecte quando a rede voltar.';
export const OFFLINE_EN =
  'Could not download Python from the CDN. Without a network you cannot run it here: read the code, predict the output and come back online.';

let pyodidePromise: Promise<{ ok: true; pyodide: PyodideLike } | { ok: false; error: string }> | null = null;

/** Carrega o Pyodide uma única vez por sessão (promise memoizada). */
export function loadPyodide(
  locale: 'pt' | 'en' = 'pt'
): Promise<{ ok: true; pyodide: PyodideLike } | { ok: false; error: string }> {
  if (!browser) return Promise.resolve({ ok: false, error: locale === 'pt' ? OFFLINE_PT : OFFLINE_EN });
  if (pyodidePromise) return pyodidePromise;

  pyodidePromise = (async () => {
    try {
      // @vite-ignore: URL externa em runtime, fora do bundle (static adapter).
      const mod: unknown = await import(/* @vite-ignore */ PYODIDE_CDN);
      const loader = (mod as { loadPyodide?: (opts?: Record<string, unknown>) => Promise<PyodideLike> }).loadPyodide;
      if (typeof loader !== 'function') throw new Error('pyodide: loadPyodide ausente no módulo');
      const pyodide = await loader({ indexURL: PYODIDE_CDN.replace(/pyodide\.mjs$/, '') });
      return { ok: true as const, pyodide };
    } catch (error) {
      pyodidePromise = null;
      const detail = error instanceof Error ? error.message : String(error);
      return { ok: false as const, error: `${locale === 'pt' ? OFFLINE_PT : OFFLINE_EN} (${detail})` };
    }
  })();

  return pyodidePromise;
}

/** Só para testes: esquece o cache de carregamento. */
export function resetPyodideCache(): void {
  pyodidePromise = null;
}

const PY_SETUP = `import sys, io, ast
__kyc_out = io.StringIO()
__kyc_old = sys.stdout
sys.stdout = __kyc_out
__kyc_ns = {}
def __kyc_exec(src):
    exec(compile(src, '<codigo>', 'exec'), __kyc_ns)
def __kyc_eval(src):
    tree = ast.parse(src, mode='exec')
    if tree.body and isinstance(tree.body[-1], ast.Expr):
        head = ast.Module(body=tree.body[:-1], type_ignores=[])
        if head.body:
            exec(compile(head, '<teste>', 'exec'), __kyc_ns)
        return eval(compile(ast.Expression(tree.body[-1].value), '<teste>', 'eval'), __kyc_ns)
    exec(compile(tree, '<teste>', 'exec'), __kyc_ns)
    return None`;

const PY_TEARDOWN = `sys.stdout = __kyc_old
__kyc_printed = __kyc_out.getvalue()`;

const PY_RESULT = `str(__kyc_result) if '__kyc_result' in globals() else ''`;

/** Roda Python no navegador e confere os testes (só funciona online). */
export async function runPython(
  code: string,
  tests: readonly RebuildTest[] = [],
  locale: 'pt' | 'en' = 'pt'
): Promise<RuntimeRun> {
  if (!browser) {
    return {
      ok: false,
      logs: [],
      error: locale === 'pt' ? 'Python roda no navegador; na pré-renderização não há execução.' : 'Python runs in the browser; there is no execution during pre-render.',
      tests: manualResults(tests, locale === 'pt' ? 'rode no navegador' : 'run in the browser')
    };
  }

  const loaded = await loadPyodide(locale);
  if (!loaded.ok) {
    return { ok: false, logs: [], error: loaded.error, tests: manualResults(tests, loaded.error) };
  }

  const pyodide = loaded.pyodide;
  const logs: string[] = [];
  const results: RuntimeTestResult[] = [];

  try {
    pyodide.runPython(PY_SETUP);
    const execStmt = `__kyc_exec(${JSON.stringify(code)})`;
    await (pyodide.runPythonAsync ? pyodide.runPythonAsync(execStmt) : pyodide.runPython(execStmt));
  } catch (error) {
    return {
      ok: false,
      logs,
      error: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
      tests: tests.map((test) => ({ name: test.name, status: 'error' as const, expected: test.expected, actual: '—', note: 'a execução parou antes dos testes' }))
    };
  } finally {
    try {
      pyodide.runPython(PY_TEARDOWN);
      const printed = String(pyodide.runPython('__kyc_printed') ?? '');
      if (printed.trim()) logs.push(printed.trimEnd());
    } catch {
      // sem stdout capturado: segue
    }
  }

  for (const test of tests) {
    const expr = (test.input ?? '').trim();
    if (!expr) {
      results.push({ name: test.name, status: 'manual', expected: test.expected, actual: '—', note: 'sem expressão executável' });
      continue;
    }
    try {
      // Roda como Python de verdade: `x = 3; 2 * x` (comando + expressão) devolve 6.
      pyodide.runPython(`__kyc_result = __kyc_eval(${JSON.stringify(expr)})`);
      const actual = String(pyodide.runPython(PY_RESULT) ?? '');
      const verdict = matchesExpected(actual, test.expected);
      results.push({
        name: test.name,
        status: verdict === null ? 'manual' : verdict ? 'pass' : 'fail',
        expected: test.expected,
        actual: truncate(actual, 120),
        ...(verdict === null ? { note: 'expectativa em prosa: confira no console' } : {})
      });
    } catch (error) {
      // Traceback inteiro não cabe na tabela: fica a última linha (o erro).
      const full = error instanceof Error ? error.message : String(error);
      const short = full.split('\n').map((line) => line.trim()).filter(Boolean).pop() ?? full;
      // Expectativa em prosa + entrada inválida: é o teste que pede erro, não falha.
      const prose = matchesExpected('', test.expected) === null;
      results.push({
        name: test.name,
        status: prose ? 'manual' : 'error',
        expected: test.expected,
        actual: truncate(short, 140),
        ...(prose ? { note: 'expectativa em prosa: confira no console' } : {})
      });
    }
  }

  return { ok: results.every((result) => result.status !== 'fail' && result.status !== 'error'), logs, error: null, tests: results };
}

/* ------------------------------------------------------------------ *
 * C (sem compilador no navegador — dica local honesta)
 * ------------------------------------------------------------------ */

export const C_HINT_PT =
  'Compilar C no navegador exigiria baixar um toolchain de ~10 MB. Faça a reconstrução no seu terminal: salve o código como `brinquedo.c` e rode o comando abaixo.';
export const C_HINT_EN =
  'Compiling C in the browser would need a ~10 MB toolchain. Do the rebuild in your terminal: save the code as `brinquedo.c` and run the command below.';

/** Comando local sugerido para provar a reconstrução em C. */
export function cLocalCommand(file = 'brinquedo.c'): string {
  return `gcc -Wall -Wextra -std=c11 ${file} -o brinquedo && ./brinquedo`;
}

export function runCLocal(code: string, tests: readonly RebuildTest[] = [], locale: 'pt' | 'en' = 'pt'): RuntimeRun {
  const hint = locale === 'pt' ? C_HINT_PT : C_HINT_EN;
  const logs = code.trim() ? [cLocalCommand()] : [];
  return { ok: false, logs, error: hint, tests: manualResults(tests, locale === 'pt' ? 'teste no terminal' : 'test in the terminal') };
}

/* ------------------------------------------------------------------ *
 * SQL (motor determinístico local em sqlRunner.ts)
 * ------------------------------------------------------------------ */

export {
  runSql,
  runSqlTests,
  parseSqlValue,
  type SqlValue,
  type SqlIndex,
  type SqlResult
} from './sqlRunner';
