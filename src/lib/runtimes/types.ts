/**
 * RUNTIMES DO "RECONSTRUA" (movimento 5) — contratos compartilhados.
 *
 * Todo resultado é dado puro, sem exceção escapando: o `RebuildHost` só
 * desenha. `manual` existe porque parte dos `tests` semeados no sidecar é
 * prosa ("as quatro combinações de a e b") e fingir que isso passou seria
 * mentira: essas linhas aparecem em âmbar, pedindo conferência no console.
 */
import type { RebuildTest } from '../types';

/** `manual` = a expectativa é prosa, não há como verificar automaticamente. */
export type TestStatus = 'pass' | 'fail' | 'manual' | 'error';

export interface RuntimeTestResult {
  name: string;
  status: TestStatus;
  expected: string;
  /** O que o runtime observou de fato (ou `—` quando não houve execução). */
  actual: string;
  note?: string;
}

export interface RuntimeRun {
  /** Nenhum teste falhou e não houve erro de execução. `manual` não derruba. */
  ok: boolean;
  logs: string[];
  error: string | null;
  tests: RuntimeTestResult[];
}

export const EMPTY_RUN: RuntimeRun = { ok: false, logs: [], error: null, tests: [] };

/** Resultado neutro para testes que não puderam rodar (runtime offline). */
export function manualResults(tests: readonly RebuildTest[] | undefined, note: string): RuntimeTestResult[] {
  return (tests ?? []).map((test) => ({
    name: test.name,
    status: 'manual' as const,
    expected: test.expected,
    actual: '—',
    note
  }));
}

/** Texto curto e estável de um valor observado (para a coluna "obtido"). */
export function describeValue(value: unknown, max = 160): string {
  if (value === undefined) return 'undefined';
  if (value === null) return 'null';
  if (typeof value === 'string') return truncate(value, max);
  if (typeof value === 'number' || typeof value === 'boolean' || typeof value === 'bigint') return String(value);
  if (typeof value === 'function') return `function ${value.name || '(anônima)'}`;
  try {
    const json = JSON.stringify(value);
    if (typeof json === 'string') return truncate(json, max);
  } catch {
    // ciclo no objeto: cai no String abaixo
  }
  return truncate(String(value), max);
}

export function truncate(text: string, max: number): string {
  return text.length <= max ? text : `${text.slice(0, Math.max(0, max - 1))}…`;
}
