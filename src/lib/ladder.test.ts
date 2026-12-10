import { describe, it, expect } from 'vitest';
import {
  FIELDS,
  blockField,
  getField,
  isFieldDone,
  isFieldOpen,
  unlockDependencies
} from '$lib/fields';
import { getOrderedBlocks, resourceCounts } from '$lib/curriculum';
import type { ProgressState } from '$lib/types';
import {
  blockChainLinks,
  blockUnlockChildren,
  fieldGraphLinks,
  filterFieldsByStatus,
  type FieldFilter
} from '$lib/ladder';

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

describe('fieldGraphLinks', () => {
  it('cada campo conhece seus pré-requisitos reais (unlockAfter)', () => {
    for (const field of FIELDS) {
      const links = fieldGraphLinks(field.id);
      expect(links.prereqFields.map((f) => f.id), field.id).toEqual(
        unlockDependencies(field.id).map((f) => f.id)
      );
      for (const dep of links.prereqFields) {
        expect(dep.id, `${field.id} -> ${dep.id}`).not.toBe(field.id);
      }
    }
  });

  it('a relação inversa é simétrica: quem destrava é destravado por quem veio antes', () => {
    for (const field of FIELDS) {
      const links = fieldGraphLinks(field.id);
      for (const target of FIELDS) {
        const shouldUnlock = unlockDependencies(target.id).some((dep) => dep.id === field.id);
        expect(
          links.unlocksFields.some((f) => f.id === target.id),
          `${field.id} -> ${target.id}`
        ).toBe(shouldUnlock);
      }
    }
  });

  it('a rampa e a matemática entram em paralelo; a cadeia destrava campo a campo', () => {
    expect(fieldGraphLinks('aprender-a-aprender').prereqFields).toEqual([]);
    expect(fieldGraphLinks('aprender-a-aprender').parallelFromStart).toBe(true);
    expect(fieldGraphLinks('c1').prereqFields).toEqual([]);
    expect(fieldGraphLinks('c1').parallelFromStart).toBe(true);
    expect(fieldGraphLinks('contar-e-calcular').parallelFromStart).toBe(false);

    const security = fieldGraphLinks('c12');
    expect(security.unlocksFields.map((f) => f.id)).toEqual(['c13']);
    const engine = fieldGraphLinks('c9');
    expect(engine.unlocksFields.map((f) => f.id)).toEqual(['c16']);
    const so = fieldGraphLinks('c5');
    expect(so.unlocksFields.map((f) => f.id)).toEqual(
      expect.arrayContaining(['c6', 'c7', 'c8', 'c11', 'embarcados-iot', 'mobile'])
    );
    const cloud = fieldGraphLinks('c16');
    expect(cloud.unlocksFields.map((f) => f.id)).toEqual(
      expect.arrayContaining(['c15'])
    );
    // Eletivas não destravam umas às outras.
    expect(security.unlocksFields.some((f) => f.id === 'c12')).toBe(false);

    const closing = fieldGraphLinks('c15');
    expect(closing.unlocksFields).toEqual([]);
    expect(getField('c15')?.papel).toBe('final');
  });

  it('campo desconhecido devolve listas vazias sem lançar', () => {
    expect(fieldGraphLinks('nope')).toEqual({
      prereqFields: [],
      unlocksFields: [],
      parallelFromStart: false
    });
  });

  it('parallelFromStart bate com a porta de entrada (blank)', () => {
    for (const field of FIELDS) {
      expect(fieldGraphLinks(field.id).parallelFromStart, field.id).toBe(
        isFieldOpen(blank, counts, field.id)
      );
    }
  });
});

