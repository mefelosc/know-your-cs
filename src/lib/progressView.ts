/**
 * MEU PROGRESSO — leituras puras do painel pessoal do aluno (2026-12-26).
 *
 * Calcula domínio por Parte (0–6), domínio por Camada arquitetural (0–7),
 * mapa de lacunas (revisões vencidas, blocos começados sem fechar, matemática
 * chamada pelo que o aluno já estudou, caixas-pretas abertas e projetos de
 * campo pendentes) e histórico recente — tudo puro e testável sobre os stores.
 */
import type { Locale } from './i18n';
import type { ProgressState, BlackBoxNote } from './types';
import type { GamificationState } from './gamification';
import type { ReviewState } from './review';
import type { ProjectProgressState } from './projectProgress';
import { completedRebuildCount, type RebuildProgressState } from './rebuildProgress';
import { FIELDS, blockField, fieldLabel, isFieldDone, type FieldMeta } from './fields';
import { isBlockDone, viewedCount } from './progress';
import { fieldLock, isOnDemandField, nextOpenBlock } from './unlock';
import { LAYERS, partLabel, partsInBlocks } from './layers';
import { getOrderedBlocks, getBlock, resourceCounts } from './curriculum';
import { dueBlocks } from './review';
import { outstandingBoxes } from './blackboxes';
import { fieldProjects } from './projetos';
import { fieldProjectsProgress } from './projectProgress';

export interface FieldMasteryCell {
  field: FieldMeta;
  num: string;
  title: string;
  done: number;
  total: number;
  pct: number;
  status: 'done' | 'active' | 'open' | 'locked';
  onDemand: boolean;
}

export interface PartMastery {
  part: number;
  name: string;
  doneBlocks: number;
  totalBlocks: number;
  doneFields: number;
  totalFields: number;
  pct: number;
  fields: FieldMasteryCell[];
}

export interface LayerMastery {
  layer: number;
  name: string;
  hint: string;
  done: number;
  total: number;
  pct: number;
}

export interface InProgressGap {
  blockId: string;
  title: string;
  fieldTitle: string;
  seen: number;
  totalResources: number;
  bestQuiz: number;
}

export interface MathGap {
  mathId: string;
  mathTitle: string;
  calledByTitles: string[];
}

export interface BlackBoxGap {
  box: BlackBoxNote;
  openedTitle: string;
  paidTitle: string;
  paidFieldLabel: string;
}

export interface ProjectGap {
  fieldId: string;
  fieldTitle: string;
  lastBlockId: string;
  done: number;
  total: number;
}

export interface RecentCompletion {
  blockId: string;
  title: string;
  fieldTitle: string;
  date: string;
}

export interface ProgressSnapshot {
  doneCount: number;
  totalCount: number;
  globalPct: number;
  doneFieldsCount: number;
  totalFieldsCount: number;
  nextId: string | null;
  parts: PartMastery[];
  layers: LayerMastery[];
  dueReviewIds: string[];
  inProgressGaps: InProgressGap[];
  mathGaps: MathGap[];
  blackBoxGaps: BlackBoxGap[];
  projectGaps: ProjectGap[];
  masteredFields: { field: FieldMeta; num: string; title: string }[];
  recentDone: RecentCompletion[];
  completedRebuildsCount: number;
  totalGapCount: number;
}

