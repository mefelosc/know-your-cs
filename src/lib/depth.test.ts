import { describe, it, expect } from 'vitest';
import { DEPTHS, depthMeta, visibleBlocks, level } from '$lib/depth';
import { get } from 'svelte/store';

describe('depth levels (§6)', () => {
  it('tem 4 níveis F/N/D/H com nomes pt/en', () => {
    expect(DEPTHS.map((d) => d.letter)).toEqual(['F', 'N', 'D', 'H']);
    expect(depthMeta(1)).toMatchObject({ letter: 'F', pt: 'Fácil' });
    expect(depthMeta(4).en).toBe('Hardcore');
    expect(depthMeta(9 as never).level).toBe(2);
  });

  it('visibleBlocks: sem minDepth todos veem; minDepth filtra por nível', () => {
    const blocks = [{ type: 'lede', text: 'a' }, { type: 'heading', text: 'b', minDepth: 2 as const }, { type: 'code', language: 'py', code: 'c', minDepth: 3 as const }];
    expect(visibleBlocks(blocks, 1)).toHaveLength(1);
    expect(visibleBlocks(blocks, 2)).toHaveLength(2);
    expect(visibleBlocks(blocks, 4)).toHaveLength(3);
  });

  it('store default é Normal (2)', () => {
    expect(get(level)).toBe(2);
    level.set(3);
    expect(get(level)).toBe(3);
    level.set(2);
  });
});
