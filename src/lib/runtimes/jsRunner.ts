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

const REGEX_PREV_KEYWORDS = new Set([
  'return',
  'case',
  'throw',
  'typeof',
  'void',
  'delete',
  'in',
  'instanceof',
  'of',
  'new',
  'yield',
  'await',
  'else',
  'do'
]);

function canStartRegex(prev: string): boolean {
  if (!prev) return true;
  if (REGEX_PREV_KEYWORDS.has(prev)) return true;
  // Depois de identificador, número, string ou fechamento de expressão, `/` é divisão.
  if (/^[A-Za-z0-9_$)\]]/.test(prev)) return false;
  return true;
}

/** Pula um literal regex `/.../` (respeitando escapes e classes `[...]`). */
function skipRegex(code: string, i: number): number {
  let j = i + 1;
  let inClass = false;
  while (j < code.length) {
    const ch = code[j];
    if (ch === '\\') {
      j += 2;
      continue;
    }
    if (ch === '\n' || ch === '\r') return i + 1;
    if (ch === '[') inClass = true;
    else if (ch === ']' && inClass) inClass = false;
    else if (ch === '/' && !inClass) {
      j += 1;
      while (j < code.length && /[a-zA-Z]/.test(code[j])) j += 1;
      return j;
    }
    j += 1;
  }
  return i + 1;
}

/** Índice do `)` que fecha o `(` em `open`; -1 se desbalanceado. */
function matchParen(code: string, open: number): number {
  let depth = 0;
  let i = open;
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
    if (ch === '/' && canStartRegex(previous)) {
      const next = skipRegex(code, i);
      if (next > i + 1) {
        i = next;
        previous = 'x';
        continue;
      }
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      i = skipString(code, i);
      previous = 'x';
      continue;
    }
    if (/[A-Za-z_$]/.test(ch)) {
      let j = i;
      while (j < code.length && /[\w$]/.test(code[j])) j += 1;
      previous = code.slice(i, j);
      i = j;
      continue;
    }
    if (ch === '(') depth += 1;
    else if (ch === ')') {
      depth -= 1;
      if (depth === 0) return i;
    }
    if (!/\s/.test(ch)) previous = ch;
    i += 1;
  }
  return -1;
}

/**
 * Injeta `__tick();` no começo do corpo (`{`) dos laços (`for`, `while`, `do`).
 * Código sem corpo em bloco (`while (x) y++;`) não é tocado — nesse caso só o prazo protege.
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
    if (ch === '/' && canStartRegex(previous)) {
      const next = skipRegex(code, i);
      if (next > i + 1) {
        i = next;
        previous = 'x';
        continue;
      }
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
      if (word === 'do' && previous !== '.') {
        let body = j;
        while (body < code.length && /\s/.test(code[body])) body += 1;
        if (code[body] === '{') {
          inserts.push(body + 1);
          i = body + 1;
          previous = '{';
          continue;
        }
      }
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
 * Comparação de expectativas (JS + Python reprs + valores compactos)
 * ------------------------------------------------------------------ */

interface PyTuple {
  readonly __pyTuple: readonly unknown[];
}

function isPyTuple(v: unknown): v is PyTuple {
  return typeof v === 'object' && v !== null && '__pyTuple' in v;
}

/**
 * Parser recursivo pequeno para literais JSON e Python:
 * `True`/`False`/`None`, `true`/`false`/`null`, números, strings com aspas
 * simples/duplas e escapes, listas `[...]`, tuplas `(...)` e dicts `{...}`.
 */
