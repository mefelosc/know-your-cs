/**
 * LABORATÓRIO COM IA (movimento 7, docs/metodologia-v3.md §3) — prompt no cliente.
 *
 * Sem backend: o contexto do aluno é o próprio `localStorage`
 * (`kyc-progress-v2`). O prompt é montado aqui, de forma pura e testável, para
 * que a IA:
 *
 * 1. use **só** conceitos de blocos já concluídos (lei do degrau aplicada à IA);
 * 2. **não dê spoiler** das caixas-pretas ainda abertas (`blackboxes.ts`);
 * 3. mude de papel conforme a Parte da Jornada (tutora → revisora → colega).
 *
 * Blocos legados, sem `aiLab`, ganham contexto imediatamente: o fallback usa o
 * `explainPrompt` que os 250 blocos já têm.
 */
import { isBlockDone } from './progress';
import { blackBoxStatus, outstandingBoxes } from './blackboxes';
import type { BlackBoxNote, BlockAiLab, ProgressState } from './types';

export type LabLocale = 'pt' | 'en';

/** Forma mínima de bloco para montar o contexto (SlimBlock satisfaz). */
export interface LabBlock {
  id: string;
  title: string;
  layer?: number;
}

export interface LabCatalog {
  blocks: readonly LabBlock[];
  /** Recursos por bloco (vistos + quiz decidem a conclusão). */
  counts: Record<string, number>;
}

/** Papel da IA por Parte da Jornada (docs/metodologia-v3.md §3, "Contrato com a IA"). */
export type AiRole = 'tutor' | 'reviewer' | 'colleague';

/**
 * Modo de trabalho do laboratório (Spec 2): o padrão `socratic` preserva
 * byte a byte o prompt histórico; os outros dois trocam o pedido por um
 * papel exigente — juiz de provas ou gerador de contraexemplos.
 */
export type AiLabMode = 'socratic' | 'proof_judge' | 'counterexample';

const MODE_LINES: Record<Exclude<AiLabMode, 'socratic'>, { pt: string; en: string }> = {
  proof_judge: {
    pt: 'Modo Juiz de Provas: seja exigente e formal. Cobrá-me o caso base, o passo indutivo, o invariante de laço ou a redução formal que sustenta cada afirmação — e NÃO entregue a prova pronta: aponte o furo e devolva-me a caneta.',
    en: 'Proof-judge mode: be demanding and formal. Require from me the base case, the inductive step, the loop invariant or the formal reduction behind each claim — and do NOT hand me the finished proof: point out the hole and give the pen back to me.'
  },
  counterexample: {
    pt: 'Modo Gerador de Contraexemplos: tente quebrar o código ingênuo. Construa a menor entrada adversária possível — casos de borda de memória/cache, entrada quase ordenada ou intercalação concorrente — e mostre exatamente onde a resposta ingênua falha.',
    en: 'Counterexample-generator mode: try to break the naive code. Build the smallest adversarial input you can — memory/cache edge cases, nearly sorted input or a concurrent interleaving — and show exactly where the naive answer fails.'
  }
};

export function aiRoleForPart(part: number | undefined): AiRole {
  if (part === undefined) return 'tutor';
  if (part <= 2) return 'tutor';
  if (part <= 4) return 'reviewer';
  return 'colleague';
}

const ROLE_LINES: Record<AiRole, { pt: string; en: string }> = {
  tutor: {
    pt: 'Papel: tutora socrática. Explique, pergunte e proponha um exercício por vez; não escreva a solução por mim.',
    en: 'Role: socratic tutor. Explain, ask and propose one exercise at a time; do not write the solution for me.'
  },
  reviewer: {
    pt: 'Papel: revisora. Eu escrevo primeiro; critique o que eu escrever, aponte o caso de borda e proponha um teste.',
    en: 'Role: reviewer. I write first; critique what I write, point out the edge case and propose a test.'
  },
  colleague: {
    pt: 'Papel: colega de trabalho. Pode gerar código, mas eu especifico, testo, leio o diff e respondo pelo resultado.',
    en: 'Role: work colleague. You may generate code, but I specify, test, read the diff and own the result.'
  }
};

/** Blocos concluídos (pleno ou parcial), na ordem do catálogo. */
export function completedBlocks(progress: ProgressState, catalog: LabCatalog): LabBlock[] {
  return catalog.blocks.filter((block) => isBlockDone(progress, block.id, catalog.counts[block.id] ?? 0));
}

export function completedTitles(progress: ProgressState, catalog: LabCatalog): string[] {
  return completedBlocks(progress, catalog).map((block) => block.title);
}

