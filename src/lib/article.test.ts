import { describe, it, expect } from 'vitest';
import { slugify, extractToc, extractTocKind, orderForLearning, stepNumbersOrdered, galleryFor, quizSection } from '$lib/article';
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

  it('orderForLearning canonicalizes wiki-v2 order (steps before timeline/figures/keyTerms/video/callout)', () => {
    const blocks: ContentBlock[] = [
      { type: 'keyTerms', items: [{ term: 'AB', definition: 'long enough definition here' }] },
      { type: 'heading', text: 'Passo 1' },
      { type: 'paragraph', text: 'passo' },
      { type: 'lede', text: 'lede' },
      { type: 'video', youtubeId: 'dQw4w9WgXcQ', title: 'V' },
      { type: 'timeline', items: [{ year: '2000', title: 'T', text: 'texto longo o suficiente' }] },
      { type: 'callout', text: 'estude assim' },
      { type: 'figures', items: [] }
    ];
    const ordered = orderForLearning(blocks);
    expect(ordered.map((b) => b.type)).toEqual([
      'lede',
      'heading',
      'paragraph',
      'timeline',
      'figures',
      'keyTerms',
      'video',
      'callout'
    ]);
  });

  it('stepNumbersOrdered numbers headings as Etapas in canonical order', () => {
    const ordered: ContentBlock[] = [
      { type: 'lede', text: 'x' },
      { type: 'heading', text: 'A' },
      { type: 'paragraph', text: 'p' },
      { type: 'heading', text: 'B' },
      { type: 'keyTerms', items: [] }
    ];
    expect(stepNumbersOrdered(ordered)).toEqual([null, 1, null, 2, null]);
  });

  it('extractTocKind keeps kind for Etapa numbering without breaking extractToc', () => {
    const blocks: ContentBlock[] = [
      { type: 'heading', text: 'Passo' },
      { type: 'timeline', items: [] }
    ];
    expect(extractToc(blocks).map((t) => t.text)).toEqual(['Passo', 'Linha do tempo']);
    expect(extractTocKind(blocks).map((t) => t.kind)).toEqual(['heading', 'timeline']);
  });

  it('galleryFor collects cover + images + figures deduped', () => {
    const g = galleryFor({
      cover: { src: 'https://upload.wikimedia.org/c.jpg', alt: 'capa alt' },
      content: [
        { type: 'image', src: 'https://upload.wikimedia.org/i.jpg', alt: 'img', caption: 'c' },
        { type: 'figures', items: [{ name: 'Ada', role: 'matemática', text: 'texto longo aqui', src: 'https://upload.wikimedia.org/i.jpg' }] }
      ]
    });
    expect(g.map((x) => x.kind)).toEqual(['cover', 'image']);
  });
});
