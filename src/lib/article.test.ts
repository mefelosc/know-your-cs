import { describe, it, expect } from 'vitest';
import {
  slugify,
  extractToc,
  extractTocKind,
  orderForLearning,
  stepNumbersOrdered,
  quizSection,
  articleWordCount,
  articleSteps,
  stepOfBlock,
  focusSections,
  focusOfBlock,
  readingMinutes,
  splitTryBefore
} from '$lib/article';
import type { ContentBlock } from '$lib/types';

describe('article helpers', () => {
  it('slugify is stable for pt accents', () => {
    expect(slugify('História')).toBe('historia');
    expect(slugify('Contexto: onde isso se encaixa')).toBe('contexto-onde-isso-se-encaixa');
    expect(slugify('Uso: para que serve hoje')).toBe('uso-para-que-serve-hoje');
  });

  it('extractToc lists headings + timeline + figures with stable ids', () => {
    const blocks: ContentBlock[] = [
      { type: 'lede', text: 'x' },
      { type: 'heading', text: 'História' },
      { type: 'paragraph', text: 'y' },
      { type: 'timeline', title: 'Linha do tempo', items: [] },
      { type: 'heading', text: 'História' },
      { type: 'figures', title: 'Atores', items: [] }
    ];
    const toc = extractToc(blocks);
    expect(toc.map((t) => t.text)).toEqual(['História', 'Linha do tempo', 'História', 'Atores']);
    expect(toc.map((t) => t.id)).toEqual(['historia', 'linha-do-tempo', 'historia-2', 'atores']);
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
    expect(quizSection(0, 6, 'pt')).toBe('Parte 1 · Fundamentos');
    expect(quizSection(2, 6, 'pt')).toBe('Parte 2 · Aplicação');
    expect(quizSection(5, 6, 'pt')).toBe('Parte 3 · Armadilhas clássicas');
    expect(quizSection(5, 6, 'en')).toBe('Part 3 · Classic traps');
  });

  it('orderForLearning canonicalizes wiki-v2 order (steps before timeline/figures/video/callout)', () => {
    const blocks: ContentBlock[] = [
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
      'video',
      'callout'
    ]);
  });

  it('mantém glossário e links no lugar canônico', () => {
    const blocks: ContentBlock[] = [
      { type: 'callout', text: 'x' },
      { type: 'keyTerms', items: [{ term: 'T', text: 'def' }] },
      { type: 'links', items: [{ title: 'L', url: 'https://example.com' }] },
      { type: 'paragraph', text: 'p' },
      { type: 'lede', text: 'l' }
    ];
    expect(orderForLearning(blocks).map((b) => b.type)).toEqual(['lede', 'links', 'paragraph', 'keyTerms', 'callout']);
  });

  it('stepNumbersOrdered numbers headings as Etapas in canonical order', () => {
    const ordered: ContentBlock[] = [
      { type: 'lede', text: 'x' },
      { type: 'heading', text: 'A' },
      { type: 'paragraph', text: 'p' },
      { type: 'heading', text: 'B' }
    ];
    expect(stepNumbersOrdered(ordered)).toEqual([null, 1, null, 2]);
  });

  it('extractTocKind keeps kind for Etapa numbering without breaking extractToc', () => {
    const blocks: ContentBlock[] = [
      { type: 'heading', text: 'Passo' },
      { type: 'timeline', items: [] }
    ];
    expect(extractToc(blocks).map((t) => t.text)).toEqual(['Passo', 'Linha do tempo']);
    expect(extractTocKind(blocks).map((t) => t.kind)).toEqual(['heading', 'timeline']);
  });

  it('conta palavras de prosa e ignora código', () => {
    const blocks: ContentBlock[] = [
      { type: 'lede', text: 'uma duas três' },
      { type: 'paragraph', text: 'quatro cinco' },
      { type: 'list', items: ['seis sete', 'oito'] },
      { type: 'timeline', items: [{ year: '2000', title: 'nove', text: 'dez onze' }] },
      { type: 'code', code: 'def nao_conta(): return 1' }
    ];
    expect(articleWordCount(blocks)).toBe(11);
    expect(readingMinutes(blocks)).toBe(1);
  });

  it('tempo de leitura usa 200 wpm, arredonda e nunca promete menos de 1 min', () => {
    const words = (n: number): ContentBlock => ({ type: 'paragraph', text: Array(n).fill('palavra').join(' ') });
    expect(readingMinutes([])).toBe(0);
    expect(readingMinutes([words(1)])).toBe(1);
    expect(readingMinutes([words(400)])).toBe(2);
    expect(readingMinutes([words(500)])).toBe(3);
  });
});

