/**
 * CARTÕES — deck de revisão de um bloco, inspirado no facul.dev (2026-12-11):
 * flashcards antes do quiz, com autoavaliação "sei / não sei" e revisão só
 * dos desconhecidos. As cartas nascem dos `keyTerms` do verbete (termo →
 * definição), então todo bloco tem deck sem dado novo.
 *
 * A sessão (índice, virada, grades) vive no componente; aqui ficam só as
 * leituras puras e testáveis: extrair cartas, embaralhar e contar grades.
 */

export interface Flashcard {
  term: string;
  text: string;
}

export type FlashGrade = 'know' | 'dont';
export type FlashGrades = Record<string, FlashGrade>;

/** Forma mínima de um ContentBlock para extrair os cartões (`items` varia por tipo). */
export interface KeyTermsSource {
  type: string;
  items?: unknown;
}

/**
 * Cartas dos `keyTerms` do verbete, na ordem em que aparecem. Itens sem
 * termo/texto são ignorados; termo repetido (mesma grafia, sem distinguir
 * caixa) fica só na primeira ocorrência — a grade é indexada pelo termo.
 */
export function keyTermCards(blocks: readonly KeyTermsSource[]): Flashcard[] {
  const seen = new Set<string>();
  const cards: Flashcard[] = [];
  for (const block of blocks) {
    if (block.type !== 'keyTerms') continue;
    const items = (
      Array.isArray(block.items) ? block.items : []
    ) as readonly { term?: unknown; text?: unknown }[];
    for (const item of items) {
      const term = typeof item?.term === 'string' ? item.term.trim() : '';
      const text = typeof item?.text === 'string' ? item.text.trim() : '';
      if (!term || !text) continue;
      const key = term.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      cards.push({ term, text });
    }
  }
  return cards;
}

/** Fisher–Yates com fonte de azar injetável (testável e determinística). */
export function shuffleDeck<T>(cards: readonly T[], rand: () => number): T[] {
  const out = [...cards];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(rand() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

/** Contagem das grades sobre o deck inteiro (o que a barra e o resumo mostram). */
export function gradeCounts(
  deck: readonly Flashcard[],
  grades: FlashGrades
): { know: number; dont: number; pending: number } {
  let know = 0;
  let dont = 0;
  for (const card of deck) {
    if (grades[card.term] === 'know') know++;
    else if (grades[card.term] === 'dont') dont++;
  }
  return { know, dont, pending: deck.length - know - dont };
}

/** As cartas ainda não sabidas, na ordem do deck (a fila "revisar só estes"). */
export function unknownCards(deck: readonly Flashcard[], grades: FlashGrades): Flashcard[] {
  return deck.filter((card) => grades[card.term] === 'dont');
}
