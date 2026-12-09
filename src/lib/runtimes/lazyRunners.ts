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
def __kyc_eval(src):
    tree = ast.parse(src, mode='exec')
    if tree.body and isinstance(tree.body[-1], ast.Expr):
        head = ast.Module(body=tree.body[:-1], type_ignores=[])
        if head.body:
            exec(compile(head, '<teste>', 'exec'), globals())
        return eval(compile(ast.Expression(tree.body[-1].value), '<teste>', 'eval'), globals())
    exec(compile(tree, '<teste>', 'exec'), globals())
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
    await (pyodide.runPythonAsync ? pyodide.runPythonAsync(code) : pyodide.runPython(code));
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
 * SQL (motor mínimo em memória: CREATE / INSERT / SELECT / WHERE / ORDER BY)
 * ------------------------------------------------------------------ */

export type SqlValue = string | number | null;

export interface SqlResult {
  ok: boolean;
  error: string | null;
  logs: string[];
  /** Esquema das tabelas criadas nesta execução. */
  schema: Record<string, string[]>;
  /** Cabeçalho + linhas do último SELECT. */
  headers: string[];
  rows: SqlValue[][];
}

function splitStatements(sql: string): string[] {
  const out: string[] = [];
  let current = '';
  let quote: string | null = null;
  for (const ch of sql) {
    if (quote) {
      current += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === ';') {
      if (current.trim()) out.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

function parseSqlValue(token: string): SqlValue {
  const raw = token.trim();
  if (!raw || /^null$/i.test(raw)) return null;
  if (/^'.*'$/.test(raw) || /^".*"$/.test(raw)) return raw.slice(1, -1).replace(/''/g, "'");
  const num = Number(raw);
  return Number.isNaN(num) ? raw : num;
}

function splitTopLevel(text: string): string[] {
  const out: string[] = [];
  let depth = 0;
  let current = '';
  let quote: string | null = null;
  for (const ch of text) {
    if (quote) {
      current += ch;
      if (ch === quote) quote = null;
      continue;
    }
    if (ch === "'" || ch === '"') {
      quote = ch;
      current += ch;
      continue;
    }
    if (ch === '(') depth += 1;
    if (ch === ')') depth -= 1;
    if (ch === ',' && depth === 0) {
      out.push(current.trim());
      current = '';
      continue;
    }
    current += ch;
  }
  if (current.trim()) out.push(current.trim());
  return out;
}

/**
 * Executa um roteiro SQL didático. Cada chamada começa com o banco vazio, então
 * o resultado é determinístico (sem estado escondido entre cliques).
 */
export function runSql(sql: string): SqlResult {
  const schema: Record<string, string[]> = {};
  const data: Record<string, SqlValue[][]> = {};
  let headers: string[] = [];
  let rows: SqlValue[][] = [];
  const logs: string[] = [];

  const fail = (message: string): SqlResult => ({ ok: false, error: message, logs, schema, headers, rows });

  for (const statement of splitStatements(sql ?? '')) {
    const create = /^create\s+table\s+(\w+)\s*\(([\s\S]+)\)$/i.exec(statement);
    if (create) {
      const table = create[1].toLowerCase();
      const columns = splitTopLevel(create[2]).map((col) => col.trim().split(/\s+/)[0].toLowerCase());
      if (!columns.length) return fail(`CREATE TABLE ${table}: nenhuma coluna`);
      schema[table] = columns;
      data[table] = [];
      logs.push(`CREATE TABLE ${table} (${columns.join(', ')})`);
      continue;
    }

    const insert = /^insert\s+into\s+(\w+)\s*(?:\(([^)]*)\))?\s*values\s*\(([\s\S]+)\)$/i.exec(statement);
    if (insert) {
      const table = insert[1].toLowerCase();
      if (!schema[table]) return fail(`INSERT: tabela "${table}" não existe`);
      const columns = insert[2]
        ? splitTopLevel(insert[2]).map((col) => col.trim().toLowerCase())
        : schema[table];
      for (const column of columns) {
        if (!schema[table].includes(column)) return fail(`INSERT: coluna "${column}" não existe em ${table}`);
      }
      const values = splitTopLevel(insert[3]).map(parseSqlValue);
      if (values.length !== columns.length) {
        return fail(`INSERT em ${table}: ${values.length} valores para ${columns.length} colunas`);
      }
      const row = schema[table].map(() => null as SqlValue);
      columns.forEach((column, index) => {
        row[schema[table].indexOf(column)] = values[index];
      });
      data[table].push(row);
      logs.push(`INSERT ${table}: ${values.map((v) => (v === null ? 'NULL' : String(v))).join(', ')}`);
      continue;
    }

    const select = /^select\s+([\s\S]+?)\s+from\s+(\w+)([\s\S]*)$/i.exec(statement);
    if (select) {
      const table = select[2].toLowerCase();
      if (!schema[table]) return fail(`SELECT: tabela "${table}" não existe`);
      const columnsRaw = select[1].trim();
      const columns =
        columnsRaw === '*' ? [...schema[table]] : columnsRaw.split(',').map((col) => col.trim().toLowerCase());
      for (const column of columns) {
        if (!schema[table].includes(column)) return fail(`SELECT: coluna "${column}" não existe em ${table}`);
      }
      let result = [...data[table]];

      const where = /where\s+(\w+)\s*=\s*([\s\S]+?)(?:\s+order\s+by\s+[\s\S]+)?$/i.exec(select[3]);
      if (where) {
        const column = where[1].toLowerCase();
        if (!schema[table].includes(column)) return fail(`WHERE: coluna "${column}" não existe em ${table}`);
        const wanted = parseSqlValue(where[2]);
        const index = schema[table].indexOf(column);
        result = result.filter((row) => row[index] === wanted);
      }

      const order = /order\s+by\s+(\w+)(?:\s+(asc|desc))?/i.exec(select[3]);
      if (order) {
        const column = order[1].toLowerCase();
        if (!schema[table].includes(column)) return fail(`ORDER BY: coluna "${column}" não existe em ${table}`);
        const index = schema[table].indexOf(column);
        const direction = (order[2] ?? 'asc').toLowerCase() === 'desc' ? -1 : 1;
        result = [...result].sort((a, b) => {
          const left = a[index];
          const right = b[index];
          if (left === null || right === null) return 0;
          if (typeof left === 'number' && typeof right === 'number') return (left - right) * direction;
          return String(left).localeCompare(String(right)) * direction;
        });
      }

      const projection = columns.map((column) => schema[table].indexOf(column));
      headers = columns;
      rows = result.map((row) => projection.map((index) => row[index]));
      logs.push(`SELECT ${columnsRaw} FROM ${table}: ${rows.length} linha(s)`);
      continue;
    }

    return fail(`comando não suportado neste brinquedo: ${truncate(statement, 60)} (use CREATE TABLE, INSERT, SELECT)`);
  }

  return { ok: true, error: null, logs, schema, headers, rows };
}

/**
 * Testes de SQL: `3` (ou `rows: 3`) confere a contagem; `coluna = valor`
 * confere a primeira linha; o resto é prosa e vira `manual`.
 */
export function runSqlTests(sql: string, tests: readonly RebuildTest[] = []): RuntimeRun & { result: SqlResult } {
  const parsed = runSql(sql);
  if (!parsed.ok) {
    return {
      ok: false,
      logs: parsed.logs,
      error: parsed.error,
      tests: tests.map((test) => ({ name: test.name, status: 'error' as const, expected: test.expected, actual: '—', note: parsed.error ?? '' })),
      result: parsed
    };
  }

  const results: RuntimeTestResult[] = tests.map((test) => {
    const raw = test.expected.trim().replace(/^rows:\s*/i, '');
    const count = Number.isInteger(Number(raw)) && raw !== '' ? Number(raw) : null;
    if (count !== null) {
      return {
        name: test.name,
        status: parsed.rows.length === count ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: `${parsed.rows.length} linha(s)`
      };
    }
    const cell = /^(\w+)\s*=\s*(.+)$/.exec(raw);
    if (cell && parsed.headers.includes(cell[1].toLowerCase())) {
      const index = parsed.headers.indexOf(cell[1].toLowerCase());
      const actual = parsed.rows[0]?.[index];
      const wanted = parseSqlValue(cell[2]);
      const pass = actual === wanted || String(actual ?? '') === String(wanted);
      return {
        name: test.name,
        status: pass ? ('pass' as const) : ('fail' as const),
        expected: test.expected,
        actual: parsed.rows.length ? String(actual ?? 'NULL') : 'sem linhas'
      };
    }
    return {
      name: test.name,
      status: 'manual' as const,
      expected: test.expected,
      actual: `${parsed.rows.length} linha(s): ${truncate(JSON.stringify(parsed.rows), 90)}`,
      note: 'expectativa em prosa: confira a tabela abaixo'
    };
  });

  return {
    ok: results.every((result) => result.status !== 'fail' && result.status !== 'error'),
    logs: parsed.logs,
    error: null,
    tests: results,
    result: parsed
  };
}
