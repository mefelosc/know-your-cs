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
  import type { FieldMeta } from '$lib/fields';
  import { trilhaOf } from '$lib/trilhas';
  import { blockChainLinks } from '$lib/ladder';
  import { level, visibleBlocks } from '$lib/depth';
  import { orderForLearning, extractTocKind, readingMinutes, articleSteps, focusSections as buildFocusSections } from '$lib/article';
  import { hasMathTrack, mathTrackLinks } from '$lib/mathjit';
  import { renderInline as rt } from '$lib/richtext';
  import { progress, recordBlockScore, toggleViewed, viewedCount, isBlockDone, isBlockFull } from '$lib/progress';
  import {
    gamification,
    applyActivity,
    markBlockDone,
    syncBadges,
    pushToast,
    todayLocal
  } from '$lib/gamification';
  import { review, scheduleDone } from '$lib/review';
  import { celebratedFields, celebrateOnce } from '$lib/celebration';
  import { blockLock, fieldLock, nextOpenBlock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { readingMode } from '$lib/readingMode';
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
  import ResourceCards from '$lib/components/ResourceCards.svelte';
  import { openLightbox } from '$lib/lightbox';
  import { blockLedger } from '$lib/blackboxes';
  import MathJustInTime from '$lib/components/MathJustInTime.svelte';
  import BlackBoxLedger from '$lib/components/BlackBoxLedger.svelte';
  import RebuildHost from '$lib/components/RebuildHost.svelte';
  import FlashcardDeck from '$lib/components/FlashcardDeck.svelte';
  import { keyTermCards } from '$lib/flashcards';
  import MarginaliaPanel from '$lib/components/MarginaliaPanel.svelte';
  import { getMarginalia } from '$lib/marginalia';
  import { fieldProjects } from '$lib/projetos';
  import {
    projectProgress,
    toggleProject,
    isProjectDone,
    fieldProjectsProgress
  } from '$lib/projectProgress';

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
  let quizKey = 0;
  let showFieldDone = false;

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
    // 1ª montagem: mantém a aba do deep-link (?tab=); nas trocas de bloco, volta a Estudar.
    if (lastTopicId === '') {
      lastTopicId = _id;
      return;
    }
    if (_id === lastTopicId) return;
    lastTopicId = _id;
    tab = 'learn';
    quizKey += 1;
    showFieldDone = false;
    marginaliaActive = null;
    focusStep = 0;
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
  $: docTitle = block ? `${block.title} · Know Your CS` : 'Bloco · Know Your CS';
  /** Ver comentário no onMount: força re-render do corpo quando o idioma ≠ PT. */
  let bodyKey = 0;
  /** Payload pesado (verbete + quiz + recursos): vem do `load` de /dados/t/<id>.json —
   *  pré-renderizado no build e servido do cache HTTP na navegação. */
  export let data: { bundle: TopicBundle | null };
  let topicErr = '';
  $: bundle = data.bundle;
  $: topic = payloadFor(bundle, $locale);
  $: fpos = blockField(id);
  $: tpos = trilhaOf(id);
  // Projetos do campo (seção simples): só no ÚLTIMO bloco do campo.
  $: lastBlockOfField = !!fpos && fpos.blockIdx === fpos.field.blockIds.length - 1;
  $: fieldProjectIdeas = lastBlockOfField && fpos ? fieldProjects(fpos.field.id, $locale) : [];
  $: fieldProjectMarks = fpos
    ? fieldProjectsProgress($projectProgress, fpos.field.id, fieldProjectIdeas.length)
    : { done: 0, total: 0, complete: false };
  /** Metadados v3 completos (predecessor/rebuild/aiLab) vêm no topo do payload.
   *  O recorte estrutural (layer/kind/era/asOf) já está no índice leve. */
  $: v3Full = bundle?.v3 ?? null;
  /** Livro-razão do bloco (decide se o caderno aparece inline, uma vez só). */
  $: ledgerDone = fieldOrder().filter((bid) => isBlockDone($progress, bid, counts[bid] ?? 0));
  $: ledgerHere = found ? blockLedger(found.block.id, ledgerDone) : { openedHere: [], paidHere: [] };
  $: block = found?.block;
  // A PORTA (2026-12-13): bloco fora de hora não abre. O guard só vale depois
  // da hidratação — o HTML pré-renderizado segue sendo o verbete (SEO/estático).
  let mounted = false;
  onMount(() => (mounted = true));
  $: gate = block ? blockLock($progress, counts, block.id) : { open: true, reason: null, field: null, missingFields: [], previousId: null };
  $: blocked = mounted && !gate.open && !$devBypass;
  $: stepId = blocked ? nextOpenBlock($progress, counts) : null;
  $: stepBlock = stepId ? getBlock($locale, stepId)?.block : undefined;
  // Depois de fechar o campo, o popup leva ao passo realmente aberto (o DAG
  // pode exigir mais de um campo antes do próximo da lista).
  $: afterId = nextOpenBlock($progress, counts);
  $: afterBlock = afterId ? getBlock($locale, afterId)?.block : undefined;
  $: gatePrev = gate.previousId ? getBlock($locale, gate.previousId)?.block : undefined;
  // B3: capa-diagrama vai inteira em moldura editorial; fotografia recorta em 21/9.
  $: coverContain = block?.cover ? coverFit(block.cover) === 'contain' : false;
  $: area = found ? getArea($locale, found.area.id) : undefined;
  $: counts = resourceCounts($locale);
  $: resCount = block ? counts[block.id] ?? 0 : 0;
  $: seen = block ? viewedCount($progress, block.id, resCount) : 0;
  $: allSeen = resCount > 0 && seen >= resCount;
  $: quizOpen = allSeen || $devBypass;
  $: done = block ? isBlockDone($progress, block.id, resCount) : false;
  $: full = block ? isBlockFull($progress, block.id, resCount) : false;
  $: best = block ? ($progress.quizBest[block.id] ?? 0) : 0;
  // Wiki-v2: ordem canônica de leitura (etapas → história → atores → termos → vídeo → prática).
  $: orderedBlocks = topic ? orderForLearning(visibleBlocks(topic.content ?? [], $level)) : [];
  $: flashcards = keyTermCards(orderedBlocks);
  $: readMin = topic ? readingMinutes(orderedBlocks) : 0;
  $: lede = orderedBlocks.find((b) => b.type === 'lede');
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
  $: hasMarginalia = block ? !!getMarginalia(block.id, $locale) : false;

  // Modo foco (2026-12-25): é o modo de visualização do bloco inteiro. Além
  // das Etapas e dos extras do verbete (timeline, conceitos, atores, vídeo,
  // callout), cada seção seguinte vira um passo próprio: IA hoje, cartões,
  // matemática paralela, margem viva, prática, fechamento, projetos e quiz.
  $: focusSectionsList = buildFocusSections(orderedBlocks, $locale);
  $: mathLinks = block
    ? mathTrackLinks(block.id, getOrderedBlocks($locale).map((e) => e.block), counts, $progress)
    : { uses: [], usedBy: [], usesDone: 0, usedByDone: 0 };
  $: hasMathHere = hasMathTrack(mathLinks);
  $: focusTailParts = [
    ...(v3Full?.aiEra
      ? [{ key: 'iaEra', text: $locale === 'pt' ? 'IA hoje' : 'AI today', minutes: 1 }]
      : []),
    ...(flashcards.length
      ? [{ key: 'cards', text: $locale === 'pt' ? 'Cartões de memória' : 'Flashcards', minutes: 2 }]
      : []),
    ...(hasMathHere
      ? [{
          key: 'math',
          text: mathLinks.uses.length
            ? tt($locale, 'math_jit_title')
            : tt($locale, 'math_jit_called_by_title'),
          minutes: 1
        }]
      : []),
    ...(hasMarginalia
      ? [{ key: 'marginalia', text: $locale === 'pt' ? 'Margem viva' : 'Living marginalia', minutes: 1 }]
      : []),
    ...(v3Full?.rebuild
      ? [{ key: 'rebuild', text: $locale === 'pt' ? 'Coloque em prática' : 'Put it to work', minutes: 1 }]
      : []),
    { key: 'practice', text: $locale === 'pt' ? 'Fechamento' : 'Wrap-up', minutes: 2 },
    ...(lastBlockOfField && fieldProjectIdeas.length
      ? [{ key: 'projects', text: $locale === 'pt' ? 'Projetos para criar' : 'Projects to build', minutes: 1 }]
      : []),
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
    nextLinks.filter((b) => blockLock($progress, counts, b.id).open || $devBypass).map((b) => b.id)
  );
  // Navegação pelo trilho de fases (F0→F15), não pela ordem do JSON
  $: neighbors = block ? blockNeighbors(block.id) : { prevId: null, nextId: null, index: -1, total: 0 };
  $: prevEntry = neighbors.prevId ? getBlock($locale, neighbors.prevId) : undefined;
  $: nextEntry = neighbors.nextId ? getBlock($locale, neighbors.nextId) : undefined;
  // O próximo do trilho só é clicável quando a porta abre (concluiu este bloco).
  $: nextOpen = nextEntry ? blockLock($progress, counts, nextEntry.block.id).open || $devBypass : true;
  // Fase da aula atual + próxima fase (resumo do popup de conclusão)
  $: fieldPos = block ? blockField(block.id) : null;
  $: nextField = fieldPos && fieldPos.fieldIdx < FIELDS.length - 1 ? FIELDS[fieldPos.fieldIdx + 1] : null;
  $: nextFieldOpen = nextField ? fieldLock($progress, counts, nextField.id).open || $devBypass : false;
  // Base sugerida do campo (unlockAfter): quando o bloco é o primeiro do campo,
  // a referência é o campo da base, não o vizinho linear.
  $: gateDeps = ((): FieldMeta[] => {
    if (!block) return [];
    const pos = blockField(block.id);
    if (!pos || pos.blockIdx > 0) return [];
    const deps = unlockDependencies(pos.field.id);
    const missing = deps.filter((d) => !isFieldDone($progress, counts, d.id));
    return missing.length ? missing : deps;
  })();
  $: gateChips = gateDeps.map((dep) => ({
    dep,
    done: isFieldDone($progress, counts, dep.id)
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

  function onFinish(e: CustomEvent<{ score: number; correct: number; total: number; errors: number; results: boolean[] }>) {
    if (!block) return;
    const prevBest = $progress.quizBest[block.id] ?? 0;
    const prevAttempts = $gamification.quizAttempts[block.id] ?? 0;
    recordBlockScore(block.id, e.detail.score);
    const today = todayLocal();
    gamification.update((g) =>
      applyActivity(
        g,
        {
          type: 'quiz-pass',
          blockId: block.id,
          attempts: prevAttempts + 1,
          clean: e.detail.errors === 0,
          firstTime: prevBest < 100 && e.detail.score >= 100
        },
        today
      )
    );
    // conclusão (quiz 100% + vistos): erro obriga a refazer, sem meio-termo
    const mastered = e.detail.score >= 100;
    if (mastered && allSeen) {
      gamification.update((g) => markBlockDone(g, block.id, $locale, today));
      review.update((r) => scheduleDone(r, block.id, today));
      gamification.update((g) => {
        const { state, fresh } = syncBadges(markBlockDone(g, block.id, $locale, today), badgeCtx());
        if (fresh.length) pushToast(fresh);
        return state;
      });
      // fim de fase: última aula + fase 100% + ainda não celebrada → popup 1×
      {
        const pos = blockField(block.id);
        if (pos && pos.blockIdx === pos.field.blockIds.length - 1 && isFieldDone(get(progress), counts, pos.field.id)) {
          const { list, fresh } = celebrateOnce(get(celebratedFields), pos.field.id);
          if (fresh) {
            celebratedFields.set(list);
            showFieldDone = true;
          }
        }
      }
    }
  }

  function toggleSeen(rid: string) {
    const willMark = !$progress.viewed[rid];
    toggleViewed(rid);
    if (willMark) {
      gamification.update((g) => applyActivity(g, { type: 'view', rid }, todayLocal()));
    }
  }

  // Um clique em vez de N: marca (ou desmarca) todos os recursos de uma vez.
  function toggleAllSeen() {
    if (!block) return;
    const mark = !allSeen;
    for (const r of resources) {
      const rid = `${block.id}#${r.idx}`;
      if (mark && !$progress.viewed[rid]) toggleSeen(rid);
      else if (!mark && $progress.viewed[rid]) toggleSeen(rid);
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
    quizKey += 1;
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
  <link rel="canonical" href="/bloco/{id}" />
  {#if block?.why}
    <meta name="description" content={block.why} />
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
    <p class="mt-2 text-[14px] leading-relaxed text-stone-600 dark:text-stone-400">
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
      <a href="/campos" class="text-[13px] font-semibold underline underline-offset-4 text-stone-600 dark:text-stone-400">{tt($locale, 'back_chapters')}</a>
    </p>
  </div>
{:else}
  <article class="max-w-4xl mx-auto px-4 overflow-x-clip {tab === 'learn' ? (focusActive ? 'pt-0 pb-16' : 'pt-6 pb-16') : 'py-2'}">
    <!-- Progresso de leitura (só no modo contínuo; no foco o trilho já mede a etapa) -->
    {#if tab === 'learn' && !focusActive}
      <div class="fixed top-0 left-0 h-[3px] z-30 bg-stone-900 dark:bg-stone-100 transition-[width] duration-100" style="width: {scrollPct}%"></div>
    {/if}

    <!-- TRILHO DE ETAPAS NO TOPO (modo foco padrão) -->
    {#if focusActive && railSteps.length > 1 && (tab === 'learn' || focusOnQuiz)}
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
            class="mono shrink-0 rounded-md px-1.5 py-1 text-[11px] font-bold tabular-nums text-stone-600 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5"
            title={$locale === 'pt' ? 'Ver todas as etapas' : 'See every step'}
          >{currentStepIdx + 1}/{railSteps.length}</button>
          <span class="min-w-0 flex-1 truncate text-[13px] font-semibold leading-snug">{currentStepTitle}</span>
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
        </div>
        {#if stepMenuOpen}
          <ol class="mx-auto grid max-w-[46rem] gap-0.5 px-4 pb-3 sm:grid-cols-2">
            {#each railSteps as s, si (s.id)}
              <li>
                <button
                  type="button"
                  on:click={() => goStep(si)}
                  class="flex w-full items-baseline gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] leading-snug transition-colors {si === currentStepIdx ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-700 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5'}"
                >
                  <span class="mono shrink-0 text-[11px] tabular-nums opacity-70">
                    {#if si < currentStepIdx}✓{:else}{String(si + 1).padStart(2, '0')}{/if}
                  </span>
                  <span class="min-w-0 flex-1">{s.text.replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '')}</span>
                  {#if s.minutes}
                    <span class="mono shrink-0 text-[10px] tabular-nums opacity-60">{s.minutes} min</span>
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
        <p class="mono text-[11px] uppercase tracking-[0.22em] text-amber-700 dark:text-amber-200 tabular-nums">
          {#if fpos}
            {tt($locale, 'fact_area')} {fieldLabel(fpos.field, $locale).num} ·
            {$locale === 'pt' ? 'Bloco' : 'Block'} {fpos.blockIdx + 1}/{fpos.field.blockIds.length}
          {:else}{area.title}{/if}
          {#if tpos} · {tpos.trilha[$locale].name}{/if}
        </p>
        <h1 id="bloco-title" tabindex="-1" class="serif font-bold leading-[1.04] mt-2 outline-none text-[2.35rem] sm:text-[3rem]">{block.title}</h1>
        <p class="mt-3 max-w-2xl text-[1.15rem] leading-relaxed text-amber-800 dark:text-amber-200">{block.why}</p>
        {#if lede && 'text' in lede}
          {#key bodyKey}
            <p class="mt-3 max-w-2xl text-[15px] leading-relaxed text-stone-600 dark:text-stone-300">{@html rt(lede.text)}</p>
          {/key}
        {/if}

        <div class="mono mt-5 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-stone-500 dark:text-stone-400 tabular-nums">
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
            <span class="mono hidden sm:inline text-[11px] text-stone-500 dark:text-stone-400">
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
          {/if}
        </div>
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
            <figcaption class="mt-2 text-[12px] leading-relaxed text-stone-500 dark:text-stone-400">
              {block.cover.caption}
              {#if block.cover.credit}
                <span class="opacity-80">
                  · {@html block.cover.creditUrl ? `<a href="${block.cover.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${block.cover.credit}</a>` : block.cover.credit}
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
              class="mono shrink-0 rounded-md px-1.5 py-1 text-[11px] font-bold tabular-nums text-stone-600 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5"
              title={$locale === 'pt' ? 'Ver todas as etapas' : 'See every step'}
            >{currentStepIdx + 1}/{railSteps.length}</button>
            <span class="min-w-0 flex-1 truncate text-[13px] font-semibold leading-snug">{currentStepTitle}</span>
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
          </div>
          {#if stepMenuOpen}
            <ol class="mx-auto grid max-w-[46rem] gap-0.5 px-4 pb-3 sm:grid-cols-2">
              {#each railSteps as s, si (s.id)}
                <li>
                  <button
                    type="button"
                    on:click={() => goStep(si)}
                    class="flex w-full items-baseline gap-2 rounded-lg px-2 py-1.5 text-left text-[13px] leading-snug transition-colors {si === currentStepIdx ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-700 hover:bg-stone-200/60 dark:text-stone-300 dark:hover:bg-white/5'}"
                  >
                    <span class="mono shrink-0 text-[11px] tabular-nums opacity-70">
                      {#if si < currentStepIdx}✓{:else}{String(si + 1).padStart(2, '0')}{/if}
                    </span>
                    <span class="min-w-0 flex-1">{s.text.replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '')}</span>
                    {#if s.minutes}
                      <span class="mono shrink-0 text-[10px] tabular-nums opacity-60">{s.minutes} min</span>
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
            <ArticleBody blocks={orderedBlocks} locale={$locale} hideLede focusStep={focusActive ? focusStep : null} />
            {#if v3Full?.aiEra && (!focusActive || focusStep === focusIndexByKey.iaEra)}
              <AiEraPanel text={v3Full.aiEra[$locale] ?? ''} asOf={v3Full.asOf} locale={$locale} />
            {/if}
          {/key}
        {:else if topicErr || !bundle}
          <p class="rounded-2xl border border-dashed border-stone-300 dark:border-stone-700 px-4 py-6 text-sm text-stone-600 dark:text-stone-400">
            {topicErr}
          </p>
        {:else}
          <div class="animate-pulse space-y-3" aria-hidden="true">
            <div class="h-4 w-3/4 rounded bg-stone-200 dark:bg-stone-800"></div>
            <div class="h-4 w-full rounded bg-stone-200 dark:bg-stone-800"></div>
            <div class="h-4 w-5/6 rounded bg-stone-200 dark:bg-stone-800"></div>
          </div>
        {/if}

        {#if flashcards.length && (!focusActive || focusStep === focusIndexByKey.cards)}
          <section id="cartoes" class="mt-16 scroll-mt-36 border-t border-stone-200 pt-9 dark:border-stone-800">
            <p class="mono text-[11px] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Revisão ativa' : 'Active recall'}</p>
            <h2 class="serif mt-1.5 text-[1.85rem] font-bold leading-tight">{$locale === 'pt' ? 'Cartões de memória' : 'Flashcards'}</h2>
            <p class="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {$locale === 'pt'
                ? 'Vire a carta, diga a resposta em voz alta e só então marque “Sei” ou “Não sei”. É ensaio, não quiz.'
                : 'Flip the card, say the answer out loud, then mark “I know” or “Not yet”. This is rehearsal, not the quiz.'}
            </p>
            <div class="mt-4">
              <FlashcardDeck
                cards={flashcards}
                locale={$locale}
                bindKeys={focusActive && focusStep === focusIndexByKey.cards}
                bindArrows={false}
              />
            </div>
          </section>
        {/if}

        <!-- Trilho paralelo de matemática (quando o bloco tem vínculo com c1). -->
        {#if !focusActive || focusStep === focusIndexByKey.math}
          <MathJustInTime blockId={block.id} locale={$locale} />
        {/if}

        {#if hasMarginalia && (!focusActive || focusStep === focusIndexByKey.marginalia)}
          <details
            id="margem-viva"
            open={focusActive && focusStep === focusIndexByKey.marginalia}
            class="mt-12 scroll-mt-36 rounded-2xl border border-stone-200 dark:border-stone-800"
          >
            <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13.5px] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
              <span aria-hidden="true">§</span>
              {$locale === 'pt' ? 'Margem viva: tradução direta e notas' : 'Living marginalia: plain translation and notes'}
              <span class="mono ml-auto text-[11px] text-stone-400 dark:text-stone-500">▸</span>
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

        <!-- PRÁTICA: onde a leitura vira mão na massa. -->
        {#if v3Full?.rebuild && (!focusActive || focusStep === focusIndexByKey.rebuild)}
          <section id="rebuild-section" class="mt-16 scroll-mt-36 border-t border-stone-200 pt-9 dark:border-stone-800">
            <p class="mono text-[11px] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Prática' : 'Practice'}</p>
            <h2 class="serif mt-1.5 text-[1.85rem] font-bold leading-tight">{$locale === 'pt' ? 'Coloque em prática' : 'Put it to work'}</h2>
            <p class="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {$locale === 'pt' ? 'Só ler não fecha o circuito. Reconstrua o mecanismo deste bloco antes de marcar os materiais.' : 'Reading alone does not close the loop. Rebuild this block’s mechanism before marking the resources.'}
            </p>
            <div class="mt-4">
              <RebuildHost rebuild={v3Full.rebuild} blockId={block.id} locale={$locale} />
            </div>
          </section>
        {/if}

        <!-- FECHAMENTO: dois gestos; a prova fecha o bloco. -->
        {#if !focusActive || focusStep === focusIndexByKey.practice}
        <section id="pratica" class="mt-16 scroll-mt-36 border-t-2 border-stone-900/80 pt-9 dark:border-stone-100/80">
          <p class="mono text-[11px] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Fechamento' : 'Wrap-up'}</p>
          <h2 class="serif mt-1.5 text-[1.85rem] font-bold leading-tight">{$locale === 'pt' ? 'Agora é com você' : 'Now it is your turn'}</h2>
          <p class="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">
            {$locale === 'pt' ? 'Marque o que você viu e faça o quiz para fechar o bloco.' : 'Mark what you saw and take the quiz to close the block.'}
          </p>

          <div class="mt-9 grid min-w-0 gap-10">
            <!-- materiais -->
            <section aria-labelledby="close-materials" class="min-w-0">
              <div class="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                <h3 id="close-materials" class="text-[1.05rem] font-bold">{$locale === 'pt' ? 'Marque o que você viu' : 'Mark what you saw'}</h3>
                <span class="mono ml-auto text-[11px] tabular-nums text-stone-500 dark:text-stone-400">{seen}/{resCount}</span>
                {#if resources.length}
                  <button
                    type="button"
                    on:click={toggleAllSeen}
                    class="text-[12px] font-semibold underline underline-offset-4 hover:opacity-80"
                  >
                    {allSeen
                      ? $locale === 'pt' ? 'Desmarcar todos' : 'Unmark all'
                      : $locale === 'pt' ? 'Marcar todos' : 'Mark all'}
                  </button>
                {/if}
              </div>
              <p class="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
                {quizOpen
                  ? ($locale === 'pt' ? 'Tudo visto. O quiz está liberado.' : 'All seen. The quiz is unlocked.')
                  : ($locale === 'pt' ? 'O quiz abre quando todos os materiais estiverem marcados.' : 'The quiz opens when every resource is marked.')}
              </p>
              <div class="mt-3">
                <ResourceCards {resources} blockId={block.id} viewed={$progress.viewed} locale={$locale} onToggle={toggleSeen} />
              </div>
              {#if quizOpen}
                <div class="mt-4">
                  <button
                    type="button"
                    on:click={goQuiz}
                    class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity"
                  >
                    {done
                      ? ($locale === 'pt' ? 'Refazer o quiz' : 'Retake the quiz')
                      : ($locale === 'pt' ? 'Fazer o quiz' : 'Take the quiz')} →
                  </button>
                </div>
              {/if}
            </section>
          </div>

          <!-- Contexto recolhido: cadeia, dívidas e como ler. -->
          <details class="mt-12 rounded-2xl border border-stone-200 dark:border-stone-800">
            <summary class="cursor-pointer list-none px-4 py-3 flex items-center gap-3 text-[13px] font-semibold text-stone-600 dark:text-stone-400 hover:bg-stone-100/60 dark:hover:bg-white/5 transition-colors">
              <span aria-hidden="true">◇</span>
              {$locale === 'pt' ? 'Contexto do bloco: base, próximo e dívidas' : 'Block context: base, next and IOUs'}
              <span class="mono ml-auto text-[11px] text-stone-400 dark:text-stone-500">▸</span>
            </summary>
            <div class="grid gap-6 px-4 pb-5 pt-2">
              {#if neighbors.index === 0}
                <p class="text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
                  <span class="font-semibold">🧭 {tt($locale, 'how_read_t')}:</span> {tt($locale, 'how_read_d')}
                </p>
              {/if}
              <div class="grid gap-5 sm:grid-cols-2">
                <div class="min-w-0">
                  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">← {tt($locale, 'base_needed')}</p>
                  {#if block.buildsOn}<p class="mt-1 text-[13px] leading-snug text-stone-600 dark:text-stone-400">{block.buildsOn}</p>{/if}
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
                    <p class="mt-2 text-[13px] leading-snug text-stone-600 dark:text-stone-400">{tt($locale, 'base_none')}</p>
                  {/if}
                </div>
                <div class="min-w-0">
                  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{tt($locale, 'prepares_for')} →</p>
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
                    <p class="mt-2 text-[13px] leading-snug text-stone-600 dark:text-stone-400">{tt($locale, 'ladder_final_step')}</p>
                  {/if}
                </div>
              </div>
              {#if ledgerHere.openedHere.length > 0 || ledgerHere.paidHere.length > 0}
                <BlackBoxLedger blockId={block.id} locale={$locale} variant="flow" />
              {/if}
            </div>
          </details>
        </section>
        {/if}

        {#if lastBlockOfField && fieldProjectIdeas.length && (!focusActive || focusStep === focusIndexByKey.projects)}
          <section id="projetos" class="mt-16 scroll-mt-36 border-t border-stone-200 pt-9 dark:border-stone-800" aria-label={$locale === 'pt' ? 'Projetos para criar neste campo' : 'Projects to build in this field'}>
            <p class="mono text-[11px] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Prática do campo' : 'Field practice'}</p>
            <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
              <h2 class="serif mt-1.5 text-[1.85rem] font-bold leading-tight">{$locale === 'pt' ? 'Projetos para criar' : 'Projects to build'}</h2>
              {#if fpos}
                <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
                  {fieldProjectMarks.done} { $locale === 'pt' ? 'de' : 'of' } {fieldProjectMarks.total}
                  {$locale === 'pt' ? 'concluídos' : 'completed'}
                </span>
              {/if}
            </div>
            <p class="mt-1.5 max-w-xl text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">
              {$locale === 'pt'
                ? 'Você chegou ao fim deste campo. Escolha um projeto, construa do seu jeito e marque quando concluir, sem tutorial passo a passo.'
                : 'You reached the end of this field. Pick a project, build it your way and tick it when done, with no step-by-step tutorial.'}
            </p>
            <ol class="mt-5 grid gap-3 sm:grid-cols-2">
              {#each fieldProjectIdeas as project, i (project.title)}
                {@const done = fpos ? isProjectDone($projectProgress, fpos.field.id, i) : false}
                <li>
                  <label class="flex h-full cursor-pointer flex-col rounded-2xl border p-5 transition-colors {done
                    ? 'border-stone-300 bg-stone-100/60 dark:border-stone-700 dark:bg-stone-900/60'
                    : 'border-stone-200 bg-[#faf6ee] hover:bg-stone-100/70 dark:border-stone-800 dark:bg-stone-900/40 dark:hover:bg-white/5'}">
                    <span class="flex items-center gap-2">
                      <input
                        type="checkbox"
                        checked={done}
                        on:change={() => fpos && projectProgress.update((s) => toggleProject(s, fpos.field.id, i))}
                        class="h-[18px] w-[18px] shrink-0 accent-stone-900 dark:accent-stone-100"
                      />
                      <span class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">{String(i + 1).padStart(2, '0')}</span>
                    </span>
                    <span class="mt-1.5 block text-[15px] font-bold leading-snug {done ? 'text-stone-500 line-through decoration-stone-400 dark:text-stone-400' : ''}">{project.title}</span>
                    <span class="mt-1 block text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{project.desc}</span>
                  </label>
                </li>
              {/each}
            </ol>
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
            <p class="mono text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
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
      <div id="panel-quiz" class="mx-auto max-w-3xl {focusActive ? 'mt-4' : ''}">
        {#if !focusActive}
        <div class="mb-2 flex items-center justify-between gap-3">
          <button
            type="button"
            on:click={goLearn}
            class="mono inline-flex shrink-0 items-center gap-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-stone-500 hover:text-stone-900 dark:text-stone-400 dark:hover:text-stone-100 transition-colors"
          >← {$locale === 'pt' ? 'Voltar ao estudo' : 'Back to study'}</button>
          <p class="mono min-w-0 truncate text-[11px] uppercase tracking-[0.22em] text-stone-500 dark:text-stone-400">{block.title}</p>
        </div>
        {/if}

        {#if !allSeen && !$devBypass}
          <!-- PORTÃO: o quiz é o fim do estudo, não uma aba para espiar antes. -->
          <div class="rounded-2xl border border-stone-200 bg-[#faf6ee] p-5 text-center dark:border-stone-800 dark:bg-stone-900/40">
            <p class="mono text-[11px] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Quiz do bloco' : 'Block quiz'}</p>
            <h1 class="serif mt-1.5 text-2xl font-bold">{$locale === 'pt' ? 'Ainda não.' : 'Not yet.'}</h1>
            <p class="mx-auto mt-1.5 max-w-md text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
              {$locale === 'pt'
                ? 'O quiz abre quando você terminar o estudo: todos os materiais marcados como vistos.'
                : 'The quiz opens when you finish studying: every resource marked as seen.'}
            </p>
            <p class="mono mt-3 text-[12px] tabular-nums text-stone-500 dark:text-stone-400">{seen}/{resCount} {$locale === 'pt' ? 'materiais vistos' : 'resources seen'}</p>
            <button
              type="button"
              on:click={quizBack}
              class="mt-4 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2 hover:opacity-90 transition-opacity"
            >← {$locale === 'pt' ? (focusActive ? 'Seção anterior' : 'Voltar ao estudo') : (focusActive ? 'Previous section' : 'Back to study')}</button>
          </div>
        {:else}
          <div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-3 sm:p-4">
            {#key quizKey}
              <QuizPlayer
                questions={topic?.quiz ?? []}
                alreadyFull={full}
                reviewLabel={$locale === 'pt' ? 'Revisar o conteúdo deste bloco' : 'Review this block’s content'}
                on:finish={onFinish}
                on:review={quizBack}
              >
                <div slot="actions" class="mt-3 flex flex-wrap gap-2 justify-center">
                  <button on:click={retry} class="rounded-xl border border-stone-300 dark:border-stone-700 text-sm font-semibold px-5 py-2.5">{tt($locale, 'retry')}</button>
                  {#if neighbors.nextId && nextOpen}
                    <a href="/bloco/{neighbors.nextId}" class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-sm font-semibold px-5 py-2.5">{tt($locale, 'up_next')}: {nextEntry?.block.title} →</a>
                  {/if}
                  <a href="/campos" class="rounded-xl border border-stone-300 dark:border-stone-700 text-sm font-semibold px-5 py-2.5">{tt($locale, 'back_chapters')}</a>
                </div>
              </QuizPlayer>
            {/key}
          </div>
        {/if}
      </div>
    {/if}
      <!-- Anterior / próximo tópico (só no estudo; em foco, só no fecho) -->
      {#if tab === 'learn' && !focusActive}
      <nav class="mt-10 grid gap-3 sm:grid-cols-2">
        {#if prevEntry}
          <a href="/bloco/{prevEntry.block.id}" class="group rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 hover:shadow-md transition-shadow">
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">← {$locale === 'pt' ? 'Anterior' : 'Previous'}</p>
            <p class="font-semibold text-[15px] mt-1 group-hover:underline underline-offset-4"><span class="mono text-xs text-stone-600 dark:text-stone-400 tabular-nums mr-2">{String(neighbors.index).padStart(2, '0')}</span>{prevEntry.block.title}</p>
          </a>
        {:else}<span></span>{/if}
        {#if nextEntry}
          {#if nextOpen}
            <a href="/bloco/{nextEntry.block.id}" class="group rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 text-right hover:shadow-md transition-shadow">
              <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{tt($locale, 'next_block')} →</p>
              <p class="font-semibold text-[15px] mt-1 group-hover:underline underline-offset-4">{nextEntry.block.title} <span class="mono text-xs text-stone-600 dark:text-stone-400 tabular-nums ml-2">{String(neighbors.index + 2).padStart(2, '0')}</span></p>
            </a>
          {:else}
            <div class="rounded-3xl border border-dashed border-stone-300 dark:border-stone-700 p-5 text-right">
              <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">🔒 {tt($locale, 'next_block')}</p>
              <p class="font-semibold text-[15px] mt-1 text-stone-700 dark:text-stone-300">{nextEntry.block.title}</p>
              <button
                type="button"
                on:click={quizOpen ? goQuiz : goMaterials}
                class="mt-2 text-[13px] font-semibold underline underline-offset-4 text-amber-700 dark:text-amber-200 hover:opacity-80"
              >
                {quizOpen
                  ? ($locale === 'pt' ? 'Faça o quiz para abrir' : 'Take the quiz to unlock')
                  : ($locale === 'pt' ? 'Marque os materiais e faça o quiz' : 'Mark the resources and take the quiz')} →
              </button>
            </div>
          {/if}
        {/if}
      </nav>
      {/if}

  </article>
{/if}


<svelte:window on:keydown={(e) => { onBlockKey(e); if (e.key === 'Escape') showFieldDone = false; }} />

{#if showFieldDone && fieldPos}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={tt($locale, 'phase_done_t')}>
    <button type="button" aria-label={tt($locale, 'phase_done_close')} class="absolute inset-0 bg-black/50 cursor-default" on:click={() => (showFieldDone = false)}></button>
    <div class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl p-6 sm:p-7 max-w-sm text-center">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">{fieldPos.field[$locale].name} · {fieldPos.field.blockIds.length} {tt($locale, 'topics')} · 100%</p>
      <h2 class="serif text-2xl font-bold mt-1.5">{nextField ? tt($locale, 'phase_done_t') : tt($locale, 'phase_done_all_t')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{nextField ? tt($locale, 'phase_done_d') : tt($locale, 'phase_done_all_d')}</p>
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