function parseStructuredLiteral(src: string): { ok: true; value: unknown } | { ok: false } {
  const s = src.trim();
  if (!s) return { ok: false };
  let i = 0;

  const skipWs = () => {
    while (i < s.length && /\s/.test(s[i])) i += 1;
  };

  const parseString = (): { ok: true; value: string } | { ok: false } => {
    const quote = s[i];
    if (quote !== '"' && quote !== "'") return { ok: false };
    i += 1;
    let out = '';
    while (i < s.length) {
      const ch = s[i];
      if (ch === '\\') {
        i += 1;
        if (i >= s.length) return { ok: false };
        const esc = s[i];
        if (esc === 'n') out += '\n';
        else if (esc === 'r') out += '\r';
        else if (esc === 't') out += '\t';
        else if (esc === '\\') out += '\\';
        else if (esc === '"') out += '"';
        else if (esc === "'") out += "'";
        else if (esc === 'x' && /^[0-9a-fA-F]{2}/.test(s.slice(i + 1, i + 3))) {
          out += String.fromCharCode(parseInt(s.slice(i + 1, i + 3), 16));
          i += 2;
        } else if (esc === 'u' && /^[0-9a-fA-F]{4}/.test(s.slice(i + 1, i + 5))) {
          out += String.fromCharCode(parseInt(s.slice(i + 1, i + 5), 16));
          i += 4;
        } else {
          out += esc;
        }
        i += 1;
        continue;
      }
      if (ch === quote) {
        i += 1;
        return { ok: true, value: out };
      }
      out += ch;
      i += 1;
    }
    return { ok: false };
  };

  const parseValue = (): { ok: true; value: unknown } | { ok: false } => {
    skipWs();
    if (i >= s.length) return { ok: false };
    const ch = s[i];

    if (ch === '"' || ch === "'") return parseString();

    if (ch === '[') {
      i += 1;
      const arr: unknown[] = [];
      skipWs();
      if (s[i] === ']') {
        i += 1;
        return { ok: true, value: arr };
      }
      while (i < s.length) {
        const item = parseValue();
        if (!item.ok) return { ok: false };
        arr.push(item.value);
        skipWs();
        if (s[i] === ',') {
          i += 1;
          skipWs();
          if (s[i] === ']') {
            i += 1;
            return { ok: true, value: arr };
          }
          continue;
        }
        if (s[i] === ']') {
          i += 1;
          return { ok: true, value: arr };
        }
        return { ok: false };
      }
      return { ok: false };
    }

    if (ch === '(') {
      i += 1;
      const items: unknown[] = [];
      let sawComma = false;
      skipWs();
      if (s[i] === ')') {
        i += 1;
        return { ok: true, value: { __pyTuple: items } satisfies PyTuple };
      }
      while (i < s.length) {
        const item = parseValue();
        if (!item.ok) return { ok: false };
        items.push(item.value);
        skipWs();
        if (s[i] === ',') {
          sawComma = true;
          i += 1;
          skipWs();
          if (s[i] === ')') {
            i += 1;
            return { ok: true, value: { __pyTuple: items } satisfies PyTuple };
          }
          continue;
        }
        if (s[i] === ')') {
          i += 1;
          return { ok: true, value: sawComma ? ({ __pyTuple: items } satisfies PyTuple) : items[0] };
        }
        return { ok: false };
      }
      return { ok: false };
    }

    if (ch === '{') {
      i += 1;
      const obj: Record<string, unknown> = {};
      skipWs();
      if (s[i] === '}') {
        i += 1;
        return { ok: true, value: obj };
      }
      while (i < s.length) {
        const key = parseValue();
        if (!key.ok) return { ok: false };
        skipWs();
        if (s[i] !== ':') return { ok: false };
        i += 1;
        const val = parseValue();
        if (!val.ok) return { ok: false };
        obj[String(key.value)] = val.value;
        skipWs();
        if (s[i] === ',') {
          i += 1;
          skipWs();
          if (s[i] === '}') {
            i += 1;
            return { ok: true, value: obj };
          }
          continue;
        }
        if (s[i] === '}') {
          i += 1;
          return { ok: true, value: obj };
        }
        return { ok: false };
      }
      return { ok: false };
    }

    // Keywords (JS + Python)
    for (const [kw, val] of [
      ['true', true],
      ['false', false],
      ['null', null],
      ['True', true],
      ['False', false],
      ['None', null]
    ] as const) {
      if (s.startsWith(kw, i) && !/[\w$]/.test(s[i + kw.length] ?? '')) {
        i += kw.length;
        return { ok: true, value: val };
      }
    }

    // Number
    const numM = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?/.exec(s.slice(i));
    if (numM && !/[\w$]/.test(s[i + numM[0].length] ?? '')) {
      i += numM[0].length;
      return { ok: true, value: Number(numM[0]) };
    }

    return { ok: false };
  };

  const res = parseValue();
  if (!res.ok) return { ok: false };
  skipWs();
  return i === s.length ? res : { ok: false };
}

