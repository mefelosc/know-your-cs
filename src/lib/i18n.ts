import { writable, derived } from 'svelte/store';
import { browser } from '$app/environment';

export type Locale = 'pt' | 'en';

const KEY = 'kyc-lang';

function initialLocale(): Locale {
  if (!browser) return 'pt';
  let saved: string | null = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch {
    // storage bloqueado (iframe / modo privado)
  }
  if (saved === 'pt' || saved === 'en') return saved;
  return navigator.language.toLowerCase().startsWith('en') ? 'en' : 'pt';
}

export const locale = writable<Locale>(initialLocale());

if (browser) {
  locale.subscribe((l) => {
    try {
      localStorage.setItem(KEY, l);
    } catch {
      // storage cheio/bloqueado: ignora
    }
    document.documentElement.lang = l === 'pt' ? 'pt-BR' : 'en';
  });
}

export function toggleLocale() {
  locale.update((l) => (l === 'pt' ? 'en' : 'pt'));
}

export const dict = {
  nav_path: { pt: 'Jornada', en: 'Journey' },
  nav_progress: { pt: 'Meu progresso', en: 'My progress' },
  nav_faq: { pt: 'FAQ', en: 'FAQ' },
  topics: { pt: 'blocos', en: 'blocks' },
  continue_cta: { pt: 'Continue', en: 'Continue' },
  continue_here: { pt: 'sua vez', en: 'your turn' },
  questions: { pt: 'questões', en: 'questions' },
  video: { pt: 'Vídeos', en: 'Videos' },
  reading: { pt: 'Websites', en: 'Websites' },
  book: { pt: 'Livros', en: 'Books' },
  almost: { pt: 'Mais ou menos', en: 'Sort of' },
  cannot: { pt: 'Ainda não', en: 'Not yet' },
  check_answer: { pt: 'Verificar', en: 'Check' },
  next: { pt: 'Próximo', en: 'Next' },
  finish: { pt: 'Ver resultado', en: 'See result' },
  retry: { pt: 'Refazer o quiz', en: 'Retake the quiz' },
  passed: { pt: '100%, bloco dominado.', en: '100%, block mastered.' },
  already_mastered: { pt: 'Bloco já dominado com 100% numa tentativa anterior; esta rodada não apaga o carimbo.', en: 'Block already mastered at 100% on a previous try; this round does not erase the mark.' },
  failed: { pt: 'Precisa de 100%. Revise e refaça o quiz inteiro.', en: 'You need 100%. Review and retake the whole quiz.' },
  reset: { pt: 'Zerar progresso local', en: 'Reset local progress' },
  language: { pt: 'Idioma', en: 'Language' },
  theme: { pt: 'Tema', en: 'Theme' },
  done_label: { pt: 'Concluído', en: 'Done' },
  seen_of: { pt: 'vistos', en: 'seen' },
  up_next: { pt: 'Próximo', en: 'Up next' },
  fact_area: { pt: 'Campo', en: 'Field' },
  fact_questions: { pt: 'questões', en: 'questions' },
  footer_note: {
    pt: 'Cada bloco fecha com 100% no quiz. Errou? Revise e refaça.',
    en: 'Each block closes with 100% on the quiz. Missed one? Review and retake.'
  },
  back_chapters: { pt: '← Todos os campos', en: '← All fields' },
  next_block: { pt: 'Próximo bloco', en: 'Next block' },
  review_done: { pt: 'Revisão concluída ✓', en: 'Review done ✓' },
  review_retry: {
    pt: 'Errou alguma: o intervalo volta para 3 dias. Revise a explicação e tente de novo.',
    en: 'Missed one: the interval resets to 3 days. Review the explanation and try again.'
  },
  mastered_label: { pt: 'Dominado', en: 'Mastered' },
  start_circuit: { pt: 'Iniciar jornada →', en: 'Start the journey →' },
  start_modal_back: { pt: 'Fechar', en: 'Close' },
  ladder_final_step: { pt: 'Último degrau da jornada', en: 'Final step of the journey' },
  base_needed: { pt: 'Base necessária', en: 'Required base' },
  prepares_for: { pt: 'Prepara você para', en: 'Prepares you for' },
  base_none: { pt: 'Ponto de partida: nenhuma base anterior.', en: 'Starting point: no prior base.' },
  next_field: { pt: 'Próximo campo', en: 'Next field' },
  reading_time: { pt: 'min de leitura', en: 'min read' },
  elapsed_time: { pt: 'Tempo decorrido', en: 'Elapsed time' },
  search_open: { pt: 'Pesquisar', en: 'Search' },
  search_placeholder: { pt: 'Pesquisar bloco, termo ou campo…', en: 'Search blocks, terms or fields…' },
  search_empty: { pt: 'Nada encontrado. Tente outro termo.', en: 'Nothing found. Try another term.' },
  search_start: { pt: 'Busque por título, tema ou campo.', en: 'Search by title, topic or field.' },
  copy_code: { pt: 'Copiar', en: 'Copy' },
  copied_code: { pt: 'Copiado!', en: 'Copied!' },
  back_to_content: { pt: '← Voltar ao conteúdo', en: '← Back to content' },
  move_up: { pt: 'Mover para cima', en: 'Move up' },
  move_down: { pt: 'Mover para baixo', en: 'Move down' },
  skip_to_content: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
  phase_done_t: { pt: 'Fim do campo!', en: 'Field complete!' },
  phase_done_d: {
    pt: 'Contato fechado: todos os blocos concluídos com 100% no quiz. Respire e siga para o próximo campo.',
    en: 'Closed contact: every block complete with a 100% quiz. Breathe, then move to the next field.'
  },
  phase_done_next: { pt: 'Ver próximo campo →', en: 'See next field →' },
  phase_done_all_t: { pt: 'Jornada fechada!', en: 'Journey closed!' },
  phase_done_all_d: {
    pt: 'Você concluiu todos os campos, do ábaco à IA em produção. Isso é raro, parabéns de verdade.',
    en: 'You finished every field, from the abacus to production AI. That is rare, congratulations, for real.'
  },
  phase_done_close: { pt: 'Continuar estudando', en: 'Keep studying' },
  level_final: { pt: 'fim da Jornada, até aqui, de verdade', en: 'end of the Journey, you made it this far' },
  how_read_t: { pt: 'Como ler este bloco', en: 'How to read this block' },
  how_read_d: {
    pt: 'Construção em etapas: cada parte só usa palavras já explicadas acima. Travou? Volte uma etapa, quase sempre é pré-requisito, não inteligência.',
    en: 'Built in steps: each part only uses words already explained above. Stuck? Go back one step, it is almost always a prerequisite, not intelligence.'
  },
  /* --- Metodologia v3 (Fase A-2): promissórias, reconstrução e CPU --- */
  v3_ledger_title: { pt: 'Caderno de promissórias', en: 'IOU ledger' },
  v3_ledger_kicker: { pt: 'Movimento 0', en: 'Movement 0' },
  v3_ledger_opens: { pt: 'Abre aqui', en: 'Opens here' },
  v3_ledger_opens_hint: {
    pt: 'Você usa sem entender; a dívida fica anotada e tem prazo.',
    en: 'You use it without understanding; the debt is on record and has a due date.'
  },
  v3_ledger_pays: { pt: 'Quita aqui', en: 'Paid here' },
  v3_ledger_pays_hint: {
    pt: 'O mecanismo que estava fechado abre nesta página.',
    en: 'The mechanism that was closed opens on this page.'
  },
  v3_ledger_open_n: { pt: 'abertas', en: 'open' },
  v3_ledger_paid_n: { pt: 'quitadas', en: 'paid' },
  v3_ledger_none: {
    pt: 'Nenhuma promissória passa por este bloco.',
    en: 'No IOU passes through this block.'
  },
  v3_ledger_pays_in: { pt: 'paga em', en: 'paid in' },
  v3_ledger_opened_in: { pt: 'aberta em', en: 'opened in' },
  v3_ledger_locked: { pt: 'ainda trancado', en: 'still locked' },
  v3_ledger_floor: { pt: 'Piso declarado', en: 'Declared floor' },
  v3_ledger_status_open: { pt: 'aberta', en: 'open' },
  v3_ledger_status_paid: { pt: 'paga', en: 'paid' },
  v3_ledger_status_planned: { pt: 'planejada', en: 'planned' },
  v3_ledger_mine: { pt: 'Minha jornada', en: 'My journey' },
  v3_rebuild_kicker: { pt: 'Movimento 5 · reconstrua', en: 'Movement 5 · rebuild' },
  v3_rebuild_editor: { pt: 'Seu código', en: 'Your code' },
  v3_rebuild_run: { pt: 'Executar e testar', en: 'Run and test' },
  v3_rebuild_running: { pt: 'Executando…', en: 'Running…' },
  v3_rebuild_reset: { pt: 'Restaurar inicial', en: 'Reset starter' },
  v3_rebuild_console: { pt: 'Saída do console', en: 'Console output' },
  v3_rebuild_no_output: {
    pt: 'Nada impresso ainda. Use console.log para ver valores.',
    en: 'Nothing printed yet. Use console.log to inspect values.'
  },
  v3_rebuild_tests: { pt: 'Testes', en: 'Tests' },
  v3_rebuild_no_tests: {
    pt: 'Este bloco não traz testes automáticos: prove no console e escreva a sua verificação.',
    en: 'This block has no automatic tests: prove it in the console and write your own check.'
  },
  v3_rebuild_pass: { pt: 'passou', en: 'pass' },
  v3_rebuild_fail: { pt: 'falhou', en: 'fail' },
  v3_rebuild_manual: { pt: 'confira', en: 'check' },
  v3_rebuild_error: { pt: 'erro', en: 'error' },
  v3_rebuild_solution: { pt: 'Prova de que funciona', en: 'Proof it works' },
  v3_rebuild_runtime_js: { pt: 'JavaScript no navegador', en: 'JavaScript in the browser' },
  v3_rebuild_runtime_cpu: { pt: 'CPU didática de 8 bits', en: '8-bit teaching CPU' },
  v3_rebuild_runtime_py: { pt: 'Python (Pyodide, sob demanda)', en: 'Python (Pyodide, on demand)' },
  v3_rebuild_runtime_c: { pt: 'C no seu terminal', en: 'C in your terminal' },
  v3_rebuild_runtime_sql: { pt: 'SQL em memória', en: 'In-memory SQL' },
  v3_rebuild_runtime_regex: { pt: 'Expressão regular', en: 'Regular expression' },
  v3_rebuild_runtime_none: { pt: 'Reconstrução no papel', en: 'Rebuild on paper' },
  v3_rebuild_expected: { pt: 'esperado', en: 'expected' },
  v3_rebuild_got: { pt: 'obtido', en: 'got' },
  v3_cpu_regs: { pt: 'Registradores', en: 'Registers' },
  v3_cpu_mem: { pt: 'Memória M[0..15]', en: 'Memory M[0..15]' },
  v3_cpu_flags: { pt: 'Flags', en: 'Flags' },
  v3_cpu_pc: { pt: 'PC', en: 'PC' },
  v3_cpu_steps: { pt: 'passos', en: 'steps' },
  v3_cpu_prev: { pt: 'Passo anterior', en: 'Previous step' },
  v3_cpu_next: { pt: 'Próximo passo', en: 'Next step' },
  v3_cpu_halted: { pt: 'parou (HALT)', en: 'halted (HALT)' },
  v3_cpu_running: { pt: 'rodando', en: 'running' },
  v3_cpu_first: { pt: 'início', en: 'start' },
  v3_jump_rebuild: { pt: 'Reconstrua', en: 'Rebuild' },
  math_jit_kicker: {
    pt: 'Trilho paralelo · chamada no momento do uso',
    en: 'Parallel track · called at the moment of use'
  },
  math_jit_title: { pt: 'Matemática usada aqui', en: 'Mathematics used here' },
  math_jit_body: {
    pt: 'Isto não é pré-requisito: a base aparece quando o código a cobra. Cada link abre o bloco de Matemática que explica o mínimo.',
    en: 'This is not a prerequisite: the base shows up when the code charges for it. Each link opens the Mathematics block that explains the minimum.'
  },
  math_jit_called_by_kicker: {
    pt: 'Trilho paralelo · quem chama este bloco',
    en: 'Parallel track · who calls this block'
  },
  math_jit_called_by_title: { pt: 'Onde você usa esta matemática', en: 'Where you use this mathematics' },
  math_jit_called_by_body: {
    pt: 'Este bloco não é porteira: ele é chamado quando o assunto aparece. Os blocos abaixo é que cobram a conta.',
    en: 'This block is not a gate: it is called when the topic shows up. The blocks below are the ones charging for it.'
  },
  math_jit_progress: { pt: 'concluídas', en: 'done' },
  math_jit_status_full: { pt: 'concluída (100%)', en: 'done (100%)' },
  math_jit_status_open: { pt: 'aberta, ainda não concluída', en: 'open, not done yet' },
  /* --- B3/C1/C2: capas e cards de recurso --- */
  res_video: { pt: 'Aula em vídeo', en: 'Video lesson' },
  res_docs: { pt: 'Documentação', en: 'Documentation' },
  res_article: { pt: 'Artigo', en: 'Article' },
  res_encyclopedia: { pt: 'Enciclopédia', en: 'Encyclopedia' },
  res_paper: { pt: 'Paper', en: 'Paper' },
  res_site: { pt: 'Site', en: 'Website' },
  res_book_ref: { pt: 'Livro de referência', en: 'Reference book' },
  cover_enlarge: { pt: 'ampliar', en: 'enlarge' },
  /* --- Shell enxuto (Spec A): menu ⚙, modo de leitura e backup --- */
  menu_reading: { pt: 'Modo de leitura', en: 'Reading mode' },
  menu_reading_focus: { pt: 'Foco', en: 'Focus' },
  menu_reading_full: { pt: 'Página inteira', en: 'Full page' },
  menu_reading_focus_hint: {
    pt: 'Padrão: uma etapa por vez, com setas ← → e trilho no topo.',
    en: 'Default: one step at a time, with ← → arrows and a top rail.'
  },
  menu_reading_full_hint: {
    pt: 'Exibe o bloco inteiro aberto na página para rolar direto.',
    en: 'Shows the whole block open on the page for continuous scrolling.'
  },
  menu_export: { pt: 'Exportar progresso (JSON)', en: 'Export progress (JSON)' },
  menu_backup_hint: {
    pt: 'Seu progresso fica só neste navegador. Exporte um backup de vez em quando.',
    en: 'Your progress lives only in this browser. Export a backup now and then.'
  },
  menu_import: { pt: 'Importar progresso (JSON)', en: 'Import progress (JSON)' },
  backup_exported: { pt: 'Backup exportado.', en: 'Backup exported.' },
  backup_imported: { pt: 'Backup importado. Recarregando…', en: 'Backup imported. Reloading…' },
  backup_failed: { pt: 'Não deu para concluir o backup.', en: 'Could not complete the backup.' },
  /* --- P1/P2/P5: Modo Essencial, Gaveta Única, Livros-Base e Costura Bottom-Up --- */
  menu_path_mode: { pt: 'Modo de estudo', en: 'Study mode' },
  menu_path_essential: { pt: 'Essencial', en: 'Essential' },
  menu_path_full: { pt: 'Completo', en: 'Full' },
  menu_path_essential_hint: {
    pt: 'Padrão: mesa limpa com o essencial e tudo o mais em “Aprofundar mais”.',
    en: 'Default: clean desk with essentials and everything else inside “Go deeper”.'
  },
  menu_path_full_hint: {
    pt: 'Exibe todos os recursos, textos de aprofundamento e painéis abertos na página.',
    en: 'Shows every resource, deep-dive text and panel expanded on the page.'
  },
  deepen_more_label: { pt: 'Aprofundar mais', en: 'Go deeper' },
  deepen_more_suffix: { pt: 'textos e recursos', en: 'texts & resources' },
  deepen_switch_full: { pt: 'Abrir sempre no modo completo', en: 'Always open in full mode' },
  deepen_switch_essential: { pt: 'Voltar para o modo essencial', en: 'Switch back to essential mode' },
  essential_reading_label: { pt: 'Leitura principal (1 página)', en: 'Core reading (1 page)' },
  essential_practice_label: { pt: 'Prática essencial', en: 'Essential practice' },
  open_model_show: { pt: 'Ver resposta-modelo (opcional)', en: 'See model answer (optional)' },
  open_model_criteria: { pt: 'Confira na sua explicação', en: 'Check in your explanation' },
  open_model_hint: {
    pt: 'Sem nota, sem XP e sem travar o quiz — serve só como espelho.',
    en: 'No grade, no XP and never blocks the quiz — strictly a mirror.'
  },
  margin_tip_label: { pt: 'Dica à margem', en: 'Margin tip' },
  margin_tip_disclaimer: {
    pt: 'Dica editorial — não substitui o aprofundamento.',
    en: 'Editorial tip — does not replace the deep dive.'
  },
  core_book_section: { pt: 'Livro-base deste campo', en: 'Core book for this field' },
  core_books_section: { pt: 'Livros-base deste campo', en: 'Core books for this field' },
  core_book_optional_note: {
    pt: 'Leitura essencial recomendada do campo. Marque seu ritmo pessoal (não trava o próximo campo).',
    en: 'Recommended essential book for this field. Track your personal pace (never locks the next field).'
  },
  core_book_mark_idle: { pt: 'Marcar em leitura', en: 'Mark as reading' },
  core_book_mark_reading: { pt: 'Em leitura', en: 'Reading' },
  core_book_mark_done: { pt: 'Lido', en: 'Finished' },
  core_book_course_label: { pt: 'Aula / curso principal', en: 'Core lecture / course' },
  extra_books_label: { pt: 'Outros livros para aprofundar', en: 'More books to go deeper' },
  field_book_reminder_prefix: {
    pt: 'Antes de seguir, vale conferir o livro-base deste campo:',
    en: 'Before moving on, consider checking this field’s core book:'
  },
  field_book_reminder_plural: {
    pt: 'Antes de seguir, vale conferir os livros-base deste campo:',
    en: 'Before moving on, consider checking this field’s core books:'
  },
  bridge_kicker: { pt: 'Fio condutor deste campo', en: 'Thread of this field' },
  bridge_from_prev: { pt: 'O que você traz', en: 'What you bring' },
  bridge_applies_to: { pt: 'Onde você vai aplicar', en: 'Where you will apply it' },
  bridge_boxes_open: { pt: 'promissórias abertas', en: 'IOUs opened' },
  bridge_boxes_paid: { pt: 'promissórias quitadas', en: 'IOUs paid' },
  bridge_box_open_one: { pt: 'promissória aberta', en: 'IOU opened' },
  bridge_box_paid_one: { pt: 'promissória quitada', en: 'IOU paid' },
  bridge_block_from: { pt: 'Vem de', en: 'From' },
  bridge_block_next: { pt: 'Prepara para', en: 'Prepares for' }
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
