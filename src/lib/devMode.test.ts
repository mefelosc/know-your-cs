import { describe, it, expect } from 'vitest';
import { DEV_AVAILABLE, resolveDevEnv, verifyDevKey, applyDevMarkBlocks } from './devMode';
import { buildDevRows, filterDevRows, groupDevRowsByField, type DevFilterState } from './devExplorer';
import { resourceCounts } from './curriculum';
import { FIELDS } from './fields';
import type { ProgressState } from './types';

function emptyProgress(): ProgressState {
  return { quizBest: {}, selfCheck: {}, viewed: {} };
}

describe('devMode — isolamento exclusivo do desenvolvedor', () => {
  it('DEV_AVAILABLE é booleano estático e acompanha import.meta.env.DEV', () => {
    expect(typeof DEV_AVAILABLE).toBe('boolean');
    expect(DEV_AVAILABLE).toBe(
      import.meta.env.DEV || Boolean((import.meta.env.VITE_KYC_DEV_KEY ?? '').trim())
    );
  });

  it('desabilita completamente em build de produção sem chave local', () => {
    const prod = resolveDevEnv({ DEV: false, VITE_KYC_DEV_KEY: '' });
    expect(prod.isViteDev).toBe(false);
    expect(prod.available).toBe(false);
  });

  it('habilita automaticamente em vite dev local', () => {
    const local = resolveDevEnv({ DEV: true, VITE_KYC_DEV_KEY: '' });
    expect(local.isViteDev).toBe(true);
    expect(local.available).toBe(true);
  });

  it('valida chave privada opcional somente por igualdade exata', () => {
    const preview = resolveDevEnv({ DEV: false, VITE_KYC_DEV_KEY: 'segredo-dev-local' });
    expect(preview.available).toBe(true);
    expect(verifyDevKey('segredo-dev-local', preview.configuredKey)).toBe(true);
    expect(verifyDevKey('segredo-dev-loca', preview.configuredKey)).toBe(false);
    expect(verifyDevKey('errado', preview.configuredKey)).toBe(false);
    expect(verifyDevKey('', preview.configuredKey)).toBe(false);
    expect(verifyDevKey(null, preview.configuredKey)).toBe(false);
    expect(verifyDevKey('qualquer', '')).toBe(false);
  });

  it('applyDevMarkBlocks marca e desmarca quiz + recursos do bloco de forma pura', () => {
    const counts = { 'por-que-computar': 3, 'como-estudar': 2 };
    const marked = applyDevMarkBlocks(emptyProgress(), ['por-que-computar'], counts, true);
    expect(marked.quizBest['por-que-computar']).toBe(100);
    expect(marked.viewed['por-que-computar#0']).toBe(true);
    expect(marked.viewed['por-que-computar#2']).toBe(true);
    expect(marked.viewed['por-que-computar#3']).toBeUndefined();

    const unmarked = applyDevMarkBlocks(marked, ['por-que-computar'], counts, false);
    expect(unmarked.quizBest['por-que-computar']).toBeUndefined();
    expect(unmarked.viewed['por-que-computar#0']).toBeUndefined();
  });
});

describe('devExplorer — visão integral de campos e blocos', () => {
  const counts = resourceCounts('pt');
  const baseFilter: DevFilterState = {
    query: '',
    part: 'all',
    fieldId: 'all',
    kind: 'all',
    layer: 'all',
    status: 'all'
  };

  it('lista todos os 32 campos e 393 blocos em ordem canônica', () => {
    const rows = buildDevRows('pt', emptyProgress(), counts);
    expect(rows.length).toBe(393);
    expect(rows[0].block.id).toBe('por-que-computar');
    const groups = groupDevRowsByField(rows, emptyProgress(), counts, 'pt');
    expect(groups.length).toBe(FIELDS.length);
  });

  it('filtra por slug, parte, campo, camada, tipo e status com precisão', () => {
    const p = applyDevMarkBlocks(emptyProgress(), ['por-que-computar'], counts, true);
    const rows = buildDevRows('pt', p, counts);

    const bySlug = filterDevRows(rows, { ...baseFilter, query: 'aprendizado-por-reforco' });
    expect(bySlug.map((r) => r.block.id)).toEqual(['aprendizado-por-reforco']);

    const doneOnly = filterDevRows(rows, { ...baseFilter, status: 'done' });
    expect(doneOnly.map((r) => r.block.id)).toEqual(['por-que-computar']);

    const part6 = filterDevRows(rows, { ...baseFilter, part: 6 });
    expect(part6.length).toBeGreaterThan(30);
    expect(part6.every((r) => r.field.part === 6)).toBe(true);

    const withMath = filterDevRows(rows, { ...baseFilter, status: 'math' });
    expect(withMath.length).toBeGreaterThan(20);
    expect(withMath.every((r) => r.hasMathJit)).toBe(true);
  });
});
