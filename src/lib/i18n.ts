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
  nav_tracks: { pt: 'Trilhas', en: 'Tracks' },
  nav_path: { pt: 'Jornada', en: 'Journey' },
  hero_badge: { pt: 'Aprenda · Pratique · Domine', en: 'Learn · Practice · Master' },
  hero_title_a: { pt: 'Aprenda. Pratique.', en: 'Learn. Practice.' },
  hero_title_b: { pt: 'Prove que sabe.', en: 'Prove you know.' },
  hero_sub: {
    pt: 'Uma jornada guiada do bit ao sistema distribuído: estude cada tema a fundo, crave 100% no quiz e desbloqueie a próxima etapa. Sem pular, sem decoreba — só domínio de verdade, construído um tópico por vez.',
    en: 'A guided journey from bits to distributed systems: study each topic deeply, nail 100% on the quiz, and unlock the next step. No skipping, no cramming — real mastery, one topic at a time.'
  },
  cta_start: { pt: 'Começar minha jornada', en: 'Start my journey' },
  cta_continue: { pt: 'Continuar', en: 'Continue' },
  how_1_t: { pt: '1. Ordem fixa', en: '1. Fixed order' },
  how_1_d: {
    pt: 'Sem atalho: história → hardware → software → fundamentos → matemática → algoritmos → sistemas → dados → engenharia → teoria → eletivas.',
    en: 'No shortcuts: history → hardware → software → fundamentals → math → algorithms → systems → data → engineering → theory → electives.'
  },
  how_2_t: { pt: '2. Desbloqueio com prova', en: '2. Proof to unlock' },
  how_2_d: {
    pt: 'Marque cada vídeo, leitura e livro como visto e acerte 100% do quiz. Só assim o próximo tópico abre.',
    en: 'Mark each video, reading and book as seen and score 100% on the quiz. Only then does the next topic open.'
  },
  how_3_t: { pt: '3. Rank global único', en: '3. Single global rank' },
  how_3_d: {
    pt: 'Calouro → Graduando → Bacharel → Especialista → Mestre → Turing, pela % de tópicos concluídos. Sem rank por área.',
    en: 'Freshman → Undergraduate → Bachelor → Specialist → Master → Turing, by % of completed topics. No per-area rank.'
  },
  path_title: { pt: 'Sua jornada', en: 'Your journey' },
  path_sub: { pt: 'Na ordem. Sem pular.', en: 'In order. No skipping.' },
  tracks_title: { pt: 'Áreas do currículo', en: 'Curriculum areas' },
  tracks_sub: {
    pt: 'Agrupadas por tema, mas a progressão é uma cadeia única de tópicos.',
    en: 'Grouped by theme, but progression is a single topic chain.'
  },
  ranks_title: { pt: 'Ranks', en: 'Ranks' },
  global_rank: { pt: 'Rank global', en: 'Global rank' },
  start_area: { pt: 'Abrir', en: 'Open' },
  topics: { pt: 'tópicos', en: 'topics' },
  questions: { pt: 'questões', en: 'questions' },
  learn_tab: { pt: 'Estudar', en: 'Study' },
  quiz_tab: { pt: 'Quiz', en: 'Quiz' },
  video: { pt: 'Vídeos', en: 'Videos' },
  reading: { pt: 'Leituras', en: 'Readings' },
  book: { pt: 'Livros', en: 'Books' },
  go_deeper: { pt: 'Aprofunde-se', en: 'Go deeper' },
  why_matters: { pt: 'Por que importa', en: 'Why it matters' },
  explain_check: { pt: 'Você consegue explicar isso?', en: 'Can you explain this?' },
  explain_prompt: { pt: 'Se consegue explicar em voz alta, marque “Sei explicar”.', en: 'If you can explain it out loud, mark “I can explain”.' },
  can_explain: { pt: 'Sei explicar', en: 'I can explain' },
  almost: { pt: 'Mais ou menos', en: 'Sort of' },
  cannot: { pt: 'Ainda não', en: 'Not yet' },
  check_answer: { pt: 'Verificar', en: 'Check' },
  next: { pt: 'Próxima', en: 'Next' },
  finish: { pt: 'Ver resultado', en: 'See result' },
  retry: { pt: 'Refazer o quiz', en: 'Retake the quiz' },
  back_area: { pt: 'Voltar para a área', en: 'Back to area' },
  passed: { pt: '100% — etapa concluída e próxima desbloqueada.', en: '100% — step complete and next unlocked.' },
  failed: { pt: 'Precisa de 100% para desbloquear a próxima. Revise e tente de novo.', en: 'You need 100% to unlock the next. Review and retry.' },
  reset: { pt: 'Zerar progresso local', en: 'Reset local progress' },
  language: { pt: 'Idioma', en: 'Language' },
  theme: { pt: 'Tema', en: 'Theme' },
  locked: { pt: 'Bloqueado', en: 'Locked' },
  done_label: { pt: 'Concluído', en: 'Done' },
  current_label: { pt: 'Atual', en: 'Current' },
  locked_hint: { pt: 'Conclua o tópico anterior para desbloquear.', en: 'Complete the previous topic to unlock.' },
  mark_seen: { pt: 'Marcar como visto', en: 'Mark as seen' },
  mark_unseen: { pt: 'Desmarcar', en: 'Unmark' },
  seen_of: { pt: 'vistos', en: 'seen' },
  quiz_locked_hint: {
    pt: 'Marque todo o conteúdo como visto para liberar o quiz.',
    en: 'Mark all content as seen to unlock the quiz.'
  },
  up_next: { pt: 'Próximo', en: 'Up next' },
  toc_title: { pt: 'Nesta página', en: 'On this page' },
  fact_sheet: { pt: 'Ficha da etapa', en: 'Step facts' },
  fact_area: { pt: 'Área', en: 'Area' },
  fact_step: { pt: 'Etapa', en: 'Step' },
  fact_resources: { pt: 'Recursos', en: 'Resources' },
  fact_exam: { pt: 'Prova', en: 'Exam' },
  fact_questions: { pt: 'questões', en: 'questions' },
  exam_title: { pt: 'Prova da etapa', en: 'Step exam' },
  exam_sub: { pt: 'Exige 100% — como certificação.', en: 'Requires 100% — like a certification.' },
  start_exam: { pt: 'Fazer a prova (exige 100%) →', en: 'Take the exam (requires 100%) →' },
  all_done: {
    pt: 'Currículo completo. Você compilou tudo — Turing.',
    en: 'Curriculum complete. You compiled it all — Turing.'
  },
  step_n_of: { pt: 'etapa', en: 'step' },
  footer_note: {
    pt: 'Currículo sequencial. Dados só no seu navegador.',
    en: 'Sequential curriculum. Data stays in your browser.'
  }
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
