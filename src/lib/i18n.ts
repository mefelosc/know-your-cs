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
  nav_path: { pt: 'Roadmap', en: 'Roadmap' },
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
    pt: 'A prova cobra de verdade: marque tudo como visto e crave 100%. Sem cadeado — e sem desculpa.',
    en: 'The test means business: mark everything seen and nail 100%. No locks — and no excuses.'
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
  level_title: { pt: 'Seu nível', en: 'Your level' },
  streak_title: { pt: 'Sequência', en: 'Streak' },
  badges_title: { pt: 'Conquistas', en: 'Achievements' },
  review_title: { pt: 'Revisar hoje', en: 'Review today' },
  review_sub: {
    pt: 'Para não esquecer: 3 questões do dia, escolhidas para você.',
    en: 'So it sticks: 3 questions of the day, picked for you.'
  },
  review_empty: {
    pt: 'Nada para hoje — volte amanhã. Cada tópico concluído agenda revisões.',
    en: 'Nothing due today — come back tomorrow. Every finished topic schedules reviews.'
  },
  review_thanks: {
    pt: 'Anotado. Até a próxima revisão.',
    en: 'Logged. See you at the next review.'
  },
  level_quiz: { pt: 'Quiz final do nível', en: 'Level final quiz' },
  level_quiz_req: {
    pt: 'Feche os tópicos do nível para abrir.',
    en: 'Finish the level topics to open.'
  },
  cur_kicker: { pt: 'O mapa', en: 'The map' },
  cur_search: { pt: 'Buscar tópico…', en: 'Search topics…' },
  cur_all: { pt: 'Todos', en: 'All' },
  cur_todo: { pt: 'Pendentes', en: 'To do' },
  cur_done: { pt: 'Concluídos', en: 'Done' },
  cur_empty: {
    pt: 'Nada por aqui — tente outra busca ou filtro.',
    en: 'Nothing here — try another search or filter.'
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
  fact_sheet: { pt: 'Ficha do tópico', en: 'Topic at a glance' },
  fact_area: { pt: 'Área', en: 'Area' },
  fact_step: { pt: 'Tópico', en: 'Topic' },
  fact_resources: { pt: 'Recursos', en: 'Resources' },
  fact_exam: { pt: 'Quiz', en: 'Quiz' },
  fact_questions: { pt: 'questões', en: 'questions' },
  exam_title: { pt: 'Quiz do tópico', en: 'Topic quiz' },
  exam_sub: { pt: 'Só passa com 100% — como numa certificação.', en: 'Only 100% passes — like a certification exam.' },
  start_exam: { pt: 'Fazer o quiz (100% para passar) →', en: 'Take the quiz (100% to pass) →' },
  all_done: {
    pt: 'Currículo completo. Você compilou tudo.',
    en: 'Curriculum complete. You compiled it all.'
  },
  footer_note: {
    pt: 'Funciona assim: cada tópico fecha com quiz 100% + recursos vistos · feche o capítulo para abrir o próximo.',
    en: 'How it works: each topic closes out with a 100% quiz + seen resources · finish the chapter to open the next.'
  },
  roadmap_kicker: { pt: 'Roadmap · do alicerce à fluência', en: 'Roadmap · from bedrock to fluency' },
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
    pt: 'Hoje, máquinas aprendem com dados — e este roadmap percorre esse arco inteiro, do alicerce à fluência.',
    en: 'Today, machines learn from data — and this roadmap walks that whole arc, from bedrock to fluency.'
  },
  roadmap_title_a: { pt: 'A Ciência da Computação inteira,', en: 'All of computer science,' },
  roadmap_title_b: { pt: 'num caminho até a', en: 'on one path to' },
  roadmap_lede: {
    pt: 'Do ábaco à máquina que aprende: cada tópico abre o próximo, e você só avança quando domina de verdade. Feito para todos que querem saber — de verdade.',
    en: 'From the abacus to the learning machine: each topic opens the next, and you only move on when you truly master it. Made for everyone who wants to know — for real.'
  },
  chapters_kicker: { pt: 'Roadmap · 16 fases', en: 'Roadmap · 16 phases' },
  chapters_title: { pt: 'Uma fase por vez.', en: 'One phase at a time.' },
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
  mark_chapter_done: { pt: 'Concluí o capítulo', en: 'I finished the chapter' },
  review_done: { pt: 'Revisão concluída ✓', en: 'Review done ✓' },
  ritual_line: { pt: 'Ler → ver → quiz', en: 'Read → watch → quiz' },
  ritual_full: { pt: 'ler → ver → vistos → quiz 100%', en: 'read → watch → seen → 100% quiz' },
  suggested_load: { pt: 'Ritmo sugerido', en: 'Suggested pace' },
  start_roadmap: { pt: 'Iniciar roadmap →', en: 'Start the roadmap →' },
  start_modal_title: { pt: 'Começar o roadmap?', en: 'Start the roadmap?' },
  start_modal_body: {
    pt: 'Ao continuar, o roadmap começa: as fases abrem em sequência, uma por vez, com 100% para avançar. Seu progresso fica salvo neste navegador.',
    en: 'Continuing starts the roadmap: phases open in sequence, one at a time, 100% to move on. Your progress stays saved in this browser.'
  },
  start_modal_go: { pt: 'Começar →', en: 'Start →' },
  start_modal_back: { pt: 'Agora não', en: 'Not now' },
  read_full_history: { pt: 'Ler a história completa →', en: 'Read the full history →' },
  full_map: { pt: 'Ver mapa completo (todos os tópicos) →', en: 'See the full map (all topics) →' },
  home_roadmap_t: { pt: 'Siga o roadmap', en: 'Follow the roadmap' },
  home_roadmap_d: {
    pt: '16 fases do alicerce à fluência, uma por vez, com 100% para avançar. Comece pela história ou vá direto ao caminho.',
    en: '16 phases from bedrock to fluency, one at a time, 100% to advance. Start with the story or head straight to the path.'
  },
  level_final: { pt: 'fechamento · quiz do nível', en: 'wrap-up · level quiz' },
  uses_from: { pt: 'Se apoia em', en: 'Builds on' },
  uses_from_none: { pt: 'Começa aqui — sem pré-requisitos.', en: 'Starts here — no prerequisites.' },
  exp_kicker: { pt: 'Expedição · 16 bases · 160 aulas', en: 'Expedition · 16 basecamps · 160 lessons' },
  exp_title_a: { pt: 'Do acampamento-base', en: 'From basecamp' },
  exp_title_b: { pt: 'ao cume, uma base por vez.', en: 'to the summit, one base at a time.' },
  exp_lede: {
    pt: 'Cada base é um acampamento com 10 aulas: você chega com uma mochila, sai com uma ferramenta — e só marcha adiante com 100% dominado. Sem atalho, sem teleférico.',
    en: 'Each basecamp holds 10 lessons: you arrive with a backpack, leave with a tool — and only march on with 100% mastered. No shortcuts, no cable car.'
  },
  exp_next: { pt: 'Próxima parada', en: 'Next stop' },
  exp_how_t: { pt: 'Como marcha a expedição', en: 'How the expedition marches' },
  exp_ritual: { pt: 'Ler → ver → marcar vistos → quiz 100%', en: 'Read → watch → mark seen → 100% quiz' },
  exp_parallel: { pt: 'Matemática marcha em paralelo desde o dia 1', en: 'Math marches in parallel from day 1' },
  exp_enter: { pt: 'Entrar na base →', en: 'Enter basecamp →' },
  exp_boss: { pt: 'Prova final da base', en: 'Basecamp final exam' },
  briefing_kicker: { pt: 'Briefing da missão', en: 'Mission briefing' },
  boss_label: { pt: 'Chefão da fase', en: 'Phase boss' },
  gallery_label: { pt: 'Galeria', en: 'Gallery' },
  gallery_hint: { pt: 'Toque para ampliar · tudo com fonte verificada', en: 'Tap to enlarge · all sources verified' },
  how_read_t: { pt: 'Como ler esta aula', en: 'How to read this lesson' },
  how_read_d: {
    pt: 'Construção em etapas: cada parte só usa palavras já explicadas acima. Travou? Volte uma etapa — quase sempre é pré-requisito, não inteligência.',
    en: 'Built in steps: each part only uses words already explained above. Stuck? Go back one step — it is almost always a prerequisite, not intelligence.'
  },
  etapa_word: { pt: 'Etapa', en: 'Step' },
  steps_done: { pt: 'passos', en: 'steps' },
  history_why: {
    pt: 'Por que esta história importa: cada data explica uma decisão que você vai repetir no teclado.',
    en: 'Why this history matters: each date explains a decision you will repeat at the keyboard.'
  },
  people_why: {
    pt: 'Quem abriu caminho — e o que roubar de cada um para o seu código.',
    en: 'Who blazed the trail — and what to steal from each for your code.'
  },
  terms_why: {
    pt: 'Se você explicar estes termos com suas palavras, pode avançar.',
    en: 'If you can explain these terms in your own words, you may move on.'
  },
  video_why: { pt: 'Assista para fixar', en: 'Watch to lock it in' },
  study_why: { pt: 'Mão na massa', en: 'Hands on' },
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
