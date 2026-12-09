/**
 * jsRunner — projeto de brinquedo em JavaScript, rodando no navegador.
 *
 * Duas proteções contra o clássico `while (true)` de quem está aprendendo:
 *
 * 1. **guarda de passos**: `injectLoopGuards` injeta `__tick();` no começo do
 *    corpo de cada `for`/`while`, e o `__tick` derruba a execução quando o
 *    orçamento estoura (não deixa a aba morrer congelada);
 * 2. **prazo**: a cada 1024 passos o relógio é conferido.
 *
 * Isolamento é o razoável num site estático: `new Function` com um `console`
 * falso, sem acesso ao módulo do app. Não é sandbox de segurança (nada no
 * navegador é), é contenção de estrago e feedback honesto.
 */
import type { RebuildTest } from '../types';
import {
  describeValue,
  manualResults,
  truncate,
  type RuntimeRun,
  type RuntimeTestResult
} from './types';

export const DEFAULT_STEP_BUDGET = 200_000;
export const DEFAULT_MAX_MS = 1_200;

const BUDGET_MESSAGE =
  'orçamento de passos estourado (loop infinito?). Corrija a condição de parada e execute de novo.';

export interface JsRunOptions {
  tests?: readonly RebuildTest[];
  /** Passos de laço permitidos (default 200 mil). */
  budget?: number;
  /** Prazo em ms, conferido a cada 1024 passos (default 1,2 s). */
  maxMs?: number;
}

/* ------------------------------------------------------------------ *
 * Guarda de passos: varre o fonte e injeta `__tick();` nos laços.
 * ------------------------------------------------------------------ */

function skipLineComment(code: string, i: number): number {
  const end = code.indexOf('\n', i);
  return end < 0 ? code.length : end + 1;
}

function skipBlockComment(code: string, i: number): number {
  const end = code.indexOf('*/', i + 2);
  return end < 0 ? code.length : end + 2;
}

/** Pula uma string/template literal (respeitando escape). */
function skipString(code: string, i: number): number {
  const quote = code[i];
  let j = i + 1;
  while (j < code.length) {
    const ch = code[j];
    if (ch === '\\') {
      j += 2;
      continue;
    }
    if (ch === quote) return j + 1;
    j += 1;
  }
  return code.length;
}

/** Índice do `)` que fecha o `(` em `open`; -1 se desbalanceado. */
function matchParen(code: string, open: number): number {
  let depth = 0;
  let i = open;
  while (i < code.length) {
    const ch = code[i];
    if (ch === '/' && code[i + 1] === '/') {
      i = skipLineComment(code, i);
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      i = skipBlockComment(code, i);
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipString(code, i);
      continue;
    }
    if (ch === '(') depth += 1;
    else if (ch === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
    i += 1;
  }
  return -1;
}

/**
 * Injeta `__tick();` no começo do corpo (`{`) dos laços. Código sem corpo em
 * bloco (`while (x) y++;`) não é tocado — nesse caso só o prazo protege.
 * Exportado para teste: a transformação é o coração da guarda.
 */
export function injectLoopGuards(code: string): string {
  const inserts: number[] = [];
  let i = 0;
  let previous = '';
  while (i < code.length) {
    const ch = code[i];
    if (ch === '/' && code[i + 1] === '/') {
      i = skipLineComment(code, i);
      continue;
    }
    if (ch === '/' && code[i + 1] === '*') {
      i = skipBlockComment(code, i);
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipString(code, i);
      previous = 'x';
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < code.length && /[\w$]/.test(code[j])) j += 1;
      const word = code.slice(i, j);
      if ((word === 'for' || word === 'while') && previous !== '.') {
        let k = j;
        while (k < code.length && /\s/.test(code[k])) k += 1;
        if (code[k] === '(') {
          const close = matchParen(code, k);
          if (close > 0) {
            let body = close + 1;
            while (body < code.length && /\s/.test(code[body])) body += 1;
            if (code[body] === '{') inserts.push(body + 1);
            i = close + 1;
            previous = ')';
            continue;
          }
        }
      }
      i = j;
      previous = word;
      continue;
    }
    if (!/\s/.test(ch)) previous = ch;
    i += 1;
  }

  let out = code;
  for (let idx = inserts.length - 1; idx >= 0; idx -= 1) {
    const at = inserts[idx];
    out = `${out.slice(0, at)}__tick();${out.slice(at)}`;
  }
  return out;
}

/* ------------------------------------------------------------------ *
 * Comparação de expectativas
 * ------------------------------------------------------------------ */

