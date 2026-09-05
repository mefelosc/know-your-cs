import { describe, it, expect } from 'vitest';
import { slugify, extractToc, quizSection } from '$lib/article';
import type { ContentBlock } from '$lib/types';

describe('article helpers', () => {
  it('slugify is stable for pt accents', () => {
    expect(slugify('História')).toBe('historia');
    expect(slugify('Contexto: onde isso se encaixa')).toBe('contexto-onde-isso-se-encaixa');
    expect(slugify('Uso: para que serve hoje')).toBe('uso-para-que-serve-hoje');
  });

  it('extractToc lists headings + timeline + figures + keyTerms with stable ids', () => {
    const blocks: ContentBlock[] = [
      { type: 'lede', text: 'x' },
      { type: 'heading', text: 'História' },
      { type: 'paragraph', text: 'y' },
      { type: 'timeline', title: 'Linha do tempo', items: [] },
      { type: 'heading', text: 'História' },
      { type: 'figures', title: 'Atores', items: [] },
      { type: 'keyTerms', items: [] }
    ];
    const toc = extractToc(blocks);
    expect(toc.map((t) => t.text)).toEqual(['História', 'Linha do tempo', 'História', 'Atores', 'Conceitos-chave']);
    expect(toc.map((t) => t.id)).toEqual(['historia', 'linha-do-tempo', 'historia-2', 'atores', 'conceitos-chave']);
  });

  it('ignores svg/interactive/overview blocks in TOC', () => {
    const blocks: ContentBlock[] = [
      { type: 'svg', id: 'x', alt: 'x' },
      { type: 'interactive', id: 'y', title: 'Y' },
      { type: 'overview', items: [{ label: 'Z', kind: 'term' }] },
      { type: 'heading', text: 'H' }
    ];
    expect(extractToc(blocks).map((t) => t.text)).toEqual(['H']);
  });

  it('quizSection splits long exams into 3 parts, short stays single', () => {
    expect(quizSection(0, 3, 'pt')).toBe('Prova');
    expect(quizSection(0, 6, 'pt')).toBe('Parte 1 · Conceitos');
    expect(quizSection(2, 6, 'pt')).toBe('Parte 2 · Aplicação');
    expect(quizSection(5, 6, 'pt')).toBe('Parte 3 · Pegadinhas clássicas');
    expect(quizSection(5, 6, 'en')).toBe('Part 3 · Classic pitfalls');
  });
});
