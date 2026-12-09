import { describe, it, expect } from 'vitest';
import { getOrderedBlocks } from '$lib/curriculum';
import { FIELDS } from '$lib/fields';
import { hasMathTrack, mathLinkOf, mathTrackLinks, type MathLinkBlock } from '$lib/mathjit';
import type { ProgressState } from '$lib/types';

const vazio: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };

/** Funde dois recortes de progresso sem perder mapa nenhum. */
function fundir(...estados: ProgressState[]): ProgressState {
  const saida: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {}, tries: {} };
  for (const estado of estados) {
    Object.assign(saida.quizBest, estado.quizBest);
    Object.assign(saida.selfCheck, estado.selfCheck);
    Object.assign(saida.viewed, estado.viewed);
    Object.assign(saida.tries!, estado.tries ?? {});
  }
  return saida;
}

/** Catálogo sintético: dois blocos de c1 chamados por um de c3. */
const CATALOGO: MathLinkBlock[] = [
  { id: 'big-o', title: 'Complexidade (Big-O)', mathJustInTime: [] },
  { id: 'prob-estatistica', title: 'Probabilidade e estatística' },
  { id: 'grafos-intro', title: 'Grafos' },
  { id: 'ordenacao', title: 'Ordenação', mathJustInTime: ['big-o', 'prob-estatistica'] },
  { id: 'hash', title: 'Hash', mathJustInTime: ['big-o', 'big-o', 'sumiu', 'hash'] },
  { id: 'sem-matematica', title: 'Sem matemática' }
];

const CONTAGENS: Record<string, number> = {
  'big-o': 3,
  'prob-estatistica': 3,
  'grafos-intro': 3,
  ordenacao: 4,
  hash: 2,
  'sem-matematica': 1
};

/** Progresso com o bloco 100% (todos os recursos vistos + quiz 100). */
function pleno(id: string, n: number): ProgressState {
  const viewed: Record<string, true> = {};
  for (let i = 0; i < n; i += 1) viewed[`${id}#${i}`] = true;
  return { ...vazio, viewed, quizBest: { [id]: 100 } };
}

/** Progresso parcial: 3 tentativas com 80% e tudo visto. */
function parcial(id: string, n: number): ProgressState {
  const viewed: Record<string, true> = {};
  for (let i = 0; i < n; i += 1) viewed[`${id}#${i}`] = true;
  return { ...vazio, viewed, quizBest: { [id]: 80 }, tries: { [id]: 3 } };
}

