import { describe, expect, it } from 'vitest';
import { get } from 'svelte/store';
import { dict, locale, toggleLocale, tt, type DictKey } from './i18n';

describe('i18n', () => {
  it('mantem paridade 100% entre PT e EN com todas as strings nao vazias', () => {
    const keys = Object.keys(dict) as DictKey[];
    expect(keys.length).toBeGreaterThan(80);
    for (const key of keys) {
      const entry = dict[key];
      expect(typeof entry.pt, `${key}.pt`).toBe('string');
      expect(typeof entry.en, `${key}.en`).toBe('string');
      expect(entry.pt.trim().length, `${key}.pt vazio`).toBeGreaterThan(0);
      expect(entry.en.trim().length, `${key}.en vazio`).toBeGreaterThan(0);
      expect(tt('pt', key)).toBe(entry.pt);
      expect(tt('en', key)).toBe(entry.en);
    }
  });

  it('toggleLocale alterna entre pt e en', () => {
    locale.set('pt');
    expect(get(locale)).toBe('pt');
    toggleLocale();
    expect(get(locale)).toBe('en');
    toggleLocale();
    expect(get(locale)).toBe('pt');
  });
});
