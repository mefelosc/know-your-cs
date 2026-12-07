import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

export type Locale = 'pt' | 'en';

const KEY = 'kyc-lang';

function initialLocale(): Locale {
  if (!browser) return 'pt';
  const saved = localStorage.getItem(KEY);
  if (saved === 'pt' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt';
}

export const locale = writable<Locale>(initialLocale());

if (browser) {
  locale.subscribe((l) => {
    localStorage.setItem(KEY, l);
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  });
}

export function toggleLocale() {
  locale.update((l) => (l === 'pt' ? 'en' : 'pt'));
}

const dict = {
  nav_path: { pt: 'Jornada', en: 'Journey' },
  nav_faq: { pt: 'FAQ', en: 'FAQ' },
  how_1_t: { pt: '1. Ordem sugerida', en: '1. Suggested order' },
  how_1_d: {
    pt: 'Siga de cima para baixo e pule o que já domina. Matemática pode correr em paralelo desde o início.',
    en: 'Go top to bottom, skipping what you already own. Math can run in parallel from the start.'
  },
  how_2_t: { pt: '2. Quiz 100%', en: '2. 100% quizzes' },
  how_2_d: {
    pt: 'A prova cobra de verdade: marque tudo como visto e crave 100%. Sem cadeado, e sem desculpa.',
    en: 'The test means business: mark everything seen and nail 100%. No locks, and no excuses.'
  },
  how_3_t: { pt: '3. Três níveis', en: '3. Three levels' },
  how_3_d: {
    pt: 'Intro, Core e Avançado, como no OSSU: básico primeiro, eletivas por interesse.',
    en: 'Intro, Core and Advanced, as in OSSU: basics first, electives by interest.'
  },
  topics: { pt: 'blocos', en: 'blocks' },
  trilhas_title: { pt: 'Trilhas do campo', en: 'Field tracks' },
  trilha_label: { pt: 'Trilha', en: 'Track' },
  chain_current: { pt: 'Trilha atual', en: 'Current track' },
  level_current: { pt: 'Nível atual', en: 'Current level' },
  fact_track: { pt: 'Trilha', en: 'Track' },
  continue_cta: { pt: 'Continue', en: 'Continue' },
  continue_here: { pt: 'sua vez', en: 'your turn' },
  drag_explore: { pt: 'Arraste para explorar', en: 'Drag to explore' },
  questions: { pt: 'questões', en: 'questions' },
  learn_tab: { pt: 'Estudar', en: 'Study' },
  quiz_tab: { pt: 'Quiz', en: 'Quiz' },
  video: { pt: 'Vídeos', en: 'Videos' },
  reading: { pt: 'Websites', en: 'Websites' },
  book: { pt: 'Livros', en: 'Books' },
  go_deeper: { pt: 'Aprofunde-se', en: 'Go deeper' },
  explain_check: { pt: 'Você consegue explicar isso?', en: 'Can you explain this?' },
  can_explain: { pt: 'Sei explicar', en: 'I can explain' },
  almost: { pt: 'Mais ou menos', en: 'Sort of' },
  cannot: { pt: 'Ainda não', en: 'Not yet' },
  check_answer: { pt: 'Verificar', en: 'Check' },
  next: { pt: 'Próximo', en: 'Next' },
  finish: { pt: 'Ver resultado', en: 'See result' },
  retry: { pt: 'Refazer o quiz', en: 'Retake the quiz' },
  passed: { pt: '100%, bloco dominado.', en: '100%, block mastered.' },
  passed_partial: { pt: '80%+ após 3 tentativas, bloco parcial, pode avançar.', en: '80%+ after 3 tries, partial block, you may move on.' },
  failed: { pt: 'Precisa de 100%. Revise e tente de novo.', en: 'You need 100%. Review and retry.' },
  failed_partial_hint: { pt: 'Após 3 tentativas, 80% libera o próximo como parcial.', en: 'After 3 tries, 80% unlocks the next as partial.' },
  reset: { pt: 'Zerar progresso local', en: 'Reset local progress' },
  language: { pt: 'Idioma', en: 'Language' },
  theme: { pt: 'Tema', en: 'Theme' },
  done_label: { pt: 'Concluído', en: 'Done' },
  partial_label: { pt: 'Parcial', en: 'Partial' },
  seen_of: { pt: 'vistos', en: 'seen' },
  quiz_locked_hint: {
    pt: 'Marque tudo como visto e o quiz libera.',
    en: 'Mark everything as seen and the quiz unlocks.'
  },
  streak_title: { pt: 'Sequência', en: 'Streak' },
  tips_1_t: { pt: 'Ordem com folga', en: 'Loose order' },
  tips_1_d: {
    pt: 'Siga a ordem sugerida, mas pule sem culpa o que você já domina. Travou? Volte uma etapa: quase sempre é pré-requisito.',
    en: 'Follow the suggested order, but guiltlessly skip what you own. Stuck? Go back one step: almost always a prerequisite.'
  },
  tips_2_t: { pt: 'Matemática em paralelo', en: 'Math in parallel' },
  tips_2_d: {
    pt: 'Lógica e probabilidade rendem mais junto do código do que antes dele. Intercale, não empilhe.',
    en: 'Logic and probability pay off alongside code, not before it. Interleave, don’t stack.'
  },
  tips_3_t: { pt: 'Recordação ativa', en: 'Active recall' },
  tips_3_d: {
    pt: 'Quiz 100% para domínio pleno; após três tentativas, 80% marca uma conclusão parcial. Explique em voz alta: o esforço de lembrar é o que fixa.',
    en: 'A 100% quiz means full mastery; after three attempts, 80% marks partial completion. Explain out loud: retrieval effort is what sticks.'
  },
  tips_4_t: { pt: 'Constância vence intensidade', en: 'Consistency beats intensity' },
  tips_4_d: {
    pt: '1h por dia supera 7h no sábado. Marque vistos, durma sobre o assunto e volte sempre.',
    en: '1h daily beats 7h on Saturday. Mark seen, sleep on it, keep coming back.'
  },
  up_next: { pt: 'Próximo', en: 'Up next' },
  toc_title: { pt: 'Nesta página', en: 'On this page' },
  fact_sheet: { pt: 'Ficha do bloco', en: 'Block at a glance' },
  fact_area: { pt: 'Campo', en: 'Field' },
  fact_step: { pt: 'Bloco', en: 'Block' },
  fact_resources: { pt: 'Recursos', en: 'Resources' },
  fact_exam: { pt: 'Quiz', en: 'Quiz' },
  fact_questions: { pt: 'questões', en: 'questions' },
  exam_title: { pt: 'Quiz do bloco', en: 'Block quiz' },
  exam_sub: { pt: '100% é domínio pleno; 80% após três tentativas libera a sequência como parcial.', en: '100% is full mastery; 80% after three attempts unlocks the sequence as partial.' },
  start_exam: { pt: 'Fazer o quiz (100% para domínio) →', en: 'Take the quiz (100% for mastery) →' },
  footer_note: {
    pt: 'Cada bloco pede recursos vistos + 100% para domínio pleno; após três tentativas, 80% libera como parcial.',
    en: 'Each block asks for seen resources + 100% for full mastery; after three attempts, 80% unlocks it as partial.'
  },
  circuit_kicker: { pt: 'Jornada · do alicerce à fluência', en: 'Journey · from bedrock to fluency' },
  brief_kicker: { pt: 'uma breve história', en: 'a brief history' },
  brief_p1: {
    pt: 'Há 5 mil anos, o ábaco transformava contas em movimento de contas. No século XIX, Babbage desenhou uma máquina que nunca foi construída, e Ada Lovelace escreveu para ela o primeiro algoritmo da história.',
    en: 'Five thousand years ago, the abacus turned counting into moving beads. In the 19th century, Babbage designed a machine that was never built, and Ada Lovelace wrote the first algorithm in history for it.'
  },
  brief_p2: {
    pt: 'Em 1936, Alan Turing descreveu, no papel, o que toda máquina pode e não pode calcular. Dez anos depois, o ENIAC ocupava uma sala inteira; vinte anos depois, o transistor cabia na ponta do dedo. Dali ao PC, à web e ao celular, o padrão se repetiu: a máquina encolhe, o software engole o mundo.',
    en: 'In 1936, Alan Turing described, on paper, what every machine can and cannot compute. Ten years later, ENIAC filled an entire room; twenty years after that, the transistor fit on a fingertip. From there to the PC, the web and the phone, the pattern repeated: machines shrink, software eats the world.'
  },
  brief_p3: {
    pt: 'Hoje, máquinas aprendem com dados, e esta jornada percorre esse arco inteiro, do alicerce à fluência.',
    en: 'Today, machines learn from data, and this journey walks that whole arc, from bedrock to fluency.'
  },
  circuit_title_a: { pt: 'A Ciência da Computação inteira,', en: 'All of computer science,' },
  circuit_title_b: { pt: 'numa jornada até a', en: 'on one journey to' },
  circuit_lede: {
    pt: 'Do ábaco à máquina que aprende: cada bloco abre o próximo, e você só avança quando domina de verdade. Feito para todos que querem saber, de verdade.',
    en: 'From the abacus to the learning machine: each block opens the next, and you only move on when you truly master it. Made for everyone who wants to know, for real.'
  },
  chapters_sub: {
    pt: 'Conclua cada bloco para desbloquear o próximo. 100% é domínio pleno; 80% após três tentativas é avanço parcial.',
    en: 'Complete each block to unlock the next. 100% is full mastery; 80% after three attempts is partial progress.'
  },
  locked: { pt: 'bloqueado', en: 'locked' },
  unlock_hint: {
    pt: 'Conclua os campos anteriores para desbloquear',
    en: 'Complete the previous fields to unlock'
  },
  gate_locked: { pt: 'bloqueado', en: 'locked' },
  gate_unlock_after: { pt: 'Desbloqueia com', en: 'Unlocks with' },
  gate_body_a: {
    pt: 'Conclua 100% de',
    en: 'Complete 100% of'
  },
  gate_body_b: {
    pt: 'para abrir este campo. Cada bloco pede recursos vistos + domínio pleno ou parcial.',
    en: 'to unlock this field. Each block asks for seen resources + full or partial mastery.'
  },
  back_chapters: { pt: '← Todos os campos', en: '← All fields' },
  lesson_gate_b: {
    pt: 'para abrir este bloco. Cada bloco pede recursos vistos + domínio pleno ou parcial.',
    en: 'to unlock this block. Each block asks for seen resources + full or partial mastery.'
  },
  block_not_found: { pt: 'Bloco inexistente', en: 'Block not found' },
  block_locked: { pt: 'Bloco trancado', en: 'Block locked' },
  next_block: { pt: 'Próximo bloco', en: 'Next block' },
  prev_block: { pt: 'Bloco anterior', en: 'Previous block' },
  review_done: { pt: 'Revisão concluída ✓', en: 'Review done ✓' },
  start_circuit: { pt: 'Iniciar jornada →', en: 'Start the journey →' },
  start_modal_title: { pt: 'Começar a jornada?', en: 'Start the journey?' },
  start_modal_body: {
    pt: 'Ao continuar, a jornada começa: os campos abrem em sequência, um por vez. Você avança com domínio pleno ou parcial; seu progresso fica salvo neste navegador.',
    en: 'Continuing starts the journey: fields open in sequence, one at a time. You move on with full or partial mastery; your progress stays saved in this browser.'
  },
  start_modal_go: { pt: 'Começar →', en: 'Start →' },
  start_modal_back: { pt: 'Agora não', en: 'Not now' },
  phase_done_t: { pt: 'Fim do campo!', en: 'Field complete!' },
  phase_done_d: {
    pt: 'Contato fechado: todos os blocos concluídos, com domínio pleno ou parcial. Respire e energize o próximo.',
    en: 'Closed contact: every block is complete, with full or partial mastery. Breathe, then power up the next one.'
  },
  phase_done_next: { pt: 'Ver próximo campo →', en: 'See next field →' },
  phase_done_all_t: { pt: 'Jornada fechada!', en: 'Journey closed!' },
  phase_done_all_d: {
    pt: 'Você concluiu todos os campos, do ábaco à IA em produção. Isso é raro, parabéns de verdade.',
    en: 'You finished every field, from the abacus to production AI. That is rare, congratulations, for real.'
  },
  phase_done_close: { pt: 'Continuar estudando', en: 'Keep studying' },
  read_full_history: { pt: 'Ler a história completa →', en: 'Read the full history →' },
  level_final: { pt: 'fim da Jornada, até aqui, de verdade', en: 'end of the Journey, you made it this far' },
  uses_from: { pt: 'Se apoia em', en: 'Builds on' },
  exp_title_a: { pt: 'Do alicerce', en: 'From bedrock' },
  exp_title_b: { pt: 'à fluência.', en: 'to fluency.' },
  exp_lede: {
    pt: 'Um campo por vez. Domínio pleno ou parcial para avançar.',
    en: 'One field at a time. Full or partial mastery to move on.'
  },
  exp_next: { pt: 'Continuar', en: 'Continue' },
  briefing_kicker: { pt: 'Briefing da missão', en: 'Mission briefing' },
  how_read_t: { pt: 'Como ler este bloco', en: 'How to read this block' },
  how_read_d: {
    pt: 'Construção em etapas: cada parte só usa palavras já explicadas acima. Travou? Volte uma etapa, quase sempre é pré-requisito, não inteligência.',
    en: 'Built in steps: each part only uses words already explained above. Stuck? Go back one step, it is almost always a prerequisite, not intelligence.'
  },
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
