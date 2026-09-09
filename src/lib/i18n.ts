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
  nav_path: { pt: 'Circuito', en: 'Circuit' },
  how_1_t: { pt: '1. Ordem sugerida', en: '1. Suggested order' },
  how_1_d: {
    pt: 'Siga de cima para baixo e pule o que já domina. Matemática pode correr em paralelo desde o início.',
    en: 'Go top to bottom, skipping what you already own. Math can run in parallel from the start.'
  },
  how_2_t: { pt: '2. Quiz 100%', en: '2. 100% quizzes' },
  how_2_d: {
    pt: 'A prova cobra de verdade: marque tudo como visto e crave 100%. Sem cadeado — e sem desculpa.',
    en: 'The test means business: mark everything seen and nail 100%. No locks — and no excuses.'
  },
  how_3_t: { pt: '3. Três níveis', en: '3. Three levels' },
  how_3_d: {
    pt: 'Intro, Core e Avançado, como no OSSU: básico primeiro, eletivas por interesse.',
    en: 'Intro, Core and Advanced, as in OSSU: basics first, electives by interest.'
  },
  topics: { pt: 'tópicos', en: 'topics' },
  questions: { pt: 'questões', en: 'questions' },
  learn_tab: { pt: 'Estudar', en: 'Study' },
  quiz_tab: { pt: 'Quiz', en: 'Quiz' },
  video: { pt: 'Vídeos', en: 'Videos' },
  reading: { pt: 'Leituras', en: 'Readings' },
  book: { pt: 'Livros', en: 'Books' },
  go_deeper: { pt: 'Aprofunde-se', en: 'Go deeper' },
  explain_check: { pt: 'Você consegue explicar isso?', en: 'Can you explain this?' },
  can_explain: { pt: 'Sei explicar', en: 'I can explain' },
  almost: { pt: 'Mais ou menos', en: 'Sort of' },
  cannot: { pt: 'Ainda não', en: 'Not yet' },
  check_answer: { pt: 'Verificar', en: 'Check' },
  next: { pt: 'Próxima', en: 'Next' },
  finish: { pt: 'Ver resultado', en: 'See result' },
  retry: { pt: 'Refazer o quiz', en: 'Retake the quiz' },
  passed: { pt: '100% — tópico dominado.', en: '100% — topic mastered.' },
  failed: { pt: 'Precisa de 100%. Revise e tente de novo.', en: 'You need 100%. Review and retry.' },
  reset: { pt: 'Zerar progresso local', en: 'Reset local progress' },
  language: { pt: 'Idioma', en: 'Language' },
  theme: { pt: 'Tema', en: 'Theme' },
  done_label: { pt: 'Concluído', en: 'Done' },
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
    pt: 'Quiz 100% + explique em voz alta: o esforço de lembrar é o que fixa. Reler e grifar quase não funcionam.',
    en: '100% quizzes + explain out loud: retrieval effort is what sticks. Rereading and highlighting barely work.'
  },
  tips_4_t: { pt: 'Constância vence intensidade', en: 'Consistency beats intensity' },
  tips_4_d: {
    pt: '1h por dia supera 7h no sábado. Marque vistos, durma sobre o assunto e volte sempre.',
    en: '1h daily beats 7h on Saturday. Mark seen, sleep on it, keep coming back.'
  },
  up_next: { pt: 'Próximo', en: 'Up next' },
  toc_title: { pt: 'Nesta página', en: 'On this page' },
  fact_sheet: { pt: 'Ficha do tópico', en: 'Topic at a glance' },
  fact_area: { pt: 'Área', en: 'Area' },
  fact_step: { pt: 'Tópico', en: 'Topic' },
  fact_resources: { pt: 'Recursos', en: 'Resources' },
  fact_exam: { pt: 'Quiz', en: 'Quiz' },
  fact_questions: { pt: 'questões', en: 'questions' },
  exam_title: { pt: 'Quiz do tópico', en: 'Topic quiz' },
  exam_sub: { pt: 'Só passa com 100% — como numa certificação.', en: 'Only 100% passes — like a certification exam.' },
  start_exam: { pt: 'Fazer o quiz (100% para passar) →', en: 'Take the quiz (100% to pass) →' },
  footer_note: {
    pt: 'Funciona assim: cada tópico fecha com quiz 100% + recursos vistos · feche o capítulo para abrir o próximo.',
    en: 'How it works: each topic closes out with a 100% quiz + seen resources · finish the chapter to open the next.'
  },
  circuit_kicker: { pt: 'Circuito · do alicerce à fluência', en: 'Circuit · from bedrock to fluency' },
  brief_kicker: { pt: 'uma breve história', en: 'a brief history' },
  brief_p1: {
    pt: 'Há 5 mil anos, o ábaco transformava contas em movimento de contas. No século XIX, Babbage desenhou uma máquina que nunca foi construída — e Ada Lovelace escreveu para ela o primeiro algoritmo da história.',
    en: 'Five thousand years ago, the abacus turned counting into moving beads. In the 19th century, Babbage designed a machine that was never built — and Ada Lovelace wrote the first algorithm in history for it.'
  },
  brief_p2: {
    pt: 'Em 1936, Alan Turing descreveu, no papel, o que toda máquina pode e não pode calcular. Dez anos depois, o ENIAC ocupava uma sala inteira; vinte anos depois, o transistor cabia na ponta do dedo. Dali ao PC, à web e ao celular, o padrão se repetiu: a máquina encolhe, o software engole o mundo.',
    en: 'In 1936, Alan Turing described, on paper, what every machine can and cannot compute. Ten years later, ENIAC filled an entire room; twenty years after that, the transistor fit on a fingertip. From there to the PC, the web and the phone, the pattern repeated: machines shrink, software eats the world.'
  },
  brief_p3: {
    pt: 'Hoje, máquinas aprendem com dados — e este circuito percorre esse arco inteiro, do alicerce à fluência.',
    en: 'Today, machines learn from data — and this circuit walks that whole arc, from bedrock to fluency.'
  },
  circuit_title_a: { pt: 'A Ciência da Computação inteira,', en: 'All of computer science,' },
  circuit_title_b: { pt: 'num circuito até a', en: 'on one circuit to' },
  circuit_lede: {
    pt: 'Do ábaco à máquina que aprende: cada tópico abre o próximo, e você só avança quando domina de verdade. Feito para todos que querem saber — de verdade.',
    en: 'From the abacus to the learning machine: each topic opens the next, and you only move on when you truly master it. Made for everyone who wants to know — for real.'
  },
  chapters_sub: {
    pt: 'Complete 100% para desbloquear o próximo. Sem pressa: a ordem sugere, a constância conclui.',
    en: 'Complete 100% to unlock the next. No rush: order suggests, consistency completes.'
  },
  chapter_word: { pt: 'fase', en: 'phase' },
  locked: { pt: 'bloqueado', en: 'locked' },
  unlock_hint: {
    pt: 'Feche 100% das fases anteriores para desbloquear',
    en: 'Finish 100% of previous phases to unlock'
  },
  gate_locked: { pt: 'bloqueado', en: 'locked' },
  gate_body_a: {
    pt: 'Conclua 100% de',
    en: 'Complete 100% of'
  },
  gate_body_b: {
    pt: 'para abrir esta fase. Cada tópico pede quiz 100% + recursos vistos.',
    en: 'to unlock this phase. Every topic asks for a 100% quiz + seen resources.'
  },
  back_chapters: { pt: '← Todas as fases', en: '← All phases' },
  lesson_gate_b: {
    pt: 'para abrir esta aula. Cada aula pede quiz 100% + recursos vistos.',
    en: 'to unlock this lesson. Every lesson asks for a 100% quiz + seen resources.'
  },
  milestone_label: { pt: 'marco do capítulo', en: 'chapter milestone' },
  review_done: { pt: 'Revisão concluída ✓', en: 'Review done ✓' },
  ritual_line: { pt: 'Ler → ver → quiz', en: 'Read → watch → quiz' },
  suggested_load: { pt: 'Ritmo sugerido', en: 'Suggested pace' },
  start_circuit: { pt: 'Iniciar circuito →', en: 'Start the circuit →' },
  start_modal_title: { pt: 'Começar o circuito?', en: 'Start the circuit?' },
  start_modal_body: {
    pt: 'Ao continuar, o circuito começa: as fases abrem em sequência, uma por vez, com 100% para avançar. Seu progresso fica salvo neste navegador.',
    en: 'Continuing starts the circuit: phases open in sequence, one at a time, 100% to move on. Your progress stays saved in this browser.'
  },
  start_modal_go: { pt: 'Começar →', en: 'Start →' },
  start_modal_back: { pt: 'Agora não', en: 'Not now' },
  read_full_history: { pt: 'Ler a história completa →', en: 'Read the full history →' },
  full_map: { pt: 'Ver mapa completo (todos os tópicos) →', en: 'See the full map (all topics) →' },
  level_final: { pt: 'fechamento · quiz do nível', en: 'wrap-up · level quiz' },
  uses_from: { pt: 'Se apoia em', en: 'Builds on' },
  exp_kicker: { pt: 'Circuito · 16 fases · 160 tópicos', en: 'Circuit · 16 phases · 160 topics' },
  exp_title_a: { pt: 'Do alicerce', en: 'From bedrock' },
  exp_title_b: { pt: 'à fluência, uma fase por vez.', en: 'to fluency, one phase at a time.' },
  exp_lede: {
    pt: 'Cada fase reúne 10 tópicos encadeados: cada um abre o próximo, e a fase seguinte só desbloqueia com 100% da anterior. Sem pular etapas, sem pressa.',
    en: 'Each phase packs 10 linked topics: each one unlocks the next, and the following phase only opens at 100% of the previous one. No skipping steps, no rush.'
  },
  exp_next: { pt: 'Continuar', en: 'Continue' },
  exp_how_t: { pt: 'Como funciona', en: 'How it works' },
  exp_ritual: { pt: 'Ler → ver → marcar vistos → quiz 100%', en: 'Read → watch → mark seen → 100% quiz' },
  exp_parallel: { pt: 'Matemática em paralelo desde o dia 1', en: 'Math in parallel from day 1' },
  exp_enter: { pt: 'Abrir fase →', en: 'Open phase →' },
  exp_boss: { pt: 'Prova final da fase', en: 'Phase final exam' },
  briefing_kicker: { pt: 'Briefing da missão', en: 'Mission briefing' },
  boss_label: { pt: 'Chefão da fase', en: 'Phase boss' },
  how_read_t: { pt: 'Como ler esta aula', en: 'How to read this lesson' },
  how_read_d: {
    pt: 'Construção em etapas: cada parte só usa palavras já explicadas acima. Travou? Volte uma etapa — quase sempre é pré-requisito, não inteligência.',
    en: 'Built in steps: each part only uses words already explained above. Stuck? Go back one step — it is almost always a prerequisite, not intelligence.'
  },
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
