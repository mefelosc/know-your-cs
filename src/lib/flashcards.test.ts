import { describe, it, expect } from 'vitest';
import { keyTermCards, shuffleDeck, gradeCounts, unknownCards } from './flashcards';

const verbete = [
  { type: 'lede', items: [{ term: 'ignorar', text: 'só aparece em keyTerms' }] },
  {
    type: 'keyTerms',
    items: [
      { term: 'regra', text: 'Passo fixo que transforma uma anotação em outra.' },
      { term: 'representação', text: 'Forma de anotar a entrada para a regra agir.' },
      { term: 'Regra', text: 'duplicada com outra caixa — deve cair fora' },
      { term: '', text: 'sem termo' },
      { term: 'sem texto', text: '   ' }
    ]
  },
  { type: 'paragraph' },
  { type: 'keyTerms', items: [{ term: 'algoritmo', text: 'Regra repetível por pessoa ou máquina.' }] }
];

describe('keyTermCards', () => {
  it('extrai só dos keyTerms, na ordem, sem duplicar termo', () => {
    expect(keyTermCards(verbete)).toEqual([
      { term: 'regra', text: 'Passo fixo que transforma uma anotação em outra.' },
      { term: 'representação', text: 'Forma de anotar a entrada para a regra agir.' },
      { term: 'algoritmo', text: 'Regra repetível por pessoa ou máquina.' }
    ]);
  });

  it('sem keyTerms (ou items nulos) devolve deck vazio', () => {
    expect(keyTermCards([])).toEqual([]);
    expect(keyTermCards([{ type: 'keyTerms', items: null }])).toEqual([]);
    expect(keyTermCards([{ type: 'paragraph' }])).toEqual([]);
  });
});

describe('shuffleDeck', () => {
  it('embaralha determinístico com rand injetado e não muta o original', () => {
    const deck = ['a', 'b', 'c', 'd'];
    const makeRand = () => {
      const seq = [0.9, 0.1, 0.5];
      let i = 0;
      return () => seq[i++];
    };
    const out = shuffleDeck(deck, makeRand());
    expect([...out].sort()).toEqual(['a', 'b', 'c', 'd']);
    expect(deck).toEqual(['a', 'b', 'c', 'd']);
    expect(out).toEqual(shuffleDeck(deck, makeRand()));
  });
});

describe('gradeCounts / unknownCards', () => {
  const deck = [
    { term: 'a', text: 'A' },
    { term: 'b', text: 'B' },
    { term: 'c', text: 'C' }
  ];

  it('conta sei, não sei e pendentes sobre o deck inteiro', () => {
    expect(gradeCounts(deck, { a: 'know', b: 'dont' })).toEqual({ know: 1, dont: 1, pending: 1 });
    expect(gradeCounts(deck, {})).toEqual({ know: 0, dont: 0, pending: 3 });
  });

  it('unknownCards devolve só os não sabidos, na ordem do deck', () => {
    expect(unknownCards(deck, { a: 'know', b: 'dont', c: 'dont' })).toEqual([
      { term: 'b', text: 'B' },
      { term: 'c', text: 'C' }
    ]);
    expect(unknownCards(deck, { a: 'know' })).toEqual([]);
  });
});
