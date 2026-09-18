/**
 * Cadeia horizontal do campo: matemática pura da posição.
 * O DOM (offsets, scroll) fica no componente FieldChain; aqui só há
 * funções puras, cobertas por `chain.test.ts`.
 */
import type { Trilha } from './trilhas';

export interface ChainSegment {
  trilha: Trilha;
  done: number;
  total: number;
}

/** Total de blocos costurados na cadeia. */
export function chainBlockCount(items: ChainSegment[]): number {
  return items.reduce((n, s) => n + s.trilha.blockIds.length, 0);
}

/**
 * Posição global 1-based de um bloco na cadeia ("bloco N do campo").
 * -1 quando o bloco não está na cadeia.
 */
export function chainGlobalIndex(items: ChainSegment[], bid: string): number {
  let n = 0;
  for (const s of items) {
    for (const id of s.trilha.blockIds) {
      n += 1;
      if (id === bid) return n;
    }
  }
  return -1;
}

/**
 * Qual segmento (estação) está ativo dado o scroll.
 * `offsets[i]` = deslocamento da estação i dentro do trilho; o segmento
 * ativo é o último cujo início já passou da borda esquerda (+ tolerância).
 * Lista vazia → -1.
 */
export function activeSegment(offsets: number[], scrollLeft: number, slop = 24): number {
  let active = -1;
  for (let i = 0; i < offsets.length; i += 1) {
    if (offsets[i] <= scrollLeft + slop) active = i;
    else break;
  }
  return active;
}
