<script lang="ts">
  import { page } from '$app/stores';
  import { browser } from '$app/environment';
  import { onMount, onDestroy, tick } from 'svelte';
  import { locale, tt } from '$lib/i18n';
  import { getBlock, getArea, getAreas, getOrderedBlocks, resourceCounts, LEVELS, payloadFor } from '$lib/curriculum';
  import { isYoutubeUrl, coverFit } from '$lib/media';
  import type { TopicBundle } from '$lib/types';
  import { FIELDS, blockField, isBlockOpen, isFieldDone, blockNeighbors, unlockDependencies, fieldOrder } from '$lib/fields';
  import type { FieldMeta } from '$lib/fields';
  import { trilhaOf } from '$lib/trilhas';
  import { blockChainLinks } from '$lib/ladder';
  import { level, visibleBlocks } from '$lib/depth';
  import { unlockAll } from '$lib/unlock';
  import { orderForLearning, extractTocKind, readingMinutes } from '$lib/article';
  import { renderInline as rt } from '$lib/richtext';
  import { progress, recordBlockScore, recordQuizTry, recordSelfCheck, toggleViewed, viewedCount, isBlockDone, isBlockFull, isBlockPartial, quizTries, PARTIAL_ATTEMPTS, PARTIAL_SCORE } from '$lib/progress';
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
  import ResourceCards from '$lib/components/ResourceCards.svelte';
  import ReviewUnlock from '$lib/components/ReviewUnlock.svelte';
  import { openLightbox } from '$lib/lightbox';
  import { blockLedger, ledgerTotals } from '$lib/blackboxes';
  import { asOfStatus, kindLabel, layerLabel, layerName } from '$lib/layers';
  import LayerMap from '$lib/components/LayerMap.svelte';
  import MathJustInTime from '$lib/components/MathJustInTime.svelte';
  import BlackBoxLedger from '$lib/components/BlackBoxLedger.svelte';
  import RebuildHost from '$lib/components/RebuildHost.svelte';
  import AiLab from '$lib/components/AiLab.svelte';
  import BlockScrollyStage from '$lib/components/BlockScrollyStage.svelte';

  let tab: 'learn' | 'quiz' = 'learn';
  // Modo de leitura da aba Estudar: palco interativo 50/50 (padrão) ou verbete clássico.
  let studyMode: 'interactive' | 'classic' = 'interactive';
  let quizKey = 0;
  let showFieldDone = false;
  let mobileTocOpen = false;

  // Cutucada da prova: canto de tela quando tudo é visto (complemento do
  // botão lá de baixo). Some sozinha, some no ✕, e nunca aparece com 100%.
  let nudgeOn = false;
  let nudgedFor = '';
  let nudgeTimer: ReturnType<typeof setTimeout> | null = null;
  function hideNudge() {
    nudgeOn = false;
    if (nudgeTimer) {
      clearTimeout(nudgeTimer);
      nudgeTimer = null;
    }
  }
  function armNudge() {
    hideNudge();
    nudgeTimer = setTimeout(() => {
      nudgeOn = true;
      if (nudgeTimer) clearTimeout(nudgeTimer);
      nudgeTimer = setTimeout(() => {
        nudgeOn = false;
        nudgeTimer = null;
      }, 15000);
    }, 900);
  }
  $: if (block && allSeen && best < 100 && tab === 'learn' && nudgedFor !== block.id) {
    nudgedFor = block.id;
    armNudge();
  }
  onDestroy(hideNudge);

  // Na prova a página é curta: marcamos o <html> para o rodapé (que vive no layout)
  // encostar no card em vez de abrir 64px de vão e forçar barra de rolagem à toa.
  $: if (typeof document !== 'undefined') document.documentElement.classList.toggle('kyc-quiz', tab === 'quiz');
  onDestroy(() => {
    if (typeof document !== 'undefined') document.documentElement.classList.remove('kyc-quiz');
  });

  $: id = $page.params.id ?? '';
  // SvelteKit reaproveita a página ao navegar entre tópicos:
  // volta sempre para o conteúdo, nunca cai direto no quiz do próximo tópico
  $: resetForTopic(id);
  function resetForTopic(_id: string) {
    tab = 'learn';
    studyMode = 'interactive';
    quizKey += 1;
    showFieldDone = false;
    mobileTocOpen = false;
    hideNudge();
    nudgedFor = '';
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
  /** Metadados v3 completos (predecessor/rebuild/aiLab) vêm no topo do payload.
   *  O recorte estrutural (layer/kind/era/asOf) já está no índice leve. */
  $: v3Full = bundle?.v3 ?? null;
  $: v3Chips = (() => {
    const chips: { label: string; title: string; amber: boolean }[] = [];
    const b = found?.block;
    if (!b) return chips;
    if (b.kind) chips.push({ label: kindLabel(b.kind, $locale), title: tt($locale, 'v3_chip_kind'), amber: false });
    if (b.layer !== undefined) {
      chips.push({ label: layerLabel(b.layer, $locale), title: layerName(b.layer, $locale), amber: false });
    }
    if (b.era) chips.push({ label: b.era, title: tt($locale, 'v3_era'), amber: false });
    if (b.asOf) {
      const status = asOfStatus(b.asOf);
      const note =
        status === 'fresco'
          ? tt($locale, 'v3_asof_fresh')
          : status === 'vencido'
            ? tt($locale, 'v3_asof_stale')
            : status === 'futuro'
              ? tt($locale, 'v3_asof_future')
              : tt($locale, 'v3_asof_invalid');
      chips.push({ label: `${b.asOf} · ${note}`, title: tt($locale, 'v3_asof'), amber: status !== 'fresco' });
    }
    return chips;
  })();
  /** Livro-razão do bloco + dívida viva da jornada (decide se o caderno aparece). */
  $: ledgerDone = fieldOrder().filter((bid) => isBlockDone($progress, bid, counts[bid] ?? 0));
  $: ledgerHere = found ? blockLedger(found.block.id, ledgerDone) : { openedHere: [], paidHere: [] };
  $: ledgerTotalsNow = ledgerTotals(ledgerDone);
  /** Caderno lateral: promissórias do bloco + dívida viva da jornada. */
  $: showLedger =
    ledgerHere.openedHere.length > 0 || ledgerHere.paidHere.length > 0 || ledgerTotalsNow.open > 0;
  $: block = found?.block;
  // B3: capa-diagrama vai inteira em moldura editorial; fotografia recorta em 21/9.
  $: coverContain = block?.cover ? coverFit(block.cover) === 'contain' : false;
  $: area = found ? getArea($locale, found.area.id) : undefined;
  $: counts = resourceCounts($locale);
  $: resCount = block ? counts[block.id] ?? 0 : 0;
  $: seen = block ? viewedCount($progress, block.id, resCount) : 0;
  $: allSeen = resCount > 0 && seen >= resCount;
  $: quizOpen = allSeen;
  $: done = block ? isBlockDone($progress, block.id, resCount) : false;
  $: full = block ? isBlockFull($progress, block.id, resCount) : false;
  $: best = block ? ($progress.quizBest[block.id] ?? 0) : 0;
  $: self = block ? $progress.selfCheck[block.id] : undefined;
  $: tries = block ? quizTries($progress, block.id) : 0;
  $: partial = block ? isBlockPartial($progress, block.id, resCount) : false;
  // Wiki-v2: ordem canônica de leitura (etapas → história → atores → termos → vídeo → prática).
  $: orderedBlocks = topic ? orderForLearning(visibleBlocks(topic.content ?? [], $level)) : [];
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
      ...(v3Full?.rebuild ? [{ id: 'rebuild', text: tt($locale, 'v3_jump_rebuild'), etapa: null as number | null }] : []),
      { id: 'ai-lab', text: tt($locale, 'v3_jump_lab'), etapa: null as number | null },
      { id: 'go-deeper', text: tt($locale, 'go_deeper'), etapa: null as number | null },
      { id: 'explain-check', text: tt($locale, 'explain_check'), etapa: null as number | null }
    ];
  })();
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
    const mark = isBlockFull($progress, b.id, n)
      ? '✓'
      : isBlockPartial($progress, b.id, n)
        ? '◐'
        : $unlockAll || isBlockOpen($progress, counts, b.id)
          ? '○'
          : '🔒';
    return { id: b.id, title: b.title ?? b.id, mark };
  });
  $: nextEntries = nextLinks.map((b) => {
    const n = counts[b.id] ?? 0;
    const mark = isBlockFull($progress, b.id, n)
      ? '✓'
      : isBlockPartial($progress, b.id, n)
        ? '◐'
        : $unlockAll || isBlockOpen($progress, counts, b.id)
          ? '○'
          : '🔒';
    return { id: b.id, title: b.title ?? b.id, mark };
  });
  // Navegação pelo trilho de fases (F0→F15), não pela ordem do JSON
  $: neighbors = block ? blockNeighbors(block.id) : { prevId: null, nextId: null, index: -1, total: 0 };
  $: prevEntry = neighbors.prevId ? getBlock($locale, neighbors.prevId) : undefined;
  $: nextEntry = neighbors.nextId ? getBlock($locale, neighbors.nextId) : undefined;
  // Cadeado entre aulas: aula abre com 100% da anterior (capítulo aberto + anterior feita)
  $: lessonOpen = block ? ($unlockAll || isBlockOpen($progress, counts, block.id)) : false;
  $: nextOpen = nextEntry ? ($unlockAll || isBlockOpen($progress, counts, nextEntry.block.id)) : false;
  // Fase da aula atual + próxima fase (resumo do popup de conclusão)
  $: fieldPos = block ? blockField(block.id) : null;
  $: nextField = fieldPos && fieldPos.fieldIdx < FIELDS.length - 1 ? FIELDS[fieldPos.fieldIdx + 1] : null;
  // Dependências reais do campo (unlockAfter) para a tela de bloqueio: quando o
  // bloco é o primeiro do campo, o cadeado não é o campo vizinho linear.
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
  $: gatePrev = ((): { href: string; title: string } | null => {
    if (!block) return null;
    const pos = blockField(block.id);
    if (!pos) return { href: '/campos', title: 'campos' };
    if (pos.blockIdx > 0) {
      const pid = pos.field.blockIds[pos.blockIdx - 1];
      return { href: `/bloco/${pid}`, title: getBlock($locale, pid)?.block.title ?? pid };
    }
    const dep = gateDeps[0];
    if (dep) return { href: `/campo/${dep.id}`, title: dep[$locale].name };
    return { href: '/campos', title: 'campos' };
  })();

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
        ...topic.readings.map((r, i) => ({ kind: 'reading' as const, title: r.title, url: r.url, meta: r.meta, desc: r.desc, thumb: r.thumb, idx: topic!.videos.length + i })),
        ...topic.books.map((b, i) => ({ kind: 'book' as const, title: `${b.title} · ${b.author}`, url: b.url, meta: b.chapter, desc: b.desc, idx: topic!.videos.length + topic!.readings.length + i }))
      ]
    : [];

  function onFinish(e: CustomEvent<{ score: number; correct: number; total: number; errors: number; results: boolean[] }>) {
    if (!block) return;
    const prevBest = $progress.quizBest[block.id] ?? 0;
    const prevAttempts = $gamification.quizAttempts[block.id] ?? 0;
    recordBlockScore(block.id, e.detail.score);
    recordQuizTry(block.id);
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
    // conclusão (quiz + vistos): 100% = pleno; 3+ tentativas com 80%+ = parcial (avança marcado)
    const triesNow = quizTries(get(progress), block.id);
    const mastered = e.detail.score >= 100;
    const partialNow = !mastered && triesNow >= PARTIAL_ATTEMPTS && e.detail.score >= PARTIAL_SCORE && allSeen;
    if ((mastered || partialNow) && allSeen) {
      gamification.update((g) => markBlockDone(g, block.id, $locale, today));
      review.update((r) => scheduleDone(r, block.id, today));
      gamification.update((g) => {
        const { state, fresh } = syncBadges(markBlockDone(g, block.id, $locale, today), badgeCtx());
        if (fresh.length) pushToast(fresh);
        return state;
      });
      // fim de fase: última aula + fase 100% + ainda não celebrada → popup 1×
      if (!$unlockAll) {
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

  function doSelfCheck(v: 'yes' | 'maybe' | 'no') {
    if (!block) return;
    recordSelfCheck(block.id, v);
    gamification.update((g) => applyActivity(g, { type: 'selfcheck', blockId: block.id }, todayLocal()));
  }

  function retry() {
    quizKey += 1;
  }

  async function setTab(next: 'learn' | 'quiz') {
    tab = next;
    await tick();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  async function onTabKey(e: KeyboardEvent) {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next =
      e.key === 'ArrowLeft' || e.key === 'Home'
        ? 'learn'
        : 'quiz';
    await setTab(next);
    document.getElementById(`tab-${next}`)?.focus();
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
    <p class="text-stone-600 dark:text-stone-400">Block not found.</p>
    <a href="/" class="text-sm font-semibold underline underline-offset-4">← home</a>
  </div>
{:else}
  {#if block && !lessonOpen}
    <div class="max-w-3xl mx-auto px-4 py-16 text-center">
      <p class="text-4xl">🔒</p>
      <h1 class="serif text-3xl mt-3">{block.title} {tt($locale, 'gate_locked')}</h1>
      <p class="text-stone-600 dark:text-stone-400 mt-3">
        {tt($locale, 'gate_body_a')}
        {#if gatePrev}<strong>{gatePrev.title}</strong>{/if}
        {tt($locale, 'lesson_gate_b')}
      </p>
      {#if gateDeps.length}
        <div class="mt-4">
          <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">{tt($locale, 'gate_unlock_after')}</p>
          <p class="mt-2 flex flex-wrap gap-2 justify-center">
            {#each gateDeps as dep}
              <a
                href="/campo/{dep.id}"
                class="rounded-full border border-stone-300 dark:border-stone-700 text-xs font-semibold px-3 py-1.5 hover:border-stone-500 transition-colors"
              >
                ← {dep[$locale].name}
              </a>
            {/each}
          </p>
        </div>
      {/if}
      <p class="mt-6 flex flex-wrap gap-3 justify-center">
        {#if gatePrev}
          <a href={gatePrev.href} class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity">
            ← {gatePrev.title}
          </a>
        {/if}
        <a href="/campos" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-3 hover:opacity-80">
          {tt($locale, 'back_chapters')}
        </a>
      </p>
      <!-- TEMPORÁRIO revisão: remover com unlock.ts -->
      <p class="mt-4 flex justify-center"><ReviewUnlock /></p>
    </div>
  {:else}
  <article class="max-w-6xl 2xl:max-w-[1400px] mx-auto px-4 pt-10 {tab === 'quiz' ? 'pb-2' : 'pb-8'}">
    <!-- Progresso de leitura (só no estudo: mede o verbete, na prova não diz nada) -->
    {#if tab === 'learn'}
      <div class="fixed top-0 left-0 h-[3px] z-30 bg-stone-900 dark:bg-stone-100 transition-[width] duration-100" style="width: {scrollPct}%"></div>
    {/if}
    <!-- Retranca estilo enciclopédia (sem contador global: 9/273 desmotiva) -->
    <div class="mono flex items-center gap-2 text-xs text-stone-600 dark:text-stone-400">
      <a href="/" class="hover:underline underline-offset-4">KYCS</a>
      <span>/</span>
      <span>{area.title}</span>
    </div>

    <!-- Abas de estudo: roving tabindex + setas (WAI-ARIA tabs) -->
    <div role="tablist" aria-label={tt($locale, 'block_mode')} class="mt-3 flex items-center gap-1 border-b border-stone-200 dark:border-stone-800">
      <button
        id="tab-learn"
        type="button"
        role="tab"
        aria-selected={tab === 'learn'}
        aria-controls="panel-learn"
        tabindex={tab === 'learn' ? 0 : -1}
        on:click={() => setTab('learn')}
        on:keydown={onTabKey}
        class="rounded-t-lg px-4 py-2 text-sm font-semibold transition-colors {tab === 'learn' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-white/5'}"
      >{tt($locale, 'learn_tab')}</button>
      <button
        id="tab-quiz"
        type="button"
        role="tab"
        aria-selected={tab === 'quiz'}
        aria-controls="panel-quiz"
        tabindex={tab === 'quiz' ? 0 : -1}
        on:click={() => setTab('quiz')}
        on:keydown={onTabKey}
        class="rounded-t-lg px-4 py-2 text-sm font-semibold transition-colors {tab === 'quiz' ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-600 dark:text-stone-400 hover:bg-stone-200/60 dark:hover:bg-white/5'}"
      >{tt($locale, 'quiz_tab')}</button>
    </div>

    {#if tab === 'learn' && toc.length}
      <details bind:open={mobileTocOpen} class="lg:hidden mt-3 rounded-2xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 px-4 py-3">
        <summary class="mono cursor-pointer text-[11px] uppercase tracking-[0.18em] text-stone-700 dark:text-stone-300">
          {tt($locale, 'toc_title')} · {toc.length} {tt($locale, 'toc_sections')}
        </summary>
        <ol class="mt-2 space-y-1 text-sm">
          {#each toc as entry}
            <li>
              <a
                href="#{entry.id}"
                on:click={() => (mobileTocOpen = false)}
                aria-current={entry.id === activeId ? 'location' : undefined}
                class="flex items-center gap-2 rounded-xl px-2.5 py-1.5 transition-colors {entry.id === activeId ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5'}"
              >
                <span class="mono text-[11px] tabular-nums opacity-70">{entry.etapa !== null && entry.etapa !== undefined ? `E${entry.etapa}` : '·'}</span>
                <span class="leading-snug">{entry.text.replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '')}</span>
              </a>
            </li>
          {/each}
        </ol>
      </details>
    {/if}

    <!-- Manchete: título à esquerda, capa à direita, lado a lado -->
    <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl px-6 mt-4 flex flex-col sm:flex-row gap-6 {tab === 'quiz' ? 'py-4 sm:py-5' : 'py-6 sm:py-7'}">
      <div class="flex-1 min-w-0">
        {#if fpos}
          <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">
            {#if tpos}
              {tt($locale, 'trilha_label')} {tpos.trilha[$locale].name} · {tt($locale, 'topics')} {tpos.index + 1}/{tpos.total}
            {:else}
              {$locale === 'pt' ? 'Bloco' : 'Block'} {fpos.blockIdx + 1}/{fpos.field.blockIds.length}
            {/if}
          </p>
        {/if}
        <h1 id="bloco-title" tabindex="-1" class="serif font-bold leading-[1.05] mt-1 outline-none {tab === 'quiz' ? 'text-2xl sm:text-3xl' : 'text-3xl sm:text-[2.75rem]'}">{block.title}</h1>
        {#if tab === 'learn'}
          <p class="text-xl text-amber-700 dark:text-amber-200/90 leading-relaxed mt-3 max-w-3xl">{block.why}</p>
          {#if lede && 'text' in lede}
            <!-- {#key}: o SSR sai sempre em PT e {@html} não reconcilia na hidratação
                 (mesmo remédio do corpo do verbete). -->
            {#key bodyKey}
              <p class="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-stone-200/90 max-w-3xl">{@html rt(lede.text)}</p>
            {/key}
          {/if}
        {/if}
        {#if tab === 'learn' && v3Chips.length}
          <div class="mono mt-3 flex flex-wrap items-center gap-1.5 text-[11px]" role="group" aria-label={$locale === 'pt' ? 'Metadados v3 do bloco' : 'Block v3 metadata'}>
            {#each v3Chips as chip, i (i)}
              <span
                class="rounded-full px-2.5 py-1 ring-1 {chip.amber
                  ? 'ring-amber-500/60 text-amber-700 dark:text-amber-200'
                  : 'ring-stone-300 dark:ring-stone-700 text-stone-600 dark:text-stone-400'}"
                title={chip.title}
              >{chip.label}</span>
            {/each}
          </div>
        {/if}
        <div class="mono mt-5 flex items-center gap-2 flex-wrap text-[11px]">
          {#if tab === 'learn'}
            {#if full}
              <span class="px-2.5 py-1 rounded-full bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold">✓ {tt($locale, 'mastered_label')}</span>
            {:else if partial}
              <span class="px-2.5 py-1 rounded-full ring-1 ring-amber-500/60 tabular-nums text-amber-700 dark:text-amber-200 text-[11px] font-bold">◐ {tt($locale, 'partial_label')}</span>
            {/if}
            {#if best > 0}<span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 tabular-nums text-stone-600 dark:text-stone-400">quiz {best}%</span>{/if}
          {/if}
          <span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 tabular-nums text-stone-600 dark:text-stone-400">{seen}/{resCount} {tt($locale, 'seen_of')}</span>
          {#if readMin > 0}<span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 tabular-nums text-stone-600 dark:text-stone-400">≈ {readMin} {tt($locale, 'reading_time')}</span>{/if}
          {#if self === 'yes'}<span class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 text-stone-600 dark:text-stone-400">✦ {tt($locale, 'can_explain')}</span>{/if}
          {#if neighbors.index !== 0}<span title={tt($locale, 'how_read_d')} class="px-2.5 py-1 rounded-full ring-1 ring-stone-300 dark:ring-stone-700 text-stone-600 dark:text-stone-400 cursor-help">?</span>{/if}
        </div>
      </div>
      {#if tab === 'learn' && block.cover}
        <div class="{coverContain ? 'sm:w-[330px] lg:w-[380px]' : 'sm:w-[290px] lg:w-[330px]'} shrink-0 sm:self-start min-w-0">
          <figure class="overflow-hidden rounded-2xl ring-1 ring-stone-900/10 dark:ring-white/10 {coverContain ? 'bg-stone-100/80 dark:bg-stone-900/70 p-3 sm:p-4' : ''}">
            <button
              type="button"
              on:click={() => block?.cover && openLightbox({ src: block.cover.src, alt: block.cover.alt, caption: block.cover.caption, credit: block.cover.credit, creditUrl: block.cover.creditUrl })}
              aria-label="{block.cover.alt}, {$locale === 'pt' ? 'ampliar' : 'enlarge'}"
              title={coverContain ? tt($locale, 'cover_diagram') : undefined}
              class="group relative block w-full overflow-hidden {coverContain ? 'bg-transparent' : 'bg-stone-200/70 dark:bg-stone-800/70'} cursor-zoom-in"
            >
              {#if coverContain}
                <img src={block.cover.src} alt={block.cover.alt} loading="eager" class="mx-auto max-h-[340px] w-full object-contain transition-transform duration-300" />
              {:else}
                <img src={block.cover.src} alt={block.cover.alt} loading="eager" class="aspect-[21/9] max-h-[300px] w-full object-cover transition-transform duration-300 group-hover:scale-[1.02]" />
              {/if}
              <span class="mono absolute bottom-3 right-3 rounded-full bg-black/55 text-white text-[11px] px-3 py-1.5 opacity-0 group-hover:opacity-100 transition-opacity backdrop-blur">⤢ {$locale === 'pt' ? 'ampliar' : 'enlarge'}</span>
            </button>
          </figure>
          {#if block.cover.caption}
            <p class="mt-2 text-[12px] leading-relaxed text-stone-600 dark:text-stone-400">
              {block.cover.caption}
              {#if block.cover.credit}
                <span class="opacity-80">
                  · {@html block.cover.creditUrl ? `<a href="${block.cover.creditUrl}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${block.cover.credit}</a>` : block.cover.credit}
                </span>
              {/if}
            </p>
          {/if}
        </div>
      {/if}
    </div>

    {#if tab === 'learn'}
      <!-- Seletor de modo de leitura: palco interativo 50/50 × verbete clássico -->
      <div class="mt-5 flex flex-wrap items-center gap-3">
        <div class="f-segmented" role="group" aria-label={$locale === 'pt' ? 'Modo de leitura' : 'Reading mode'}>
          <button type="button" class="f-seg-btn" aria-pressed={studyMode === 'interactive'} on:click={() => (studyMode = 'interactive')}>
            {$locale === 'pt' ? 'Modo Interativo (50/50)' : 'Interactive Mode (50/50)'}
          </button>
          <button type="button" class="f-seg-btn" aria-pressed={studyMode === 'classic'} on:click={() => (studyMode = 'classic')}>
            {$locale === 'pt' ? 'Leitura Clássica' : 'Classic Reading'}
          </button>
        </div>
        {#if studyMode === 'interactive'}
          <span class="text-[12px]" style="color: var(--f-muted);">{$locale === 'pt' ? 'Role pelas etapas: o palco acompanha.' : 'Scroll through the steps: the stage follows.'}</span>
        {/if}
      </div>
      <div id="panel-learn" role="tabpanel" aria-labelledby="tab-learn" class="mt-6 grid grid-cols-1 gap-8 lg:grid-cols-[1fr_300px] lg:items-start">
        <!-- Coluna principal: verbete em etapas (ocupa a trilha inteira; a
             ficha do bloco fica colada no texto, sem vão).
             [&>*]:min-w-0 contém o "grid blowout": sem ele, o <pre> do snippet
             (min-content largo) estica a trilha do grid e todos os irmãos
             passam por baixo da sidebar. -->
        <div class="grid gap-6 min-w-0 [&>*]:min-w-0">
          {#if neighbors.index === 0}
            <div class="rounded-3xl ring-1 ring-dashed ring-stone-300 dark:ring-stone-700 px-5 py-4 bg-white/60 dark:bg-white/[0.02]">
              <p class="font-semibold text-[14px]">🧭 {tt($locale, 'how_read_t')}</p>
              <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed">{tt($locale, 'how_read_d')}</p>
            </div>
          {/if}

          <!-- CADEIA DO BLOCO: onde pisa e o que destrava, com 1 clique. -->
          {#if baseEntries.length || nextEntries.length || (fpos && fpos.blockIdx === 0 && gateDeps.length) || nextField || block.buildsOn}
            <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5">
              <div class="grid gap-4 sm:grid-cols-2">
                <div class="min-w-0">
                  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">← {tt($locale, 'base_needed')}</p>
                  {#if block.buildsOn}<p class="mt-1 text-[13px] leading-snug text-stone-600 dark:text-stone-400">{block.buildsOn}</p>{/if}
                  {#if baseEntries.length}
                    <div class="mt-2 flex flex-wrap gap-1.5">
                      {#each baseEntries as entry (entry.id)}
                        <a
                          href={`/bloco/${entry.id}`}
                          title={entry.title}
                          class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow"
                        >
                          <span aria-hidden="true">{entry.mark}</span> {entry.title}
                        </a>
                      {/each}
                    </div>
                  {:else if fpos && fpos.blockIdx === 0 && gateDeps.length}
                    <div class="mt-2 flex flex-wrap gap-1.5">
                      {#each gateChips as chip (chip.dep.id)}
                        <a
                          href={`/campo/${chip.dep.id}`}
                          title={chip.dep[$locale].name}
                          class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow"
                        >
                          {chip.done ? '✓' : '🔒'} {chip.dep[$locale].name}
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
                        <a
                          href={`/bloco/${entry.id}`}
                          title={entry.title}
                          class="max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow"
                        >
                          <span aria-hidden="true">{entry.mark}</span> {entry.title}
                        </a>
                      {/each}
                    </div>
                  {:else if nextField}
                    <p class="mt-2">
                      <a
                        href={`/campo/${nextField.id}`}
                        class="inline-block max-w-full rounded-full ring-1 ring-stone-300 dark:ring-stone-700 px-3 py-1.5 text-xs font-semibold leading-snug break-words hover:ring-stone-500 transition-shadow"
                      >
                        {tt($locale, 'next_field')}: {nextField[$locale].name} →
                      </a>
                    </p>
                  {:else}
                    <p class="mt-2 text-[13px] leading-snug text-stone-600 dark:text-stone-400">{tt($locale, 'ladder_final_step')}</p>
                  {/if}
                </div>
              </div>
            </div>
          {/if}

          {#if block.layer !== undefined}
            <LayerMap
              blockId={block.id}
              layer={block.layer}
              kind={block.kind}
              era={block.era}
              asOf={block.asOf}
              requires={block.requires ?? []}
              locale={$locale}
            />
          {/if}

          {#if studyMode === 'interactive'}
            <!-- Antes → Dor → Invenção (predecessor v3), antes do palco -->
            {#if v3Full?.predecessor}
              <div class="rounded-3xl border p-5" style="border-color: var(--f-border); background: var(--f-surface);">
                {#if v3Full.predecessor.era}
                  <p class="mono text-[10px] uppercase tracking-[0.18em]" style="color: var(--f-muted);">{v3Full.predecessor.era}</p>
                {/if}
                <div class="mt-2 grid gap-4 sm:grid-cols-3">
                  <div class="min-w-0">
                    <p class="mono text-[10px] font-bold uppercase tracking-[0.16em]" style="color: var(--f-accent);">{tt($locale, 'v3_predecessor_before')}</p>
                    <p class="mt-1.5 text-[13.5px] leading-relaxed" style="color: var(--f-muted);">{v3Full.predecessor.before[$locale]}</p>
                  </div>
                  <div class="min-w-0">
                    <p class="mono text-[10px] font-bold uppercase tracking-[0.16em]" style="color: var(--f-accent);">{tt($locale, 'v3_predecessor_pain')}</p>
                    <p class="mt-1.5 text-[13.5px] leading-relaxed" style="color: var(--f-muted);">{v3Full.predecessor.pain[$locale]}</p>
                  </div>
                  <div class="min-w-0">
                    <p class="mono text-[10px] font-bold uppercase tracking-[0.16em]" style="color: var(--f-accent);">{tt($locale, 'v3_predecessor_invention')}</p>
                    <p class="mt-1.5 text-[13.5px] leading-relaxed" style="color: var(--f-ink);">{v3Full.predecessor.invention[$locale]}</p>
                  </div>
                </div>
              </div>
            {/if}

            <!-- Palco 50/50: etapas à esquerda, cena viva à direita -->
            <BlockScrollyStage
              blockId={block.id}
              locale={$locale}
              content={orderedBlocks}
              part={block.part ?? fpos?.field.part}
              kind={block.kind}
              title={block.title}
              why={block.why}
              requires={block.requires ?? []}
            />

            <!-- Âncoras do verbete no modo interativo: o índice lateral e o
                 prerender precisam dos ids que no clássico vivem no ArticleBody. -->
            {#each tocRaw as entry (entry.id)}
              <span id={entry.id} class="sr-only" aria-hidden="true"></span>
            {/each}

            <!-- Abaixo do split: trilho de matemática, caderno e prática guiada seguem no fluxo -->
            <MathJustInTime blockId={block.id} locale={$locale} />

            {#if ledgerHere.openedHere.length > 0 || ledgerHere.paidHere.length > 0}
              <BlackBoxLedger blockId={block.id} locale={$locale} variant="flow" />
            {/if}
          {:else}
            <!-- Trilho paralelo de matemática: quem chama (bloco comum) ou quem é
                 chamado (bloco de c1). O componente só aparece quando há vínculo. -->
            <MathJustInTime blockId={block.id} locale={$locale} />

            {#if ledgerHere.openedHere.length > 0 || ledgerHere.paidHere.length > 0}
              <div class="lg:hidden">
                <BlackBoxLedger blockId={block.id} locale={$locale} variant="flow" />
              </div>
            {/if}

            {#if topic?.content?.length}
              {#key bodyKey}
                <ArticleBody blocks={orderedBlocks} locale={$locale} hideLede />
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
          {/if}

          <!-- Separador de ritmo (C3): o verbete termina, começa a prática guiada. -->
          <div class="flex items-center gap-3 px-1" aria-hidden="true">
            <span class="h-px flex-1 bg-stone-200 dark:bg-stone-800"></span>
            <span class="text-[9px] text-amber-500">◆</span>
            <span class="h-px flex-1 bg-stone-200 dark:bg-stone-800"></span>
          </div>

          {#if v3Full?.rebuild}
            <RebuildHost rebuild={v3Full.rebuild} blockId={block.id} locale={$locale} />
          {/if}

          <AiLab
            aiLab={v3Full?.aiLab ?? null}
            explainPrompt={block.explainPrompt}
            blockId={block.id}
            blockTitle={block.title}
            part={block.part}
            locale={$locale}
          />

          <!-- Separador de ritmo (C3): leitura → aprofundamento externo. -->
          <div class="flex items-center gap-3 px-1" aria-hidden="true">
            <span class="h-px flex-1 bg-stone-200 dark:bg-stone-800"></span>
            <span class="text-[9px] text-amber-500">◆</span>
            <span class="h-px flex-1 bg-stone-200 dark:bg-stone-800"></span>
          </div>

          <div id="go-deeper" class="scroll-mt-28 rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6 border-l-4 border-l-amber-500/50">
            <div class="flex items-baseline gap-2 mb-4">
              <p class="font-bold text-base">📚 {tt($locale, 'go_deeper')}</p>
              <span class="mono text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{seen}/{resCount}</span>
            </div>
            <ResourceCards {resources} blockId={block.id} viewed={$progress.viewed} locale={$locale} onToggle={toggleSeen} />
            {#if !allSeen}
              <p class="mono text-[11px] text-stone-600 dark:text-stone-400 mt-4 tabular-nums">{seen}/{resCount} {tt($locale, 'seen_of')} — {tt($locale, 'quiz_locked_hint')}</p>
            {/if}
          </div>

          <div id="explain-check" class="scroll-mt-28 rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5 sm:p-6">
            <p class="font-semibold text-[15px]">🪞 {tt($locale, 'explain_check')}</p>
            <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1">
              {v3Full?.aiLab ? v3Full.aiLab.goal[$locale] : block.explainPrompt}
            </p>
            {#if quizOpen}
              <button on:click={() => { tab = 'quiz'; window.scrollTo({ top: 0, behavior: 'smooth' }); }} class="mt-4 w-full rounded-2xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-base py-4 shadow-lg hover:opacity-90 transition-opacity">
                {tt($locale, 'start_exam')} ({block.nq} {tt($locale, 'fact_questions')})
              </button>
            {:else}
              <p class="mono text-[11px] text-stone-600 dark:text-stone-400 mt-4 tabular-nums">{seen}/{resCount} {tt($locale, 'seen_of')} — {tt($locale, 'quiz_locked_hint')}</p>
            {/if}
            <div class="flex gap-2 mt-3">
              <button on:click={() => doSelfCheck('yes')} class="flex-1 rounded-full text-sm font-semibold py-2.5 ring-1 transition-colors {self === 'yes' ? 'bg-stone-900 text-white ring-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:ring-stone-100' : 'ring-stone-300 dark:ring-stone-700 hover:ring-stone-500'}">{tt($locale, 'can_explain')}</button>
              <button on:click={() => doSelfCheck('maybe')} class="flex-1 rounded-full text-sm font-semibold py-2.5 ring-1 transition-colors {self === 'maybe' ? 'bg-stone-900 text-white ring-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:ring-stone-100' : 'ring-stone-300 dark:ring-stone-700 hover:ring-stone-500'}">{tt($locale, 'almost')}</button>
              <button on:click={() => doSelfCheck('no')} class="flex-1 rounded-full text-sm font-semibold py-2.5 ring-1 transition-colors {self === 'no' ? 'bg-stone-900 text-white ring-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:ring-stone-100' : 'ring-stone-300 dark:ring-stone-700 hover:ring-stone-500'}">{tt($locale, 'cannot')}</button>
            </div>
          </div>
        </div>

        <!-- Lateral: a ficha fica na posição inicial (rola junto com o texto) e só
             o índice "Nesta página" gruda no topo — o sticky no aside inteiro
             empurrava o índice para baixo do rodapé da janela. O aside vira coluna
             flex esticada (o grid pai usa items-start) para o nav ter trilha
             suficiente para o sticky viajar. -->
        <aside class="flex flex-col gap-4 lg:self-stretch">
          <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm overflow-hidden">
            <p class="serif font-bold text-base px-5 pt-4">{block.title}</p>
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 px-5 mt-0.5 mb-3">{tt($locale, 'fact_sheet')}</p>
            <dl class="text-sm border-t border-stone-100 dark:border-white/5">
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-600 dark:text-stone-400">{tt($locale, 'fact_area')}</dt><dd class="font-semibold text-right">{area.title}</dd></div>
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-600 dark:text-stone-400">{tt($locale, 'fact_step')}</dt><dd class="mono font-semibold tabular-nums">{fpos ? `${fpos.blockIdx + 1}/${fpos.field.blockIds.length}` : ''}</dd></div>
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5">
                <dt class="shrink-0 text-stone-600 dark:text-stone-400">{tt($locale, 'base_needed')}</dt>
                <dd class="flex min-w-0 items-baseline justify-end gap-1 text-right font-semibold">
                  {#if baseEntries.length}
                    <a href={`/bloco/${baseEntries[0].id}`} title={baseEntries[0].title} class="min-w-0 truncate hover:underline underline-offset-2">
                      <span aria-hidden="true">{baseEntries[0].mark}</span> {baseEntries[0].title}
                    </a>
                    {#if baseEntries.length > 1}<span class="mono shrink-0 text-[10px] text-stone-500 dark:text-stone-400">+{baseEntries.length - 1}</span>{/if}
                  {:else if fpos && fpos.blockIdx === 0 && gateChips.length}
                    <a href={`/campo/${gateChips[0].dep.id}`} title={gateChips[0].dep[$locale].name} class="min-w-0 truncate hover:underline underline-offset-2">{gateChips[0].done ? '✓' : '🔒'} {gateChips[0].dep[$locale].name}</a>
                  {:else}
                    <span class="text-stone-500 dark:text-stone-400">—</span>
                  {/if}
                </dd>
              </div>
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5">
                <dt class="shrink-0 text-stone-600 dark:text-stone-400">{tt($locale, 'prepares_for')}</dt>
                <dd class="flex min-w-0 items-baseline justify-end gap-1 text-right font-semibold">
                  {#if nextEntries.length}
                    <a href={`/bloco/${nextEntries[0].id}`} title={nextEntries[0].title} class="min-w-0 truncate hover:underline underline-offset-2">
                      <span aria-hidden="true">{nextEntries[0].mark}</span> {nextEntries[0].title}
                    </a>
                    {#if nextEntries.length > 1}<span class="mono shrink-0 text-[10px] text-stone-500 dark:text-stone-400">+{nextEntries.length - 1}</span>{/if}
                  {:else if nextField}
                    <a href={`/campo/${nextField.id}`} title={nextField[$locale].name} class="min-w-0 truncate hover:underline underline-offset-2">{nextField[$locale].name}</a>
                  {:else}
                    <span class="text-stone-500 dark:text-stone-400">—</span>
                  {/if}
                </dd>
              </div>
              <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-600 dark:text-stone-400">{tt($locale, 'fact_resources')}</dt><dd class="mono font-semibold tabular-nums">{seen}/{resCount}</dd></div>
              {#if tpos}
                <div class="flex justify-between gap-3 px-5 py-2.5 border-b border-stone-100 dark:border-white/5"><dt class="text-stone-600 dark:text-stone-400">{tt($locale, 'fact_track')}</dt><dd class="font-semibold text-right">{tpos.trilha[$locale].name}</dd></div>
              {/if}
              <div class="flex justify-between gap-3 px-5 py-2.5 {readMin > 0 ? 'border-b border-stone-100 dark:border-white/5' : ''}"><dt class="text-stone-600 dark:text-stone-400">{tt($locale, 'fact_exam')}</dt><dd class="mono font-semibold tabular-nums">{block.nq} {tt($locale, 'fact_questions')}</dd></div>
              {#if readMin > 0}
                <div class="flex justify-between gap-3 px-5 py-2.5"><dt class="text-stone-600 dark:text-stone-400">≈ {tt($locale, 'reading_time')}</dt><dd class="mono font-semibold tabular-nums">{readMin} min</dd></div>
              {/if}
            </dl>
          </div>
          {#if showLedger}
            <div class="hidden lg:block">
              <BlackBoxLedger blockId={block.id} locale={$locale} />
            </div>
          {/if}
          {#if toc.length}
            <nav aria-label={tt($locale, 'toc_title')} class="lg:sticky lg:top-20 rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-5">
              <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-3">{tt($locale, 'toc_title')}</p>
              <ol class="space-y-1 text-sm">
                {#each toc as entry}
                  <li><a href="#{entry.id}" aria-current={entry.id === activeId ? 'location' : undefined} class="flex items-center gap-2 rounded-xl px-2.5 py-1.5 transition-colors {entry.id === activeId ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold' : 'text-stone-700 dark:text-stone-300 hover:bg-stone-100 dark:hover:bg-white/5'}"><span class="mono text-[11px] tabular-nums opacity-70">{entry.etapa !== null && entry.etapa !== undefined ? `E${entry.etapa}` : '·'}</span><span class="leading-snug">{entry.text.replace(/^\s*(Etapa|Step)\s*\d+\s*[—–-]\s*/i, '')}</span></a></li>
                {/each}
              </ol>
            </nav>
          {/if}
        </aside>
      </div>

      <!-- Anterior / próximo tópico -->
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
          <span class="rounded-3xl ring-1 ring-stone-900/10 dark:ring-white/10 p-5 text-right opacity-60" title={tt($locale, 'unlock_hint')}>
            <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400">🔒 {tt($locale, 'locked')}</p>
            <p class="font-semibold text-[15px] mt-1">{nextEntry.block.title}</p>
          </span>
          {/if}
        {/if}
      </nav>
    {:else}
      <div id="panel-quiz" role="tabpanel" aria-labelledby="tab-quiz" class="mt-4 max-w-3xl">
        <!-- Sem manchete de prova: a regra vive no cabeçalho do jogador e o
             enquadramento de certificação acontece no resultado. Aqui só o
             aviso do parcial, que passa a valer a partir da 3ª tentativa. -->
        {#if !done && tries >= PARTIAL_ATTEMPTS}
          <p class="text-[13px] text-amber-700 dark:text-amber-200/90 mb-3">◐ {tt($locale, 'failed_partial_hint')}</p>
        {/if}
        <div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
          {#key quizKey}
            <QuizPlayer
              questions={topic?.quiz ?? []}
              attempts={tries}
              bestScore={best}
              alreadyFull={full}
              allSeen={allSeen}
              reviewLabel={$locale === 'pt' ? 'Revisar o conteúdo deste bloco' : 'Review this block’s content'}
              on:finish={onFinish}
              on:review={goLearn}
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
      </div>
    {/if}
  </article>
  {/if}
{/if}


<svelte:window on:keydown={(e) => { if (e.key === 'Escape') showFieldDone = false; }} />

{#if showFieldDone && fieldPos}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-label={tt($locale, 'phase_done_t')}>
    <button type="button" aria-label={tt($locale, 'phase_done_close')} class="absolute inset-0 bg-black/50 cursor-default" on:click={() => (showFieldDone = false)}></button>
    <div class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-xl p-6 sm:p-7 max-w-sm text-center">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 tabular-nums">{fieldPos.field[$locale].name} · {fieldPos.field.blockIds.length} {tt($locale, 'topics')} · 100%</p>
      <h2 class="serif text-2xl font-bold mt-1.5">{nextField ? tt($locale, 'phase_done_t') : tt($locale, 'phase_done_all_t')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{nextField ? tt($locale, 'phase_done_d') : tt($locale, 'phase_done_all_d')}</p>
      <div class="mt-5 grid gap-2">
        {#if nextField}
          <a
            href="/campo/{nextField.id}"
            class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
          >
            {tt($locale, 'phase_done_next')} {nextField[$locale].name} →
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

<!-- Cutucada da prova: canto inferior esquerdo, some sozinha, nunca com 100% -->
{#if nudgeOn && tab === 'learn' && allSeen && best < 100 && block}
  <div class="toast-in fixed bottom-4 left-4 z-40 max-w-[300px] rounded-2xl border border-stone-200 dark:border-stone-700 bg-[#faf6ee] dark:bg-stone-900 glass px-4 py-3 shadow-lg" role="status">
    <div class="flex items-start gap-2">
      <div class="min-w-0">
        <p class="font-bold text-sm leading-snug">{$locale === 'pt' ? 'Tudo visto. Pronto para a prova?' : 'All seen. Ready for the quiz?'}</p>
        <p class="mono mt-1 text-[11px] text-stone-600 dark:text-stone-400 tabular-nums">{$locale === 'pt' ? '100% para domínio pleno' : '100% for full mastery'}</p>
      </div>
      <button
        type="button"
        on:click={hideNudge}
        aria-label="✕"
        class="mono ml-auto w-8 h-8 shrink-0 rounded-md text-stone-600 dark:text-stone-400 hover:text-stone-900 dark:hover:text-stone-100 hover:bg-stone-900/5 dark:hover:bg-stone-100/10 transition-colors"
      >✕</button>
    </div>
    <div class="mt-2.5 flex gap-2">
      <button
        type="button"
        on:click={() => { hideNudge(); tab = 'quiz'; window.scrollTo({ top: 0, behavior: 'smooth' }); }}
        class="flex-1 rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-[13px] px-3 py-2.5 hover:opacity-90 transition-opacity"
      >
        {$locale === 'pt' ? 'Fazer a prova →' : 'Take the quiz →'}
      </button>
      <button
        type="button"
        on:click={hideNudge}
        class="rounded-xl ring-1 ring-stone-300 dark:ring-stone-700 font-semibold text-[13px] px-3 py-2.5 hover:opacity-80 transition-opacity"
      >
        {$locale === 'pt' ? 'Depois' : 'Later'}
      </button>
    </div>
  </div>
{/if}