describe('filterFieldsByStatus', () => {
  const blankOpen = FIELDS.filter(
    (f) => isFieldOpen(blank, counts, f.id) && !isFieldDone(blank, counts, f.id)
  );

  it("'all' preserva todos os campos na ordem da jornada", () => {
    expect(filterFieldsByStatus(FIELDS, 'all', blank, counts).map((f) => f.id)).toEqual(
      FIELDS.map((f) => f.id)
    );
  });

  it("progresso vazio: 'open' é só a base, o resto está 'locked' e nada 'done'", () => {
    const open = filterFieldsByStatus(FIELDS, 'open', blank, counts).map((f) => f.id);
    expect(open).toEqual(blankOpen.map((f) => f.id));
    expect(open).toEqual(expect.arrayContaining(['aprender-a-aprender', 'c1']));
    expect(open).toEqual(['aprender-a-aprender', 'c1']);
    expect(open).not.toContain('c2');
    expect(filterFieldsByStatus(FIELDS, 'done', blank, counts)).toEqual([]);

    const locked = filterFieldsByStatus(FIELDS, 'locked', blank, counts).map((f) => f.id);
    expect(locked).toContain('c2');
    expect(locked).not.toContain('aprender-a-aprender');
    // Todo campo está em exatamente um dos três estados (open/done/locked).
    expect(new Set([...open, ...locked]).size).toBe(FIELDS.length);
  });

  it('campo concluído sai de open e entra em done; o próximo abre', () => {
    const aprender = doneState(getField('aprender-a-aprender')!.blockIds);
    const open = filterFieldsByStatus(FIELDS, 'open', aprender, counts).map((f) => f.id);
    const done = filterFieldsByStatus(FIELDS, 'done', aprender, counts).map((f) => f.id);
    expect(done).toContain('aprender-a-aprender');
    expect(open).not.toContain('aprender-a-aprender');
    expect(open).toContain('contar-e-calcular');
    expect(open).not.toContain('logica-e-informacao'); // contar ainda não fechou
    expect(filterFieldsByStatus(FIELDS, 'locked', aprender, counts).map((f) => f.id)).not.toContain(
      'contar-e-calcular'
    );
  });

  it('modo Dev (unlockAll) abre todos e não tranca nenhum', () => {
    const open = filterFieldsByStatus(FIELDS, 'open', blank, counts, true).map((f) => f.id);
    expect(open).toEqual(FIELDS.map((f) => f.id));
    expect(filterFieldsByStatus(FIELDS, 'locked', blank, counts, true)).toEqual([]);

    const aprender = doneState(getField('aprender-a-aprender')!.blockIds);
    const openWithDone = filterFieldsByStatus(FIELDS, 'open', aprender, counts, true).map((f) => f.id);
    expect(openWithDone).not.toContain('aprender-a-aprender');
    expect(filterFieldsByStatus(FIELDS, 'done', aprender, counts, true).map((f) => f.id)).toEqual([
      'aprender-a-aprender'
    ]);
  });

  it('filtro desconhecido cai em all (defensivo)', () => {
    expect(
      filterFieldsByStatus(FIELDS, 'nope' as FieldFilter, blank, counts).map((f) => f.id)
    ).toEqual(FIELDS.map((f) => f.id));
  });
});

describe('blockUnlockChildren / blockChainLinks', () => {
  const ordered = getOrderedBlocks('pt').map((entry) => entry.block);

  it('monta pais e filhos diretos do requires (ignora id órfão e auto-referência)', () => {
    const blocks = [
      { id: 'a' },
      { id: 'b', requires: ['a'] },
      { id: 'c', requires: ['a', 'fantasma'] },
      { id: 'd', requires: ['d'] },
      { id: 'e', requires: ['c'] }
    ];
    const a = blockUnlockChildren('a', blocks);
    expect(a.parents).toEqual([]);
    expect(a.children.map((b) => b.id)).toEqual(['b', 'c']);

    const c = blockUnlockChildren('c', blocks);
    expect(c.parents.map((b) => b.id)).toEqual(['a']);
    expect(c.children.map((b) => b.id)).toEqual(['e']);

    expect(blockUnlockChildren('fantasma', blocks)).toEqual({ parents: [], children: [] });
    expect(blockUnlockChildren('d', blocks)).toEqual({ parents: [], children: [] });
  });

  it('no currículo real, filhos são exatamente quem lista o bloco em requires', () => {
    const target = ordered.find((b) => b.id === 'bits-bytes');
    expect(target).toBeDefined();
    const links = blockUnlockChildren('bits-bytes', ordered);
    const expected = ordered.filter(
      (b) => b.id !== 'bits-bytes' && (b.requires ?? []).includes('bits-bytes')
    );
    expect(links.children.map((b) => b.id)).toEqual(expected.map((b) => b.id));
    expect(links.children.length).toBeGreaterThan(0);
    expect(links.parents.map((b) => b.id)).toEqual(target!.requires ?? []);
  });

  it('blockChainLinks completa com anterior/próximo do campo quando o requires não cobre', () => {
    const field = getField('logica-digital')!;
    const middle = field.blockIds[1];
    const links = blockChainLinks(middle, ordered);
    expect(links.prev?.id).toBe(field.blockIds[0]);
    expect(links.next?.id).toBe(field.blockIds[2]);

    const first = blockChainLinks(field.blockIds[0], ordered);
    expect(first.prev).toBeNull();
    const last = blockChainLinks(field.blockIds[field.blockIds.length - 1], ordered);
    expect(last.next).toBeNull();
  });

  it('bloco no fim da jornada não tem próximo; id desconhecido não explode', () => {
    const lastBlock = FIELDS[FIELDS.length - 1].blockIds.slice(-1)[0];
    const last = blockChainLinks(lastBlock, ordered);
    expect(last.next).toBeNull();
    expect(blockChainLinks('nope', ordered)).toEqual({
      parents: [],
      children: [],
      prev: null,
      next: null
    });
    expect(blockField(lastBlock)).not.toBeNull();
  });
});
