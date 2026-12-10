import { describe, expect, it } from 'vitest';
import { FIELDS } from './fields';
import {
  BRANCH_FIELD_IDS,
  MATH_FIELD_ID,
  MATH_JUST_IN_TIME_LINKS,
  TRUNK_FIELD_IDS,
  classifiedFieldIds,
  fieldCategory,
  isHighlightedInLens,
  mathLinkDestinations,
  mathLinksForField,
  type MapLens
} from './mapLenses';

const ALL_LENSES: MapLens[] = ['all', 'trunk', 'branches', 'math'];
const EXPECTED_DESTINATIONS = [
  'logica-e-informacao',
  'c3',
  'c10',
  'c12',
  'c13',
  'c17',
  'c18',
  'computacao-quantica'
];

describe('prancha das 3 lentes: partição dos 32 campos', () => {
  it('Tronco tem 17 campos, Ramos têm 14 e a Matemática é c1', () => {
    expect(TRUNK_FIELD_IDS).toHaveLength(17);
    expect(BRANCH_FIELD_IDS).toHaveLength(14);
    expect(MATH_FIELD_ID).toBe('c1');
  });

  it('Tronco + Ramos + c1 somam os 32 campos de FIELDS', () => {
    expect(TRUNK_FIELD_IDS.length + BRANCH_FIELD_IDS.length + 1).toBe(32);
    expect(FIELDS).toHaveLength(32);
    expect(classifiedFieldIds()).toHaveLength(32);
    expect(new Set(classifiedFieldIds())).toEqual(new Set(FIELDS.map((f) => f.id)));
  });

  it('não há colisão entre Tronco, Ramos e Matemática', () => {
    const all = [MATH_FIELD_ID, ...TRUNK_FIELD_IDS, ...BRANCH_FIELD_IDS];
    expect(new Set(all).size).toBe(all.length);
    expect(TRUNK_FIELD_IDS).not.toContain(MATH_FIELD_ID);
    expect(BRANCH_FIELD_IDS).not.toContain(MATH_FIELD_ID);
  });

  it('todo id classificado existe em FIELDS', () => {
    const ids = new Set(FIELDS.map((f) => f.id));
    for (const id of [MATH_FIELD_ID, ...TRUNK_FIELD_IDS, ...BRANCH_FIELD_IDS]) {
      expect(ids.has(id), id).toBe(true);
    }
  });

  it('fieldCategory classifica cada campo conhecido', () => {
    expect(fieldCategory('c1')).toBe('math');
    expect(fieldCategory('aprender-a-aprender')).toBe('trunk');
    expect(fieldCategory('c3')).toBe('trunk');
    expect(fieldCategory('c7')).toBe('trunk');
    expect(fieldCategory('c13')).toBe('branches');
    expect(fieldCategory('computacao-quantica')).toBe('branches');
    expect(fieldCategory('c15')).toBe('branches');
  });

  it('fieldCategory devolve undefined para id desconhecido', () => {
    expect(fieldCategory('nao-existe')).toBeUndefined();
    expect(fieldCategory('')).toBeUndefined();
  });
});

describe('MATH_JUST_IN_TIME_LINKS', () => {
  it('declara os 8 destinos a partir de c1, todos existentes em FIELDS', () => {
    expect(MATH_JUST_IN_TIME_LINKS).toHaveLength(8);
    expect(mathLinkDestinations()).toEqual(EXPECTED_DESTINATIONS);
    const ids = new Set(FIELDS.map((f) => f.id));
    for (const link of MATH_JUST_IN_TIME_LINKS) {
      expect(link.from).toBe('c1');
      expect(ids.has(link.from)).toBe(true);
      expect(ids.has(link.to), link.to).toBe(true);
      expect(link.pt.trim()).not.toBe('');
      expect(link.en.trim()).not.toBe('');
    }
    expect(new Set(mathLinkDestinations()).size).toBe(8);
  });

  it('mathLinksForField: c1 tem as 8 saídas; destino tem a sua; demais, nenhuma', () => {
    const fromMath = mathLinksForField('c1');
    expect(fromMath.map((l) => l.to)).toEqual(EXPECTED_DESTINATIONS);

    const toC3 = mathLinksForField('c3');
    expect(toC3).toHaveLength(1);
    expect(toC3[0].from).toBe('c1');
    expect(toC3[0].to).toBe('c3');

    expect(mathLinksForField('computacao-quantica')).toHaveLength(1);
    expect(mathLinksForField('bancada')).toEqual([]);
    expect(mathLinksForField('nao-existe')).toEqual([]);
  });
});

describe('isHighlightedInLens', () => {
  it("lente 'all' realça todo campo conhecido e nenhum desconhecido", () => {
    for (const f of FIELDS) {
      expect(isHighlightedInLens(f.id, 'all'), f.id).toBe(true);
    }
    expect(isHighlightedInLens('nao-existe', 'all')).toBe(false);
  });

  it("lente 'trunk' realça exatamente os 17 do Tronco", () => {
    const highlighted = FIELDS.filter((f) => isHighlightedInLens(f.id, 'trunk')).map((f) => f.id);
    expect(highlighted).toHaveLength(17);
    expect(new Set(highlighted)).toEqual(new Set(TRUNK_FIELD_IDS));
    expect(isHighlightedInLens('c1', 'trunk')).toBe(false);
    expect(isHighlightedInLens('c13', 'trunk')).toBe(false);
  });

  it("lente 'branches' realça exatamente os 14 Ramos", () => {
    const highlighted = FIELDS.filter((f) => isHighlightedInLens(f.id, 'branches')).map(
      (f) => f.id
    );
    expect(highlighted).toHaveLength(14);
    expect(new Set(highlighted)).toEqual(new Set(BRANCH_FIELD_IDS));
    expect(isHighlightedInLens('c1', 'branches')).toBe(false);
    expect(isHighlightedInLens('c5', 'branches')).toBe(false);
  });

  it("lente 'math' realça c1 e os 8 destinos just-in-time", () => {
    const highlighted = FIELDS.filter((f) => isHighlightedInLens(f.id, 'math')).map((f) => f.id);
    expect(new Set(highlighted)).toEqual(new Set(['c1', ...EXPECTED_DESTINATIONS]));
    expect(highlighted).toHaveLength(9);
    expect(isHighlightedInLens('bancada', 'math')).toBe(false);
  });

  it('nenhuma lente realça id desconhecido', () => {
    for (const lens of ALL_LENSES) {
      expect(isHighlightedInLens('desconhecido-xyz', lens), lens).toBe(false);
    }
  });
});