/** `true`/`false` quando dá para decidir; `null` quando a expectativa é prosa. */
export function matchesExpected(actual: unknown, expected: string): boolean | null {
  const raw = expected.trim().replace(/\.$/, '');
  if (!raw) return null;

  // "!algo" = a expectativa é NÃO bater com "algo"
  if (raw.startsWith('!')) {
    const blocked = raw.slice(1).trim();
    const actualText = typeof actual === 'string' ? actual : describeValue(actual, 400);
    return actualText !== blocked;
  }

  const actualText = typeof actual === 'string' ? actual : describeValue(actual, 400);

  if (typeof actual === 'string' && actual === raw) return true;

  const looksLiteral = /^(-?\d+(\.\d+)?|true|false|null|"[^"]*"|'[^']*'|\[.*\]|\{.*\})$/s.test(raw);
  if (looksLiteral) {
    if (raw === 'true') return actual === true || actualText === 'true';
    if (raw === 'false') return actual === false || actualText === 'false';
    if (raw === 'null') return actual === null || actualText === 'null';
    try {
      const parsed: unknown = JSON.parse(raw.replace(/^'|'$/g, '"'));
      if (typeof parsed === 'number') return Number(actualText) === parsed || actual === parsed;
      if (typeof parsed === 'string') return actualText === parsed || actual === parsed;
      return JSON.stringify(parsed) === JSON.stringify(actual);
    } catch {
      // não era JSON válido: cai no caso numérico abaixo
    }
    const numeric = Number(raw);
    if (!Number.isNaN(numeric)) return Number(actualText) === numeric || actual === numeric;
  }

  // números simples sem JSON (ex.: "0000 com carry 1" não entra aqui)
  if (/^-?\d+(\.\d+)?$/.test(raw)) {
    return Number(actualText) === Number(raw);
  }

  // prosa: não dá para decidir automaticamente
  return null;
}

function buildConsole(logs: string[]): Console {
  const push = (prefix: string, args: unknown[]) => {
    if (logs.length >= 200) return;
    const text = args.map((arg) => describeValue(arg, 500)).join(' ');
    logs.push(prefix ? `${prefix}${text}` : text);
  };
  const fake = {
    log: (...args: unknown[]) => push('', args),
    info: (...args: unknown[]) => push('', args),
    debug: (...args: unknown[]) => push('', args),
    warn: (...args: unknown[]) => push('warn: ', args),
    error: (...args: unknown[]) => push('erro: ', args),
    table: (...args: unknown[]) => push('', args)
  };
  return fake as unknown as Console;
}

/**
 * Roda `code` isolado e avalia cada `test.input` no mesmo escopo (via `eval`
 * direto dentro da fábrica), comparando com `test.expected`.
 */
export function runJs(code: string, options: JsRunOptions = {}): RuntimeRun {
  const tests = options.tests ?? [];
  const budget = options.budget ?? DEFAULT_STEP_BUDGET;
  const maxMs = options.maxMs ?? DEFAULT_MAX_MS;
  const logs: string[] = [];

  let ticks = 0;
  const started = Date.now();
  const tick = () => {
    ticks += 1;
    if (ticks > budget || (ticks % 1024 === 0 && Date.now() - started > maxMs)) {
      throw new Error(BUDGET_MESSAGE);
    }
  };

  const guarded = injectLoopGuards(code ?? '');
  let evaluate: ((expr: string) => unknown) | null = null;

  try {
    // eslint-disable-next-line no-new-func
    const factory = new Function(
      'console',
      '__tick',
      `${guarded}\n;return function (__expr) { return eval(__expr); };`
    ) as (c: Console, t: () => void) => (expr: string) => unknown;
    evaluate = factory(buildConsole(logs), tick);
  } catch (error) {
    return {
      ok: false,
      logs,
      error: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
      tests: tests.map((test) => ({
        name: test.name,
        status: 'error' as const,
        expected: test.expected,
        actual: '—',
        note: 'a execução parou antes dos testes'
      }))
    };
  }

  const results: RuntimeTestResult[] = [];
  for (const test of tests) {
    const expr = (test.input ?? '').trim();
    if (!expr) {
      results.push({
        name: test.name,
        status: 'manual',
        expected: test.expected,
        actual: '—',
        note: 'este teste não traz expressão executável: confira no console'
      });
      continue;
    }
    let actual: unknown;
    try {
      actual = evaluate(expr);
    } catch (error) {
      // Expectativa em prosa + entrada que não avalia: não é falha do aluno,
      // é teste que só faz sentido conferindo o console.
      const prose = matchesExpected(undefined, test.expected) === null;
      results.push({
        name: test.name,
        status: prose ? 'manual' : 'error',
        expected: test.expected,
        actual: error instanceof Error ? `${error.name}: ${error.message}` : String(error),
        note: prose ? 'expectativa em prosa: confira no console' : `expressão: ${truncate(expr, 80)}`
      });
      continue;
    }
    const verdict = matchesExpected(actual, test.expected);
    results.push({
      name: test.name,
      status: verdict === null ? 'manual' : verdict ? 'pass' : 'fail',
      expected: test.expected,
      actual: describeValue(actual),
      ...(verdict === null ? { note: 'expectativa em prosa: confira no console' } : {})
    });
  }

  return {
    ok: results.every((result) => result.status !== 'fail' && result.status !== 'error'),
    logs,
    error: null,
    tests: results
  };
}

/** Atalho para runtime que não roda (usado no `RebuildHost` antes do clique). */
export function idleRun(tests: readonly RebuildTest[] | undefined): RuntimeRun {
  return { ok: false, logs: [], error: null, tests: manualResults(tests, 'execute para ver o resultado') };
}