/**
 * Promissórias que continuam abertas para quem já passou por `visited`
 * (normalmente os blocos concluídos + o bloco em estudo). O texto que a IA
 * recebe é **só o termo**: a `description` daria spoiler do mecanismo.
 */
export function spoilerBoxes(
  visited: readonly string[],
  progress: ProgressState,
  catalog: LabCatalog,
  boxes?: readonly BlackBoxNote[]
): BlackBoxNote[] {
  const done = new Set(completedBlocks(progress, catalog).map((block) => block.id));
  const extra = boxes ?? outstandingBoxes(visited, done);
  const seen = new Set(visited);
  return extra.filter((box) => seen.has(box.openedIn) && blackBoxStatus(box, done) === 'aberta');
}

/** Junta os títulos numa linha; corta em `max` para o prompt não virar parede. */
export function formatBlockList(titles: readonly string[], locale: LabLocale, max = 60): string {
  const list = titles.map((title) => title.trim()).filter(Boolean);
  if (!list.length) return '';
  if (list.length <= max) return list.join(' · ');
  const rest = list.length - max;
  const tail = locale === 'pt' ? `(+${rest} anteriores)` : `(+${rest} earlier)`;
  return `${list.slice(0, max).join(' · ')} ${tail}`;
}

/** Troca os tokens conhecidos (`{blocos}`, `{caixas}`, `{bloco}`) pelo contexto. */
export function fillPromptTemplate(
  template: string,
  vars: Record<string, string>
): string {
  return template.replace(/\{([a-z][a-z0-9_-]*)\}/gi, (whole, key: string) => {
    const value = vars[key.toLowerCase()];
    return value === undefined ? whole : value;
  });
}

export interface AiLabInput {
  /** Bloco migrado: quando ausente, cai no `explainPrompt` do legado. */
  aiLab?: BlockAiLab | null;
  blockTitle: string;
  /** Pergunta antiga do bloco (fallback dos 250 legados). */
  explainPrompt?: string;
  locale: LabLocale;
  /** Títulos dos blocos já concluídos, na ordem da escada. */
  done: string[];
  /** Termos das caixas-pretas ainda abertas (sem spoiler). */
  openBoxes: string[];
  /** Parte da Jornada (0–6), decide o papel da IA. */
  part?: number;
  /** Modo do laboratório; omitido = `socratic` (comportamento histórico). */
  mode?: AiLabMode;
  /** Extras do template (ex.: `{carga}` do bloco de system design). */
  extras?: Record<string, string>;
}

/**
 * Prompt final, pronto para colar em qualquer chat. Estrutura fixa:
 *
 * 1. objetivo do laboratório (ou o `explainPrompt` do bloco legado);
 * 2. contexto real do aluno + regra do degrau;
 * 3. muro anti-spoiler das promissórias abertas;
 * 4. papel da IA na Parte atual;
 * 5. o template do bloco, com `{blocos}` já substituído.
 */
