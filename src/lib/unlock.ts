/**
 * PORTA — regra de acesso da Jornada (um passo por vez por padrão; interruptor
 * opcional de Navegação Livre em Configurações ⚙ para quem já programa):
 * - O campo abre quando os blocos obrigatórios de `unlockAfter` fecham 100%;
 * - Dentro do campo, o bloco abre quando o campo abriu e o bloco obrigatório
 *   anterior do mesmo campo está concluído;
 * - EXCEÇÕES (prateleira sob demanda):
 *   1. Matemática (`c1`): todos os 17 blocos abertos desde o início para
 *      qualquer link de "Matemática usada aqui" (`MathJustInTime`).
 *   2. Caixa de Ferramentas do Campo 0 (`ingles-tecnico`, `como-uma-ia-funciona`,
 *      `contrato-com-ia`, `pesquisa-eficaz`): abertos sob demanda desde o dia 1
 *      para o iniciante chegar ao Campo 1 (Contar e calcular) em 3 blocos
 *      essenciais sem ficar preso numa semana de meta-estudo.
 *   `nextOpenBlock()` percorre primeiro os blocos obrigatórios da trilha
 *   principal e só cai na caixa de ferramentas / `c1` quando tudo mais fecha.
 *
 * Tudo aqui é função pura sobre `ProgressState` + contagem de recursos.
 */
import {
  FIELDS,
  blockField,
  fieldOrder,
  unlockDependencies,
  type FieldMeta
} from './fields';
import { isBlockDone } from './progress';
import type { ProgressState } from './types';

/** Campos de prateleira sob demanda: abertos inteiros, fora da fila linear. */
export const ON_DEMAND_FIELD_IDS = new Set<string>(['c1']);

/** Blocos de prateleira sob demanda dentro do Campo 0 (ferramentas de apoio, não bloqueiam Campo 1). */
export const ON_DEMAND_BLOCK_IDS = new Set<string>([
  'ingles-tecnico',
  'como-uma-ia-funciona',
  'contrato-com-ia',
  'pesquisa-eficaz'
]);

export function isOnDemandField(fieldId: string): boolean {
  return ON_DEMAND_FIELD_IDS.has(fieldId);
}

export function isOnDemandBlock(blockId: string): boolean {
  return ON_DEMAND_BLOCK_IDS.has(blockId);
}

/** Blocos de um campo exigidos para liberar o próximo campo na trilha sequencial. */
export function fieldGateBlockIds(field: FieldMeta): string[] {
  return field.blockIds.filter((bid) => !isOnDemandBlock(bid));
}

/** `true` quando todos os blocos obrigatórios do campo foram concluídos (100% no quiz). */
export function isFieldGateComplete(
  progress: ProgressState,
  counts: Record<string, number>,
  fieldId: string
): boolean {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return true;
  const req = fieldGateBlockIds(field);
  return req.length > 0 && req.every((bid) => isBlockDone(progress, bid, counts[bid] ?? 0));
}

export interface FieldLock {
  open: boolean;
  /** Campos que ainda faltam fechar para este abrir (vazio quando aberto). */
  missing: FieldMeta[];
}

/**
 * Estado de acesso de um campo: blocos obrigatórios de `unlockAfter` concluídos
 * (ou `[]`), ou navegação livre ativa em ⚙ (`free = true`).
 * Campos que já têm bloco concluído continuam abertos (grandfathering).
 */
export function fieldLock(
  progress: ProgressState,
  counts: Record<string, number>,
  fieldId: string,
  free = false
): FieldLock {
  const field = FIELDS.find((f) => f.id === fieldId);
  if (!field) return { open: true, missing: [] };
  if (free || isOnDemandField(field.id)) return { open: true, missing: [] };
  const missing = unlockDependencies(field.id).filter(
    (dep) => !isFieldGateComplete(progress, counts, dep.id)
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
 * - Campos sob demanda (`c1` Matemática), blocos sob demanda do Campo 0 e modo
 *   `free = true` abrem livremente.
 */
export function blockLock(
  progress: ProgressState,
  counts: Record<string, number>,
  blockId: string,
  free = false
): BlockLock {
  const pos = blockField(blockId);
  if (!pos) {
    return { open: true, reason: null, field: null, missingFields: [], previousId: null };
  }
  if (free || isOnDemandField(pos.field.id)) {
    return { open: true, reason: null, field: pos.field, missingFields: [], previousId: null };
  }
  const field = fieldLock(progress, counts, pos.field.id, free);
  if (!field.open) {
    return {
      open: false,
      reason: 'field',
      field: pos.field,
      missingFields: field.missing,
      previousId: null
    };
  }
  if (isOnDemandBlock(blockId)) {
    return { open: true, reason: null, field: pos.field, missingFields: [], previousId: null };
  }
  const gateIds = fieldGateBlockIds(pos.field);
  const gateIdx = gateIds.indexOf(blockId);
  if (gateIdx > 0) {
    const previousId = gateIds[gateIdx - 1];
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
 * O próximo passo da jornada: percorre primeiro os blocos obrigatórios da
 * trilha sequencial principal (pulando `c1` e a Caixa de Ferramentas do Campo 0
 * para levar o iniciante direto ao Campo 1 após os 3 blocos essenciais).
 * Quando toda a trilha principal fecha, cai nos blocos sob demanda restantes.
 */
export function nextOpenBlock(
  progress: ProgressState,
  counts: Record<string, number>,
  free = false
): string | null {
  for (const field of FIELDS) {
    if (isOnDemandField(field.id)) continue;
    for (const id of fieldGateBlockIds(field)) {
      if (isBlockDone(progress, id, counts[id] ?? 0)) continue;
      if (blockLock(progress, counts, id, free).open) return id;
    }
  }
  for (const id of fieldOrder()) {
    if (isBlockDone(progress, id, counts[id] ?? 0)) continue;
    if (blockLock(progress, counts, id, free).open) return id;
  }
  return null;
}
