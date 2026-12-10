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
  how_1_t: { pt: '1. A base abre em paralelo', en: '1. The base opens in parallel' },
  how_1_d: {
    pt: 'Campo 0 — Aprender a aprender e Campo 3 — Matemática abrem juntos desde o início; os demais seguem as dependências do mapa.',
    en: 'Field 0 — Learning how to learn and Field 3 — Mathematics open together from the start; the rest follow the map’s dependencies.'
  },
  how_2_t: { pt: '2. Recursos vistos, depois quiz', en: '2. Seen resources, then the quiz' },
  how_2_d: {
    pt: 'Marque os recursos como vistos para liberar o quiz. É o ritual de estudo, não um cadeado escondido.',
    en: 'Mark the resources as seen to unlock the quiz. It is a study ritual, not a hidden lock.'
  },
  how_3_t: { pt: '3. 100% ou parcial', en: '3. 100% or partial' },
  how_3_d: {
    pt: '100% nos dois é domínio pleno. Após 3 tentativas, 80% conclui como parcial e também destrava o próximo.',
    en: '100% on both is full mastery. After 3 tries, 80% closes the block as partial and unlocks the next one too.'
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
  block_mode: { pt: 'Modo do bloco', en: 'Block mode' },
  scroll_left: { pt: 'Rolar para a esquerda', en: 'Scroll left' },
  scroll_right: { pt: 'Rolar para a direita', en: 'Scroll right' },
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
  already_mastered: { pt: 'Bloco já dominado com 100% numa tentativa anterior; esta rodada não apaga o carimbo.', en: 'Block already mastered at 100% on a previous try; this round does not erase the mark.' },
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
  mastered_label: { pt: 'Dominado', en: 'Mastered' },
  start_circuit: { pt: 'Iniciar jornada →', en: 'Start the journey →' },
  start_modal_title: { pt: 'Como a jornada funciona', en: 'How the journey works' },
  start_modal_body: {
    pt: 'Três regras, sem beco sem saída: a base abre em paralelo, o quiz libera depois dos vistos e o parcial destrava o próximo.',
    en: 'Three rules, no dead ends: the base opens in parallel, the quiz unlocks after seen resources, and partial progress unlocks the next block.'
  },
  start_modal_go: { pt: 'Ver meu próximo passo →', en: 'See my next step →' },
  start_modal_back: { pt: 'Fechar', en: 'Close' },
  how_it_works_short: { pt: 'Como funciona', en: 'How it works' },
  parallel_note: {
    pt: 'Campo 0 — Aprender a aprender e Campo 3 — Matemática correm em paralelo desde o início.',
    en: 'Field 0 — Learning how to learn and Field 3 — Mathematics run in parallel from the start.'
  },
  ladder_title: { pt: 'A escada, em três degraus', en: 'The ladder, in three steps' },
  ladder_note_intro: {
    pt: 'Campo 0 — Aprender a aprender e Campo 3 — Matemática abrem juntos; a matemática corre em paralelo desde o dia 1.',
    en: 'Field 0 — Learning how to learn and Field 3 — Mathematics open together; mathematics runs in parallel from day one.'
  },
  ladder_note_core: {
    pt: 'Cada campo só abre com o anterior 100% concluído: um degrau sustenta o próximo.',
    en: 'Each field opens only at 100% of the previous one: one step holds up the next.'
  },
  ladder_note_avancado: {
    pt: 'Ao fechar Segurança, todas as eletivas abrem juntas: escolha pela curiosidade.',
    en: 'Once Security closes, every elective opens together: pick by curiosity.'
  },
  ladder_field_title: { pt: 'Escada deste campo', en: 'This field’s ladder' },
  ladder_before: { pt: 'Vem depois de', en: 'Comes after' },
  ladder_tracks: { pt: 'Trilhas deste campo, em ordem', en: 'Tracks in this field, in order' },
  ladder_after: { pt: 'Destrava a seguir', en: 'Unlocks next' },
  ladder_starts_here: { pt: 'Começa aqui, sem pré-requisito', en: 'Starts here, no prerequisites' },
  ladder_final_step: { pt: 'Último degrau da jornada', en: 'Final step of the journey' },
  ladder_no_unlocks: {
    pt: 'Nenhum campo depende diretamente deste.',
    en: 'No field depends directly on this one.'
  },
  ladder_all_fields: { pt: 'Ver todos', en: 'See all' },
  chain_after: { pt: 'Após', en: 'After' },
  chain_opens: { pt: 'Abre', en: 'Opens' },
  chain_parallel: { pt: 'Paralelo desde o início', en: 'Parallel from day one' },
  filter_label: { pt: 'Filtrar campos', en: 'Filter fields' },
  filter_all: { pt: 'Todos', en: 'All' },
  filter_open: { pt: 'Disponíveis agora', en: 'Open now' },
  filter_done: { pt: 'Concluídos', en: 'Done' },
  filter_empty: { pt: 'Nenhum campo neste filtro ainda.', en: 'No field in this filter yet.' },
  filter_clear: { pt: 'Ver todos os campos', en: 'Show all fields' },
  base_needed: { pt: 'Base necessária', en: 'Required base' },
  prepares_for: { pt: 'Prepara você para', en: 'Prepares you for' },
  base_none: { pt: 'Ponto de partida: nenhuma base anterior.', en: 'Starting point: no prior base.' },
  next_field: { pt: 'Próximo campo', en: 'Next field' },
  next_step: { pt: 'Próximo passo recomendado', en: 'Recommended next step' },
  continue_where: { pt: 'Continuar de onde parou', en: 'Pick up where you left off' },
  see_plan: { pt: 'Ver plano', en: 'See plan' },
  journey_complete: { pt: 'Jornada concluída', en: 'Journey complete' },
  first_lesson: { pt: 'Começar pela primeira lição →', en: 'Start with the first lesson →' },
  unlock_with: { pt: 'Abre com', en: 'Unlocks after' },
  reading_time: { pt: 'min de leitura', en: 'min read' },
  elapsed_time: { pt: 'Tempo decorrido', en: 'Elapsed time' },
  toc_sections: { pt: 'seções', en: 'sections' },
  field_complete_partial: { pt: 'Campo concluído com', en: 'Field complete with' },
  partial_blocks: { pt: 'blocos parciais', en: 'partial blocks' },
  search_open: { pt: 'Buscar', en: 'Search' },
  search_placeholder: { pt: 'Buscar bloco, termo ou campo…', en: 'Search blocks, terms or fields…' },
  search_empty: { pt: 'Nada encontrado. Tente outro termo.', en: 'Nothing found. Try another term.' },
  search_start: { pt: 'Busque por título, tema ou campo.', en: 'Search by title, topic or field.' },
  search_hint: { pt: 'Ctrl K', en: 'Ctrl K' },
  copy_code: { pt: 'Copiar', en: 'Copy' },
  copied_code: { pt: 'Copiado!', en: 'Copied!' },
  code_label: { pt: 'Código', en: 'Code' },
  pseudocode_label: { pt: 'Pseudocódigo', en: 'Pseudocode' },
  back_to_content: { pt: '← Voltar ao conteúdo', en: '← Back to content' },
  move_up: { pt: 'Mover para cima', en: 'Move up' },
  move_down: { pt: 'Mover para baixo', en: 'Move down' },
  skip_to_content: { pt: 'Pular para o conteúdo', en: 'Skip to content' },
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
  tour_button: { pt: 'Tour', en: 'Guide' },
  tour_open: { pt: 'Abrir o tour guiado', en: 'Open the guided tour' },
  tour_kicker: { pt: 'Tour de primeira visita', en: 'First-visit tour' },
  tour_progress: { pt: 'Progresso do tour', en: 'Tour progress' },
  tour_skip: { pt: 'Pular', en: 'Skip' },
  tour_back: { pt: 'Anterior', en: 'Back' },
  tour_next: { pt: 'Próximo', en: 'Next' },
  tour_close: { pt: 'Fechar tour', en: 'Close tour' },
  tour_step1_t: { pt: 'O atlas bottom-up', en: 'The bottom-up atlas' },
  tour_step1_d: {
    pt: 'A jornada vai de 0% a 100% em três camadas: o Alicerce (Campo 0 — Aprender a aprender e Campo 3 — Matemática abrem juntos), o Core obrigatório e as Eletivas livres, na ordem certa e sem atalhos. Seu progresso fica salvo neste navegador, sem cadastro.',
    en: 'The journey runs from 0% to 100% in three layers: bedrock (Field 0 — Learning how to learn and Field 3 — Mathematics open together), the required Core and free electives, in the right order and with no shortcuts. Your progress is saved in this browser, no signup.'
  },
  tour_step2_t: { pt: 'Ritmo paralelo e busca rápida', en: 'Parallel pace and quick search' },
  tour_step2_d: {
    pt: 'Matemática (Campo 3) corre em paralelo com o Campo 0 — Aprender a aprender desde o primeiro dia. E a busca Ctrl/Cmd+K encontra qualquer bloco, termo ou campo em segundos.',
    en: 'Mathematics (Field 3) runs in parallel with Field 0 — Learning how to learn from day one. And Ctrl/Cmd+K search finds any block, term or field in seconds.'
  },
  tour_step3_t: { pt: 'Como estudar um bloco', en: 'How to study a block' },
  tour_step3_d: {
    pt: 'Leia os seis degraus — História, Por dentro, Na prática, Onde se encaixa, Armadilhas e Exemplo guiado —, teste os diagramas e playgrounds, marque os recursos externos como vistos e faça o quiz: 100% é domínio pleno; 80% em 3 tentativas libera como parcial.',
    en: 'Read the six steps — History, Inside, In practice, Where it fits, Classic traps and Guided example —, try the diagrams and playgrounds, mark external resources as seen and take the quiz: 100% is full mastery; 80% after 3 tries unlocks it as partial.'
  },
  tour_step4_t: { pt: 'Revisão espaçada e primeiro passo', en: 'Spaced review and first step' },
  tour_step4_d: {
    pt: 'Blocos concluídos voltam para revisão após 3 dias, para fixar de verdade. Comece pelo primeiro bloco do Campo 0 ou abra o mapa completo.',
    en: 'Finished blocks come back for review after 3 days, so it truly sticks. Start with the first block of Field 0 or open the full map.'
  },
  tour_start_c0: { pt: 'Começar no Campo 0 →', en: 'Start at Field 0 →' },
  tour_explore: { pt: 'Explorar o mapa', en: 'Explore the map' },
  dev_unlock_label: {
    pt: 'Modo Dev: liberar todos os campos e aulas',
    en: 'Dev mode: unlock every field and lesson'
  },
  dev_unlock_hint: {
    pt: 'Visível só em desenvolvimento ou com ?dev=1. Desligue com ?dev=0.',
    en: 'Visible only in development or with ?dev=1. Turn it off with ?dev=0.'
  },
  /* --- Metodologia v3 (Fase A-2): chips, promissórias, camadas, reconstrução e IA --- */
  v3_chip_kind: { pt: 'Tipo de bloco', en: 'Block kind' },
  v3_era: { pt: 'Era', en: 'Era' },
  v3_asof: { pt: 'Carimbo', en: 'Stamped' },
  v3_asof_fresh: { pt: 'em dia', en: 'current' },
  v3_asof_stale: { pt: 'revisar', en: 'review' },
  v3_asof_future: { pt: 'adiantado', en: 'ahead' },
  v3_asof_invalid: { pt: 'inválido', en: 'invalid' },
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
  v3_layer_title: { pt: 'Onde este bloco vive', en: 'Where this block lives' },
  v3_layer_kind: { pt: 'Tipo', en: 'Kind' },
  v3_layer_down: { pt: '↓ Desça um nível', en: '↓ Go down one level' },
  v3_layer_down_hint: {
    pt: 'Os blocos da camada de baixo que este bloco usa de verdade.',
    en: 'The blocks from the layer below that this block actually uses.'
  },
  v3_layer_down_none: {
    pt: 'O andar de baixo é a física dos semicondutores: é o piso declarado do guia.',
    en: 'The floor below is semiconductor physics: that is the guide’s declared floor.'
  },
  v3_layer_nearest: {
    pt: 'Não há bloco exatamente um andar abaixo: estes são os mais próximos.',
    en: 'No block sits exactly one layer below: these are the closest.'
  },
  v3_layer_same: {
    pt: 'A base mais próxima está no mesmo andar: este bloco afina a ideia, não desce.',
    en: 'The nearest base sits on the same layer: this block refines the idea, it does not go down.'
  },
  v3_layer_no_requires: {
    pt: 'Sem pré-requisitos declarados: aqui a escada começa.',
    en: 'No declared prerequisites: the ladder starts here.'
  },
  v3_layer_of: { pt: 'Camada', en: 'Layer' },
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
  v3_rebuild_offline: {
    pt: 'Sem rede: o runtime pesado não carregou. Leia o código, preveja a saída e conecte quando der.',
    en: 'Offline: the heavy runtime did not load. Read the code, predict the output and connect when you can.'
  },
  v3_rebuild_loading: { pt: 'Carregando runtime…', en: 'Loading runtime…' },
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
  v3_ai_kicker: { pt: 'Movimento 7 · laboratório com IA', en: 'Movement 7 · AI lab' },
  v3_ai_goal: { pt: 'Objetivo socrático', en: 'Socratic goal' },
  v3_ai_prompt: { pt: 'Prompt com o meu contexto', en: 'Prompt with my context' },
  v3_ai_prompt_show: { pt: 'Ver o prompt montado', en: 'Show the assembled prompt' },
  v3_ai_prompt_hide: { pt: 'Recolher prompt', en: 'Collapse prompt' },
  v3_ai_copy: { pt: 'Copiar prompt com meu contexto', en: 'Copy prompt with my context' },
  v3_ai_copied: { pt: 'Copiado!', en: 'Copied!' },
  v3_ai_copy_failed: { pt: 'Não deu para copiar: selecione o texto e copie na mão.', en: 'Copy failed: select the text and copy it by hand.' },
  v3_ai_context: { pt: 'Contexto enviado', en: 'Context sent' },
  v3_ai_context_blocks: { pt: 'blocos concluídos', en: 'completed blocks' },
  v3_ai_context_open: { pt: 'promissórias abertas', en: 'open IOUs' },
  v3_ai_context_none: { pt: 'nenhum bloco concluído ainda', en: 'no completed block yet' },
  v3_ai_pitfalls: { pt: 'Armadilhas', en: 'Pitfalls' },
  v3_ai_verify: { pt: 'Como verificar a IA', en: 'How to check the AI' },
  v3_ai_verify_hint: {
    pt: 'Rode isto e confira a saída antes de aceitar a resposta.',
    en: 'Run this and check the output before accepting the answer.'
  },
  v3_ai_legacy: {
    pt: 'Bloco ainda sem laboratório próprio: o prompt usa a pergunta antiga com o seu progresso.',
    en: 'This block has no lab of its own yet: the prompt uses the old question plus your progress.'
  },
  v3_predecessor_title: { pt: 'Como era antes', en: 'How it was before' },
  v3_predecessor_before: { pt: 'Antes', en: 'Before' },
  v3_predecessor_pain: { pt: 'A dor', en: 'The pain' },
  v3_predecessor_invention: { pt: 'A invenção', en: 'The invention' },
  v3_jump_rebuild: { pt: 'Reconstrua', en: 'Rebuild' },
  v3_jump_lab: { pt: 'Laboratório com IA', en: 'AI lab' },
  v3_part_filter: { pt: 'Parte', en: 'Part' },
  v3_part_all: { pt: 'Todas as partes', en: 'All parts' },
  v3_part_empty: { pt: 'Nenhum campo nesta parte.', en: 'No field in this part.' },
  v3_part_note: {
    pt: 'Parte é a divisão narrativa da Jornada (0–6); o campo é a unidade de estudo.',
    en: 'A part is the Journey’s narrative division (0–6); the field is the study unit.'
  },
  v3_show_legacy_prompt: { pt: 'Ver a pergunta original', en: 'See the original question' },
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
  math_jit_status_partial: { pt: 'concluída como parcial (◐)', en: 'done as partial (◐)' },
  math_jit_status_open: { pt: 'aberta, ainda não concluída', en: 'open, not done yet' },
  math_jit_status_locked: {
    pt: 'trancada: feche o degrau anterior de Matemática',
    en: 'locked: close the previous Mathematics step'
  },
  /* --- B3/C1/C2: capas, cards de recurso e mapa das Partes --- */
  res_video: { pt: 'Aula em vídeo', en: 'Video lesson' },
  res_docs: { pt: 'Documentação', en: 'Documentation' },
  res_article: { pt: 'Artigo', en: 'Article' },
  res_encyclopedia: { pt: 'Enciclopédia', en: 'Encyclopedia' },
  res_paper: { pt: 'Paper', en: 'Paper' },
  res_site: { pt: 'Site', en: 'Website' },
  res_book_ref: { pt: 'Livro de referência', en: 'Reference book' },
  res_source: { pt: 'Fonte', en: 'Source' },
  field_status_progress: { pt: 'Em andamento', en: 'In progress' },
  field_status_open: { pt: 'Disponível', en: 'Available' },
  parts_map_title: { pt: 'Mapa das 7 Partes', en: 'Map of the 7 Parts' },
  parts_map_hint: {
    pt: 'Parte 0 → 6, do alicerce à fronteira. Toque numa parte para filtrar os campos dela.',
    en: 'Part 0 → 6, from bedrock to the frontier. Tap a part to filter its fields.'
  },
  parts_map_fields: { pt: 'campos', en: 'fields' },
  cover_enlarge: { pt: 'ampliar', en: 'enlarge' },
  cover_diagram: { pt: 'Diagrama — exibido inteiro, sem corte', en: 'Diagram — shown whole, uncropped' },
  /* --- Shell enxuto (Spec A): menu ⚙, som tátil e backup --- */
  menu_settings: { pt: 'Configurações', en: 'Settings' },
  menu_theme_light: { pt: 'Claro', en: 'Light' },
  menu_theme_dark: { pt: 'Escuro', en: 'Dark' },
  menu_sound: { pt: 'Som tátil', en: 'Tactile sound' },
  menu_sound_on: { pt: 'Ligado', en: 'On' },
  menu_sound_off: { pt: 'Desligado', en: 'Off' },
  menu_export: { pt: 'Exportar progresso (JSON)', en: 'Export progress (JSON)' },
  menu_import: { pt: 'Importar progresso (JSON)', en: 'Import progress (JSON)' },
  menu_tour: { pt: 'Tour rápido', en: 'Quick tour' },
  menu_reset: { pt: 'Zerar progresso', en: 'Reset progress' },
  menu_reset_confirm: { pt: 'Apagar tudo e recomeçar do zero?', en: 'Wipe everything and start over?' },
  menu_reset_armed: { pt: 'Toque de novo para confirmar', en: 'Tap again to confirm' },
  backup_exported: { pt: 'Backup exportado.', en: 'Backup exported.' },
  backup_imported: { pt: 'Backup importado. Recarregando…', en: 'Backup imported. Reloading…' },
  backup_failed: { pt: 'Não deu para concluir o backup.', en: 'Could not complete the backup.' },
  header_progress_title: { pt: 'Seu progresso', en: 'Your progress' },
  header_level: { pt: 'Nível', en: 'Level' },
  header_xp: { pt: 'XP', en: 'XP' },
  header_streak: { pt: 'Sequência', en: 'Streak' },
  header_done_of: { pt: 'blocos concluídos', en: 'blocks done' }
} as const;

export type DictKey = keyof typeof dict;

export const t = derived(locale, ($locale) => {
  return (key: DictKey): string => dict[key][$locale];
});

export function tt(locale: Locale, key: DictKey): string {
  return dict[key][locale];
}
