/**
 * PORTA — a regra de acesso da Jornada (2026-12-13, pedido do dono):
 * um passo por vez. O campo abre quando as dependências de `unlockAfter`
 * fecham 100%; o bloco abre quando o campo abriu e o bloco anterior do mesmo
 * campo está concluído. A matemática (`c1`, `unlockAfter: []`) corre em
 * paralelo desde o começo, como sempre esteve na ordem.
 *
 * Tudo aqui é função pura sobre `ProgressState` + contagem de recursos: a UI
 * só pergunta "posso abrir?" e nunca guarda lista paralela. O resto da tela
 * continua visível como *mapa* — o que muda é que só o próximo passo é clicável.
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
import type { NavigationMode } from './navigationMode';

export interface FieldLock {
  open: boolean;
  /** Campos que ainda faltam fechar para este abrir (vazio quando aberto). */
  missing: FieldMeta[];
}

/**
 * Estado de acesso de um campo: `unlockAfter` 100% concluído (ou `[]`).
 * Campos que já têm bloco concluído continuam abertos mesmo com dependência
 * em falta: progresso antigo (de antes da porta, ou de outra máquina) não é
 * confiscado — o cadeado só impede começar um campo novo fora de hora.
 */
export function fieldLock(
  progress: ProgressState,
  counts: Record<string, number>,
  fieldId: string,
  mode: NavigationMode = 'sequential'
): FieldLock {
  if (mode === 'free') return { open: true, missing: [] };
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return { open: true, missing: [] };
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
 * Estado de acesso de um bloco. Ids desconhecidos abrem (rota antiga/redirect
 * não pode virar tela de bloqueio).
 */
export function blockLock(
  progress: ProgressState,
  counts: Record<string, number>,
  blockId: string,
  mode: NavigationMode = 'sequential'
): BlockLock {
  const pos = blockField(blockId);
  if (!pos) {
    return { open: true, reason: null, field: null, missingFields: [], previousId: null };
  }
  if (mode === 'free') {
    return {
      open: true,
      reason: null,
      field: pos.field,
      missingFields: [],
      previousId: null
    };
  }
  const field = fieldLock(progress, counts, pos.field.id, mode);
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
 * O próximo passo da jornada: o primeiro bloco, na ordem dos campos, que ainda
 * não foi concluído e está aberto. `null` = jornada inteira concluída.
 */
export function nextOpenBlock(
  progress: ProgressState,
  counts: Record<string, number>,
  mode: NavigationMode = 'sequential'
): string | null {
  for (const id of fieldOrder()) {
    if (isBlockDone(progress, id, counts[id] ?? 0)) continue;
    if (mode === 'free' || blockLock(progress, counts, id, mode).open) return id;
  }
  return null;
}
