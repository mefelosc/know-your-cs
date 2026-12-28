import { describe, it, expect } from 'vitest';
import pt from '../../data/curriculum.pt.json';
import artsPt from '../../data/articles.pt.json';
import { FAQ } from './faq';
import { FIELDS } from '$lib/fields';
import type { Area } from '$lib/types';

/**
 * Os números citados no FAQ têm de refletir os dados reais.
 * Se um dia mudarem (bloco novo, questão nova, recurso novo), o teste cobra a
 * atualização do texto do FAQ — foi assim que as contagens ficaram velhas antes.
 */
function numeros() {
  const areas = pt as unknown as Area[];
  const blocos = areas.flatMap((a) => a.blocks);
  const videos = blocos.reduce((n, b) => n + (b.videos?.length ?? 0), 0);
  const livros = blocos.reduce((n, b) => n + (b.books?.length ?? 0), 0);
  const quizzes = blocos.reduce((n, b) => n + (b.quiz?.length ?? 0), 0);
  const sites = new Set<string>();
  for (const b of blocos) for (const r of b.readings ?? []) sites.add(r.url);
  const countWords = (s: unknown) =>
    typeof s === 'string' ? s.split(/\s+/).filter(Boolean).length : 0;
  const palavras = Object.values(artsPt).reduce((total, blocks) => {
    let t = 0;
    for (const b of blocks as {
      text?: string;
      title?: string;
      summary?: string;
      caption?: string;
      paragraphs?: string[];
      headers?: string[];
      rows?: string[][];
      items?: (string | Record<string, unknown>)[];
    }[]) {
      t += countWords(b.text) + countWords(b.title) + countWords(b.summary) + countWords(b.caption);
      for (const p of b.paragraphs ?? []) t += countWords(p);
      for (const h of b.headers ?? []) t += countWords(h);
      for (const row of b.rows ?? []) for (const cell of row ?? []) t += countWords(cell);
      for (const i of b.items ?? []) {
        if (typeof i === 'string') t += countWords(i);
        else if (i && typeof i === 'object') {
          t +=
            countWords(i.term) +
            countWords(i.text) +
            countWords(i.label) +
            countWords(i.name) +
            countWords(i.bio) +
            countWords(i.role) +
            countWords(i.event) +
            countWords(i.desc) +
            countWords(i.title);
        }
      }
    }
    return total + t;
  }, 0);
  return { campos: FIELDS.length, blocos: blocos.length, videos, livros, quizzes, sites: sites.size, palavras };
}

/** O FAQ escreve números com separador de milhar em pt; o teste compara sem pontos. */
const semPonto = (s: string) => s.replace(/\./g, '');

describe('FAQ cita os números reais', () => {
  it('campos, blocos, quiz e recursos batem com os dados', () => {
    const n = numeros();
    const total = n.videos + n.sites + n.livros;
    const texto = semPonto(FAQ.map((f) => f.a.pt.join(' ')).join(' '));
    const esperados = [
      `${n.campos} campos`,
      `${n.blocos} blocos`,
      `${n.quizzes} questões`,
      `${total} recursos`,
      `${n.videos} vídeos`,
      `${n.sites} websites`,
      `${n.livros} livros`
    ];
    for (const e of esperados) expect(texto, `FAQ sem "${e}"`).toContain(e);
  });

  it('a contagem de palavras citada fica a menos de 10 por cento da real', () => {
    const n = numeros();
    const m = FAQ.find((f) => f.id === 'tempo')!.a.pt.join(' ').match(/([\d.]+) mil palavras/);
    expect(m, 'FAQ sem a contagem de palavras').toBeTruthy();
    const citado = parseInt(m![1].replace(/\./g, ''), 10) * 1000;
    expect(Math.abs(citado - n.palavras) / n.palavras).toBeLessThan(0.1);
  });
});
