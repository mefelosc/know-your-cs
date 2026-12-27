import { describe, it, expect } from 'vitest';
import {
  normalizeSearch,
  searchIndex,
  buildSearchIndex,
  buildFieldSearchIndex,
  searchFields,
  type SearchItem
} from '$lib/search';

const item = (id: string, title: string, why = '', fieldName = 'Campo 0 — Pré-requisitos'): SearchItem => ({
  id,
  title,
  why,
  fieldId: 'c0',
  fieldName,
  areaTitle: fieldName
});

describe('busca global', () => {
  it('normaliza acentos, caixa e espaços', () => {
    expect(normalizeSearch('  Inversão   de Matriz ')).toBe('inversao de matriz');
    expect(normalizeSearch('ÁRVORE')).toBe('arvore');
  });

  it('casamento sem acento e por prefixo de palavra', () => {
    const items = [
      item('hash-dinamica', 'Tabela hash: colisões e fator de carga', 'Colisões, sondagem e redimensionamento.'),
      item('big-o', 'Complexidade (Big-O)', 'Comparar soluções sem rodar.'),
      item('inversao-matriz', 'Inversão de matriz', 'Sistemas lineares e determinantes.')
    ];
    expect(searchIndex(items, 'inversao').map((r) => r.id)).toEqual(['inversao-matriz']);
    expect(searchIndex(items, 'colis').map((r) => r.id)).toEqual(['hash-dinamica']);
    expect(searchIndex(items, 'hash').map((r) => r.id)).toEqual(['hash-dinamica']);
    expect(searchIndex(items, 'hash-dinamica').map((r) => r.id)).toEqual(['hash-dinamica']);
  });

  it('rankings: título exato antes de why/campo', () => {
    const items = [
      item('a', 'Grafos', 'árvore e tabela hash'),
      item('b', 'Tabela hash', 'estrutura de dados'),
      item('c', 'Outro', 'nada')
    ];
    expect(searchIndex(items, 'tabela hash')[0].id).toBe('b');
  });

  it('query vazia devolve [] e limit respeita o teto', () => {
    const items = Array.from({ length: 20 }, (_, i) => item(`b${i}`, `Bloco ${i}`));
    expect(searchIndex(items, '   ')).toEqual([]);
    expect(searchIndex(items, 'bloco', 5)).toHaveLength(5);
  });

  it('buildSearchIndex inclui id, título e campo do acervo', () => {
    const index = buildSearchIndex('pt');
    expect(index.length).toBeGreaterThan(200);
    const bigO = index.find((x) => x.id === 'big-o');
    expect(bigO?.title).toBeTruthy();
    expect(bigO?.fieldName).toMatch(/Campo/);
  });

  it('buildFieldSearchIndex e searchFields encontram campos por nome e tagline', () => {
    const fieldsPt = buildFieldSearchIndex('pt');
    expect(fieldsPt).toHaveLength(32);
    expect(searchFields(fieldsPt, 'quantica')[0]?.id).toBe('computacao-quantica');
    expect(searchFields(fieldsPt, 'redes')[0]?.id).toBe('c6');
    expect(searchFields(fieldsPt, '   ')).toEqual([]);
  });
});
