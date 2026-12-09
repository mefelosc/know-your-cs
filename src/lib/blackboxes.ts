/**
 * LIVRO-RAZÃO de caixas-pretas (lei da promissória, docs/metodologia-v3.md).
 *
 * Zero caixa-preta é impossível: o guia inteiro chega pelo navegador antes de
 * você saber o que é um protocolo. Então toda caixa usada antes da hora vira
 * uma promissória declarada em `data/caixas-pretas.json` — e o lint
 * (`tools/lint_ladder.py`) cobra que toda promissória seja paga depois.
 *
 * `openedIn` emite a dívida (o bloco usa o conceito), `paidIn` a quita (o
 * bloco abre o mecanismo). Nada aqui guarda estado: o status vem do progresso
 * (`kyc-progress-v2`) que o chamador passa como conjunto de blocos concluídos.
 */
import caixas from '../../data/caixas-pretas.json';
import type { BlackBoxLedgerFile, BlackBoxNote, BlackBoxStatus } from './types';

const ledger = caixas as unknown as BlackBoxLedgerFile;

/** Blocos concluídos: Set (progresso) ou lista (testes, prerender). */
export type DoneBlocks = ReadonlySet<string> | readonly string[];

export interface BlackBoxLedgerEntry {
  box: BlackBoxNote;
  status: BlackBoxStatus;
}

function doneSet(done: DoneBlocks): ReadonlySet<string> {
  return done instanceof Set ? done : new Set(done);
}

/** Piso declarado do guia: abaixo dele não há promessa de descer. */
export function blackBoxPiso(): BlackBoxLedgerFile['piso'] {
  return ledger.piso;
}

/** Todas as promissórias, na ordem do arquivo (abertura cronológica da Jornada). */
export function allBlackBoxes(): readonly BlackBoxNote[] {
  return ledger.boxes;
}

export function blackBoxById(id: string): BlackBoxNote | undefined {
  return ledger.boxes.find((box) => box.id === id);
}

/**
 * `paga` quando o bloco que quita a promissória já foi concluído; senão, `aberta`.
 * Promissória `planned` nunca conta como paga: o bloco que a emite ainda não
 * existe na Jornada, então o aluno não chegou a contrair a dívida.
 */
export function blackBoxStatus(box: BlackBoxNote, done: DoneBlocks): BlackBoxStatus {
  if (box.planned) return 'aberta';
  return doneSet(done).has(box.paidIn) ? 'paga' : 'aberta';
}

/**
 * Ficha do bloco: as promissórias que ele emite e as que ele quita.
 * Listas vazias quando o bloco não participa do livro-razão.
 */
export function blockLedger(
  blockId: string,
  done: DoneBlocks
): { openedHere: BlackBoxLedgerEntry[]; paidHere: BlackBoxLedgerEntry[] } {
  const openedHere: BlackBoxLedgerEntry[] = [];
  const paidHere: BlackBoxLedgerEntry[] = [];
  for (const box of ledger.boxes) {
    const status = blackBoxStatus(box, done);
    if (box.openedIn === blockId) openedHere.push({ box, status });
    if (box.paidIn === blockId) paidHere.push({ box, status });
  }
  return { openedHere, paidHere };
}

/**
 * Totais do livro-razão. `planned` são as promissórias cujo bloco de quitação
 * ainda será escrito (fases B/C/D): elas não contam como dívida vencida.
 */
export function ledgerTotals(
  done: DoneBlocks,
  boxes: readonly BlackBoxNote[] = ledger.boxes
): { total: number; paid: number; open: number; planned: number } {
  let paid = 0;
  let planned = 0;
  for (const box of boxes) {
    if (blackBoxStatus(box, done) === 'paga') paid += 1;
    else if (box.planned) planned += 1;
  }
  return { total: boxes.length, paid, open: boxes.length - paid - planned, planned };
}

/**
 * Dívida viva de quem já passou por `visited`: promissórias emitidas nesses
 * blocos e ainda não pagas. É o número que o relatório de dívida v3 mede.
 */
export function outstandingBoxes(
  visited: readonly string[],
  done: DoneBlocks
): BlackBoxNote[] {
  const seen = new Set(visited);
  return ledger.boxes.filter(
    (box) => seen.has(box.openedIn) && blackBoxStatus(box, done) === 'aberta'
  );
}
