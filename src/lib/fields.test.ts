import { describe, it, expect } from 'vitest';
import {
  FIELDS,
  allFieldIds,
  getField,
  blockField,
  fieldScore,
  isFieldDone,
  isFieldOpen,
  isBlockOpen,
  unlockDependencies,
  fieldOrder,
  fieldLabel,
  blockNeighbors
} from '$lib/fields';
import { allBlockIds, resourceCounts } from '$lib/curriculum';
import type { ProgressState } from '$lib/types';

const blank: ProgressState = { quizBest: {}, selfCheck: {}, viewed: {} };
const counts = resourceCounts('pt');

function doneState(ids: string[]): ProgressState {
  const viewed: Record<string, true> = {};
  const quizBest: Record<string, number> = {};
  for (const id of ids) {
    quizBest[id] = 100;
    const n = counts[id] ?? 0;
    for (let i = 0; i < n; i++) viewed[`${id}#${i}`] = true;
  }
  return { quizBest, selfCheck: {}, viewed };
}

describe('field layer (fields C0-C21)', () => {
  it('cada campo tem pelo menos 6 blocos', () => {
    FIELDS.forEach((s) => {
      expect(s.blockIds.length, s.id).toBeGreaterThanOrEqual(6);
    });
  });

  it('covers exactly the curriculum blocks, no repeats', () => {
    const flat = FIELDS.flatMap((s) => s.blockIds);
    expect(new Set(flat).size).toBe(flat.length);
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
  });

  it('exposes stable field ids na ordem da jornada', () => {
    expect(allFieldIds()).toEqual([
      'c0',
      'c1',
      'c2',
      'c4',
      'c4b',
      'c3',
      'c5',
      'c10',
      'c8',
      'c6',
      'c7',
      'c9',
      'c11',
      'c12',
      'c14',
      'c16',
      'c13',
      'c18',
      'c17',
      'c15'
    ]);
    expect(getField('c0')?.blockIds).toContain('historia-da-computacao');
    expect(getField('c15')?.blockIds).toContain('etica-tecnologia');
    expect(getField('nope')).toBeUndefined();
  });

  it('field score counts done blocks', () => {
    expect(fieldScore(blank, counts, 'c0')).toEqual({ done: 0, total: getField('c0')!.blockIds.length });
    const one = doneState(['historia-da-computacao']);
    expect(fieldScore(one, counts, 'c0').done).toBe(1);
    expect(isFieldDone(one, counts, 'c0')).toBe(false);
  });

  it('paralelismo real: c0 e c1 abrem com progresso vazio', () => {
    expect(isFieldOpen(blank, counts, 'c0')).toBe(true);
    expect(isFieldOpen(blank, counts, 'c1')).toBe(true);
    expect(isFieldOpen(blank, counts, 'c2')).toBe(false);
  });

  it('c2 abre só com c0 concluído (não espera Matemática)', () => {
    const c0 = doneState(getField('c0')!.blockIds);
    expect(isFieldOpen(c0, counts, 'c2')).toBe(true);
    // Matemática 100% não abre Programação: a dependência é c0, não o vizinho linear.
    expect(isFieldOpen(doneState(getField('c1')!.blockIds), counts, 'c2')).toBe(false);
  });

  it('c4 abre com c2 e c3 espera a arquitetura em C (escada 7A)', () => {
    const c2 = doneState(getField('c2')!.blockIds);
    expect(isFieldOpen(c2, counts, 'c4')).toBe(true);
    expect(isFieldOpen(blank, counts, 'c4')).toBe(false);
    expect(isFieldOpen(c2, counts, 'c3')).toBe(false);
    expect(isFieldOpen(c2, counts, 'c5')).toBe(false);
    expect(isFieldOpen(doneState(getField('c0')!.blockIds), counts, 'c4')).toBe(false);
    // Aplicações web é eletiva: só abre ao fechar o núcleo (c12), não em c2.
    expect(isFieldOpen(c2, counts, 'c14')).toBe(false);
    expect(isFieldOpen(blank, counts, 'c14')).toBe(false);
  });

  it('a escada de unlockAfter é a escada real (fase 7A)', () => {
    const ladder: Record<string, string[]> = {
      c0: [],
      c1: [],
      c2: ['c0'],
      c4: ['c2'],
      c4b: ['c4'],
      c3: ['c2', 'c4b'],
      c5: ['c4b', 'c3'],
      c10: ['c3'],
      c8: ['c5', 'c10'],
      c6: ['c5'],
      c7: ['c3', 'c5', 'c6'],
      c9: ['c7', 'c8'],
      c11: ['c6', 'c7', 'c9'],
      c12: ['c6', 'c11'],
      c14: ['c12'],
      c16: ['c12'],
      c13: ['c12'],
      c18: ['c12'],
      c17: ['c12'],
      c15: ['c12']
    };
    for (const f of FIELDS) expect(f.unlockAfter, f.id).toEqual(ladder[f.id]);
  });

  it('c14, c16, c13, c18, c17 e c15 abrem em paralelo ao fechar c12', () => {
    expect(isFieldOpen(blank, counts, 'c13')).toBe(false);
    expect(isFieldOpen(blank, counts, 'c15')).toBe(false);
    expect(isFieldOpen(blank, counts, 'c16')).toBe(false);
    expect(isFieldOpen(blank, counts, 'c18')).toBe(false);
    expect(isFieldOpen(blank, counts, 'c17')).toBe(false);
    const c12 = doneState(getField('c12')!.blockIds);
    for (const id of ['c14', 'c16', 'c13', 'c18', 'c17', 'c15']) {
      expect(isFieldOpen(c12, counts, id), id).toBe(true);
    }
    // c11 sozinho não basta para as eletivas.
    const c11 = doneState(getField('c11')!.blockIds);
    for (const id of ['c14', 'c16', 'c13', 'c18', 'c17', 'c15']) {
      expect(isFieldOpen(c11, counts, id), id).toBe(false);
    }
    // Paralelas não se destravam por vizinhança linear.
    expect(isFieldOpen(c12, counts, 'c4')).toBe(false);
  });

  it('unlockDependencies devolve os campos que abrem cada campo', () => {
    expect(unlockDependencies('c0')).toEqual([]);
    expect(unlockDependencies('c1')).toEqual([]);
    expect(unlockDependencies('c2').map((f) => f.id)).toEqual(['c0']);
    expect(unlockDependencies('c4').map((f) => f.id)).toEqual(['c2']);
    expect(unlockDependencies('c4b').map((f) => f.id)).toEqual(['c4']);
    expect(unlockDependencies('c3').map((f) => f.id)).toEqual(['c2', 'c4b']);
    expect(unlockDependencies('c14').map((f) => f.id)).toEqual(['c12']);
    expect(unlockDependencies('c16').map((f) => f.id)).toEqual(['c12']);
    expect(unlockDependencies('c13').map((f) => f.id)).toEqual(['c12']);
    expect(unlockDependencies('c18').map((f) => f.id)).toEqual(['c12']);
    expect(unlockDependencies('c17').map((f) => f.id)).toEqual(['c12']);
    expect(unlockDependencies('c10').map((f) => f.id)).toEqual(['c3']);
    expect(unlockDependencies('c8').map((f) => f.id)).toEqual(['c5', 'c10']);
    expect(unlockDependencies('c9').map((f) => f.id)).toEqual(['c7', 'c8']);
    expect(unlockDependencies('nope')).toEqual([]);
    for (const f of FIELDS) {
      expect(f.unlockAfter, f.id).toBeDefined();
      for (const dep of f.unlockAfter ?? []) expect(getField(dep), `${f.id} -> ${dep}`).toBeDefined();
    }
  });

  it('cadeado entre aulas: aula abre com 100% da anterior', () => {
    const f0 = getField('c0')!;
    const [first, second] = f0.blockIds;
    expect(isBlockOpen(blank, counts, first)).toBe(true);
    expect(isBlockOpen(blank, counts, second)).toBe(false);
    const one = doneState([first]);
    expect(isBlockOpen(one, counts, second)).toBe(true);
    // aula da fase trancada segue trancada mesmo com anterior feita
    expect(isBlockOpen(one, counts, getField('c2')!.blockIds[0])).toBe(false);
    expect(isBlockOpen(blank, counts, 'nope')).toBe(false);
  });

  it('blockField localiza a aula', () => {
    expect(blockField('bits-bytes')).toMatchObject({ fieldIdx: 3, blockIdx: getField('c4')!.blockIds.indexOf('bits-bytes') });
    expect(blockField('sockets-pratica')).toMatchObject({ fieldIdx: 9, blockIdx: getField('c6')!.blockIds.indexOf('sockets-pratica') });
    expect(blockField('cuda-fundamentos')).toMatchObject({ fieldIdx: 17, blockIdx: 1 });
    expect(blockField('nope')).toBeNull();
  });

  it('fieldOrder cobre tudo e neighbors navegam o trilho', () => {
    const flat = fieldOrder();
    expect(new Set(flat)).toEqual(new Set(allBlockIds()));
    expect(blockNeighbors('por-que-computar')).toMatchObject({
      prevId: null,
      nextId: 'historia-da-computacao',
      index: 0,
      total: flat.length
    });
    expect(blockNeighbors('historia-da-computacao')).toMatchObject({
      prevId: 'por-que-computar',
      nextId: 'como-estudar',
      index: 1,
      total: flat.length
    });
    expect([null, 'futuro-tendencias']).toContain(blockNeighbors('etica-tecnologia').nextId);
    expect(blockNeighbors('futuro-tendencias').nextId).toBeNull(); // último bloco da jornada
    expect(blockNeighbors(flat[flat.length - 1]).nextId).toBeNull();
    expect(blockNeighbors('nope')).toMatchObject({ prevId: null, nextId: null, index: -1 });
  });

  it('unknown field is closed with zero score', () => {
    expect(isFieldOpen(blank, counts, 'nope')).toBe(false);
    expect(fieldScore(blank, counts, 'nope')).toEqual({ done: 0, total: 0 });
  });

  it('fieldLabel separa número e nome nos dois idiomas (número vem do nome, não do id)', () => {
    const c14 = getField('c14')!; // id fora da ordem numérica: agora é o "Campo 14"
    expect(fieldLabel(c14, 'pt')).toEqual({ num: '14', title: 'Aplicações web' });
    expect(fieldLabel(c14, 'en')).toEqual({ num: '14', title: 'Web Applications' });
    // fase 7A: hardware sobe, Teoria vem antes de Linguagens
    expect(fieldLabel(getField('c4')!, 'pt')).toEqual({ num: '3', title: 'Sistemas digitais' });
    expect(fieldLabel(getField('c4b')!, 'pt')).toEqual({ num: '4', title: 'Arquitetura, Assembly e C' });
    expect(fieldLabel(getField('c3')!, 'pt')).toEqual({ num: '5', title: 'Algoritmos' });
    expect(fieldLabel(getField('c10')!, 'pt')).toEqual({ num: '7', title: 'Teoria' });
    expect(fieldLabel(getField('c8')!, 'pt')).toEqual({ num: '8', title: 'Linguagens' });
    expect(fieldLabel(getField('c6')!, 'pt')).toEqual({ num: '9', title: 'Redes' });
    expect(fieldLabel(getField('c7')!, 'pt')).toEqual({ num: '10', title: 'Bancos de Dados' });
    const c18 = getField('c18')!; // Campo 17, entre IA (16) e Gráficos (18)
    expect(fieldLabel(c18, 'pt')).toEqual({ num: '17', title: 'Computação Paralela e GPUs' });
    expect(fieldLabel(c18, 'en').num).toBe('17');
    const c17 = getField('c17')!; // Campo 18, entre GPU (17) e Fluência (19)
    expect(fieldLabel(c17, 'pt')).toEqual({ num: '18', title: 'Gráficos e interação' });
    expect(fieldLabel(c17, 'en')).toEqual({ num: '18', title: 'Graphics and Interaction' });
    const c15 = getField('c15')!; // antigo Campo 18, agora Campo 19
    expect(fieldLabel(c15, 'pt')).toEqual({ num: '19', title: 'Fluência, carreira e ética' });
    expect(fieldLabel(c15, 'en')).toEqual({ num: '19', title: 'Fluency, career and ethics' });

    for (const f of FIELDS) {
      for (const l of ['pt', 'en'] as const) {
        const { num, title } = fieldLabel(f, l);
        expect(num).toMatch(/^\d+$/);
        expect(title.trim().length).toBeGreaterThan(1); // 'AI' (EN) tem 2 letras e é legítimo
        expect(title).not.toMatch(/^(Campo|Field)\b/);
      }
    }
  });

  it('fieldLabel numera os campos em sequência na ordem da jornada', () => {
    const nums = FIELDS.map((f) => Number(fieldLabel(f, 'pt').num));
    expect(nums).toEqual(nums.map((_, i) => i));
  });

  it('cada campo tem capa do Commons (domínio público, com crédito e creditUrl)', () => {
    for (const f of FIELDS) {
      const c = f.cover;
      expect(c.src, f.id).toMatch(/^https:\/\/(thumb|upload)\.wikimedia\.org\//);
      expect(c.creditUrl, f.id).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
      expect(c.credit.length, f.id).toBeGreaterThan(20);
      for (const l of ['pt', 'en'] as const) {
        expect(c.alt[l].length, `${f.id}/alt/${l}`).toBeGreaterThan(8);
        expect(c.caption[l].length, `${f.id}/caption/${l}`).toBeGreaterThan(20);
      }
    }
  });
});