describe('article steps (trilho e modo foco)', () => {
  const blocks: ContentBlock[] = [
    { type: 'lede', text: 'abertura' },
    { type: 'heading', text: 'Etapa 1 — Um' },
    { type: 'paragraph', text: Array(200).fill('palavra').join(' ') },
    { type: 'heading', text: 'Etapa 2 — Dois' },
    { type: 'paragraph', text: 'curta' },
    { type: 'timeline', items: [{ year: '2000', title: 'marco', text: 'fecho' }] }
  ];

  it('agrupa por heading e mantém os extras na última etapa', () => {
    const steps = articleSteps(blocks);
    expect(steps.map((s) => s.n)).toEqual([1, 2]);
    expect(steps[0].headingIndex).toBe(1);
    expect(steps[0].end).toBe(3);
    expect(steps[1].start).toBe(3);
    expect(steps[1].end).toBe(blocks.length);
  });

  it('calcula palavras e minutos por etapa', () => {
    const steps = articleSteps(blocks);
    expect(steps[0].words).toBeGreaterThanOrEqual(200);
    expect(steps[0].minutes).toBe(1);
    // A última etapa absorve a timeline e nunca promete menos de 1 min.
    expect(steps[1].words).toBeGreaterThan(0);
    expect(steps[1].minutes).toBe(1);
  });

  it('stepOfBlock mapeia blocos para a etapa corrente', () => {
    expect(stepOfBlock(blocks)).toEqual([null, 1, 1, 2, 2, 2]);
  });

  it('sem heading não há etapas nem foco', () => {
    const sem = blocks.filter((b) => b.type !== 'heading');
    expect(articleSteps(sem)).toEqual([]);
    expect(stepOfBlock(sem).every((n) => n === null)).toBe(true);
  });
});

describe('focus sections (modo foco coeso D6-A: 6 etapas + extras absorvidos)', () => {
  const make = (): ContentBlock[] => [
    { type: 'lede', text: 'abertura' },
    { type: 'overview', items: [{ label: 'Mapa', kind: 'term' }] },
    { type: 'heading', text: 'Etapa 1 — Um' },
    { type: 'paragraph', text: 'um' },
    { type: 'heading', text: 'Etapa 2 — Dois' },
    { type: 'paragraph', text: Array(200).fill('palavra').join(' ') },
    { type: 'heading', text: 'Etapa 3 — Três' },
    { type: 'paragraph', text: 'três' },
    { type: 'timeline', items: [{ year: '2000', title: 'marco', text: 'fecho' }] },
    { type: 'keyTerms', items: [{ term: 'T', text: 'def' }] },
    { type: 'figures', title: 'Atores', items: [{ name: 'Ada', role: 'r', text: 't' }] },
    { type: 'video', youtubeId: 'x', title: 'V' },
    { type: 'callout', title: 'Para levar', text: 'fim' }
  ];

  it('agrupa em etapas principais sem criar telas soltas para extras', () => {
    const ordered = orderForLearning(make());
    const secs = focusSections(ordered, 'pt');
    expect(secs.map((s) => s.kind)).toEqual(['heading', 'heading', 'heading']);
    expect(secs.map((s) => s.n)).toEqual([1, 2, 3]);
    expect(secs.map((s) => s.title)).toEqual(['Um', 'Dois', 'Três']);
  });

  it('focusOfBlock mapeia overview na Abertura (0), timeline/figures na Etapa 1, video na Etapa 3, callout na última e omite keyTerms', () => {
    const ordered = orderForLearning(make());
    const map = focusOfBlock(ordered, 'pt');
    const at = (type: ContentBlock['type']) => ordered.findIndex((b) => b.type === type);
    expect(map[at('lede')]).toBeNull();
    expect(map[at('overview')]).toBe(0);
    expect(map[at('heading')]).toBe(1);
    expect(map[at('timeline')]).toBe(1);
    expect(map[at('figures')]).toBe(1);
    expect(map[at('video')]).toBe(3);
    expect(map[at('callout')]).toBe(3);
    expect(map[at('keyTerms')]).toBeNull();
  });

  it('sem heading não há seções de foco', () => {
    const ordered = orderForLearning([
      { type: 'lede', text: 'x' },
      { type: 'timeline', items: [] }
    ]);
    expect(focusSections(ordered)).toEqual([]);
    expect(focusOfBlock(ordered).every((n) => n === null)).toBe(true);
  });

  it('mantém table e deepDive dentro da etapa corrente e exclui deepDive da contagem de leitura', () => {
    const blocks: ContentBlock[] = [
      { type: 'lede', text: 'intro' },
      { type: 'heading', text: 'Etapa 1 — Base' },
      { type: 'paragraph', text: 'texto curto' },
      {
        type: 'table',
        title: 'Decisão',
        headers: ['Caso', 'Peça'],
        rows: [['Leitura repetida', 'Cache em memória']]
      },
      {
        type: 'deepDive',
        title: 'Derivação formal',
        paragraphs: [Array(400).fill('derivacao').join(' ')]
      },
      { type: 'callout', text: 'fim' }
    ];
    const ordered = orderForLearning(blocks);
    const map = focusOfBlock(ordered, 'pt');
    expect(map[ordered.findIndex((b) => b.type === 'table')]).toBe(1);
    expect(map[ordered.findIndex((b) => b.type === 'deepDive')]).toBe(1);
    // deepDive recolhido não infla a contagem de leitura padrão
    expect(articleWordCount(ordered)).toBeLessThan(30);
  });

  it('splitTryBefore extrai o rótulo e corpo em PT e nas variações EN existentes', () => {
    expect(splitTryBefore('Tente antes de ler. Desenhe duas chaves em série.')).toEqual({
      label: 'Tente antes de ler',
      body: 'Desenhe duas chaves em série.'
    });
    for (const prefix of [
      'Try before you read',
      'Try this before reading',
      'Try it before reading',
      'Try before reading',
      'Try this before reading on'
    ]) {
      expect(splitTryBefore(`${prefix}. Sketch two switches.`)).toEqual({
        label: prefix,
        body: 'Sketch two switches.'
      });
    }
    expect(splitTryBefore('Um parágrafo comum de introdução.')).toBeNull();
    expect(splitTryBefore('Tente antes de ler.')).toBeNull();
  });
});
