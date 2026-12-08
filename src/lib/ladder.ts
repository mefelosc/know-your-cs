/**
 * ESCADA — leituras puras do grafo que a UI mostra (fase 7B, 2026-12-08).
 *
 * Nada aqui define a ordem: a fonte continua sendo `FIELDS` (campos +
 * `unlockAfter`) e o `requires` de cada bloco no índice leve. Este módulo só
 * responde, de forma testável e 100% dinâmica, três perguntas da interface:
 *
 * 1. que campos vêm antes e depois de um campo (`fieldGraphLinks`);
 * 2. quais campos estão disponíveis, concluídos ou trancados (`filterFieldsByStatus`);
 * 3. quais blocos são base e quais são o próximo degrau de um bloco
 *    (`blockUnlockChildren` / `blockChainLinks`).
 *
 * Reordenar `FIELDS` ou `blockIds` reordena a resposta sozinho — as páginas não
 * guardam lista paralela.
 */
import {
  FIELDS,
  blockField,
  isFieldDone,
  isFieldOpen,
  unlockDependencies,
  type FieldMeta
} from './fields';
import type { ProgressState } from './types';

export interface FieldGraphLinks {
  /** Campos que precisam estar 100% concluídos para este abrir. */
  prereqFields: FieldMeta[];
  /** Campos que abrem quando este fecha (relação inversa de `unlockAfter`). */
  unlocksFields: FieldMeta[];
  /** Entra pelo começo da escada (`unlockAfter: []` ou primeiro campo da lista). */
  parallelFromStart: boolean;
}

/**
 * Vizinhança de um campo na escada: quem o sustenta e quem ele destrava.
 * Campos desconhecidos devolvem listas vazias (nunca lançam).
 */
export function fieldGraphLinks(fieldId: string): FieldGraphLinks {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return { prereqFields: [], unlocksFields: [], parallelFromStart: false };

  const idx = FIELDS.indexOf(field);
  const parallelFromStart =
    field.unlockAfter !== undefined ? field.unlockAfter.length === 0 : idx === 0;

  return {
    prereqFields: unlockDependencies(field.id),
    unlocksFields: FIELDS.filter(
      (other) =>
        other.id !== field.id && unlockDependencies(other.id).some((dep) => dep.id === field.id)
    ),
    parallelFromStart
  };
}

export type FieldFilter = 'all' | 'open' | 'done' | 'locked';

/**
 * Filtra campos para a barra de foco:
 * - `open`: disponíveis agora e ainda não concluídos (o que dá para estudar hoje);
 * - `done`: 100% concluídos (pleno ou parcial, a mesma régua da porta);
 * - `locked`: ainda sem pré-requisitos cumpridos;
 * - `all`: todos, na ordem da jornada.
 * `unlockAll` (modo Dev) trata todo campo como aberto.
 */
export function filterFieldsByStatus(
  fields: FieldMeta[],
  filter: FieldFilter,
  progress: ProgressState,
  counts: Record<string, number>,
  unlockAll = false
): FieldMeta[] {
  return fields.filter((field) => {
    const done = isFieldDone(progress, counts, field.id);
    const open = unlockAll || isFieldOpen(progress, counts, field.id);
    switch (filter) {
      case 'open':
        return open && !done;
      case 'done':
        return done;
      case 'locked':
        return !open && !done;
      default:
        return true;
    }
  });
}

/** Forma mínima de um bloco no índice leve (SlimBlock satisfaz). */
export interface RequiresBlock {
  id: string;
  requires?: string[];
  title?: string;
}

export interface BlockUnlockLinks<B extends RequiresBlock> {
  /** Blocos que este bloco declara em `requires` (a base explícita). */
  parents: B[];
  /** Blocos do índice que exigem este bloco (`"Prepara você para"`). */
  children: B[];
}

/**
 * Pais e filhos diretos de um bloco no grafo `requires`.
 * Ids desconhecidos e auto-referências são ignorados; a ordem é a da lista.
 */
export function blockUnlockChildren<B extends RequiresBlock>(
  blockId: string,
  blocks: B[]
): BlockUnlockLinks<B> {
  const byId = new Map(blocks.map((block) => [block.id, block]));
  const self = byId.get(blockId);
  // Id fora da lista (ou órfão no requires) não é nó do grafo: nada a devolver.
  if (!self) return { parents: [], children: [] };
  const parents = (self.requires ?? [])
    .filter((id) => id !== blockId)
    .map((id) => byId.get(id))
    .filter((block): block is B => block !== undefined);
  const children = blocks.filter(
    (block) => block.id !== blockId && (block.requires ?? []).includes(blockId)
  );
  return { parents, children };
}

export interface BlockChainLinks<B extends RequiresBlock> extends BlockUnlockLinks<B> {
  /** Degrau anterior no trilho do campo (a base que o cadeado realmente cobra). */
  prev: B | null;
  /** Próximo degrau do campo quando ninguém depende deste bloco explicitamente. */
  next: B | null;
}

/**
 * Cadeia viva de um bloco: `requires` explícito + vizinhos do campo.
 * A UI usa `parents`/`children` como links e cai em `prev`/`next` quando o
 * grafo explícito não cobre a base ou o próximo passo.
 */
export function blockChainLinks<B extends RequiresBlock>(
  blockId: string,
  blocks: B[]
): BlockChainLinks<B> {
  const { parents, children } = blockUnlockChildren(blockId, blocks);
  const byId = new Map(blocks.map((block) => [block.id, block]));
  const pos = blockField(blockId);
  let prev: B | null = null;
  let next: B | null = null;
  if (pos) {
    if (pos.blockIdx > 0) {
      prev = byId.get(pos.field.blockIds[pos.blockIdx - 1]) ?? null;
    }
    if (pos.blockIdx + 1 < pos.field.blockIds.length) {
      next = byId.get(pos.field.blockIds[pos.blockIdx + 1]) ?? null;
    }
  }
  return { parents, children, prev, next };
}
