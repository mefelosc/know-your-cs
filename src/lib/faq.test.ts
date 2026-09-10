import { describe, it, expect } from 'vitest';
import { FAQ, FAQ_PAGE } from './faq';

const LOCALES = ['pt', 'en'] as const;

/** Marcadores que o renderizador da página entende: [rótulo](/rota), [rótulo](https://…) e **negrito**. */
function marcadoresOk(texto: string): boolean {
  const semLinks = texto.replace(/\[[^\[\]]+\]\(\/[^)\s]*\)/g, '').replace(/\[[^\[\]]+\]\(https:\/\/[^)\s]+\)/g, '');
  if (semLinks.includes('](') || semLinks.includes('[') || semLinks.includes(']')) return false;
  return (texto.match(/\*\*/g)?.length ?? 0) % 2 === 0;
}

describe('FAQ', () => {
  it('tem pelo menos 12 perguntas', () => {
    expect(FAQ.length).toBeGreaterThanOrEqual(12);
  });

  it('não repete ids', () => {
    const ids = FAQ.map((f) => f.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('toda pergunta existe nos dois idiomas e não está vazia', () => {
    for (const item of FAQ) {
      for (const l of LOCALES) {
        expect(`${item.id}/${l}: ${item.q[l].trim()}`).not.toBe(`${item.id}/${l}: `);
        expect(item.q[l].trim().length).toBeGreaterThan(8);
      }
    }
  });

  it('toda resposta tem ao menos um parágrafo preenchido nos dois idiomas', () => {
    for (const item of FAQ) {
      for (const l of LOCALES) {
        const paras = item.a[l];
        expect(Array.isArray(paras) && paras.length > 0).toBe(true);
        for (const p of paras) expect(p.trim().length).toBeGreaterThan(40);
      }
    }
  });

  it('é tradução, não cópia: nenhum parágrafo longo é idêntico em pt/en', () => {
    const iguais: string[] = [];
    for (const item of FAQ) {
      const pt = item.a.pt;
      const en = item.a.en;
      pt.forEach((p, i) => {
        if (p.length > 40 && p === en[i]) iguais.push(`${item.id}#${i}`);
      });
      if (item.q.pt === item.q.en) iguais.push(`${item.id}#q`);
    }
    expect(iguais).toEqual([]);
  });

  it('paridade de estrutura: mesmas contagens nos dois idiomas', () => {
    for (const item of FAQ) {
      expect(item.a.en.length).toBe(item.a.pt.length);
    }
  });

  it('marcadores de link e negrito estão balanceados', () => {
    const ruins: string[] = [];
    for (const item of FAQ) {
      for (const l of LOCALES) {
        for (const p of item.a[l]) if (!marcadoresOk(p)) ruins.push(`${item.id}/${l}`);
      }
    }
    expect(ruins).toEqual([]);
  });

  it('cabeçalho da página existe nos dois idiomas', () => {
    for (const chave of ['title', 'lede', 'closing'] as const) {
      for (const l of LOCALES) {
        expect(FAQ_PAGE[chave][l].trim().length).toBeGreaterThan(10);
      }
    }
  });
});
