import { describe, expect, it, beforeEach } from 'vitest';
import { get } from 'svelte/store';
import { freeNav, resetFreeNav, setFreeNav, toggleFreeNav } from './freeNav';

describe('freeNav', () => {
  beforeEach(() => {
    resetFreeNav();
  });

  it('inicia desligado por padrao e alterna via setFreeNav / toggleFreeNav / resetFreeNav', () => {
    expect(get(freeNav)).toBe(false);

    setFreeNav(true);
    expect(get(freeNav)).toBe(true);

    toggleFreeNav();
    expect(get(freeNav)).toBe(false);

    toggleFreeNav();
    expect(get(freeNav)).toBe(true);

    resetFreeNav();
    expect(get(freeNav)).toBe(false);
  });
});
