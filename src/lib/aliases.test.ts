import { describe, it, expect } from 'vitest';
import {
  BLOCK_ALIASES,
  LEGACY_BLOCK_REDIRECTS,
  aliasBlockId,
  migrateBlockKeys,
  migrateBlockList,
  migrateResourceKeys
} from '$lib/aliases';
import { allBlockIds } from '$lib/curriculum';

describe('aliases de blocos (v3)', () => {
  it('o bloco-mapa mudou de nome e o id antigo aponta para o novo', () => {
    expect(BLOCK_ALIASES['anatomia-do-computador']).toBe('da-tecla-ao-pixel');
    expect(aliasBlockId('anatomia-do-computador')).toBe('da-tecla-ao-pixel');
    expect(aliasBlockId('da-tecla-ao-pixel')).toBe('da-tecla-ao-pixel');
    expect(aliasBlockId('bits-bytes')).toBe('bits-bytes');
  });

  it('o destino do alias existe no currículo e não é o próprio alias', () => {
    const ids = new Set(allBlockIds());
    for (const [oldId, newId] of Object.entries(BLOCK_ALIASES)) {
      expect(ids.has(oldId), `${oldId} ainda publicado`).toBe(false);
      expect(ids.has(newId), `${newId} fora do currículo`).toBe(true);
    }
  });

  it('migrateBlockKeys move o valor e preserva o id novo quando ele já existe', () => {
    expect(migrateBlockKeys({ 'anatomia-do-computador': 100 })).toEqual({
      'da-tecla-ao-pixel': 100
    });
    expect(
      migrateBlockKeys({ 'anatomia-do-computador': 40, 'da-tecla-ao-pixel': 100 })
    ).toEqual({ 'da-tecla-ao-pixel': 100 });
    // sem chave antiga, o mesmo mapa volta por referência (nada mudou)
    const clean = { 'bits-bytes': 100 };
    expect(migrateBlockKeys(clean)).toBe(clean);
  });

  it('migrateResourceKeys preserva o índice do recurso', () => {
    expect(
      migrateResourceKeys({ 'anatomia-do-computador#0': true, 'anatomia-do-computador#4': true })
    ).toEqual({ 'da-tecla-ao-pixel#0': true, 'da-tecla-ao-pixel#4': true });
    expect(migrateResourceKeys({ 'da-tecla-ao-pixel#2': true })).toEqual({
      'da-tecla-ao-pixel#2': true
    });
  });

  it('migrateBlockList renomeia, remove repetição e mantém o resto', () => {
    expect(
      migrateBlockList(['anatomia-do-computador', 'bits-bytes', 'da-tecla-ao-pixel'])
    ).toEqual(['da-tecla-ao-pixel', 'bits-bytes']);
    const clean = ['bits-bytes'];
    expect(migrateBlockList(clean)).toBe(clean);
  });

  it('todo redirect de bloco aponta para um bloco vivo e explica o motivo', () => {
    const ids = new Set(allBlockIds());
    for (const [oldId, redirect] of Object.entries(LEGACY_BLOCK_REDIRECTS)) {
      expect(ids.has(oldId), `${oldId} não deveria estar no currículo`).toBe(false);
      expect(ids.has(redirect.to), `${oldId} -> ${redirect.to}`).toBe(true);
      expect(redirect.why.pt.length, oldId).toBeGreaterThan(20);
      expect(redirect.why.en.length, oldId).toBeGreaterThan(20);
    }
    expect(Object.keys(LEGACY_BLOCK_REDIRECTS)).toEqual(['anatomia-do-computador']);
  });
});
