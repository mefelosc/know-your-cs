<script lang="ts">
  import { page } from '$app/stores';
  import { goto } from '$app/navigation';
  import { browser } from '$app/environment';
  import { onMount, onDestroy, tick } from 'svelte';
  import { locale, tt } from '$lib/i18n';
  import { getBlock, getArea, getAreas, getOrderedBlocks, resourceCounts, LEVELS, payloadFor } from '$lib/curriculum';
  import { isYoutubeUrl, coverFit } from '$lib/media';
  import type { TopicBundle } from '$lib/types';
  import { FIELDS, blockField, isFieldDone, blockNeighbors, unlockDependencies, fieldOrder, fieldLabel } from '$lib/fields';
  import { absoluteAssetUrl, canonicalUrl, feedbackIssueUrl } from '$lib/site';
  import type { FieldMeta } from '$lib/fields';
  import { trilhaOf } from '$lib/trilhas';
  import { blockChainLinks } from '$lib/ladder';
  import { level, visibleBlocks } from '$lib/depth';
  import { orderForLearning, extractTocKind, readingMinutes, articleSteps, focusSections as buildFocusSections } from '$lib/article';
  import { hasMathTrack, mathTrackLinks } from '$lib/mathjit';
  import { renderInline as rt } from '$lib/richtext';
  import { progress, PASS_SCORE, recordBlockScore, toggleViewed, viewedCount, isBlockDone, isBlockFull } from '$lib/progress';
  import {
    gamification,
    applyActivity,
    markBlockDone,
    syncBadges,
    pushToast,
    todayLocal
  } from '$lib/gamification';
  import { review, scheduleDone, applyImplicitReview, recordMissedQuestions } from '$lib/review';
  import { celebratedFields, celebrateOnce } from '$lib/celebration';
  import { blockLock, fieldLock, nextOpenBlock, isFieldGateComplete } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';
  import { readingMode } from '$lib/readingMode';
  import { pathMode, setPathMode } from '$lib/pathMode';
  import { getFieldBridge } from '$lib/fieldBridges';
  import { getFieldEssentials, extractDeepDives, inlineVideoIds, partitionResources, selectEssentialPractice, countDeepenItems } from '$lib/minimumPath';
  import { bookStatus, pendingCoreBookCount } from '$lib/bookProgress';
  import { loadFieldBooks, type FieldBooksFile } from '$lib/curriculum';
  import CodeBlock from '$lib/components/CodeBlock.svelte';
  import { get } from 'svelte/store';

  /** Contexto p/ badges derivados: conclusões atuais + tópicos por nível. */
  function badgeCtx() {
    const areas = getAreas($locale);
    const levelBlocks = { intro: [] as string[], core: [] as string[], avancado: [] as string[] };
    const depths: Record<string, number> = {};
    for (const l of LEVELS) {
      for (const aid of l.fieldIds) {
        const a = areas.find((x) => x.id === aid);
        if (a) levelBlocks[l.id].push(...a.blocks.map((t) => t.id));
      }
    }
    for (const a of areas) for (const t of a.blocks) depths[t.id] = t.depth ?? 2;
    const completed = Object.values(levelBlocks)
      .flat()
      .filter((id) => isBlockDone($progress, id, counts[id] ?? 0));
    return { completed, totalBlocks: orderedAll.length, levelBlocks, depths };
  }
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import ArticleBody from '$lib/components/ArticleBody.svelte';
  import AiEraPanel from '$lib/components/AiEraPanel.svelte';
  import MasteryCard from '$lib/components/MasteryCard.svelte';
  import ResourceCards from '$lib/components/ResourceCards.svelte';
  import { openLightbox } from '$lib/lightbox';
  import { blockLedger } from '$lib/blackboxes';
  import MathJustInTime from '$lib/components/MathJustInTime.svelte';
  import BlackBoxLedger from '$lib/components/BlackBoxLedger.svelte';
  import RebuildHost from '$lib/components/RebuildHost.svelte';
  import FlashcardDeck from '$lib/components/FlashcardDeck.svelte';
  import AiTutorCard from '$lib/components/AiTutorCard.svelte';
  import PersonalNotesPanel from '$lib/components/PersonalNotesPanel.svelte';
  import { keyTermCards } from '$lib/flashcards';
  import MarginaliaPanel from '$lib/components/MarginaliaPanel.svelte';
  import { getMarginalia, marginaliaKindLabel } from '$lib/marginalia';
  import { fieldProjects, guidedFieldProject } from '$lib/projetos';
  import FieldProjectGuide from '$lib/components/FieldProjectGuide.svelte';

  // Deep-link explícito (?tab=quiz, ex.: botão do fechamento) vence o padrão
  // 'learn'; trocar de bloco no meio da visita volta para Estudar.
  const initialTab: 'learn' | 'quiz' = (() => {
    if (typeof window === 'undefined') return 'learn';
    return new URLSearchParams(window.location.search).get('tab') === 'quiz' ? 'quiz' : 'learn';
  })();
  let tab: 'learn' | 'quiz' = initialTab;
  // O quiz é o portão do bloco e abre direto no jogador (sem tela intermediária).
  // Modo foco é o padrão (2026-12-26): 0 = Abertura (título, promessa e capa),
  // 1..N = etapas do verbete, extras e quiz. Leitura contínua só em Ajustes ⚙.
  let focusStep = 0;
  let marginaliaActive: string | null = null;
  let railMarginOpen = false;
  let quizMountKey = 0;
  let quizAttempt = 0;
  let showFieldDone = false;
  let fieldBooksFile: FieldBooksFile | null = null;

  // Modo aula: o header global rola embora (CSS) e só o trilho gruda; na prova
  // o rodapé encosta no card. As classes vivem no <html> até sair do bloco.
  $: if (typeof document !== 'undefined') {
    document.documentElement.classList.add('kyc-bloco');
    document.documentElement.classList.toggle('kyc-quiz', tab === 'quiz');
  }
  onDestroy(() => {
    if (typeof document === 'undefined') return;
    document.documentElement.classList.remove('kyc-bloco');
    document.documentElement.classList.remove('kyc-quiz');
  });

  $: id = $page.params.id ?? '';
  // SvelteKit reaproveita a página ao navegar entre tópicos:
  // volta sempre para o conteúdo, nunca cai direto no quiz do próximo tópico
  let lastTopicId = '';
  $: resetForTopic(id);
  function resetForTopic(_id: string) {
    if (!_id) return;
    // 1ª montagem: mantém a aba do deep-link (?tab=); nas trocas de bloco, volta a Estudar
    // salvo quando o link novo pede explicitamente ?tab=quiz.
    if (lastTopicId === '') {
      lastTopicId = _id;
      return;
    }
    if (_id === lastTopicId) return;
    lastTopicId = _id;
    const wantQuiz = browser && $page.url.searchParams.get('tab') === 'quiz';
    tab = wantQuiz ? 'quiz' : 'learn';
    quizMountKey += 1;
    quizAttempt = 0;
    showFieldDone = false;
    marginaliaActive = null;
    railMarginOpen = false;
    stepMenuOpen = false;
    for (const k of Object.keys(scrollByTab) as ('learn' | 'quiz')[]) {
      delete scrollByTab[k];
    }
    focusStep = wantQuiz && get(readingMode) === 'focus'
      ? (focusQuizStep || Math.max(0, focusRailSteps.length - 1))
      : 0;
  }
  // Margem Viva (piloto mantido): a nota clicada acende e leva o verbete
  // até a etapa dela (o índice `stepIndex` é o nº da etapa).
  function onMarginaliaSelect(e: CustomEvent<{ marker: string; stepIndex: number }>) {
    marginaliaActive = e.detail.marker;
    if (focusActive) {
      const targetIdx = Math.min(Math.max(e.detail.stepIndex, 1), focusSectionsList.length);
      void goStep(targetIdx);
      return;
    }
    const entry =
      toc.find((t) => t.etapa === e.detail.stepIndex) ??
      toc[e.detail.stepIndex - 1] ??
      toc[e.detail.stepIndex] ??
      toc[toc.length - 1];
    entry && document.getElementById(entry.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
  $: found = getBlock($locale, id);
  /** Título da aba/SEO: as páginas de bloco são as canônicas de conteúdo. */
  $: docTitle = block
    ? `${block.title} · Know Your CS`
    : `${$locale === 'pt' ? 'Bloco' : 'Block'} · Know Your CS`;
  /** Ver comentário no onMount: força re-render do corpo quando o idioma ≠ PT. */
  let bodyKey = 0;
  /** Payload pesado (verbete + quiz + recursos): vem do `load` de /dados/t/<id>.json —
   *  pré-renderizado no build e servido do cache HTTP na navegação. */
  export let data: { bundle: TopicBundle | null };
  $: bundle = data.bundle;
  $: topic = payloadFor(bundle, $locale);
  $: fpos = blockField(id);
  $: tpos = trilhaOf(id);
  // Projetos do campo (seção simples): só no ÚLTIMO bloco do campo.
  $: lastBlockOfField = !!fpos && fpos.blockIdx === fpos.field.blockIds.length - 1;
  $: fieldProjectIdeas = lastBlockOfField && fpos ? fieldProjects(fpos.field.id, $locale) : [];
  $: fieldGuidedProject = lastBlockOfField && fpos ? guidedFieldProject(fpos.field.id, $locale) : null;
  /** Metadados v3 completos (predecessor/rebuild/aiLab) vêm no topo do payload.
   *  O recorte estrutural (layer/kind/era/asOf) já está no índice leve. */
  $: v3Full = bundle?.v3 ?? null;
  /** Livro-razão do bloco (decide se o caderno aparece inline, uma vez só). */
  $: ledgerDone = fieldOrder().filter((bid) => isBlockDone($progress, bid, counts[bid] ?? 0));
  $: ledgerHere = found ? blockLedger(found.block.id, ledgerDone) : { openedHere: [], paidHere: [] };
  $: block = found?.block;
  // A PORTA (2026-12-13): bloco fora de hora não abre (salvo Navegação livre em ⚙ ou DEV).
  // O guard só vale depois da hidratação — o HTML pré-renderizado segue sendo o verbete (SEO/estático).
  let mounted = false;
  onMount(() => (mounted = true));
  $: unlockedAll = $freeNav || $devBypass;
  $: gate = block ? blockLock($progress, counts, block.id, unlockedAll) : { open: true, reason: null, field: null, missingFields: [], previousId: null };
  $: blocked = mounted && !gate.open;
  $: stepId = blocked ? nextOpenBlock($progress, counts, unlockedAll) : null;
  $: stepBlock = stepId ? getBlock($locale, stepId)?.block : undefined;
  // Depois de fechar o campo, o popup leva ao passo realmente aberto (o DAG
  // pode exigir mais de um campo antes do próximo da lista).
  $: afterId = nextOpenBlock($progress, counts, unlockedAll);
  $: afterBlock = afterId ? getBlock($locale, afterId)?.block : undefined;
  $: gatePrev = gate.previousId ? getBlock($locale, gate.previousId)?.block : undefined;
  // B3: capa-diagrama vai inteira em moldura editorial; fotografia recorta em 21/9.
  $: coverContain = block?.cover ? coverFit(block.cover) === 'contain' : false;
  $: area = found ? getArea($locale, found.area.id) : undefined;
  $: counts = resourceCounts($locale);
  $: resCount = block ? counts[block.id] ?? 0 : 0;
  $: seen = block ? viewedCount($progress, block.id, resCount) : 0;
  $: done = block ? isBlockDone($progress, block.id, resCount) : false;
  $: full = block ? isBlockFull($progress, block.id, resCount) : false;
  $: best = block ? ($progress.quizBest[block.id] ?? 0) : 0;
  // Wiki-v2: ordem canônica de leitura (etapas → história → atores → termos → vídeo → prática).
  $: orderedBlocks = topic ? orderForLearning(visibleBlocks(topic.content ?? [], $level)) : [];
  $: flashcards = keyTermCards(orderedBlocks);
  $: readMin = topic ? readingMinutes(orderedBlocks) : 0;
  $: lede = orderedBlocks.find((b) => b.type === 'lede');
  $: overviewBlock = orderedBlocks.find((b) => b.type === 'overview');
  $: isPreCodeJsRebuild =
    v3Full?.rebuild?.runtime === 'js' && (v3Full?.part ?? block?.part ?? 2) <= 1;
  $: tocRaw = block ? extractTocKind(orderedBlocks, $locale) : [];
  // Numera headings como Etapas no índice (timeline/atores/termos seguem sem número).
  $: toc = (() => {
    let n = 0;
    const doVerbete = tocRaw.map((e) => {
      if (e.kind === 'heading') {
        n += 1;
        return { id: e.id, text: e.text, etapa: n as number | null };
      }
      return { id: e.id, text: e.text, etapa: null as number | null };
    });
    // As seções que ficam FORA do verbete também são conteúdo do bloco:
    // entram no índice para o leitor ver tudo o que a página tem.
    return [
      ...doVerbete,
      ...(flashcards.length
        ? [{ id: 'cartoes', text: $locale === 'pt' ? 'Cartões de memória' : 'Flashcards', etapa: null as number | null }]
        : []),
      ...(hasMarginalia
        ? [{ id: 'margem-viva', text: $locale === 'pt' ? 'Margem viva' : 'Living marginalia', etapa: null as number | null }]
        : []),
      ...(v3Full?.rebuild
        ? [{ id: 'rebuild', text: tt($locale, 'v3_jump_rebuild'), etapa: null as number | null }]
        : []),
      { id: 'pratica', text: $locale === 'pt' ? 'Fechamento' : 'Wrap-up', etapa: null as number | null }
    ];
  })();
  // As etapas do verbete viram o trilho de leitura (sticky): a ordem deixa de
  // ser um índice escondido e passa a ser o próprio caminho da página.
  $: headingSteps = toc.filter((e) => e.etapa !== null);
  $: activeStepIdx = (() => {
    const at = toc.findIndex((e) => e.id === activeId);
    if (at < 0) return 0;
    let last = 0;
    for (let i = 0; i <= at; i++) {
      if (toc[i].etapa === null) continue;
      const idx = headingSteps.findIndex((s) => s.id === toc[i].id);
      if (idx >= 0) last = idx;
    }
    return last;
  })();
  $: stepInfo = articleSteps(orderedBlocks);
  $: blockMarginalia = block ? getMarginalia(block.id, $locale) : null;
  $: hasMarginalia = !!blockMarginalia;
  $: isEssential = $pathMode === 'essential';
  $: embeddedYtIds = inlineVideoIds(orderedBlocks);
  $: extractedDeepDives = extractDeepDives(orderedBlocks, $locale);
  $: resPartition = partitionResources(resources, topic?.minimumPath?.readingUrl, embeddedYtIds);
  $: hasInteractiveHere = orderedBlocks.some((b) => b.type === 'interactive');
  $: essentialPractice = selectEssentialPractice({
    hasRebuild: !!v3Full?.rebuild,
    isPreCodeJsRebuild,
    hasInteractive: hasInteractiveHere,
    hasProject: !!(lastBlockOfField && fpos && fieldGuidedProject),
    hasExplain: !!(block?.explainPrompt || v3Full?.aiLab)
  });
  $: currentFieldEssentials = fpos ? getFieldEssentials(fpos.field.id, $locale) : null;
  $: currentFieldBridge = fpos ? getFieldBridge(fpos.field.id, $locale) : null;
  $: currentCoreBookRefs = (() => {
    if (!fpos || !fieldBooksFile || !currentFieldEssentials) return [];
    const list = fieldBooksFile[fpos.field.id]?.[$locale] ?? [];
    const out: { title: string; author: string; chapter: string; desc: string }[] = [];
    for (const cb of currentFieldEssentials.coreBooks) {
      const book = list.find(
        (b) =>
          b.title.trim().toLowerCase() === cb.title.trim().toLowerCase() &&
          b.author.trim().toLowerCase() === cb.author.trim().toLowerCase()
      );
      if (!book) continue;
      const ref = book.refs.find((r) => r.blockId === id);
      if (ref) out.push({ title: book.title, author: book.author, chapter: ref.chapter, desc: ref.desc });
    }
    return out;
  })();
  $: fieldCoreBookPending =
    fpos && currentFieldEssentials
      ? pendingCoreBookCount($bookStatus, fpos.field.id, currentFieldEssentials.coreBooks.length)
      : 0;
  $: projectInDrawer = isEssential && !!(lastBlockOfField && fpos && fieldGuidedProject) && essentialPractice !== 'project';
  $: deepenCount = countDeepenItems({
    deepDiveCount: extractedDeepDives.length,
    extraResourceCount: resPartition.extraResources.length,
    hasFlashcards: flashcards.length > 0,
    hasMastery: !!v3Full?.mastery,
    hasMathTrack: hasMathHere,
    hasFieldBookRef: currentCoreBookRefs.length > 0 || (currentFieldEssentials?.coreBooks.length ?? 0) > 0,
    hasNotes: true,
    hasMarginalia,
    hasProjectInDrawer: projectInDrawer
  });
  $: activeRailStepNotes = blockMarginalia && focusActive
    ? blockMarginalia.notes.filter((n) => n.stepIndex === currentStepIdx)
    : [];

  // Modo foco coeso (D6-A, 2026-12-27): ~9 passos no bloco inteiro:
  // Abertura (com mapa overview) → Etapas 1..6 (absorvendo timeline/atores,
  // vídeo, IA hoje e callout) → Prática e fechamento (cartões, matemática,
  // rebuild, auto-checagem + Tutor IA, anotações, aprofundamento e projetos) → Quiz.
  $: focusSectionsList = buildFocusSections(orderedBlocks, $locale);
  $: focusAiEraStep = focusSectionsList.length ? Math.min(4, focusSectionsList.length) : 0;
  $: mathLinks = block
    ? mathTrackLinks(block.id, getOrderedBlocks($locale).map((e) => e.block), counts, $progress)
    : { uses: [], usedBy: [], usesDone: 0, usedByDone: 0 };
  $: hasMathHere = hasMathTrack(mathLinks);
  $: focusTailParts = [
    { key: 'practice', text: $locale === 'pt' ? 'Prática e fechamento' : 'Practice & wrap-up', minutes: 3 },
    { key: 'quiz', text: $locale === 'pt' ? 'Quiz do bloco' : 'Block quiz', minutes: 2 }
  ];
  $: focusRailSteps = [
    {
      id: 'focus-intro',
      key: 'intro',
      text: $locale === 'pt' ? 'Abertura' : 'Opening',
      etapa: 0,
      minutes: 1
    },
    ...focusSectionsList.map((s) => ({
      id: `focus-${s.n}`,
      key: '',
      text: s.title,
      etapa: s.n,
      minutes: s.minutes
    })),
    ...focusTailParts.map((p, i) => ({
      id: `focus-${p.key}`,
      key: p.key,
      text: p.text,
      etapa: focusSectionsList.length + i + 1,
      minutes: p.minutes
    }))
  ];
  $: focusIndexByKey = Object.fromEntries(
    focusRailSteps.filter((s) => s.key).map((s) => [s.key, s.etapa])
  ) as Record<string, number>;
  $: focusQuizStep = focusIndexByKey.quiz ?? 0;
  $: focusAvailable = focusRailSteps.length > 2;
  $: focusActive = $readingMode === 'focus' && focusAvailable;
  $: focusOnIntro = focusActive && focusStep === 0;
  $: focusOnQuiz = focusActive && focusStep === focusQuizStep;
  $: railSteps = focusActive
    ? focusRailSteps
    : headingSteps.map((e, i) => ({ ...e, key: '', minutes: stepInfo[i]?.minutes ?? 0 }));
  $: currentStepIdx = focusActive
    ? Math.min(Math.max(focusStep, 0), Math.max(railSteps.length - 1, 0))
    : activeStepIdx;
  $: currentStepTitle = (railSteps[currentStepIdx]?.text ?? '').replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '');
  $: reportHref = block
    ? feedbackIssueUrl({
        blockId: block.id,
        blockTitle: block.title,
        step: focusActive ? currentStepTitle : undefined,
        locale: $locale
      })
    : feedbackIssueUrl({ locale: $locale });
  let stepMenuOpen = false;

  async function goStep(i: number) {
    if (i < 0 || i >= railSteps.length) return;
    stepMenuOpen = false;
    if (focusActive) {
      focusStep = i;
      const toQuiz = i === focusQuizStep;
      if (toQuiz && tab !== 'quiz') tab = 'quiz';
      else if (!toQuiz && tab !== 'learn') tab = 'learn';
      await tick();
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    const s = railSteps[i];
    document.getElementById(s.id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** Voltar do quiz: no foco, retorna ao passo anterior; fora dele, ao estudo. */
  async function quizBack() {
    if (focusActive && currentStepIdx > 0) {
      await goStep(currentStepIdx - 1);
      return;
    }
    await goLearn();
  }
  $: orderedAll = getOrderedBlocks($locale);
  $: completedBlockTitles = orderedAll
    .filter((entry) => isBlockDone($progress, entry.block.id, counts[entry.block.id] ?? 0))
    .map((entry) => entry.block.title);
  // Cadeia viva do bloco: "Base necessária" (requires do índice leve; sem
  // requires, o degrau anterior do campo) e "Prepara você para" (filhos do
  // grafo; sem filhos, o próximo degrau do campo). Tudo dinâmico sobre FIELDS.
  $: allSlim = orderedAll.map((entry) => entry.block);
  $: chain = block
    ? blockChainLinks(block.id, allSlim)
    : { parents: [], children: [], prev: null, next: null };
  $: baseLinks = chain.parents.length ? chain.parents : chain.prev ? [chain.prev] : [];
  $: nextLinks = chain.children.length ? chain.children : chain.next ? [chain.next] : [];
  $: baseEntries = baseLinks.map((b) => {
    const n = counts[b.id] ?? 0;
    const mark = isBlockFull($progress, b.id, n) ? '✓' : '○';
    return { id: b.id, title: b.title ?? b.id, mark };
  });
  $: nextEntries = nextLinks.map((b) => {
    const n = counts[b.id] ?? 0;
    const mark = isBlockFull($progress, b.id, n) ? '✓' : '○';
    return { id: b.id, title: b.title ?? b.id, mark };
  });
  // Chips de "Prepara você para" só viram link quando o bloco já abriu.
  $: nextOpenIds = new Set(
    nextLinks.filter((b) => blockLock($progress, counts, b.id, unlockedAll).open).map((b) => b.id)
  );
  // Navegação pelo trilho de fases (F0→F15), não pela ordem do JSON
  $: neighbors = block ? blockNeighbors(block.id) : { prevId: null, nextId: null, index: -1, total: 0 };
  $: prevEntry = neighbors.prevId ? getBlock($locale, neighbors.prevId) : undefined;
  $: nextEntry = neighbors.nextId ? getBlock($locale, neighbors.nextId) : undefined;
  // O próximo do trilho só é clicável quando a porta abre (concluiu este bloco ou navegação livre).
  $: nextOpen = nextEntry ? blockLock($progress, counts, nextEntry.block.id, unlockedAll).open : true;
  // Fase da aula atual + próxima fase (resumo do popup de conclusão)
  $: fieldPos = block ? blockField(block.id) : null;
  $: nextField = fieldPos && fieldPos.fieldIdx < FIELDS.length - 1 ? FIELDS[fieldPos.fieldIdx + 1] : null;
  $: nextFieldOpen = nextField ? fieldLock($progress, counts, nextField.id, unlockedAll).open : false;
  // Base sugerida do campo (unlockAfter): quando o bloco é o primeiro do campo,
  // a referência é o campo da base, não o vizinho linear.
  $: gateDeps = ((): FieldMeta[] => {
    if (!block) return [];
    const pos = blockField(block.id);
    if (!pos || pos.blockIdx > 0) return [];
    const deps = unlockDependencies(pos.field.id);
    const missing = deps.filter((d) => !isFieldGateComplete($progress, counts, d.id));
    return missing.length ? missing : deps;
  })();
  $: gateChips = gateDeps.map((dep) => ({
    dep,
    done: isFieldGateComplete($progress, counts, dep.id)
  }));

  // Barra de progresso de leitura + marcação do índice
  let scrollPct = 0;
  let activeId = '';

  /** Qual seção está em foco. Regra: a última entrada cujo topo passou da linha
   *  de 30% da tela — e, no fim da página, a última entrada vale sempre.
   *  (Antes era um IntersectionObserver de faixa estreita: o último item não
   *  tinha rolagem sobrando para entrar na faixa e jamais marcava.) */
  function trackActive() {
    if (!browser || !toc.length) return;
    const doc = document.documentElement;
    if (window.innerHeight + window.scrollY >= doc.scrollHeight - 8) {
      activeId = toc[toc.length - 1].id;
      return;
    }
    const limite = window.innerHeight * 0.3;
    let atual = toc[0].id;
    for (const t of toc) {
      const el = document.getElementById(t.id);
      if (el && el.getBoundingClientRect().top <= limite) atual = t.id;
    }
    activeId = atual;
  }

  function onScroll() {
    if (!browser) return;
    const h = document.documentElement;
    const max = h.scrollHeight - h.clientHeight;
    scrollPct = max > 0 ? Math.min(100, (h.scrollTop / max) * 100) : 0;
    trackActive();
  }

  onMount(() => {
    // O HTML pré-renderizado sai sempre em PT (SSR não lê o localStorage). O corpo
    // do verbete usa {@html}, que a hidratação não reconcilia — então, quando o
    // idioma do visitante não é PT, forçamos a re-renderização completa do corpo.
    if ($locale !== 'pt') bodyKey = 1;
    void loadFieldBooks()
      .then((f) => (fieldBooksFile = f))
      .catch(() => (fieldBooksFile = null));
    if (get(readingMode) === 'focus' && initialTab === 'quiz') {
      focusStep = focusQuizStep || Math.max(0, focusRailSteps.length - 1);
    }
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  });

  // Recalcula quando o índice muda (troca de bloco ou de idioma).
  $: if (browser && tab === 'learn') {
    toc;
    void tick().then(trackActive);
  }
  $: resources = topic
    ? [
        ...topic.videos.map((v, i) => ({
          // Rótulo pelo HOST: página que mora na lista de vídeos aparece como website
          // (o índice `idx` NÃO muda: as chaves de "vistos" do progresso dependem dele).
          kind: (isYoutubeUrl(v.url ?? '') ? 'video' : 'reading') as 'video' | 'reading' | 'book',
          title: v.title, url: v.url, meta: v.meta, desc: v.desc, thumb: v.thumb, idx: i })),
        ...topic.readings.map((r, i) => ({ kind: 'reading' as const, title: r.title, url: r.url, meta: r.meta, desc: r.desc, thumb: r.thumb, idx: topic!.videos.length + i }))
        // Livros fora daqui (2026-12-11): vivem por CAMPO (seção na página do campo),
        // não por bloco — e não contam mais nos "vistos" (resourceCounts = nv+nr).
      ]
    : [];

  function onFinish(
    e: CustomEvent<{
      score: number;
      correct: number;
      total: number;
      errors: number;
      results: boolean[];
      missedQids?: string[];
    }>
  ) {
    if (!block) return;
    const prevBest = $progress.quizBest[block.id] ?? 0;
    const prevAttempts = $gamification.quizAttempts[block.id] ?? 0;
    const missedQids = e.detail.missedQids ?? [];
    recordBlockScore(block.id, e.detail.score);
    const today = todayLocal();
    if (missedQids.length) {
      review.update((r) => recordMissedQuestions(r, block.id, missedQids));
    }
    const mastered = e.detail.score >= PASS_SCORE;
    if (mastered) {
      gamification.update((g) =>
        applyActivity(
          g,
          {
            type: 'quiz-pass',
            blockId: block.id,
            attempts: prevAttempts + 1,
            clean: e.detail.errors === 0,
            firstTime: prevBest < PASS_SCORE
          },
          today
        )
      );
      if (prevBest < PASS_SCORE || !get(review)[block.id]?.due) {
        const firstTry = prevAttempts === 0 && quizAttempt === 0;
        review.update((r) =>
          applyImplicitReview(
            scheduleDone(r, block.id, today, { firstTry, missedQids }),
            block.requires ?? [],
            today
          )
        );
      }
      gamification.update((g) => {
        const { state, fresh } = syncBadges(markBlockDone(g, block.id, $locale, today), badgeCtx());
        if (fresh.length) pushToast(fresh);
        return state;
      });
      // fim de campo: qualquer bloco que feche 100% do campo (ainda não celebrado) → popup 1×
      {
        const pos = blockField(block.id);
        if (pos && isFieldDone(get(progress), counts, pos.field.id)) {
          const { list, fresh } = celebrateOnce(get(celebratedFields), pos.field.id);
          if (fresh) {
            celebratedFields.set(list);
            showFieldDone = true;
          }
        }
      }
    } else {
      gamification.update((g) =>
        applyActivity(g, { type: 'quiz-attempt', blockId: block.id }, today)
      );
    }
  }

  function toggleSeen(rid: string) {
    const willMark = !$progress.viewed[rid];
    toggleViewed(rid);
    if (willMark) {
      gamification.update((g) => applyActivity(g, { type: 'view', rid }, todayLocal()));
    }
  }

  // Atalhos de navegação do bloco: 1/2/3 abas, N/P próximo/anterior (fora de campos).
  // Na aba Quiz nada rouba tecla (o QuizPlayer tem as suas; trocar de aba no meio
  // da prova a perderia); na aba Cartões, só 1/3/N/P — setas/espaço são do deck.
  function onBlockKey(e: KeyboardEvent) {
    const t = e.target as HTMLElement | null;
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    if (t?.closest('input, textarea, select, [contenteditable]')) return;
    // Na aba Quiz nada rouba tecla (evita perder a prova com seta acidental).
    if (tab === 'quiz') return;
    if (focusActive && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) {
      if (t?.closest('button, [role="button"], [role="slider"], [role="tablist"], [data-interactive], .playground, details summary, a')) return;
      e.preventDefault();
      void goStep(currentStepIdx + (e.key === 'ArrowRight' ? 1 : -1));
      return;
    }
    // No modo foco não existem abas 1/2 (e 1/2 avaliam os Cartões de memória).
    if (focusActive) return;
    if (e.key === '1') void setTab('learn');
    else if (e.key === '2') void setTab('quiz');
    else if ((e.key === 'n' || e.key === 'N') && nextEntry && nextOpen) void goto(`/bloco/${nextEntry.block.id}`);
    else if ((e.key === 'p' || e.key === 'P') && prevEntry) void goto(`/bloco/${prevEntry.block.id}`);
  }

  // Trocar de aba e voltar devolve o lugar de leitura (a posição de cada aba).
  const scrollByTab: Partial<Record<'learn' | 'quiz', number>> = {};

  function retry() {
    quizMountKey += 1;
    quizAttempt += 1;
  }

  async function setTab(next: 'learn' | 'quiz') {
    scrollByTab[tab] = window.scrollY;
    tab = next;
    if (focusActive) {
      if (next === 'quiz') focusStep = focusQuizStep;
      else if (focusStep === focusQuizStep) focusStep = Math.max(0, focusQuizStep - 1);
    }
    await tick();
    const targetTop = next === 'quiz' ? 0 : (scrollByTab[next] ?? 0);
    window.scrollTo({ top: targetTop, behavior: next === 'quiz' ? 'instant' : 'smooth' });
  }

  async function goMaterials() {
    await setTab('learn');
    await tick();
    document.getElementById('close-materials')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }

  /** CTA único do estudo: leva direto ao jogador do quiz. */
  async function goQuiz() {
    await setTab('quiz');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function goLearn() {
    await setTab('learn');
    document.getElementById('bloco-title')?.focus();
  }
</script>

<svelte:head>
  <title>{docTitle}</title>
  {#if block && area && found}
    <link rel="canonical" href={canonicalUrl(`/bloco/${id}`)} />
    {#if block.why}
      <meta name="description" content={block.why} />
      <meta property="og:description" content={block.why} />
      <meta name="twitter:description" content={block.why} />
    {/if}
    <meta property="og:title" content={docTitle} />
    <meta property="og:url" content={canonicalUrl(`/bloco/${id}`)} />
    <meta property="og:image" content={absoluteAssetUrl(block.cover?.src ?? fpos?.field.cover.src)} />
    <meta name="twitter:title" content={docTitle} />
    <meta name="twitter:image" content={absoluteAssetUrl(block.cover?.src ?? fpos?.field.cover.src)} />
  {:else}
    <meta name="robots" content="noindex" />
  {/if}
</svelte:head>

{#if !block || !area || !found}
  <div class="max-w-3xl mx-auto px-4 py-16 text-center">
    <p class="text-stone-600 dark:text-stone-400">
      {$locale === 'pt' ? 'Bloco não encontrado.' : 'Block not found.'}
    </p>
    <a href="/" class="mt-2 inline-block text-sm font-semibold underline underline-offset-4">
      ← {$locale === 'pt' ? 'Voltar ao início' : 'Back home'}
    </a>
  </div>
{:else if blocked}
  <!-- FORA DE HORA: o bloco existe, mas ainda não é a vez dele. -->
  <div class="max-w-xl mx-auto px-4 py-16 text-center">
    <p class="text-3xl" aria-hidden="true">🔒</p>
    <h1 class="serif text-2xl sm:text-3xl font-bold mt-3">{block.title}</h1>
    <p class="mt-2 text-[0.875rem] leading-relaxed text-stone-600 dark:text-stone-400">
      {#if gate.reason === 'field' && gate.missingFields.length}
        {$locale === 'pt' ? 'Este bloco abre quando você concluir' : 'This block opens once you complete'}
        {gate.missingFields.map((f) => f[$locale].name).join(', ')}.
      {:else if gatePrev}
        {$locale === 'pt' ? 'Primeiro conclua' : 'First complete'}: <span class="font-semibold">{gatePrev.title}</span>.
      {:else}
        {$locale === 'pt' ? 'Este bloco ainda não abriu.' : 'This block is not open yet.'}
      {/if}
    </p>
    {#if stepId && stepBlock}
      <a
        href={`/bloco/${stepId}`}
        class="mt-6 inline-block rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
      >
        {$locale === 'pt' ? 'Ir para o seu passo' : 'Go to your step'} · {stepBlock.title} →
      </a>
    {/if}
    <p class="mt-4">
      <a href="/campos" class="text-[0.8125rem] font-semibold underline underline-offset-4 text-stone-600 dark:text-stone-400">{tt($locale, 'back_chapters')}</a>
    </p>
  </div>
{:else}
  <article class="max-w-4xl mx-auto px-4 overflow-x-clip {tab === 'learn' ? (focusActive ? 'pt-0 pb-16' : 'pt-6 pb-16') : 'py-2'}">
    <!-- Progresso de leitura (só no modo contínuo; no foco o trilho já mede a etapa) -->
    {#if tab === 'learn' && !focusActive}
      <div class="fixed top-0 left-0 h-[3px] z-30 bg-stone-900 dark:bg-stone-100 transition-[width] duration-100" style="width: {scrollPct}%"></div>
    {/if}

    <!-- TRILHO DE ETAPAS NO TOPO (modo foco padrão) -->
    {#if focusActive && railSteps.length > 1 && tab === 'learn'}
      <nav
        aria-label={$locale === 'pt' ? 'Etapas do bloco' : 'Block steps'}
        class="kyc-steprail sticky top-[57px] z-10 -mx-4 mt-0 border-y border-stone-200 bg-stone-50/95 backdrop-blur dark:border-stone-800 dark:bg-stone-950/95"
      >
        <div class="mx-auto flex max-w-[46rem] items-center gap-2.5 px-4 py-2.5">
          <button
            type="button"
            on:click={() => goStep(currentStepIdx - 1)}
            disabled={currentStepIdx <= 0}
            aria-label={$locale === 'pt' ? 'Etapa anterior' : 'Previous step'}
            class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm transition-colors disabled:opacity-30 hover:bg-stone-200/60 dark:hover:bg-white/5"
          >←</button>
          <button
            type="button"
            aria-expanded={stepMenuOpen}
            on:click={() => (stepMenuOpen = !stepMenuOpen)}
            class="mono shrink-0 rounded-md px-1.5 py-1 text-[0.6875rem] font-bold tabular-nums text-stone-600 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5"
            title={$locale === 'pt' ? 'Ver todas as etapas' : 'See every step'}
          >{currentStepIdx + 1}/{railSteps.length}</button>
          <span class="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold leading-snug">{currentStepTitle}</span>
          <div
            class="hidden sm:block h-1 w-24 shrink-0 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800"
            role="progressbar"
            aria-valuemin={1}
            aria-valuemax={railSteps.length}
            aria-valuenow={currentStepIdx + 1}
            aria-label={$locale === 'pt'
              ? `Etapa ${currentStepIdx + 1} de ${railSteps.length}`
              : `Step ${currentStepIdx + 1} of ${railSteps.length}`}
          >
            <div class="h-full rounded-full bg-stone-900 transition-all duration-200 dark:bg-stone-100" style="width: {Math.round(((currentStepIdx + 1) / railSteps.length) * 100)}%"></div>
          </div>
          <button
            type="button"
            on:click={() => goStep(currentStepIdx + 1)}
            disabled={currentStepIdx >= railSteps.length - 1}
            aria-label={$locale === 'pt' ? 'Próxima etapa' : 'Next step'}
            class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm transition-colors disabled:opacity-30 hover:bg-stone-200/60 dark:hover:bg-white/5"
          >→</button>
          {#if hasMarginalia}
            <button
              type="button"
              on:click={() => (railMarginOpen = !railMarginOpen)}
              aria-expanded={railMarginOpen}
              title={tt($locale, 'margin_tip_disclaimer')}
              class="mono inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border px-2 text-[0.65625rem] font-bold transition-colors {railMarginOpen || activeRailStepNotes.length
                ? 'border-amber-500/70 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                : 'border-stone-300 text-stone-600 hover:bg-stone-200/60 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-white/5'}"
            >
              <span aria-hidden="true">✎</span>
              <span class="hidden sm:inline">{tt($locale, 'margin_tip_label')}</span>
            </button>
          {/if}
        </div>
        {#if railMarginOpen && blockMarginalia}
          <div class="mx-auto max-w-[46rem] border-t border-amber-500/25 bg-amber-500/[0.05] px-4 py-3 text-[0.8125rem]">
            <p class="leading-relaxed text-stone-800 dark:text-stone-200">
              <strong class="mono text-[0.625rem] uppercase tracking-[0.14em] text-amber-800 dark:text-amber-200">{$locale === 'pt' ? 'Tradução direta:' : 'Direct translation:'}</strong>
              {blockMarginalia.brutalTruth}
            </p>
            <div class="mt-2.5 grid gap-2 sm:grid-cols-3">
              {#each blockMarginalia.notes as note (note.marker)}
                <button
                  type="button"
                  on:click={() => {
                    railMarginOpen = false;
                    onMarginaliaSelect(new CustomEvent('selectMarker', { detail: { marker: note.marker, stepIndex: note.stepIndex } }));
                  }}
                  class="rounded-xl border border-amber-500/30 bg-white/70 px-3 py-2 text-left transition-colors hover:border-amber-600 dark:bg-stone-950/60"
                >
                  <span class="mono block text-[0.625rem] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-200">
                    {note.marker} · {marginaliaKindLabel(note.kind, $locale)}
                  </span>
                  <span class="mt-0.5 block font-semibold text-stone-900 dark:text-stone-100">{note.title}</span>
                  <span class="mt-0.5 block text-[0.75rem] leading-snug text-stone-600 dark:text-stone-400">{note.body}</span>
                </button>
              {/each}
            </div>
            <p class="mt-2 text-[0.6875rem] italic text-stone-500 dark:text-stone-400">{tt($locale, 'margin_tip_disclaimer')}</p>
          </div>
        {/if}
        {#if stepMenuOpen}
          <ol class="mx-auto grid max-w-[46rem] gap-0.5 px-4 pb-3 sm:grid-cols-2">
            {#each railSteps as s, si (s.id)}
              <li>
                <button
                  type="button"
                  on:click={() => goStep(si)}
                  class="flex w-full items-baseline gap-2 rounded-lg px-2 py-1.5 text-left text-[0.8125rem] leading-snug transition-colors {si === currentStepIdx ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-700 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5'}"
                >
                  <span class="mono shrink-0 text-[0.6875rem] tabular-nums opacity-70">
                    {#if si < currentStepIdx}✓{:else}{String(si + 1).padStart(2, '0')}{/if}
                  </span>
                  <span class="min-w-0 flex-1">{s.text.replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '')}</span>
                  {#if s.minutes}
                    <span class="mono shrink-0 text-[0.625rem] tabular-nums opacity-60">{s.minutes} min</span>
                  {/if}
                </button>
              </li>
            {/each}
          </ol>
        {/if}
      </nav>
    {/if}

    {#if tab === 'learn' && (!focusActive || focusOnIntro)}
      <!-- ABERTURA: promessa, tempo, primeiro passo. Sem cartão pesado. -->
      <header class="mx-auto mt-6 max-w-[46rem]">
        <p class="mono text-[0.6875rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
          {#if fpos}
            {tt($locale, 'fact_area')} {fieldLabel(fpos.field, $locale).num} ·
            {$locale === 'pt' ? 'Bloco' : 'Block'} {fpos.blockIdx + 1}/{fpos.field.blockIds.length}
          {:else}{area.title}{/if}
          {#if tpos} · {tpos.trilha[$locale].name}{/if}
        </p>
        <h1 id="bloco-title" tabindex="-1" class="serif font-bold leading-[1.04] mt-2 outline-none text-[2.35rem] sm:text-[3rem]">{block.title}</h1>
        <p class="mt-3 max-w-2xl text-[1.15rem] leading-relaxed text-amber-800 dark:text-amber-200">{block.why}</p>
        {#if baseEntries.length || nextEntries.length || ledgerHere.openedHere.length || ledgerHere.paidHere.length}
          <p class="mono mt-2.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[0.6875rem] text-stone-600 dark:text-stone-400">
            {#if baseEntries.length}
              <span>← {tt($locale, 'bridge_block_from')} <a href={`/bloco/${baseEntries[0].id}`} class="font-semibold text-stone-800 underline underline-offset-2 dark:text-stone-200">{baseEntries[0].title}</a></span>
            {:else if fpos && fpos.blockIdx === 0 && gateChips.length}
              <span>← {tt($locale, 'bridge_block_from')} <a href={`/campo/${gateChips[0].dep.id}`} class="font-semibold text-stone-800 underline underline-offset-2 dark:text-stone-200">{fieldLabel(gateChips[0].dep, $locale).title}</a></span>
            {/if}
            {#if (baseEntries.length || (fpos && fpos.blockIdx === 0 && gateChips.length)) && (nextEntries.length || nextField)}
              <span aria-hidden="true">·</span>
            {/if}
            {#if nextEntries.length}
              <span>→ {tt($locale, 'bridge_block_next')}
                {#if nextOpenIds.has(nextEntries[0].id)}
                  <a href={`/bloco/${nextEntries[0].id}`} class="font-semibold text-stone-800 underline underline-offset-2 dark:text-stone-200">{nextEntries[0].title}</a>
                {:else}
                  <span class="font-semibold text-stone-700 dark:text-stone-300">{nextEntries[0].title}</span>
                {/if}
              </span>
            {:else if nextField}
              <span>→ {tt($locale, 'bridge_block_next')} <span class="font-semibold text-stone-700 dark:text-stone-300">{fieldLabel(nextField, $locale).title}</span></span>
            {/if}
            {#if ledgerHere.paidHere.length}
              <span class="rounded-full border border-stone-300 px-2 py-0.5 text-[0.625rem] font-semibold text-stone-700 dark:border-stone-700 dark:text-stone-300">✓ {ledgerHere.paidHere.length} {tt($locale, ledgerHere.paidHere.length === 1 ? 'bridge_box_paid_one' : 'bridge_boxes_paid')}</span>
            {/if}
            {#if ledgerHere.openedHere.length}
              <span class="rounded-full border border-amber-500/40 bg-amber-500/[0.06] px-2 py-0.5 text-[0.625rem] font-semibold text-amber-800 dark:text-amber-200">↑ {ledgerHere.openedHere.length} {tt($locale, ledgerHere.openedHere.length === 1 ? 'bridge_box_open_one' : 'bridge_boxes_open')}</span>
            {/if}
          </p>
        {/if}
        {#if lede && 'text' in lede}
          {#key bodyKey}
            <p class="mt-3 max-w-2xl text-[0.9375rem] leading-relaxed text-stone-600 dark:text-stone-300">{@html rt(lede.text)}</p>
          {/key}
        {/if}

        <div class="mono mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[0.6875rem] text-stone-500 dark:text-stone-400 tabular-nums">
          {#if readMin > 0}<span>≈ {readMin} {tt($locale, 'reading_time')}</span>{/if}
          <span>{resCount} {$locale === 'pt' ? 'materiais' : 'resources'}</span>
          <span>{block.nq} {tt($locale, 'fact_questions')}</span>
          {#if full}
            <span class="font-bold text-stone-900 dark:text-stone-100">✓ {tt($locale, 'mastered_label')}</span>
          {/if}
          {#if best > 0}<span>quiz {best}%</span>{/if}
        </div>

        <div class="mt-6 flex flex-wrap items-center gap-3">
          {#if focusActive}
            <button
              type="button"
              on:click={() => goStep(1)}
              class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
            >
              {done ? ($locale === 'pt' ? 'Reler o bloco' : 'Read it again') : ($locale === 'pt' ? 'Começar leitura' : 'Start reading')} →
            </button>
            <button
              type="button"
              on:click={goQuiz}
              class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-2.5 hover:bg-stone-100/70 dark:hover:bg-white/5 transition-colors"
            >
              {done ? ($locale === 'pt' ? 'Refazer quiz' : 'Retake quiz') : ($locale === 'pt' ? 'Ir ao quiz' : 'Go to quiz')}
            </button>
            <span class="mono hidden sm:inline text-[0.6875rem] text-stone-500 dark:text-stone-400">
              {$locale === 'pt' ? 'use ← → no teclado' : 'use ← → keys'}
            </span>
          {:else if headingSteps[0]}
            <button
              type="button"
              on:click={() => goStep(0)}
              class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
            >
              {done ? ($locale === 'pt' ? 'Reler o bloco' : 'Read it again') : ($locale === 'pt' ? 'Começar a ler' : 'Start reading')} ↓
            </button>
            <button
              type="button"
              on:click={goQuiz}
              class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-2.5 hover:bg-stone-100/70 dark:hover:bg-white/5 transition-colors"
            >
              {done ? ($locale === 'pt' ? 'Refazer quiz' : 'Retake quiz') : ($locale === 'pt' ? 'Ir ao quiz' : 'Go to quiz')}
            </button>
          {/if}
        </div>

        {#if overviewBlock && overviewBlock.type === 'overview' && overviewBlock.items.length}
          <section class="mt-6 rounded-2xl border border-stone-200/90 bg-[#faf6ee]/80 p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900/40" aria-label={$locale === 'pt' ? 'Mapa do bloco' : 'Block roadmap'}>
            <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">
              {overviewBlock.title ?? ($locale === 'pt' ? 'Neste bloco' : 'In this block')}
            </p>
            <ol class="mt-2.5 grid gap-2 sm:grid-cols-2">
              {#each overviewBlock.items as item, oi}
                <li class="flex items-baseline gap-2.5 text-[0.84375rem] leading-snug text-stone-700 dark:text-stone-300">
                  <span class="mono shrink-0 text-[0.6875rem] font-bold tabular-nums text-amber-700 dark:text-amber-200">
                    {item.value ?? String(oi + 1).padStart(2, '0')}
                  </span>
                  <span>{@html rt(item.label)}</span>
                </li>
              {/each}
            </ol>
          </section>
        {/if}
      </header>

      {#if block.cover}
        <figure class="mx-auto mt-8 max-w-[46rem]">
          <button
            type="button"
            on:click={() => block?.cover && openLightbox({ src: block.cover.src, alt: block.cover.alt, caption: block.cover.caption, credit: block.cover.credit, creditUrl: block.cover.creditUrl })}
            aria-label="{block.cover.alt}, {$locale === 'pt' ? 'ampliar' : 'enlarge'}"
            class="group relative block w-full overflow-hidden rounded-2xl ring-1 ring-stone-900/10 dark:ring-white/10 cursor-zoom-in {coverContain ? 'bg-stone-100/80 dark:bg-stone-900/70 p-4' : 'bg-stone-200/70 dark:bg-stone-800/70'}"
          >
            {#if coverContain}
              <img src={block.cover.src} alt={block.cover.alt} loading="eager" class="mx-auto max-h-[340px] w-full object-contain" />
            {:else}
              <img src={block.cover.src} alt={block.cover.alt} loading="eager" class="aspect-[21/9] max-h-[280px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
            {/if}
          </button>
          {#if block.cover.caption}
            <figcaption class="mt-2 text-[0.75rem] leading-relaxed text-stone-500 dark:text-stone-400">
              {block.cover.caption}
              {#if block.cover.credit}
                <span class="opacity-80">
                  ·
                  {#if block.cover.creditUrl && /^https:\/\//.test(block.cover.creditUrl)}
                    <a href={block.cover.creditUrl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{block.cover.credit}</a>
                  {:else}
                    {block.cover.credit}
                  {/if}
                </span>
              {/if}
            </figcaption>
          {/if}
        </figure>
      {/if}
    {/if}

      <!-- TRILHO DE ETAPAS (modo contínuo: gruda abaixo do header global sem cobrir o texto). -->
      {#if !focusActive && railSteps.length > 1 && tab === 'learn'}
        <nav
          aria-label={$locale === 'pt' ? 'Etapas do bloco' : 'Block steps'}
          class="kyc-steprail sticky top-[57px] z-10 -mx-4 mt-8 border-y border-stone-200 bg-stone-50/95 backdrop-blur dark:border-stone-800 dark:bg-stone-950/95"
        >
          <div class="mx-auto flex max-w-[46rem] items-center gap-2.5 px-4 py-2.5">
            <button
              type="button"
              on:click={() => goStep(currentStepIdx - 1)}
              disabled={currentStepIdx <= 0}
              aria-label={$locale === 'pt' ? 'Etapa anterior' : 'Previous step'}
              class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm transition-colors disabled:opacity-30 hover:bg-stone-200/60 dark:hover:bg-white/5"
            >←</button>
            <button
              type="button"
              aria-expanded={stepMenuOpen}
              on:click={() => (stepMenuOpen = !stepMenuOpen)}
              class="mono shrink-0 rounded-md px-1.5 py-1 text-[0.6875rem] font-bold tabular-nums text-stone-600 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5"
              title={$locale === 'pt' ? 'Ver todas as etapas' : 'See every step'}
            >{currentStepIdx + 1}/{railSteps.length}</button>
            <span class="min-w-0 flex-1 truncate text-[0.8125rem] font-semibold leading-snug">{currentStepTitle}</span>
            <div class="hidden sm:block h-1 w-24 shrink-0 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
              <div class="h-full rounded-full bg-stone-900 transition-all duration-200 dark:bg-stone-100" style="width: {Math.round(((currentStepIdx + 1) / railSteps.length) * 100)}%"></div>
            </div>
            <button
              type="button"
              on:click={() => goStep(currentStepIdx + 1)}
              disabled={currentStepIdx >= railSteps.length - 1}
              aria-label={$locale === 'pt' ? 'Próxima etapa' : 'Next step'}
              class="grid h-8 w-8 shrink-0 place-items-center rounded-lg text-sm transition-colors disabled:opacity-30 hover:bg-stone-200/60 dark:hover:bg-white/5"
            >→</button>
            {#if hasMarginalia}
              <button
                type="button"
                on:click={() => (railMarginOpen = !railMarginOpen)}
                aria-expanded={railMarginOpen}
                title={tt($locale, 'margin_tip_disclaimer')}
                class="mono inline-flex h-8 shrink-0 items-center gap-1 rounded-lg border px-2 text-[0.65625rem] font-bold transition-colors {railMarginOpen
                  ? 'border-amber-500/70 bg-amber-500/15 text-amber-900 dark:text-amber-200'
                  : 'border-stone-300 text-stone-600 hover:bg-stone-200/60 dark:border-stone-700 dark:text-stone-300 dark:hover:bg-white/5'}"
              >
                <span aria-hidden="true">✎</span>
                <span class="hidden sm:inline">{tt($locale, 'margin_tip_label')}</span>
              </button>
            {/if}
          </div>
          {#if railMarginOpen && blockMarginalia}
            <div class="mx-auto max-w-[46rem] border-t border-amber-500/25 bg-amber-500/[0.05] px-4 py-3 text-[0.8125rem]">
              <p class="leading-relaxed text-stone-800 dark:text-stone-200">
                <strong class="mono text-[0.625rem] uppercase tracking-[0.14em] text-amber-800 dark:text-amber-200">{$locale === 'pt' ? 'Tradução direta:' : 'Direct translation:'}</strong>
                {blockMarginalia.brutalTruth}
              </p>
              <div class="mt-2.5 grid gap-2 sm:grid-cols-3">
                {#each blockMarginalia.notes as note (note.marker)}
                  <button
                    type="button"
                    on:click={() => {
                      railMarginOpen = false;
                      onMarginaliaSelect(new CustomEvent('selectMarker', { detail: { marker: note.marker, stepIndex: note.stepIndex } }));
                    }}
                    class="rounded-xl border border-amber-500/30 bg-white/70 px-3 py-2 text-left transition-colors hover:border-amber-600 dark:bg-stone-950/60"
                  >
                    <span class="mono block text-[0.625rem] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-200">
                      {note.marker} · {marginaliaKindLabel(note.kind, $locale)}
                    </span>
                    <span class="mt-0.5 block font-semibold text-stone-900 dark:text-stone-100">{note.title}</span>
                    <span class="mt-0.5 block text-[0.75rem] leading-snug text-stone-600 dark:text-stone-400">{note.body}</span>
                  </button>
                {/each}
              </div>
              <p class="mt-2 text-[0.6875rem] italic text-stone-500 dark:text-stone-400">{tt($locale, 'margin_tip_disclaimer')}</p>
            </div>
          {/if}
          {#if stepMenuOpen}
            <ol class="mx-auto grid max-w-[46rem] gap-0.5 px-4 pb-3 sm:grid-cols-2">
              {#each railSteps as s, si (s.id)}
                <li>
                  <button
                    type="button"
                    on:click={() => goStep(si)}
                    class="flex w-full items-baseline gap-2 rounded-lg px-2 py-1.5 text-left text-[0.8125rem] leading-snug transition-colors {si === currentStepIdx ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-700 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5'}"
                  >
                    <span class="mono shrink-0 text-[0.6875rem] tabular-nums opacity-70">
                      {#if si < currentStepIdx}✓{:else}{String(si + 1).padStart(2, '0')}{/if}
                    </span>
                    <span class="min-w-0 flex-1">{s.text.replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '')}</span>
                    {#if s.minutes}
                      <span class="mono shrink-0 text-[0.625rem] tabular-nums opacity-60">{s.minutes} min</span>
                    {/if}
                  </button>
                </li>
              {/each}
            </ol>
          {/if}
        </nav>
      {/if}

      {#if tab === 'learn' && !focusOnIntro}
      <div id="panel-learn" class="mx-auto mt-10 max-w-[46rem] min-w-0">
        {#if topic?.content?.length}
          {#key bodyKey}
            <ArticleBody
              blocks={orderedBlocks}
              locale={$locale}
              hideLede
              hideOverview
              hideDeepDive={isEssential}
              marginaliaNotes={blockMarginalia?.notes ?? []}
              focusStep={focusActive ? focusStep : null}
            />
            {#if v3Full?.aiEra && (!focusActive || focusStep === focusAiEraStep)}
              <AiEraPanel text={v3Full.aiEra[$locale] ?? ''} asOf={v3Full.asOf} locale={$locale} />
            {/if}
          {/key}
        {:else if !bundle}
          <p class="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 px-4 py-6 text-sm text-stone-600 dark:text-stone-400">
            {$locale === 'pt'
              ? 'Não foi possível carregar o conteúdo deste bloco agora.'
              : 'Could not load this block’s content right now.'}
          </p>
        {:else}
          <div class="animate-pulse space-y-3" aria-hidden="true">
            <div class="h-4 w-3/4 rounded bg-stone-200 dark:bg-stone-800"></div>
            <div class="h-4 w-full rounded bg-stone-200 dark:bg-stone-800"></div>
            <div class="h-4 w-5/6 rounded bg-stone-200 dark:bg-stone-800"></div>
          </div>
        {/if}

        <!-- PRÁTICA E FECHAMENTO (mesa limpa no modo Essencial; expandido no modo Completo). -->
        {#if !focusActive || focusStep === focusIndexByKey.practice}
        <section id="pratica" class="{focusActive ? 'mt-0' : 'mt-16 border-t-2 border-stone-900/80 pt-9 dark:border-stone-100/80'} scroll-mt-36">
          <p class="mono text-[0.6875rem] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">
            {$locale === 'pt' ? 'Prática e fechamento' : 'Practice & wrap-up'}
          </p>
          <h2 class="serif mt-1.5 text-[1.95rem] font-bold leading-tight">
            {$locale === 'pt' ? 'Agora é com você' : 'Now it is your turn'}
          </h2>
          <p class="mt-1.5 max-w-xl text-[0.84375rem] leading-relaxed text-stone-600 dark:text-stone-400">
            {isEssential
              ? ($locale === 'pt'
                  ? 'O essencial na mesa: pratique o mecanismo, leia a fonte principal, teste sua explicação e feche com 100% no quiz.'
                  : 'Essentials on the desk: practice the mechanism, read the core source, test your explanation and close with 100% on the quiz.')
              : ($locale === 'pt'
                  ? 'Teste a memória nos cartões, explique o mecanismo com suas palavras e feche o bloco com 100% no quiz.'
                  : 'Test your recall with flashcards, explain the mechanism in your own words, and close the block with 100% on the quiz.')}
          </p>

          {#if isEssential}
            <!-- MODO ESSENCIAL (PADRÃO): uma ação por vez + uma única gaveta "Aprofundar mais (+N)". -->
            <div class="mt-7 grid min-w-0 gap-7">
              <!-- 1) Prática essencial -->
              {#if essentialPractice === 'rebuild' && v3Full?.rebuild}
                <div id="rebuild-section" class="min-w-0 scroll-mt-36">
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">{tt($locale, 'essential_practice_label')}</p>
                  <h3 class="serif mt-1 text-[1.5rem] font-bold leading-tight">{$locale === 'pt' ? 'Coloque em prática' : 'Put it to work'}</h3>
                  <p class="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                    {$locale === 'pt' ? 'Reconstrua o mecanismo deste bloco com testes no navegador.' : 'Rebuild this block’s mechanism with tests in the browser.'}
                  </p>
                  <div class="mt-3.5">
                    <RebuildHost rebuild={v3Full.rebuild} blockId={block.id} locale={$locale} />
                  </div>
                </div>
              {:else if essentialPractice === 'interactive'}
                <div class="rounded-2xl border border-stone-200 bg-[#faf6ee]/70 px-5 py-4 dark:border-stone-800 dark:bg-stone-900/40">
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-700 dark:text-amber-200">{tt($locale, 'essential_practice_label')}</p>
                  <p class="mt-1 text-[0.875rem] leading-relaxed text-stone-700 dark:text-stone-300">
                    {$locale === 'pt'
                      ? 'A prática principal deste bloco é o laboratório interativo nas etapas acima — experimente mudar os parâmetros até prever a saída.'
                      : 'This block’s core practice is the interactive lab in the steps above — tweak parameters until you can predict the output.'}
                  </p>
                  {#if focusActive}
                    <button
                      type="button"
                      on:click={() => goStep(Math.min(3, focusSectionsList.length))}
                      class="mt-2.5 text-[0.8125rem] font-semibold underline underline-offset-4 hover:text-amber-800 dark:hover:text-amber-200"
                    >{$locale === 'pt' ? 'Voltar ao laboratório interativo →' : 'Jump back to interactive lab →'}</button>
                  {/if}
                </div>
              {:else if essentialPractice === 'project' && fpos && fieldGuidedProject}
                <div id="projetos" class="scroll-mt-36">
                  <FieldProjectGuide
                    fieldId={fpos.field.id}
                    guided={fieldGuidedProject}
                    quickIdeas={fieldProjectIdeas}
                    locale={$locale}
                  />
                </div>
              {/if}

              <!-- 2) 1 leitura principal online (1 página) -->
              {#if resPartition.primaryReading}
                <section aria-labelledby="close-materials" class="min-w-0">
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">{tt($locale, 'essential_reading_label')}</p>
                  <h3 id="close-materials" class="serif mt-1 text-[1.4rem] font-bold leading-tight">
                    {$locale === 'pt' ? 'Para consolidar em uma página' : 'Lock it in with one page'}
                  </h3>
                  <div class="mt-2.5">
                    <ResourceCards
                      resources={[resPartition.primaryReading]}
                      blockId={block.id}
                      viewed={$progress.viewed}
                      locale={$locale}
                      onToggle={toggleSeen}
                      compact
                    />
                  </div>
                </section>
              {/if}

              <!-- 3) Espelho aberto opcional (sem nota, sem XP, sem travar) -->
              <AiTutorCard
                blockId={block.id}
                blockTitle={block.title}
                explainPrompt={block.explainPrompt ?? ''}
                aiLab={v3Full?.aiLab}
                completedTitles={completedBlockTitles}
                modelAnswer={topic?.minimumPath?.modelAnswer ?? null}
                compact
                locale={$locale}
              />

              <!-- 4) CTA único do Quiz 100% (única porteira técnica) -->
              <div class="rounded-2xl border border-amber-500/45 bg-amber-500/[0.06] p-5 flex flex-wrap items-center justify-between gap-4">
                <div class="min-w-0 flex-1">
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-800 dark:text-amber-200">
                    {$locale === 'pt' ? 'Critério de domínio' : 'Mastery criterion'} · {block.nq} {$locale === 'pt' ? 'questões' : 'questions'}
                  </p>
                  <p class="mt-1 text-[0.875rem] font-semibold text-stone-900 dark:text-stone-100">
                    {done
                      ? ($locale === 'pt' ? 'Bloco já dominado com 100%. Você pode refazer o quiz quando quiser.' : 'Block already mastered at 100%. You can retake the quiz anytime.')
                      : ($locale === 'pt' ? 'Acerte 100% no quiz para concluir este bloco e abrir o próximo.' : 'Score 100% on the quiz to complete this block and unlock the next.')}
                  </p>
                </div>
                <button
                  type="button"
                  on:click={goQuiz}
                  class="shrink-0 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
                >
                  {done
                    ? ($locale === 'pt' ? 'Refazer o quiz' : 'Retake the quiz')
                    : ($locale === 'pt' ? 'Fazer o quiz' : 'Take the quiz')} →
                </button>
              </div>

              <!-- 5) Gaveta única secundária: Aprofundar mais (+N textos e recursos) -->
              <details
                id="aprofundar-mais"
                class="scroll-mt-36 rounded-2xl border border-stone-300/80 bg-white/50 dark:border-stone-700 dark:bg-stone-900/30"
              >
                <summary class="flex cursor-pointer list-none items-center gap-3 px-5 py-3.5 text-[0.875rem] font-semibold text-stone-700 transition-colors hover:bg-stone-100/70 dark:text-stone-300 dark:hover:bg-white/5">
                  <span aria-hidden="true">＋</span>
                  <span>
                    {tt($locale, 'deepen_more_label')}
                    {#if deepenCount > 0}
                      <span class="mono ml-1 text-[0.71875rem] font-normal text-stone-500 dark:text-stone-400 tabular-nums">
                        · +{deepenCount} {tt($locale, 'deepen_more_suffix')}
                      </span>
                    {/if}
                  </span>
                  <span class="mono ml-auto text-[0.6875rem] text-stone-400 dark:text-stone-500">▸</span>
                </summary>

                <div class="space-y-8 border-t border-stone-200/90 px-4 py-6 sm:px-5 dark:border-stone-800">
                  {#if extractedDeepDives.length}
                    <section class="space-y-4">
                      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-200">
                        {$locale === 'pt' ? 'Textos de aprofundamento' : 'Deep-dive readings'}
                      </p>
                      {#each extractedDeepDives as dd, di (dd.block.title + di)}
                        <article class="rounded-2xl border border-stone-200 bg-[#faf6ee]/80 p-4 sm:p-5 dark:border-stone-800 dark:bg-stone-900/50">
                          {#if dd.step}
                            <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
                              {$locale === 'pt' ? `Etapa ${dd.step}` : `Step ${dd.step}`}{dd.stepTitle ? ` · ${dd.stepTitle}` : ''}
                            </p>
                          {/if}
                          <h4 class="serif mt-1 text-[1.25rem] font-bold leading-snug text-stone-900 dark:text-stone-100">
                            {@html rt(dd.block.title)}
                          </h4>
                          {#if dd.block.summary}
                            <p class="mt-1 text-[0.84375rem] text-stone-600 dark:text-stone-400">{@html rt(dd.block.summary)}</p>
                          {/if}
                          <div class="mt-3 space-y-3 text-[0.90625rem] leading-[1.7] text-stone-700 dark:text-stone-300">
                            {#each dd.block.paragraphs as para}
                              <p>{@html rt(para)}</p>
                            {/each}
                          </div>
                          {#if dd.block.code}
                            <div class="mt-3"><CodeBlock code={dd.block.code.code} language={dd.block.code.language} locale={$locale} /></div>
                          {/if}
                        </article>
                      {/each}
                    </section>
                  {/if}

                  {#if resPartition.extraResources.length}
                    <section>
                      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
                        {$locale === 'pt' ? 'Outros vídeos e leituras' : 'More videos and readings'}
                      </p>
                      <div class="mt-2">
                        <ResourceCards
                          resources={resPartition.extraResources}
                          blockId={block.id}
                          viewed={$progress.viewed}
                          locale={$locale}
                          onToggle={toggleSeen}
                        />
                      </div>
                    </section>
                  {/if}

                  {#if fpos && currentFieldEssentials && (currentCoreBookRefs.length || currentFieldEssentials.coreBooks.length)}
                    <section class="rounded-2xl border border-stone-200 bg-[#faf6ee]/70 p-4 dark:border-stone-800 dark:bg-stone-900/40">
                      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-200">
                        📚 {currentFieldEssentials.coreBooks.length > 1 ? tt($locale, 'core_books_section') : tt($locale, 'core_book_section')}
                      </p>
                      {#if currentCoreBookRefs.length}
                        <ul class="mt-2 space-y-2 text-[0.84375rem]">
                          {#each currentCoreBookRefs as br (br.title + br.chapter)}
                            <li>
                              <strong class="text-stone-900 dark:text-stone-100">{br.title}</strong>
                              {#if br.author}<span class="text-stone-500 dark:text-stone-400"> ({br.author})</span>{/if}
                              {#if br.chapter}<span class="mono ml-1 text-[0.71875rem] text-amber-800 dark:text-amber-200">· {br.chapter}</span>{/if}
                              {#if br.desc}<p class="text-[0.78125rem] text-stone-600 dark:text-stone-400">{br.desc}</p>{/if}
                            </li>
                          {/each}
                        </ul>
                      {:else}
                        <p class="mt-1.5 text-[0.84375rem] text-stone-700 dark:text-stone-300">
                          {currentFieldEssentials.coreBooks.map((b) => b.title).join(' · ')}
                        </p>
                      {/if}
                      <a href={`/campo/${fpos.field.id}#livro-base`} class="mt-2 inline-block text-[0.78125rem] font-semibold underline underline-offset-4">
                        {$locale === 'pt' ? 'Ver livro(s)-base no campo →' : 'See field core book(s) →'}
                      </a>
                    </section>
                  {/if}

                  {#if v3Full?.mastery}
                    <MasteryCard mastery={v3Full.mastery} locale={$locale} />
                  {/if}

                  {#if flashcards.length}
                    <div id="cartoes" class="scroll-mt-36">
                      <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Revisão ativa' : 'Active recall'}</p>
                      <h3 class="serif mt-1 text-[1.4rem] font-bold leading-tight">{$locale === 'pt' ? 'Cartões de memória' : 'Flashcards'}</h3>
                      <div class="mt-3">
                        <FlashcardDeck cards={flashcards} blockId={block.id} locale={$locale} bindKeys={false} bindArrows={false} />
                      </div>
                    </div>
                  {/if}

                  {#if hasMathHere}
                    <MathJustInTime blockId={block.id} locale={$locale} />
                  {/if}

                  {#if isPreCodeJsRebuild && v3Full?.rebuild}
                    <div id="rebuild-section" class="scroll-mt-36">
                      <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">
                        {$locale === 'pt' ? 'Laboratório opcional em JavaScript (rampa pré-código)' : 'Optional JavaScript lab (pre-code ramp)'}
                      </p>
                      <div class="mt-2">
                        <RebuildHost rebuild={v3Full.rebuild} blockId={block.id} locale={$locale} />
                      </div>
                    </div>
                  {/if}

                  {#if v3Full?.aiLab}
                    <details class="rounded-2xl border border-stone-200/90 bg-white/60 dark:border-stone-800 dark:bg-white/[0.02]">
                      <summary class="flex cursor-pointer list-none items-center gap-2 px-4 py-3 text-[0.8125rem] font-semibold text-stone-700 dark:text-stone-300">
                        <span>{$locale === 'pt' ? 'Checklist anti-alucinação (3 erros típicos de IA neste bloco)' : 'Anti-hallucination checklist (3 common AI traps in this block)'}</span>
                        <span class="mono ml-auto text-[0.6875rem] opacity-60">▸</span>
                      </summary>
                      <div class="space-y-2.5 border-t border-stone-200/80 px-4 py-3 text-[0.8125rem] dark:border-stone-800">
                        <p class="text-stone-700 dark:text-stone-300"><strong>{$locale === 'pt' ? 'Alvo:' : 'Goal:'}</strong> {v3Full.aiLab.goal[$locale]}</p>
                        <ul class="list-disc space-y-1 pl-5 text-stone-600 dark:text-stone-400">
                          {#each v3Full.aiLab.pitfalls[$locale] as pit}
                            <li>{pit}</li>
                          {/each}
                        </ul>
                        {#if v3Full.aiLab.verifyCommand}
                          <pre class="mono overflow-x-auto rounded-xl bg-stone-950 px-3 py-2 text-[0.71875rem] text-stone-100">{v3Full.aiLab.verifyCommand}</pre>
                        {/if}
                      </div>
                    </details>
                  {/if}

                  <PersonalNotesPanel blockId={block.id} locale={$locale} />

                  {#if hasMarginalia}
                    <div id="margem-viva" class="scroll-mt-36">
                      <p class="mono text-[0.65625rem] font-bold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-200">
                        ✎ {tt($locale, 'margin_tip_label')} · {$locale === 'pt' ? 'Margem viva completa' : 'Full living marginalia'}
                      </p>
                      <MarginaliaPanel
                        blockId={block.id}
                        locale={$locale}
                        section="all"
                        activeMarker={marginaliaActive}
                        on:selectMarker={onMarginaliaSelect}
                      />
                    </div>
                  {/if}

                  {#if projectInDrawer && fpos && fieldGuidedProject}
                    <div id="projetos" class="scroll-mt-36 border-t border-stone-200 pt-6 dark:border-stone-800">
                      <FieldProjectGuide
                        fieldId={fpos.field.id}
                        guided={fieldGuidedProject}
                        quickIdeas={fieldProjectIdeas}
                        locale={$locale}
                      />
                    </div>
                  {/if}

                  <div class="grid gap-5 border-t border-stone-200 pt-5 sm:grid-cols-2 dark:border-stone-800">
                    <div class="min-w-0">
                      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">← {tt($locale, 'base_needed')}</p>
                      {#if block.buildsOn}<p class="mt-1 text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">{block.buildsOn}</p>{/if}
                    </div>
                    <div class="min-w-0">
                      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{tt($locale, 'prepares_for')} →</p>
                      {#if nextEntries.length}
                        <div class="mt-2 flex flex-wrap gap-1.5">
                          {#each nextEntries as entry (entry.id)}
                            {#if nextOpenIds.has(entry.id)}
                              <a href={`/bloco/${entry.id}`} class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1 text-xs font-semibold">{entry.mark} {entry.title}</a>
                            {:else}
                              <span class="max-w-full rounded-full border border-dashed border-stone-300 dark:border-stone-700 px-3 py-1 text-xs font-semibold text-stone-500">🔒 {entry.title}</span>
                            {/if}
                          {/each}
                        </div>
                      {/if}
                    </div>
                  </div>
                  {#if ledgerHere.openedHere.length > 0 || ledgerHere.paidHere.length > 0}
                    <BlackBoxLedger blockId={block.id} locale={$locale} variant="flow" />
                  {/if}

                  <div class="border-t border-stone-200 pt-4 text-right dark:border-stone-800">
                    <button
                      type="button"
                      on:click={() => setPathMode('full')}
                      class="mono text-[0.6875rem] font-semibold text-stone-500 underline underline-offset-4 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
                    >{tt($locale, 'deepen_switch_full')}</button>
                  </div>
                </div>
              </details>
            </div>
          {:else}
            <div class="mt-8 grid min-w-0 gap-9">
              {#if v3Full?.mastery}
                <MasteryCard mastery={v3Full.mastery} locale={$locale} />
              {/if}

              {#if flashcards.length}
                <div id="cartoes" class="scroll-mt-36">
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Revisão ativa' : 'Active recall'}</p>
                  <h3 class="serif mt-1 text-[1.5rem] font-bold leading-tight">{$locale === 'pt' ? 'Cartões de memória' : 'Flashcards'}</h3>
                  <p class="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                    {$locale === 'pt'
                      ? 'Vire a carta, diga a resposta em voz alta e marque “Sei” ou “Não sei”. Fica salvo no navegador.'
                      : 'Flip the card, say the answer out loud, and mark “I know” or “Not yet”. Saved in your browser.'}
                  </p>
                  <div class="mt-3.5">
                    <FlashcardDeck
                      cards={flashcards}
                      blockId={block.id}
                      locale={$locale}
                      bindKeys={false}
                      bindArrows={false}
                    />
                  </div>
                </div>
              {/if}

              <!-- Trilho paralelo de matemática (quando o bloco tem vínculo com c1). -->
              {#if hasMathHere}
                <MathJustInTime blockId={block.id} locale={$locale} />
              {/if}

              <!-- Reconstrua: na rampa pré-código (Partes 0–1), JS entra recolhido como lab opcional (D3-A). -->
              {#if v3Full?.rebuild}
                <div id="rebuild-section" class="min-w-0 scroll-mt-36">
                  {#if isPreCodeJsRebuild}
                    <details class="rounded-2xl border border-stone-200 bg-white/50 dark:border-stone-800 dark:bg-white/[0.02]">
                      <summary class="flex cursor-pointer list-none items-center gap-2.5 px-4 py-3 text-[0.84375rem] font-semibold text-stone-700 hover:bg-stone-100/60 dark:text-stone-300 dark:hover:bg-white/5 transition-colors">
                        <span aria-hidden="true">⌨</span>
                        <span>
                          {$locale === 'pt'
                            ? 'Laboratório de código em JavaScript (opcional na rampa pré-código)'
                            : 'Optional JavaScript code lab (pre-code ramp)'}
                        </span>
                        <span class="mono ml-auto text-[0.6875rem] text-stone-400 dark:text-stone-500">▸</span>
                      </summary>
                      <div class="border-t border-stone-200/80 px-4 pb-4 pt-3 dark:border-stone-800">
                        <p class="mb-3 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                          {$locale === 'pt'
                            ? 'Você ainda não precisa saber programar aqui. Abra apenas se já escreve JavaScript e quiser reconstruir o mecanismo no código.'
                            : 'You do not need to know programming here yet. Open only if you already write JavaScript and want to rebuild the mechanism in code.'}
                        </p>
                        <RebuildHost rebuild={v3Full.rebuild} blockId={block.id} locale={$locale} />
                      </div>
                    </details>
                  {:else}
                    <p class="mono text-[0.65625rem] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Prática' : 'Practice'}</p>
                    <h3 class="serif mt-1 text-[1.5rem] font-bold leading-tight">{$locale === 'pt' ? 'Coloque em prática' : 'Put it to work'}</h3>
                    <p class="mt-1 max-w-xl text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                      {$locale === 'pt' ? 'Só ler não fecha o circuito. Reconstrua o mecanismo deste bloco com testes no navegador.' : 'Reading alone does not close the loop. Rebuild this block’s mechanism with tests in the browser.'}
                    </p>
                    <div class="mt-3.5">
                      <RebuildHost rebuild={v3Full.rebuild} blockId={block.id} locale={$locale} />
                    </div>
                  {/if}
                </div>
              {/if}

              <!-- Auto-checagem + Tutor IA Socrático + resposta-modelo opcional -->
              <AiTutorCard
                blockId={block.id}
                blockTitle={block.title}
                explainPrompt={block.explainPrompt ?? ''}
                aiLab={v3Full?.aiLab}
                completedTitles={completedBlockTitles}
                modelAnswer={topic?.minimumPath?.modelAnswer ?? null}
                locale={$locale}
              />

              <!-- Anotações pessoais locais (D9-A: disponível nos 393 blocos) -->
              <PersonalNotesPanel blockId={block.id} locale={$locale} />

              {#if hasMarginalia}
                <details
                  id="margem-viva"
                  class="scroll-mt-36 rounded-2xl border border-stone-200 dark:border-stone-800"
                >
                  <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[0.84375rem] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
                    <span aria-hidden="true">✎</span>
                    {$locale === 'pt' ? 'Margem viva: tradução direta e notas' : 'Living marginalia: plain translation and notes'}
                    <span class="mono ml-auto text-[0.6875rem] text-stone-400 dark:text-stone-500">▸</span>
                  </summary>
                  <div class="px-2 pb-3">
                    <MarginaliaPanel
                      blockId={block.id}
                      locale={$locale}
                      section="all"
                      activeMarker={marginaliaActive}
                      on:selectMarker={onMarginaliaSelect}
                    />
                  </div>
                </details>
              {/if}

              <!-- CTA principal do Quiz (sempre aberto: D2-A) -->
              <div class="rounded-2xl border border-amber-500/45 bg-amber-500/[0.06] p-5 flex flex-wrap items-center justify-between gap-4">
                <div class="min-w-0 flex-1">
                  <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-800 dark:text-amber-200">
                    {$locale === 'pt' ? 'Critério de domínio' : 'Mastery criterion'} · {block.nq} {$locale === 'pt' ? 'questões' : 'questions'}
                  </p>
                  <p class="mt-1 text-[0.875rem] font-semibold text-stone-900 dark:text-stone-100">
                    {done
                      ? ($locale === 'pt' ? 'Bloco já dominado com 100%. Você pode refazer o quiz quando quiser.' : 'Block already mastered at 100%. You can retake the quiz anytime.')
                      : ($locale === 'pt' ? 'Acerte 100% no quiz para concluir este bloco e abrir o próximo.' : 'Score 100% on the quiz to complete this block and unlock the next.')}
                  </p>
                </div>
                <button
                  type="button"
                  on:click={goQuiz}
                  class="shrink-0 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
                >
                  {done
                    ? ($locale === 'pt' ? 'Refazer o quiz' : 'Retake the quiz')
                    : ($locale === 'pt' ? 'Fazer o quiz' : 'Take the quiz')} →
                </button>
              </div>

              <!-- Aprofundamento curado (opcional · não trava o quiz) -->
              {#if resources.length}
                <section aria-labelledby="close-materials" class="min-w-0">
                  <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <h3 id="close-materials" class="text-[1.05rem] font-bold">
                      {$locale === 'pt' ? 'Aprofundamento curado (opcional)' : 'Curated deep dive (optional)'}
                    </h3>
                    <span class="mono ml-auto text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
                      {seen}/{resCount} {$locale === 'pt' ? 'vistos' : 'seen'} · +5 XP
                    </span>
                  </div>
                  <p class="mt-1 text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                    {$locale === 'pt'
                      ? 'Fontes primárias e aulas escolhidas a dedo. Marque o que assistir ou ler para acompanhar seu estudo (não trava o quiz).'
                      : 'Hand-picked primary sources and lectures. Tick what you watch or read to track your study (never locks the quiz).'}
                  </p>
                  <div class="mt-3">
                    <ResourceCards {resources} blockId={block.id} viewed={$progress.viewed} locale={$locale} onToggle={toggleSeen} />
                  </div>
                </section>
              {/if}
            </div>

            <!-- Contexto recolhido: cadeia, dívidas e como ler. -->
            <details class="mt-10 rounded-2xl border border-stone-200 dark:border-stone-800">
              <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[0.8125rem] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
                <span aria-hidden="true">◇</span>
                {$locale === 'pt' ? 'Contexto do bloco: base, próximo e dívidas' : 'Block context: base, next and IOUs'}
                <span class="mono ml-auto text-[0.6875rem] text-stone-400 dark:text-stone-500">▸</span>
              </summary>
              <div class="grid gap-6 px-4 pb-5 pt-2">
                {#if neighbors.index === 0}
                  <p class="text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400">
                    <span class="font-semibold">🧭 {tt($locale, 'how_read_t')}:</span> {tt($locale, 'how_read_d')}
                  </p>
                {/if}
                <div class="grid gap-5 sm:grid-cols-2">
                  <div class="min-w-0">
                    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">← {tt($locale, 'base_needed')}</p>
                    {#if block.buildsOn}<p class="mt-1 text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">{block.buildsOn}</p>{/if}
                    {#if baseEntries.length}
                      <div class="mt-2 flex flex-wrap gap-1.5">
                        {#each baseEntries as entry (entry.id)}
                          <a href={`/bloco/${entry.id}`} title={entry.title} class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow">
                            <span aria-hidden="true">{entry.mark}</span> {entry.title}
                          </a>
                        {/each}
                      </div>
                    {:else if fpos && fpos.blockIdx === 0 && gateDeps.length}
                      <div class="mt-2 flex flex-wrap gap-1.5">
                        {#each gateChips as chip (chip.dep.id)}
                          <a href={`/campo/${chip.dep.id}`} title={chip.dep[$locale].name} class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow">
                            {chip.done ? '✓' : '○'} {chip.dep[$locale].name}
                          </a>
                        {/each}
                      </div>
                    {:else}
                      <p class="mt-2 text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">{tt($locale, 'base_none')}</p>
                    {/if}
                  </div>
                  <div class="min-w-0">
                    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{tt($locale, 'prepares_for')} →</p>
                    {#if nextEntries.length}
                      <div class="mt-2 flex flex-wrap gap-1.5">
                        {#each nextEntries as entry (entry.id)}
                          {#if nextOpenIds.has(entry.id)}
                            <a href={`/bloco/${entry.id}`} title={entry.title} class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow">
                              <span aria-hidden="true">{entry.mark}</span> {entry.title}
                            </a>
                          {:else}
                            <span title={$locale === 'pt' ? 'Abre quando este bloco for concluído' : 'Opens when this block is completed'} class="max-w-full rounded-full border border-dashed border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words text-stone-500 dark:text-stone-400">
                              🔒 {entry.title}
                            </span>
                          {/if}
                        {/each}
                      </div>
                    {:else if nextField}
                      <p class="mt-2">
                        {#if nextFieldOpen}
                          <a href={`/campo/${nextField.id}`} class="inline-block max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow">
                            {tt($locale, 'next_field')}: {nextField[$locale].name} →
                          </a>
                        {:else}
                          <span class="inline-block max-w-full rounded-full border border-dashed border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words text-stone-500 dark:text-stone-400">
                            🔒 {tt($locale, 'next_field')}: {nextField[$locale].name}
                          </span>
                        {/if}
                      </p>
                    {:else}
                      <p class="mt-2 text-[0.8125rem] leading-snug text-stone-600 dark:text-stone-400">{tt($locale, 'ladder_final_step')}</p>
                    {/if}
                  </div>
                </div>
                {#if ledgerHere.openedHere.length > 0 || ledgerHere.paidHere.length > 0}
                  <BlackBoxLedger blockId={block.id} locale={$locale} variant="flow" />
                {/if}
              </div>
            </details>

            {#if lastBlockOfField && fpos && fieldGuidedProject}
              <section id="projetos" class="mt-12 scroll-mt-36 border-t border-stone-200 pt-8 dark:border-stone-800" aria-label={$locale === 'pt' ? 'Projeto prático do campo' : 'Field hands-on project'}>
                <FieldProjectGuide
                  fieldId={fpos.field.id}
                  guided={fieldGuidedProject}
                  quickIdeas={fieldProjectIdeas}
                  locale={$locale}
                />
              </section>
            {/if}
          {/if}
        </section>
        {/if}

        <!-- Navegação do Modo Foco sempre no rodapé da etapa ativa -->
        {#if focusActive}
          <div class="mt-10 flex flex-wrap items-center gap-3 border-t border-stone-200 pt-6 dark:border-stone-800">
            <button
              type="button"
              on:click={() => goStep(currentStepIdx - 1)}
              disabled={currentStepIdx <= 0}
              class="rounded-xl border border-stone-300 dark:border-stone-700 px-4 py-2.5 text-sm font-semibold transition-colors disabled:opacity-30 hover:bg-stone-200/60 dark:hover:bg-white/5"
            >← {$locale === 'pt' ? 'Anterior' : 'Previous'}</button>
            <p class="mono text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">
              {railSteps[currentStepIdx]?.minutes ?? 0} min · {currentStepIdx + 1}/{railSteps.length}
            </p>
            {#if currentStepIdx < railSteps.length - 1}
              <button
                type="button"
                on:click={() => goStep(currentStepIdx + 1)}
                class="ml-auto rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
              >{$locale === 'pt' ? 'Próxima etapa' : 'Next step'} →</button>
            {/if}
          </div>
        {/if}
      </div>

    {:else if tab === 'quiz'}
      <div id="panel-quiz" class="flex min-h-dvh w-full flex-1 flex-col">
        {#key quizMountKey}
          <QuizPlayer
            questions={topic?.quiz ?? []}
            attempt={quizAttempt}
            seedPrefix={block.id}
            alreadyFull={full}
            immersive={true}
            backLabel={$locale === 'pt' ? 'Voltar ao bloco' : 'Back to block'}
            blockTitle={block.title}
            reviewLabel={$locale === 'pt' ? 'Revisar o conteúdo deste bloco' : 'Review this block’s content'}
            on:finish={onFinish}
            on:review={quizBack}
          >
            <div slot="actions" class="mt-4 flex flex-wrap gap-2.5 justify-center">
              <button on:click={retry} class="rounded-xl border border-stone-300 dark:border-stone-700 text-sm font-semibold px-5 py-2.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">{tt($locale, 'retry')}</button>
              {#if neighbors.nextId && nextOpen}
                <a href="/bloco/{neighbors.nextId}" class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-semibold px-5 py-2.5 hover:opacity-90 transition-opacity">{tt($locale, 'up_next')}: {nextEntry?.block.title} →</a>
              {/if}
              <a href="/campos" class="rounded-xl border border-stone-300 dark:border-stone-700 text-sm font-semibold px-5 py-2.5 hover:bg-stone-100 dark:hover:bg-stone-800 transition-colors">{tt($locale, 'back_chapters')}</a>
            </div>
          </QuizPlayer>
        {/key}
      </div>
    {/if}
      <!-- Anterior / próximo tópico (só no estudo; em foco, só no fecho) -->
      {#if tab === 'learn' && !focusActive}
      <nav class="mt-10 grid gap-3 sm:grid-cols-2">
        {#if prevEntry}
          <a href="/bloco/{prevEntry.block.id}" class="group rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 hover:shadow-md transition-shadow">
            <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">← {$locale === 'pt' ? 'Anterior' : 'Previous'}</p>
            <p class="font-semibold text-[0.9375rem] mt-1 group-hover:underline underline-offset-4"><span class="mono text-xs text-stone-600 dark:text-stone-400 tabular-nums mr-2">{String(neighbors.index).padStart(2, '0')}</span>{prevEntry.block.title}</p>
          </a>
        {:else}<span></span>{/if}
        {#if nextEntry}
          {#if nextOpen}
            <a href="/bloco/{nextEntry.block.id}" class="group rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 text-right hover:shadow-md transition-shadow">
              <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{tt($locale, 'next_block')} →</p>
              <p class="font-semibold text-[0.9375rem] mt-1 group-hover:underline underline-offset-4">{nextEntry.block.title} <span class="mono text-xs text-stone-600 dark:text-stone-400 tabular-nums ml-2">{String(neighbors.index + 2).padStart(2, '0')}</span></p>
            </a>
          {:else}
            <div class="rounded-3xl border border-dashed border-stone-300 dark:border-stone-700 p-5 text-right">
              <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">🔒 {tt($locale, 'next_block')}</p>
              <p class="font-semibold text-[0.9375rem] mt-1 text-stone-700 dark:text-stone-300">{nextEntry.block.title}</p>
              <button
                type="button"
                on:click={goQuiz}
                class="mt-2 text-[0.8125rem] font-semibold underline underline-offset-4 text-amber-700 dark:text-amber-200 hover:opacity-80"
              >
                {$locale === 'pt' ? 'Faça 100% no quiz para abrir' : 'Score 100% on the quiz to unlock'} →
              </button>
            </div>
          {/if}
        {/if}
      </nav>
      {/if}

      {#if tab === 'learn'}
        <div class="mt-8 flex justify-end border-t border-stone-200/70 pt-4 dark:border-stone-800/70">
          <a
            href={reportHref}
            target="_blank"
            rel="noreferrer"
            class="inline-flex items-center gap-1.5 text-xs text-stone-500 transition-colors hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100"
          >
            <span aria-hidden="true">⚑</span>
            <span class="underline decoration-stone-300 underline-offset-4 hover:decoration-current dark:decoration-stone-700">
              {$locale === 'pt'
                ? 'Encontrou um erro ou tem sugestão neste bloco? Reportar'
                : 'Found an error or have a suggestion on this block? Report'}
            </span>
          </a>
        </div>
      {/if}

  </article>
{/if}


<svelte:window on:keydown={(e) => { onBlockKey(e); if (e.key === 'Escape') showFieldDone = false; }} />

{#if showFieldDone && fieldPos}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={tt($locale, 'phase_done_t')}>
    <button type="button" aria-label={tt($locale, 'phase_done_close')} class="absolute inset-0 bg-black/50 cursor-default" on:click={() => (showFieldDone = false)}></button>
    <div class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl p-6 sm:p-7 max-w-sm text-center">
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">{fieldPos.field[$locale].name} · {fieldPos.field.blockIds.length} {tt($locale, 'topics')} · 100%</p>
      <h2 class="serif text-2xl font-bold mt-1.5">{nextField ? tt($locale, 'phase_done_t') : tt($locale, 'phase_done_all_t')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{@html rt(nextField ? (currentFieldBridge?.handoffToNext || tt($locale, 'phase_done_d')) : tt($locale, 'phase_done_all_d'))}</p>
      {#if currentFieldEssentials && fieldCoreBookPending > 0}
        <p class="mt-3 rounded-xl border border-amber-500/35 bg-amber-500/[0.08] px-3 py-2 text-[0.75rem] leading-relaxed text-amber-900 dark:text-amber-200">
          📖 {currentFieldEssentials.coreBooks.length > 1 ? tt($locale, 'field_book_reminder_plural') : tt($locale, 'field_book_reminder_prefix')}
          <a href={`/campo/${fieldPos.field.id}#livro-base`} on:click={() => (showFieldDone = false)} class="font-semibold underline underline-offset-2">{currentFieldEssentials.coreBooks.map((b) => b.title).join(', ')}</a>
        </p>
      {/if}
      <div class="mt-5 grid gap-2">
        {#if afterId && afterBlock}
          <a
            href={`/bloco/${afterId}`}
            class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
          >
            {tt($locale, 'phase_done_next')} {afterBlock.title} →
          </a>
        {/if}
        <a
          href="/campos"
          class="inline-block rounded-lg ring-1 ring-stone-900/15 dark:ring-white/15 font-semibold text-sm px-6 py-3 hover:opacity-80 transition-opacity"
        >
          {tt($locale, 'back_chapters')}
        </a>
        <button
          type="button"
          on:click={() => (showFieldDone = false)}
          class="text-sm text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 transition-colors cursor-pointer"
        >
          {tt($locale, 'phase_done_close')}
        </button>
      </div>
    </div>
  </div>
{/if}
