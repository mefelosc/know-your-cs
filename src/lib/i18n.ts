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
  nav_diagnostic: { pt: 'Diagnóstico', en: 'Diagnostic' },
  nav_how: { pt: 'Como funciona', en: 'How it works' },
  hero_badge: { pt: 'MVP educacional · open-source em breve', en: 'Educational MVP · open-source soon' },
  hero_title_a: { pt: 'Você sabe mais CS', en: 'You know more CS' },
  hero_title_b: { pt: 'do que imagina. Prove.', en: 'than you think. Prove it.' },
  hero_sub: {
    pt: 'Quiz estilo Duolingo + trilhas por área para sair da dúvida: descubra seu nível real, revise o que falta e compile seu conhecimento até Turing.',
    en: 'Duolingo-style quizzes + area tracks to end self-doubt: find your real level, review gaps, and compile your knowledge up to Turing.'
  },
  cta_diagnostic: { pt: 'Descobrir meu nível', en: 'Find my level' },
  cta_zero: { pt: 'Começar do zero', en: 'Start from scratch' },
  cta_continue: { pt: 'Continuar de onde parei', en: 'Continue where I left off' },
  how_1_t: { pt: '1. Diagnóstico curto', en: '1. Short diagnostic' },
  how_1_d: {
    pt: '16 perguntas de múltipla escolha, 2 por área. Sem código, sem pegadinha — só o essencial do bacharelado.',
    en: '16 multiple-choice questions, 2 per area. No coding, no tricks — just bachelor essentials.'
  },
  how_2_t: { pt: '2. Rank por área', en: '2. Rank per area' },
  how_2_d: {
    pt: 'Calouro → Graduando → Bacharel → Especialista → Mestre → Turing. Média das áreas vira seu rank global.',
    en: 'Freshman → Undergraduate → Bachelor → Specialist → Master → Turing. Area average becomes your global rank.'
  },
  how_3_t: { pt: '3. Estude e reavalie', en: '3. Study and re-take' },
  how_3_d: {
    pt: 'Cada tópico tem vídeo + leitura + livro + quiz. Acertou ≥70%? Avança. Errou? Volta pra revisão.',
    en: 'Each topic has video + reading + book + quiz. Score ≥70%? Move on. Missed? Back to review.'
  },
  tracks_title: { pt: 'As 8 áreas do bacharelado', en: 'The 8 bachelor areas' },
  tracks_sub: {
    pt: 'Inspirado em OSSU, TeachYourselfCS e roadmap.sh — curadoria do essencial, sem enrolação.',
    en: 'Inspired by OSSU, TeachYourselfCS and roadmap.sh — curated essentials, no fluff.'
  },
  ranks_title: { pt: 'Ranks que dão vontade de subir', en: 'Ranks that make you want to climb' },
  global_rank: { pt: 'Rank global', en: 'Global rank' },
  per_area: { pt: 'por área', en: 'per area' },
  start_area: { pt: 'Abrir trilha', en: 'Open track' },
  topics: { pt: 'tópicos', en: 'topics' },
  questions: { pt: 'questões', en: 'questions' },
  learn_tab: { pt: 'Aprender', en: 'Learn' },
  quiz_tab: { pt: 'Quiz', en: 'Quiz' },
  video: { pt: 'Vídeo', en: 'Video' },
  reading: { pt: 'Leitura', en: 'Reading' },
  book: { pt: 'Livro', en: 'Book' },
  why_matters: { pt: 'Por que importa', en: 'Why it matters' },
  explain_check: { pt: 'Você consegue explicar isso?', en: 'Can you explain this?' },
  explain_prompt: { pt: 'Se consegue explicar em voz alta, marque “Sei explicar”.', en: 'If you can explain it out loud, mark “I can explain”.' },
  can_explain: { pt: 'Sei explicar', en: 'I can explain' },
  almost: { pt: 'Mais ou menos', en: 'Sort of' },
  cannot: { pt: 'Ainda não', en: 'Not yet' },
  check_answer: { pt: 'Verificar', en: 'Check' },
  next: { pt: 'Próxima', en: 'Next' },
  finish: { pt: 'Ver resultado', en: 'See result' },
  retry: { pt: 'Tentar de novo', en: 'Try again' },
  back_area: { pt: 'Voltar para a área', en: 'Back to area' },
  passed: { pt: 'Aprovado! Pode avançar.', en: 'Passed! You can move on.' },
  failed: { pt: 'Revise e tente de novo (meta ≥70%).', en: 'Review and retry (goal ≥70%).' },
  reset: { pt: 'Zerar progresso local', en: 'Reset local progress' },
  settings: { pt: 'Config', en: 'Settings' },
  language: { pt: 'Idioma', en: 'Language' },
  footer_note: {
    pt: 'Feito para quem está quase formando e ainda duvida. Dados só no seu navegador.',
    en: 'Built for almost-graduates who still doubt themselves. Data stays in your browser.'
  }
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
