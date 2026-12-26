/**
 * PORTA — a regra fixa de acesso da Jornada (um passo por vez, sem modo livre):
 * - O campo abre quando as dependências de `unlockAfter` fecham 100%;
 * - Dentro do campo, o bloco abre quando o campo abriu e o bloco anterior do
 *   mesmo campo está concluído;
 * - EXCEÇÃO (prateleira sob demanda): Matemática (`c1`) é paralela e todos os
 *   seus 17 blocos ficam abertos desde o início, para qualquer link de
 *   "Matemática usada aqui" (`MathJustInTime`) funcionar sem tela de cadeado.
 *   `nextOpenBlock()` percorre primeiro a trilha principal e só cai em `c1`
 *   quando todo o restante da Jornada já foi concluído.
 *
 * Tudo aqui é função pura sobre `ProgressState` + contagem de recursos.
 */
import {
  FIELDS,
  blockField,
  fieldOrder,
  isFieldDone,
  unlockDependencies,
  type FieldMeta
} from './fields';
import { isBlockDone } from './progress';
import type { ProgressState } from './types';

/** Campos de prateleira sob demanda: abertos inteiros, fora da fila linear. */
export const ON_DEMAND_FIELD_IDS = new Set<string>(['c1']);

export function isOnDemandField(fieldId: string): boolean {
  return ON_DEMAND_FIELD_IDS.has(fieldId);
}

export interface FieldLock {
  open: boolean;
  /** Campos que ainda faltam fechar para este abrir (vazio quando aberto). */
  missing: FieldMeta[];
}

/**
 * Estado de acesso de um campo: `unlockAfter` 100% concluído (ou `[]`).
 * Campos que já têm bloco concluído continuam abertos mesmo com dependência
 * em falta (grandfathering de progresso antigo).
 */
export function fieldLock(
  progress: ProgressState,
  counts: Record<string, number>,
  fieldId: string
): FieldLock {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return { open: true, missing: [] };
  if (isOnDemandField(field.id)) return { open: true, missing: [] };
  const missing = unlockDependencies(field.id).filter(
    (dep) => !isFieldDone(progress, counts, dep.id)
  );
  const started = field.blockIds.some((bid) => isBlockDone(progress, bid, counts[bid] ?? 0));
  return { open: missing.length === 0 || started, missing };
}

export interface BlockLock {
  open: boolean;
  /** Por que está fechado: o campo inteiro ou o degrau anterior do campo. */
  reason: 'field' | 'previous' | null;
  /** Campo do bloco (null para id desconhecido). */
  field: FieldMeta | null;
  /** Dependências do campo ainda abertas (reason = 'field'). */
  missingFields: FieldMeta[];
  /** Bloco anterior que falta concluir (reason = 'previous'). */
  previousId: string | null;
}

/**
 * Estado de acesso de um bloco.
 * - Ids desconhecidos abrem (rota antiga/redirect não vira tela de bloqueio).
 * - Campos sob demanda (`c1` Matemática) abrem todos os blocos livremente.
 */
export function blockLock(
  progress: ProgressState,
  counts: Record<string, number>,
  blockId: string
): BlockLock {
  const pos = blockField(blockId);
  if (!pos) {
    return { open: true, reason: null, field: null, missingFields: [], previousId: null };
  }
  if (isOnDemandField(pos.field.id)) {
    return { open: true, reason: null, field: pos.field, missingFields: [], previousId: null };
  }
  const field = fieldLock(progress, counts, pos.field.id);
  if (!field.open) {
    return {
      open: false,
      reason: 'field',
      field: pos.field,
      missingFields: field.missing,
      previousId: null
    };
  }
  if (pos.blockIdx > 0) {
    const previousId = pos.field.blockIds[pos.blockIdx - 1];
    if (!isBlockDone(progress, previousId, counts[previousId] ?? 0)) {
      return {
        open: false,
        reason: 'previous',
        field: pos.field,
        missingFields: [],
        previousId
      };
    }
  }
  return { open: true, reason: null, field: pos.field, missingFields: [], previousId: null };
}

/**
 * O próximo passo da jornada: primeiro percorre a trilha sequencial principal
 * (pulando campos sob demanda como `c1`, para não interromper a rampa nem a
 * estrada com 17 blocos de matemática). Quando toda a trilha principal fecha,
 * cai nos blocos restantes dos campos sob demanda. `null` = 100% concluído.
 */
export function nextOpenBlock(
  progress: ProgressState,
  counts: Record<string, number>
): string | null {
  for (const field of FIELDS) {
    if (isOnDemandField(field.id)) continue;
    for (const id of field.blockIds) {
      if (isBlockDone(progress, id, counts[id] ?? 0)) continue;
      if (blockLock(progress, counts, id).open) return id;
    }
  }
  for (const id of fieldOrder()) {
    if (isBlockDone(progress, id, counts[id] ?? 0)) continue;
    if (blockLock(progress, counts, id).open) return id;
  }
  return null;
}
