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
  nav_tracks: { pt: 'Dicas', en: 'Tips' },
  nav_path: { pt: 'Currículo', en: 'Curriculum' },
  nav_nivel: { pt: 'Nível', en: 'Level' },
  hero_badge: { pt: 'Do ábaco à IA', en: 'From the abacus to AI' },
  hero_title_a: { pt: 'Saia da dúvida.', en: 'Quit doubting.' },
  hero_title_b: { pt: 'Compile conhecimento.', en: 'Compile knowledge.' },
  hero_sub: {
    pt: 'Um currículo guiado do ábaco à inteligência artificial: estude cada tema a fundo e crave 100% no quiz. Sem decoreba — só domínio de verdade, do básico ao avançado.',
    en: 'A guided curriculum from the abacus to artificial intelligence: study each topic deeply and nail 100% on quizzes. No cramming — real mastery only, basic to advanced.'
  },
  cta_start: { pt: 'Começar pelo início', en: 'Start at the beginning' },
  cta_continue: { pt: 'Continuar', en: 'Continue' },
  how_1_t: { pt: '1. Ordem sugerida', en: '1. Suggested order' },
  how_1_d: {
    pt: 'Siga de cima para baixo e pule o que já domina. Matemática pode correr em paralelo desde o início.',
    en: 'Go top to bottom, skipping what you already own. Math can run in parallel from the start.'
  },
  how_2_t: { pt: '2. Quiz 100%', en: '2. 100% quizzes' },
  how_2_d: {
    pt: 'Autoavaliação exigente: marque tudo como visto e crave 100%. Sem cadeado, sem desculpa.',
    en: 'Demanding self-checks: mark all seen, score 100%. No locks, no excuses.'
  },
  how_3_t: { pt: '3. Três níveis', en: '3. Three levels' },
  how_3_d: {
    pt: 'Intro, Core e Avançado, como no OSSU: básico primeiro, eletivas por interesse.',
    en: 'Intro, Core and Advanced, as in OSSU: basics first, electives by interest.'
  },
  path_title: { pt: 'Currículo', en: 'Curriculum' },
  path_sub: { pt: 'Três níveis, do básico ao avançado. Aberto, sem cadeado.', en: 'Three levels, basic to advanced. Open, no locks.' },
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
  passed: { pt: '100% — tópico concluído.', en: '100% — topic complete.' },
  failed: { pt: 'Precisa de 100%. Revise e tente de novo.', en: 'You need 100%. Review and retry.' },
  reset: { pt: 'Zerar progresso local', en: 'Reset local progress' },
  language: { pt: 'Idioma', en: 'Language' },
  theme: { pt: 'Tema', en: 'Theme' },
  done_label: { pt: 'Concluído', en: 'Done' },
  seen_of: { pt: 'vistos', en: 'seen' },
  quiz_locked_hint: {
    pt: 'Marque todo o conteúdo como visto para liberar o quiz.',
    en: 'Mark all content as seen to unlock the quiz.'
  },
  level_title: { pt: 'Seu nível', en: 'Your level' },
  streak_title: { pt: 'Sequência', en: 'Streak' },
  badges_title: { pt: 'Conquistas', en: 'Achievements' },
  review_title: { pt: 'Revisar hoje', en: 'Review today' },
  review_sub: {
    pt: 'Revisão espaçada: 3 questões vencidas, escolhidas pelo dia.',
    en: 'Spaced review: 3 due questions, picked by the day.'
  },
  review_empty: {
    pt: 'Nada vencido — volte amanhã. Concluir tópicos agenda revisões.',
    en: 'Nothing due — come back tomorrow. Completing topics schedules reviews.'
  },
  review_thanks: {
    pt: 'Revisão registrada. Até a próxima.',
    en: 'Review logged. See you next time.'
  },
  level_quiz: { pt: 'Quiz final do nível', en: 'Level final quiz' },
  level_quiz_req: {
    pt: 'Conclua os tópicos do nível para abrir.',
    en: 'Complete the level topics to open.'
  },
  cur_kicker: { pt: 'O mapa', en: 'The map' },
  cur_search: { pt: 'Buscar tópico…', en: 'Search topics…' },
  cur_all: { pt: 'Todos', en: 'All' },
  cur_todo: { pt: 'Pendentes', en: 'To do' },
  cur_done: { pt: 'Concluídos', en: 'Done' },
  cur_empty: {
    pt: 'Nada por aqui — ajuste a busca ou o filtro.',
    en: 'Nothing here — adjust the search or filter.'
  },
  cur_open: { pt: 'Abrir o currículo', en: 'Open the curriculum' },
  cur_teaser_sub: {
    pt: 'Cada tópico com capa, verbete, vídeos e quiz de 100%. Entre e explore.',
    en: 'Every topic with cover, article, videos and a 100% quiz. Step in and explore.'
  },
  nivel_sub: {
    pt: 'XP por estudar de verdade: sem pressa, sem cadeado. Volte todo dia e a sequência cresce.',
    en: 'XP for truly studying: no rush, no locks. Come back daily and the streak grows.'
  },
  xp_how: { pt: 'Como ganhar XP', en: 'How to earn XP' },
  tips_title: { pt: 'Como aprender melhor', en: 'How to learn best' },
  tips_sub: {
    pt: 'O método por trás do currículo — do OSSU e da ciência da memória.',
    en: 'The method behind the curriculum — from OSSU and memory science.'
  },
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
  fact_sheet: { pt: 'Ficha do tópico', en: 'Topic facts' },
  fact_area: { pt: 'Área', en: 'Area' },
  fact_step: { pt: 'Tópico', en: 'Topic' },
  fact_resources: { pt: 'Recursos', en: 'Resources' },
  fact_exam: { pt: 'Quiz', en: 'Quiz' },
  fact_questions: { pt: 'questões', en: 'questions' },
  exam_title: { pt: 'Quiz do tópico', en: 'Topic quiz' },
  exam_sub: { pt: 'Exige 100% — como certificação.', en: 'Requires 100% — like a certification.' },
  start_exam: { pt: 'Fazer o quiz (exige 100%) →', en: 'Take the quiz (requires 100%) →' },
  all_done: {
    pt: 'Currículo completo. Você compilou tudo.',
    en: 'Curriculum complete. You compiled it all.'
  },
  footer_note: {
    pt: 'Currículo em 3 níveis. Dados só no seu navegador.',
    en: 'Three-level curriculum. Data stays in your browser.'
  },
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