function deepEqualLiteral(a: unknown, b: unknown): boolean {
  if (a === b) return true;
  if (typeof a === 'number' && typeof b === 'number') {
    return Object.is(a, b) || (Number.isFinite(a) && Number.isFinite(b) && a === b);
  }
  if (isPyTuple(a) || isPyTuple(b)) {
    const aa = isPyTuple(a) ? a.__pyTuple : Array.isArray(a) ? a : null;
    const bb = isPyTuple(b) ? b.__pyTuple : Array.isArray(b) ? b : null;
    if (!aa || !bb || aa.length !== bb.length) return false;
    return aa.every((v, idx) => deepEqualLiteral(v, bb[idx]));
  }
  if (Array.isArray(a) && Array.isArray(b)) {
    if (a.length !== b.length) return false;
    return a.every((v, idx) => deepEqualLiteral(v, b[idx]));
  }
  if (
    typeof a === 'object' &&
    a !== null &&
    typeof b === 'object' &&
    b !== null &&
    !Array.isArray(a) &&
    !Array.isArray(b)
  ) {
    const ka = Object.keys(a as Record<string, unknown>);
    const kb = Object.keys(b as Record<string, unknown>);
    if (ka.length !== kb.length) return false;
    return ka.every(
      (k) =>
        Object.prototype.hasOwnProperty.call(b, k) &&
        deepEqualLiteral((a as Record<string, unknown>)[k], (b as Record<string, unknown>)[k])
    );
  }
  return false;
}

const PROSE_STARTERS = new Set([
  'o',
  'a',
  'os',
  'as',
  'um',
  'uma',
  'uns',
  'umas',
  'ambos',
  'ambas',
  'both',
  'cada',
  'each',
  'todo',
  'toda',
  'todos',
  'todas',
  'nenhum',
  'nenhuma',
  'sem',
  'com',
  'nao',
  'not',
  'the',
  'all',
  'any',
  'some',
  'deve',
  'should',
  'must',
  'este',
  'esta',
  'esse',
  'essa',
  'isto',
  'isso',
  'no',
  'na',
  'em',
  'de',
  'do',
  'da'
]);

/**
 * Identifica expectativas determinísticas compactas (tokens sem espaços,
 * mensagens de erro/formato com pontuação técnica, opcodes, fórmulas lógicas
 * curtas ou códigos de status de 2 palavras) sem confundir com prosa livre.
 */
function isCompactDeterministicText(raw: string): boolean {
  if (!raw) return false;
  // Token único sem espaço (identificadores, caminhos, URLs, códigos de erro, palavras-chave)
  if (!/\s/.test(raw)) return true;
  // Saída estruturada/formatada com símbolos técnicos (erros `TypeError: ...`, pipes `|`, `=`, `*`, `!`, etc.)
  if (/[:|=*+/\\()[\]{}<>!#$%^&;]/.test(raw)) return true;
  // Opcode + argumento (ex.: `PUSH 5`)
  if (/^[A-Z][A-Z0-9_]+\s+\S+$/.test(raw)) return true;
  // Resumo de execução com duração (ex.: `2 passed in 0.01s`)
  if (/\b\d+(?:\.\d+)?s\b/.test(raw)) return true;
  // Fórmula lógica com quantificador + negação + átomo (ex.: `existe não p`, `exists not p`)
  if (/^(?:todo|existe|all|exists)\s+(?:não|nao|not)\s+[a-z]$/i.test(raw)) return true;
  // Etiqueta curta de status em 2 palavras ASCII minúsculas (ex.: `meta atingida`, `orcamento esgotado`)
  if (/^[a-z][a-z0-9-]+\s+[a-z][a-z0-9-]+$/.test(raw)) {
    const first = raw.split(/\s+/)[0];
    if (!PROSE_STARTERS.has(first)) return true;
  }
  return false;
}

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

  const parsedExpected = parseStructuredLiteral(raw);
  if (parsedExpected.ok) {
    const exp = parsedExpected.value;
    if (typeof actual === 'string') {
      if (typeof exp === 'string' && actual === exp) return true;
      const parsedActual = parseStructuredLiteral(actual);
      if (parsedActual.ok) return deepEqualLiteral(parsedActual.value, exp);
      return false;
    }
    return deepEqualLiteral(actual, exp);
  }

  if (isCompactDeterministicText(raw)) {
    return actualText === raw;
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
