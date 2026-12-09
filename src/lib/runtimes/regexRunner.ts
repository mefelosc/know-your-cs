/**
 * regexRunner — testador de expressões regulares para o "Reconstrua" de
 * linguagens/ferramentas (tokenizador, validador de entrada).
 *
 * Cada `test` do bloco é um par `input` (texto de entrada) × `expected`
 * (resultado esperado). Convenções, nesta ordem:
 *
 * - `no match` / `nenhum` / `false`  → a regex **não** pode casar;
 * - `!algo`                          → o casamento **não** pode ser "algo";
 * - um inteiro (`3`)                 → número de casamentos;
 * - lista com `|` (`abc|def`)        → os casamentos, na ordem;
 * - qualquer outra coisa             → o primeiro casamento completo.
 *
 * Sem `g`, forçamos a flag para contar todos os casamentos — é o que o aluno
 * espera ao ver "3".
 */
import type { RebuildTest } from '../types';
import { describeValue, truncate, type RuntimeRun, type RuntimeTestResult } from './types';

export interface RegexMatch {
  text: string;
  index: number;
  groups: string[];
}

export interface RegexResult {
  ok: boolean;
  error: string | null;
  matches: RegexMatch[];
  /** Regex montada, com as flags efetivas. */
  effective: string;
}

const MAX_MATCHES = 500;
const MAX_INPUT = 20_000;

/** Compila devolvendo erro em texto (nunca lança para a UI). */
export function compileRegex(pattern: string, flags = 'g'): { regex: RegExp | null; error: string | null; effective: string } {
  const base = flags.replace(/[^gimsuy]/g, '');
  const withGlobal = base.includes('g') ? base : `${base}g`;
  const raw = (pattern ?? '').trim();
  if (!raw) return { regex: null, error: 'expressão vazia', effective: `//${withGlobal}` };
  try {
    return { regex: new RegExp(raw, withGlobal), error: null, effective: `/${raw}/${withGlobal}` };
  } catch (error) {
    return {
      regex: null,
      error: error instanceof Error ? error.message : String(error),
      effective: `/${raw}/${withGlobal}`
    };
  }
}

export function runRegex(pattern: string, text: string, flags = 'g'): RegexResult {
  const { regex, error, effective } = compileRegex(pattern, flags);
  if (!regex) return { ok: false, error, matches: [], effective };
  if ((text ?? '').length > MAX_INPUT) {
    return { ok: false, error: `texto grande demais (${text.length} caracteres)`, matches: [], effective };
  }
  const matches: RegexMatch[] = [];
  try {
    for (const match of text.matchAll(regex)) {
      matches.push({ text: match[0], index: match.index ?? 0, groups: match.slice(1).map((g) => g ?? '') });
      if (matches.length >= MAX_MATCHES) break;
      if (match[0] === '') break; // evita laço infinito de regex vazia
    }
  } catch (error) {
    return { ok: false, error: error instanceof Error ? error.message : String(error), matches: [], effective };
  }
  return { ok: true, error: null, matches, effective };
}

export type RegexVerdict = 'pass' | 'fail' | 'manual';

/** Compara o resultado da regex com a expectativa do teste. */
export function judgeRegex(result: RegexResult, expected: string): { verdict: RegexVerdict; actual: string } {
  const texts = result.matches.map((match) => match.text);
  const actual = texts.length ? texts.join('|') : 'no match';
  const raw = (expected ?? '').trim().replace(/\.$/, '');
  if (!raw) return { verdict: 'manual', actual };
  const lower = raw.toLowerCase();

  if (lower === 'no match' || lower === 'nenhum' || lower === 'none' || lower === 'false') {
    return { verdict: result.matches.length === 0 ? 'pass' : 'fail', actual };
  }

  if (raw.startsWith('!')) {
    const blocked = raw.slice(1).trim();
    const hit = texts.some((text) => text === blocked);
    return { verdict: hit ? 'fail' : 'pass', actual };
  }

  if (/^\d+$/.test(raw)) {
    const want = Number(raw);
    return { verdict: result.matches.length === want ? 'pass' : 'fail', actual: `${result.matches.length} casamento(s): ${actual}` };
  }

  const wanted = raw.split('|').map((part) => part.trim()).filter(Boolean);
  if (wanted.length > 1) {
    const same = wanted.length === texts.length && wanted.every((part, index) => texts[index] === part);
    return { verdict: same ? 'pass' : 'fail', actual };
  }

  if (texts.length === 0) return { verdict: 'fail', actual };
  return { verdict: texts[0] === raw ? 'pass' : 'fail', actual };
}

/** Roda a regex contra todos os `tests` do bloco. */
export function runRegexTests(pattern: string, tests: readonly RebuildTest[] = [], flags = 'g'): RuntimeRun & { result: RegexResult } {
  const compiled = compileRegex(pattern, flags);
  const probe = runRegex(pattern, '', flags);
  if (!compiled.regex) {
    return {
      ok: false,
      logs: [],
      error: compiled.error,
      tests: tests.map((test) => ({
        name: test.name,
        status: 'error' as const,
        expected: test.expected,
        actual: '—',
        note: compiled.error ?? ''
      })),
      result: probe
    };
  }

  const outcomes: RuntimeTestResult[] = tests.map((test) => {
    const input = test.input ?? '';
    if (!input.trim()) {
      return {
        name: test.name,
        status: 'manual',
        expected: test.expected,
        actual: '—',
        note: 'sem entrada de teste: cole um texto para experimentar'
      };
    }
    const run = runRegex(pattern, input, flags);
    if (!run.ok) {
      return { name: test.name, status: 'error', expected: test.expected, actual: run.error ?? 'erro', note: truncate(input, 60) };
    }
    const { verdict, actual } = judgeRegex(run, test.expected);
    return {
      name: test.name,
      status: verdict === 'manual' ? 'manual' : verdict === 'pass' ? 'pass' : 'fail',
      expected: test.expected,
      actual: `${truncate(actual, 120)} ← ${describeValue(input, 60)}`
    };
  });

  return {
    ok: outcomes.every((outcome) => outcome.status !== 'fail' && outcome.status !== 'error'),
    logs: [],
    error: null,
    tests: outcomes,
    result: probe
  };
}