export function buildProgressSnapshot(
  progress: ProgressState,
  gamification: GamificationState,
  review: ReviewState,
  projects: ProjectProgressState,
  locale: Locale,
  today: string,
  rebuilds: RebuildProgressState = {},
  free = false
): ProgressSnapshot {
  const counts = resourceCounts(locale);
  const catalog = getOrderedBlocks(locale);
  const byId = new Map(catalog.map((e) => [e.block.id, e.block]));

  const doneSet = new Set<string>();
  for (const entry of catalog) {
    const id = entry.block.id;
    if (isBlockDone(progress, id, counts[id] ?? 0)) doneSet.add(id);
  }

  const totalCount = catalog.length;
  const doneCount = doneSet.size;
  const globalPct = totalCount > 0 ? Math.round((doneCount / totalCount) * 100) : 0;
  const nextId = nextOpenBlock(progress, counts, free);

  // 1. Domínio por Parte (0–6) e células por campo
  const parts: PartMastery[] = partsInBlocks(FIELDS).map((part) => {
    const fieldsInPart = FIELDS.filter((f) => f.part === part);
    const cells: FieldMasteryCell[] = fieldsInPart.map((field) => {
      const lbl = fieldLabel(field, locale);
      const total = field.blockIds.length;
      const done = field.blockIds.filter((bid) => doneSet.has(bid)).length;
      const pct = total > 0 ? Math.round((done / total) * 100) : 0;
      const lock = fieldLock(progress, counts, field.id, free);
      const status: FieldMasteryCell['status'] =
        total > 0 && done === total
          ? 'done'
          : done > 0
            ? 'active'
            : lock.open
              ? 'open'
              : 'locked';
      return {
        field,
        num: lbl.num,
        title: lbl.title,
        done,
        total,
        pct,
        status,
        onDemand: isOnDemandField(field.id)
      };
    });
    const doneBlocks = cells.reduce((acc, c) => acc + c.done, 0);
    const totalBlocks = cells.reduce((acc, c) => acc + c.total, 0);
    const doneFields = cells.filter((c) => c.status === 'done').length;
    return {
      part,
      name: partLabel(part, locale).split('· ')[1] ?? partLabel(part, locale),
      doneBlocks,
      totalBlocks,
      doneFields,
      totalFields: cells.length,
      pct: totalBlocks > 0 ? Math.round((doneBlocks / totalBlocks) * 100) : 0,
      fields: cells
    };
  });

  const masteredFields = FIELDS.filter((f) => isFieldDone(progress, counts, f.id)).map((field) => {
    const lbl = fieldLabel(field, locale);
    return { field, num: lbl.num, title: lbl.title };
  });

  // 2. Domínio por Camada arquitetural (0–7, silício → IA)
  const layers: LayerMastery[] = LAYERS.map((meta) => {
    const inLayer = catalog.filter((e) => e.block.layer === meta.layer);
    const done = inLayer.filter((e) => doneSet.has(e.block.id)).length;
    const total = inLayer.length;
    return {
      layer: meta.layer,
      name: meta[locale].name,
      hint: meta[locale].hint,
      done,
      total,
      pct: total > 0 ? Math.round((done / total) * 100) : 0
    };
  });

  // 3a. Lacuna: revisões vencidas hoje
  const dueReviewIds = dueBlocks(review, today);

  // 3b. Lacuna: blocos já começados (materiais vistos ou quiz > 0) mas ainda não fechados
  const inProgressGaps: InProgressGap[] = [];
  for (const field of FIELDS) {
    const fTitle = fieldLabel(field, locale).title;
    for (const bid of field.blockIds) {
      if (doneSet.has(bid)) continue;
      const totalRes = counts[bid] ?? 0;
      const seen = viewedCount(progress, bid, totalRes);
      const bestQuiz = progress.quizBest[bid] ?? 0;
      if (seen > 0 || bestQuiz > 0) {
        inProgressGaps.push({
          blockId: bid,
          title: byId.get(bid)?.title ?? bid,
          fieldTitle: fTitle,
          seen,
          totalResources: totalRes,
          bestQuiz
        });
      }
    }
  }

  // 3c. Lacuna: matemática sob demanda (c1) chamada por blocos já concluídos ou pelo próximo passo
  const mathCallers = new Map<string, string[]>();
  const relevantBlockIds = [...doneSet, ...(nextId ? [nextId] : [])];
  for (const bid of relevantBlockIds) {
    const blk = byId.get(bid);
    if (!blk?.mathJustInTime?.length) continue;
    for (const mathId of blk.mathJustInTime) {
      if (doneSet.has(mathId)) continue;
      if (!byId.has(mathId)) continue;
      const list = mathCallers.get(mathId) ?? [];
      const callerTitle = blk.title ?? bid;
      if (!list.includes(callerTitle)) list.push(callerTitle);
      mathCallers.set(mathId, list);
    }
  }
  const mathGaps: MathGap[] = [...mathCallers.entries()].map(([mathId, calledByTitles]) => ({
    mathId,
    mathTitle: byId.get(mathId)?.title ?? mathId,
    calledByTitles
  }));

  // 3d. Lacuna: caixas-pretas abertas (promissórias emitidas em blocos já concluídos e ainda não pagas)
  const doneList = [...doneSet];
  const blackBoxGaps: BlackBoxGap[] = outstandingBoxes(doneList, doneSet).map((box) => {
    const paidPos = blockField(box.paidIn);
    const paidLbl = paidPos ? fieldLabel(paidPos.field, locale) : null;
    return {
      box,
      openedTitle: getBlock(locale, box.openedIn)?.block.title ?? box.openedIn,
      paidTitle: getBlock(locale, box.paidIn)?.block.title ?? box.paidIn,
      paidFieldLabel: paidLbl
        ? `${locale === 'pt' ? 'Campo' : 'Field'} ${paidLbl.num} — ${paidLbl.title}`
        : ''
    };
  });

  // 3e. Lacuna: projetos práticos pendentes em campos já concluídos 100%
  const projectGaps: ProjectGap[] = [];
  for (const mf of masteredFields) {
    const ideas = fieldProjects(mf.field.id, locale);
    if (!ideas.length) continue;
    const status = fieldProjectsProgress(projects, mf.field.id, ideas.length);
    if (!status.complete) {
      projectGaps.push({
        fieldId: mf.field.id,
        fieldTitle: mf.title,
        lastBlockId: mf.field.blockIds[mf.field.blockIds.length - 1],
        done: status.done,
        total: status.total
      });
    }
  }

  // 4. Histórico recente de conclusões
  const recentDone: RecentCompletion[] = Object.entries(gamification.blocksCompletedAt)
    .filter(([bid]) => doneSet.has(bid))
    .sort((a, b) => (a[1] < b[1] ? 1 : a[1] > b[1] ? -1 : 0))
    .slice(0, 8)
    .map(([blockId, date]) => {
      const pos = blockField(blockId);
      return {
        blockId,
        title: byId.get(blockId)?.title ?? blockId,
        fieldTitle: pos ? fieldLabel(pos.field, locale).title : '',
        date
      };
    });

  const totalGapCount =
    dueReviewIds.length +
    inProgressGaps.length +
    mathGaps.length +
    blackBoxGaps.length +
    projectGaps.length;

  return {
    doneCount,
    totalCount,
    globalPct,
    doneFieldsCount: masteredFields.length,
    totalFieldsCount: FIELDS.length,
    nextId,
    parts,
    layers,
    dueReviewIds,
    inProgressGaps,
    mathGaps,
    blackBoxGaps,
    projectGaps,
    masteredFields,
    recentDone,
    completedRebuildsCount: completedRebuildCount(rebuilds),
    totalGapCount
  };
}
