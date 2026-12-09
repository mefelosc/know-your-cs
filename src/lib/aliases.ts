/**
 * Alias de blocos aposentados na v3.
 *
 * Quando um bloco muda de id (renomeação com reescrita, caso do mapa do prédio),
 * o progresso antigo não pode virar lixo: na primeira carga ele é movido para o
 * id novo, sem aviso e sem perder tentativa, visto ou melhor nota. A tabela é a
 * única fonte desses pares — progresso, gamificação e revisão leem daqui.
 *
 * Regra: chave antiga só aparece aqui; nada é apagado do navegador de propósito,
 * a migração é idempotente e tolerante a payload antigo.
 */

export const BLOCK_ALIASES: Record<string, string> = {
  'anatomia-do-computador': 'da-tecla-ao-pixel'
};

/** Id canônico de um bloco (devolve o próprio id quando não há alias). */
export function aliasBlockId(blockId: string): string {
  return BLOCK_ALIASES[blockId] ?? blockId;
}

/**
 * Move chaves antigas de um mapa por bloco (`quizBest`, `tries`, `selfCheck`,
 * `blocksCompletedAt`, …) para o id novo. O valor existente no id novo vence,
 * porque ele já foi gravado pela versão atual do site.
 */
export function migrateBlockKeys<T>(map: Record<string, T>): Record<string, T> {
  let changed = false;
  const out: Record<string, T> = { ...map };
  for (const [oldId, newId] of Object.entries(BLOCK_ALIASES)) {
    if (!(oldId in out)) continue;
    const value = out[oldId];
    delete out[oldId];
    if (!(newId in out)) out[newId] = value;
    changed = true;
  }
  return changed ? out : map;
}

/**
 * O mesmo para chaves por recurso (`bloco#índice`), usadas em `viewed` e em
 * `viewsAwarded`. O sufixo é preservado: o índice do recurso não muda com o nome.
 */
export function migrateResourceKeys<T>(map: Record<string, T>): Record<string, T> {
  let changed = false;
  const out: Record<string, T> = { ...map };
  for (const [oldId, newId] of Object.entries(BLOCK_ALIASES)) {
    const prefix = `${oldId}#`;
    for (const key of Object.keys(out)) {
      if (!key.startsWith(prefix)) continue;
      const novo = `${newId}#${key.slice(prefix.length)}`;
      const value = out[key];
      delete out[key];
      if (!(novo in out)) out[novo] = value;
      changed = true;
    }
  }
  return changed ? out : map;
}

/** Renomeia ids dentro de uma lista de blocos (`cleanFirstTry`). */
export function migrateBlockList(list: string[]): string[] {
  if (!list.some((id) => id in BLOCK_ALIASES)) return list;
  return Array.from(new Set(list.map(aliasBlockId)));
}

export interface LegacyBlockRedirect {
  to: string;
  why: { pt: string; en: string };
}

/**
 * Páginas de bloco aposentadas que continuam publicando um stub de redirect
 * estático (`adapter-static` não faz 301 de servidor). Mesma ideia de
 * `LEGACY_FIELD_REDIRECTS` em fields.ts.
 */
export const LEGACY_BLOCK_REDIRECTS: Record<string, LegacyBlockRedirect> = {
  'anatomia-do-computador': {
    to: 'da-tecla-ao-pixel',
    why: {
      pt: 'O bloco deixou de ser uma anatomia de peças soltas e virou o mapa Da tecla ao pixel, o prédio inteiro numa passada.',
      en: 'The block stopped being an anatomy of loose parts and became the From keypress to pixel map, the whole building in one pass.'
    }
  }
};