export function buildAiLabPrompt(input: AiLabInput): string {
  const { locale } = input;
  const pt = locale === 'pt';
  const lab = input.aiLab ?? null;
  const doneLabel = formatBlockList(input.done, locale);
  const contextLine = doneLabel
    ? pt
      ? `Já estudei ${input.done.length} ${input.done.length === 1 ? 'bloco' : 'blocos'} da Jornada: ${doneLabel}.`
      : `I have studied ${input.done.length} blocks of the Journey: ${doneLabel}.`
    : pt
      ? 'Ainda não marquei nenhum bloco como concluído: trate-me como iniciante absoluto.'
      : 'I have not marked any block as complete yet: treat me as an absolute beginner.';

  const stepRule = pt
    ? 'Regra do degrau: use apenas conceitos que aparecem nessa lista. Se precisar de algo de fora, avise antes, diga em qual bloco eu volto e espere minha resposta.'
    : 'Step rule: use only concepts from that list. If you need something outside it, say so first, name which block I should revisit and wait for my answer.';

  const spoilerLine = input.openBoxes.length
    ? pt
      ? `Caixas-pretas ainda fechadas para mim: ${input.openBoxes.join(' · ')}. Não dê spoiler: pode dizer que o mecanismo existe e em qual bloco abre, mas não explique como funciona por dentro.`
      : `Black boxes still closed for me: ${input.openBoxes.join(' · ')}. No spoilers: you may say the mechanism exists and which block opens it, but do not explain how it works inside.`
    : '';

  const role = ROLE_LINES[aiRoleForPart(input.part)][locale];

  const goal = lab
    ? lab.goal[locale]
    : (input.explainPrompt ?? '').trim() ||
      (pt ? `Explicar ${input.blockTitle} com as minhas palavras.` : `Explain ${input.blockTitle} in my own words.`);

  const mode: AiLabMode = input.mode ?? 'socratic';
  const modeTemplate =
    mode === 'proof_judge'
      ? pt
        ? 'Atue como juiz da minha prova sobre {bloco} (objetivo: {objetivo}). Primeiro peça que eu enuncie a afirmação e a justifique. Depois verifique, um por um: (1) o caso base cobre o menor caso de verdade? (2) o passo indutivo usa de fato a hipótese? (3) o invariante de laço se mantém antes e depois de cada volta? (4) a redução formal termina e não pressupõe o que deve provar? Aponte o primeiro furo, classifique-o (caso base, passo indutivo, invariante de laço ou redução formal) e só então proponha o próximo passo — sem escrever a prova por mim.'
        : 'Act as the judge of my proof about {bloco} (goal: {objetivo}). First ask me to state the claim and justify it. Then check, one by one: (1) does the base case really cover the smallest case? (2) does the inductive step actually use the hypothesis? (3) does the loop invariant hold before and after each iteration? (4) does the formal reduction terminate and avoid assuming what it must prove? Point out the first hole, classify it (base case, inductive step, loop invariant or formal reduction) and only then propose the next step — without writing the proof for me.'
      : mode === 'counterexample'
        ? pt
          ? 'Para {bloco} (objetivo: {objetivo}), gere contraexemplos contra o código ingênuo que eu apresentar — ou, se eu ainda não tiver código, contra a solução óbvia. Para cada candidato: (1) construa a menor entrada adversária que o quebra; (2) se o tema for memória/cache, force o caso de borda (limite, desalinhamento, queda de cache); se for concorrência, exponha a intercalação concorrente errada passo a passo; (3) mostre a saída errada e a esperada, lado a lado. Termine pedindo que eu corrija o meu código antes de gerar o próximo contraexemplo.'
          : 'For {bloco} (goal: {objetivo}), generate counterexamples against the naive code I present — or, if I have no code yet, against the obvious solution. For each candidate: (1) build the smallest adversarial input that breaks it; (2) if the topic is memory/cache, force the edge case (bounds, misalignment, cache eviction); if it is concurrency, expose the wrong concurrent interleaving step by step; (3) show the wrong and the expected output side by side. End by asking me to fix my code before you generate the next counterexample.'
        : '';

  const template =
    mode !== 'socratic'
      ? modeTemplate
      : lab
        ? lab.promptTemplate[locale]
        : pt
          ? `Peça que eu explique ${input.blockTitle} em três frases, aponte o furo da minha explicação e proponha uma pergunta que eu ainda não sei responder.`
          : `Ask me to explain ${input.blockTitle} in three sentences, point out the hole in my explanation and propose one question I cannot answer yet.`;

  const vars: Record<string, string> = {
    ...(input.extras ?? {}),
    blocos: doneLabel || (pt ? '(nenhum bloco concluído ainda)' : '(no completed blocks yet)'),
    bloco: input.blockTitle,
    caixas: input.openBoxes.join(' · '),
    objetivo: goal
  };

  const body = fillPromptTemplate(template.trim(), vars);

  const lines = [
    pt ? `Objetivo do laboratório: ${goal}` : `Lab goal: ${goal}`,
    '',
    pt ? `Contexto do meu progresso (salvo neste navegador). ${contextLine}` : `My progress context (saved in this browser). ${contextLine}`,
    stepRule,
    ...(spoilerLine ? [spoilerLine] : []),
    role,
    ...(mode !== 'socratic' ? [MODE_LINES[mode][locale]] : []),
    '',
    pt ? 'Pedido:' : 'Request:',
    body
  ];
  return lines.join('\n');
}

/** Armadilhas do bloco (paridade pt/en garantida pelo lint do sidecar). */
export function aiLabPitfalls(aiLab: BlockAiLab | null | undefined, locale: LabLocale): string[] {
  if (!aiLab) return [];
  return aiLab.pitfalls[locale] ?? [];
}

/** Comando de verificação: a prova de que a resposta da IA dá para checar. */
export function aiLabVerifyCommand(aiLab: BlockAiLab | null | undefined): string {
  return (aiLab?.verifyCommand ?? '').trim();
}

/** Objetivo socrático exibido no cartão (fallback = pergunta do bloco legado). */
export function aiLabGoal(
  aiLab: BlockAiLab | null | undefined,
  explainPrompt: string | undefined,
  blockTitle: string,
  locale: LabLocale
): string {
  if (aiLab) return aiLab.goal[locale];
  const legacy = (explainPrompt ?? '').trim();
  if (legacy) return legacy;
  return locale === 'pt'
    ? `Explicar ${blockTitle} com as minhas palavras.`
    : `Explain ${blockTitle} in my own words.`;
}