describe('trilho de matemática just-in-time (c1)', () => {
  it('resolve os ids declarados na ordem, com o título do catálogo', () => {
    const links = mathTrackLinks('ordenacao', CATALOGO, CONTAGENS, vazio);
    expect(links.uses.map((l) => l.id)).toEqual(['big-o', 'prob-estatistica']);
    expect(links.uses.map((l) => l.title)).toEqual(['Complexidade (Big-O)', 'Probabilidade e estatística']);
  });

  it('ignora id desconhecido, id repetido e auto-referência', () => {
    const links = mathTrackLinks('hash', CATALOGO, CONTAGENS, vazio);
    expect(links.uses.map((l) => l.id)).toEqual(['big-o']);
  });

  it('deriva a relação inversa do catálogo, sem lista paralela', () => {
    const links = mathTrackLinks('big-o', CATALOGO, CONTAGENS, vazio);
    expect(links.usedBy.map((l) => l.id)).toEqual(['ordenacao', 'hash']);
  });

  it('bloco sem trilho devolve os dois lados vazios', () => {
    const links = mathTrackLinks('sem-matematica', CATALOGO, CONTAGENS, vazio);
    expect(links).toEqual({ uses: [], usedBy: [], usesDone: 0, usedByDone: 0 });
    expect(hasMathTrack(links)).toBe(false);
  });

  it('não inventa trilho para bloco fora do catálogo', () => {
    const links = mathTrackLinks('fantasma', CATALOGO, CONTAGENS, vazio);
    expect(links.uses).toEqual([]);
    expect(links.usedBy).toEqual([]);
  });

  it('marca 100% como ✓, 80% com 3 tentativas como ◐ e o resto pelo cadeado', () => {
    const progresso = fundir(pleno('big-o', 3), parcial('prob-estatistica', 3));
    const links = mathTrackLinks('ordenacao', CATALOGO, CONTAGENS, progresso);
    const porId = Object.fromEntries(links.uses.map((l) => [l.id, l]));
    expect(porId['big-o'].mark).toBe('✓');
    expect(porId['big-o'].done).toBe(true);
    expect(porId['prob-estatistica'].mark).toBe('◐');
    expect(porId['prob-estatistica'].done).toBe(true);
    expect(links.usesDone).toBe(2);
  });

  it('conta o concluído do outro lado da relação', () => {
    const links = mathTrackLinks('big-o', CATALOGO, CONTAGENS, pleno('hash', 2));
    expect(links.usedByDone).toBe(1);
  });

  it('só promete link quando o bloco está aberto (ou no modo Dev)', () => {
    // `isBlockOpen` lê FIELDS: um id fora da escada real nunca abre.
    const foraDaEscada = mathLinkOf({ id: 'nao-existe' }, CONTAGENS, vazio);
    expect(foraDaEscada.mark).toBe('🔒');
    expect(foraDaEscada.open).toBe(false);
    const dev = mathLinkOf({ id: 'nao-existe' }, CONTAGENS, vazio, true);
    expect(dev.open).toBe(true);
    expect(dev.mark).toBe('○');
  });

  it('100% de um bloco real de c1 abre o próximo degrau do trilho', () => {
    const indice = getOrderedBlocks('pt').map((entry) => entry.block);
    const contagens = Object.fromEntries(indice.map((b) => [b.id, b.nv + b.nr + b.nb]));
    const c1 = FIELDS.find((f) => f.id === 'c1')!.blockIds;
    const [primeiro, segundo] = c1;
    // Sem progresso, o segundo degrau de c1 está trancado; com o primeiro fechado, abre.
    expect(mathLinkOf({ id: segundo }, contagens, vazio).mark).toBe('🔒');
    const depois = mathLinkOf(
      { id: segundo },
      contagens,
      pleno(primeiro, contagens[primeiro])
    );
    expect(depois.open).toBe(true);
    expect(depois.mark).toBe('○');
    // E um chamador real enxerga a matemática que pede como concluída.
    const chamador = indice.find(
      (b) => !c1.includes(b.id) && (b.mathJustInTime ?? []).length > 0
    );
    expect(chamador, 'algum bloco fora de c1 declara mathJustInTime').toBeDefined();
    const alvo = chamador!.mathJustInTime![0];
    const deFora = mathTrackLinks(
      chamador!.id,
      indice,
      contagens,
      pleno(alvo, contagens[alvo])
    );
    expect(deFora.uses.find((l) => l.id === alvo)?.done).toBe(true);
  });
});

describe('contrato de dados do trilho just-in-time', () => {
  const indice = getOrderedBlocks('pt').map((entry) => entry.block);
  const porId = new Map(indice.map((b) => [b.id, b]));
  const c1 = new Set(FIELDS.find((f) => f.id === 'c1')!.blockIds);

  it('todo id declarado existe e mora em c1', () => {
    const quebrados: string[] = [];
    for (const bloco of indice) {
      for (const id of bloco.mathJustInTime ?? []) {
        if (!porId.has(id) || !c1.has(id)) quebrados.push(`${bloco.id} -> ${id}`);
      }
    }
    expect(quebrados).toEqual([]);
  });

  it('nenhum bloco de c1 se declara chamando c1 (o trilho de lá é `requires`)', () => {
    const intrometidos = indice.filter(
      (b) => c1.has(b.id) && (b.mathJustInTime ?? []).length > 0
    );
    expect(intrometidos.map((b) => b.id)).toEqual([]);
  });

  it('os 17 blocos de c1 têm papel de matemática, parte 0 e carimbo', () => {
    expect(c1.size).toBe(17);
    for (const id of c1) {
      const bloco = porId.get(id);
      expect(bloco, id).toBeDefined();
      expect(bloco?.part, id).toBe(0);
      expect(bloco?.kind, id).toBe('teoria');
      expect(bloco?.asOf, id).toBe('2026-12');
      expect((bloco?.mathRole ?? '').trim(), id).not.toBe('');
      expect(typeof bloco?.layer, id).toBe('number');
    }
  });

  it('todo bloco de matemática citado por alguém existe e tem quem o chame', () => {
    const chamados = new Set(indice.flatMap((b) => b.mathJustInTime ?? []));
    expect(chamados.size).toBeGreaterThanOrEqual(5);
    for (const id of chamados) {
      const links = mathTrackLinks(id, indice, {}, vazio);
      expect(links.usedBy.length, id).toBeGreaterThan(0);
    }
  });
});
