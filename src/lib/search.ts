import { writable } from 'svelte/store';
import { getOrderedBlocks } from './curriculum';
import { FIELDS } from './fields';
import type { Locale } from './i18n';

/** Estado da paleta para desempatar modais (o tour nunca abre por cima da busca). */
export const searchPaletteOpen = writable(false);

/**
 * Índice leve da busca global: só o que já está em memória (título do bloco,
 * why, id, campo e área). Nada de rede, nada de backend — 292 itens.
 */
export interface SearchItem {
  id: string;
  title: string;
  why: string;
  fieldId: string;
  fieldName: string;
  areaTitle: string;
}

/** Minúsculas + sem acentos + espaços colapsados. */
export function normalizeSearch(value: string): string {
  return value
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/\s+/g, ' ')
    .trim();
}

export function buildSearchIndex(locale: Locale): SearchItem[] {
  const fieldByBlock = new Map<string, { id: string; name: string }>();
  for (const field of FIELDS) {
    for (const blockId of field.blockIds) {
      fieldByBlock.set(blockId, { id: field.id, name: field[locale].name });
    }
  }
  return getOrderedBlocks(locale).map(({ block, area }) => {
    const field = fieldByBlock.get(block.id);
    return {
      id: block.id,
      title: block.title,
      why: block.why,
      fieldId: field?.id ?? area.id,
      fieldName: field?.name ?? area.title,
      areaTitle: area.title
    };
  });
}

/**
 * Busca instantânea e determinística: todos os tokens precisam aparecer em
 * algum campo do item. Ranking: título (exato > prefixo > contém) > campo >
 * id > why. Devolve os melhores `limit` resultados.
 */
export function searchIndex(items: SearchItem[], query: string, limit = 12): SearchItem[] {
  const q = normalizeSearch(query);
  if (!q) return [];
  // Tokens por letra/número: "hash-dinamica" vira ["hash", "dinamica"] e acha
  // tanto o id com hífen quanto o título com espaço.
  const tokens = q.split(/[^\p{L}\p{N}]+/u).filter(Boolean);

  const hits: { item: SearchItem; score: number }[] = [];
  for (const item of items) {
    const title = normalizeSearch(item.title);
    const why = normalizeSearch(item.why);
    const field = normalizeSearch(item.fieldName);
    const area = normalizeSearch(item.areaTitle);
    const id = normalizeSearch(item.id.replace(/-/g, ' '));
    const haystack = `${title} ${why} ${field} ${area} ${id}`;
    if (!tokens.every((token) => haystack.includes(token))) continue;

    let score = 0;
    if (title === q) score += 120;
    else if (title.startsWith(q)) score += 70;
    else if (title.includes(q)) score += 45;
    const titleWords = title.split(/[^a-z0-9]+/).filter(Boolean);
    if (tokens.every((token) => titleWords.some((word) => word.startsWith(token)))) score += 30;
    if (field.includes(q)) score += 16;
    if (id.includes(q)) score += 12;
    if (why.includes(q)) score += 8;
    score += tokens.reduce((sum, token) => sum + (title.includes(token) ? 4 : 0), 0);
    hits.push({ item, score });
  }

  hits.sort((a, b) => b.score - a.score || a.item.title.localeCompare(b.item.title));
  return hits.slice(0, limit).map(({ item }) => item);
}
