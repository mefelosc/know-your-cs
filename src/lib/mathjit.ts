/**
 * TRILHO PARALELO DE MATEMÁTICA (v3, §5) — leituras puras para a UI.
 *
 * A Matemática (`c1`) corre em paralelo: nunca é pré-requisito em `requires`,
 * e sim uma chamada no momento do uso. Quem chama declara os blocos de `c1` que
 * cobra em `mathJustInTime`; o outro lado da relação é derivado, não digitado —
 * `usedBy` sai do próprio catálogo, então uma chamada nova aparece sozinha no
 * cartão do bloco de matemática.
 *
 * Aqui só há pergunta e resposta: o cartão "Matemática usada aqui" e o seu
 * inverso "Onde você usa esta matemática" desenham o que estas funções dizem.
 * O status usa a MESMA régua da porta (`isBlockFull` / `isBlockPartial` /
 * `isBlockOpen`): parcial conta como feito, como manda a regra 2026-12-07.
 */
import { isBlockOpen } from './fields';
import { isBlockFull, isBlockPartial } from './progress';
import type { ProgressState } from './types';

/** Forma mínima de um bloco para resolver o trilho (SlimBlock satisfaz). */
export interface MathLinkBlock {
  id: string;
  title?: string;
  mathJustInTime?: string[];
}

/** Marca do estado, a mesma do trilho: ✓ pleno · ◐ parcial · ○ aberto · 🔒 trancado. */
export type MathMark = '✓' | '◐' | '○' | '🔒';

export interface MathLink {
  id: string;
  title: string;
  /** Símbolo exibido (o template não chama função). */
  mark: MathMark;
  /** Concluído pela régua da porta (pleno ou parcial). */
  done: boolean;
  /** Pode ser aberto agora (link clicável), ou só quando `unlockAll`. */
  open: boolean;
}

export interface MathTrackLinks {
  /** Blocos de `c1` que este bloco declara em `mathJustInTime`, na ordem declarada. */
  uses: MathLink[];
  /** Blocos que declaram este, na ordem do catálogo (a relação inversa). */
  usedBy: MathLink[];
  /** Quantos dos `uses` já foram concluídos. */
  usesDone: number;
  /** Quantos dos `usedBy` já foram concluídos. */
  usedByDone: number;
}

const EMPTY: MathTrackLinks = { uses: [], usedBy: [], usesDone: 0, usedByDone: 0 };

/** Marca e estado de um bloco, com a régua da porta. */
export function mathLinkOf(
  block: MathLinkBlock,
  counts: Record<string, number>,
  progress: ProgressState,
  unlockAll = false
): MathLink {
  const total = counts[block.id] ?? 0;
  const full = isBlockFull(progress, block.id, total);
  const partial = !full && isBlockPartial(progress, block.id, total);
  const open = unlockAll || isBlockOpen(progress, counts, block.id);
  const mark: MathMark = full ? '✓' : partial ? '◐' : open ? '○' : '🔒';
  return {
    id: block.id,
    title: block.title ?? block.id,
    mark,
    done: full || partial,
    open
  };
}

/**
 * Os dois lados do trilho de um bloco.
 *
 * `uses` = o que ele chama (ids declarados, resolvidos no catálogo; ids
 * desconhecidos e a auto-referência são ignorados). `usedBy` = quem o chama,
 * derivado do catálogo — reordenar os campos ou renomear blocos ajusta sozinho.
 */
export function mathTrackLinks(
  blockId: string,
  catalog: readonly MathLinkBlock[],
  counts: Record<string, number>,
  progress: ProgressState,
  unlockAll = false
): MathTrackLinks {
  if (!blockId || !catalog.length) return EMPTY;
  const byId = new Map(catalog.map((block) => [block.id, block]));

  const declarados = byId.get(blockId)?.mathJustInTime ?? [];
  const uses: MathLink[] = [];
  const vistos = new Set<string>();
  for (const id of declarados) {
    if (id === blockId || vistos.has(id)) continue;
    const alvo = byId.get(id);
    if (!alvo) continue;
    vistos.add(id);
    uses.push(mathLinkOf(alvo, counts, progress, unlockAll));
  }

  const usedBy: MathLink[] = [];
  for (const outro of catalog) {
    if (outro.id === blockId) continue;
    if (!(outro.mathJustInTime ?? []).includes(blockId)) continue;
    usedBy.push(mathLinkOf(outro, counts, progress, unlockAll));
  }

  return {
    uses,
    usedBy,
    usesDone: uses.filter((link) => link.done).length,
    usedByDone: usedBy.filter((link) => link.done).length
  };
}

/** `true` quando o cartão tem o que mostrar (evita moldura vazia na página). */
export function hasMathTrack(links: MathTrackLinks): boolean {
  return links.uses.length > 0 || links.usedBy.length > 0;
}
