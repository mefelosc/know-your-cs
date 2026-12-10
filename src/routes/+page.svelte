<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock } from '$lib/curriculum';
  import { FIELDS, fieldOrder, fieldLabel, isBlockOpen, blockField, isFieldDone } from '$lib/fields';
  import { partLabel } from '$lib/layers';
  import { browser } from '$app/environment';
  import { onDestroy, tick } from 'svelte';
  import Typewriter from '$lib/components/Typewriter.svelte';
  import FieldMarquee from '$lib/components/FieldMarquee.svelte';
  import { gamification, levelForXp, todayLocal } from '$lib/gamification';
  import { review, dueBlocks } from '$lib/review';

  let showStartModal = false;
  let modalEl: HTMLElement | null = null;
  let startTriggerEl: HTMLButtonElement | null = null;

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: firstId = allIds[0] ?? 'por-que-computar';
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: nextPos = nextId ? blockField(nextId) : null;
  $: nextField = nextPos?.field;
  $: nextOpen = nextId ? isBlockOpen($progress, counts, nextId) : false;
  $: startHref = nextId && nextOpen ? `/bloco/${nextId}` : '/campos';
  $: nextMeta = nextField && nextPos
    ? `${partLabel(nextField.part, $locale)} · ${$locale === 'pt' ? 'Campo' : 'Field'} ${fieldLabel(nextField, $locale).num} — ${fieldLabel(nextField, $locale).title} · ${nextPos.blockIdx + 1}/${nextField.blockIds.length}`
    : '';

  // Mapa das 7 Partes (C2): progresso vivo por Parte — blocos e campos concluídos.
  $: partStats = [0, 1, 2, 3, 4, 5, 6].map((p) => {
    const fields = FIELDS.filter((f) => f.part === p);
    const ids = fields.flatMap((f) => f.blockIds);
    const done = ids.filter((bid) => isBlockDone($progress, bid, counts[bid] ?? 0)).length;
    const fieldsDone = fields.filter((f) => isFieldDone($progress, counts, f.id)).length;
    return {
      p,
      name: partLabel(p, $locale).split('· ')[1] ?? '',
      fields: fields.length,
      fieldsDone,
      total: ids.length,
      done,
      pct: ids.length ? Math.round((done / ids.length) * 100) : 0
    };
  });
  $: words =
    $locale === 'pt'
      ? ['fluência.', 'maestria.', 'autonomia.', 'certeza.', 'clareza.']
      : ['fluency.', 'mastery.', 'autonomy.', 'certainty.', 'clarity.'];

  // Mesa de Estudo (piloto mantido): nível/XP/se streak e revisão vencida,
  // com dados reais do progresso — o desenho é o da casa anterior.
  $: lvl = levelForXp($gamification.xp);
  $: lvlName = $locale === 'pt' ? lvl.pt : lvl.en;
  $: dueIds = dueBlocks($review, todayLocal());
  $: dueTitle = dueIds[0] ? getBlock($locale, dueIds[0])?.block.title ?? dueIds[0] : '';

  // Descrição das 7 Partes (texto do piloto Gemini, agora no cartão da Parte).
  const PART_DESC: { body: { pt: string; en: string }; second: { pt: string; en: string } }[] = [
    {
      body: { pt: 'Antes do computador: estudar, contar, representar informação e mapear o todo.', en: 'Before the computer: studying, counting, representing information and mapping the whole.' },
      second: { pt: 'Sem código ainda: método, contagem e bits apresentados como ideias, não como sintaxe.', en: 'No code yet: method, counting and bits presented as ideas, not syntax.' }
    },
    {
      body: { pt: 'Da física do semicondutor às portas lógicas e ao ciclo de busca e execução.', en: 'From semiconductor physics to logic gates and the fetch–execute cycle.' },
      second: { pt: 'O sinal vira porta, a porta vira somador, e o somador vira uma máquina que obedece.', en: 'Signal becomes gate, gate becomes adder, and the adder becomes a machine that obeys.' }
    },
    {
      body: { pt: 'Montador, C, bancada de compilação e a transição para linguagens de alto nível.', en: 'Assembler, C, the build bench and the move to high-level languages.' },
      second: { pt: 'A primeira geração de linguagens troca o mnemônico pela fórmula legível.', en: 'The first generation of languages trades mnemonics for readable formulas.' }
    },
    {
      body: { pt: 'Estruturas de dados em C e Python, limites da computação e semântica.', en: 'Data structures in C and Python, the limits of computation and semantics.' },
      second: { pt: 'Aqui a pergunta muda: não é só como faz, é quanto custa e o que é impossível.', en: 'Here the question changes: not just how it works, but what it costs and what is impossible.' }
    },
    {
      body: { pt: 'Processos, escalonamento, protocolos, armazenamento e segurança.', en: 'Processes, scheduling, protocols, storage and security.' },
      second: { pt: 'O gerente invisível decide quem usa a CPU, a memória e o fio.', en: 'The invisible manager decides who gets the CPU, memory and the wire.' }
    },
    {
      body: { pt: 'Arquitetura de software, Web moderna, replicação e nuvem.', en: 'Software architecture, the modern Web, replication and cloud.' },
      second: { pt: 'Software com gente em volta: times, deploys e máquinas que concordam.', en: 'Software with people around it: teams, deploys and machines that agree.' }
    },
    {
      body: { pt: 'Hardware dedicado, IA, embarcados, computação quântica e projeto final.', en: 'Dedicated hardware, AI, embedded systems, quantum computing and the final project.' },
      second: { pt: 'O prédio inteiro, outra vez do chão ao topo — agora com dono e endereço.', en: 'The whole building again, floor to roof — now with an owner and an address.' }
    }
  ];
  $: partDesc = PART_DESC.map((d) => ({ body: d.body[$locale], second: d.second[$locale] }));

  // Pilotos interativos (mantidos): os 3 blocos-modelo ao vivo, com a linha
  // de apresentação do piloto e a margem viva por trás das cortinas.
  const MODEL_IDS = ['da-tecla-ao-pixel', 'ordenacao-algoritmos', 'so-processos'] as const;
  const MODEL_LINES: Record<string, { pt: string; en: string }> = {
    'da-tecla-ao-pixel': {
      pt: 'A tecla que vira pixel em oito estações, com o palco interativo ligado.',
      en: 'The keypress that becomes a pixel in eight stations, with the interactive stage on.'
    },
    'ordenacao-algoritmos': {
      pt: 'A corrida entre algoritmos de ordenação, troca a troca, ao vivo.',
      en: 'The race between sorting algorithms, swap by swap, live.'
    },
    'so-processos': {
      pt: 'O processo por dentro: escalonador, fork e troca de contexto ao vivo.',
      en: 'The process from the inside: scheduler, fork and context switch, live.'
    }
  };
  $: modelBlocks = MODEL_IDS.map((mid) => {
    const b = getBlock($locale, mid)?.block;
    const pos = blockField(mid);
    const field = pos?.field;
    return {
      id: mid,
      title: b?.title ?? mid,
      line: MODEL_LINES[mid]?.[$locale] ?? b?.why ?? '',
      cover: b?.cover?.src ?? `/covers/blocks/${mid}.webp`,
      fieldLabel: field
        ? `${partLabel(field.part, $locale)} · ${$locale === 'pt' ? 'Campo' : 'Field'} ${fieldLabel(field, $locale).num} — ${fieldLabel(field, $locale).title}`
        : ''
    };
  });

  // Vitrine (B3): cartaz editorial `/covers/blocks/home-hero.webp` (gerado na
  // etapa seguinte); enquanto ele não existe, `on:error` cai para a capa de
  // `por-que-computar` (e, se essa falhar, esconde o <img> — hero limpo em pedra).
  let heroFailed = false;
  $: fallbackCover =
    getBlock($locale, 'por-que-computar')?.block.cover?.src ??
    getBlock($locale, 'historia-da-computacao')?.block.cover?.src;
  $: heroCover = heroFailed ? fallbackCover : '/covers/blocks/home-hero.webp';

  function onHeroError(e: Event) {
    if (!heroFailed) {
      heroFailed = true;
      return;
    }
    (e.currentTarget as HTMLImageElement).style.display = 'none';
  }

  async function openStartModal() {
    showStartModal = true;
    await tick();
    modalEl?.querySelector<HTMLElement>('a,button')?.focus();
  }

  function onModalKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      closeStartModal();
      return;
    }
    if (e.key !== 'Tab' || !modalEl) return;
    const focusables = Array.from(modalEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])'));
    if (!focusables.length) return;
    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    if (e.shiftKey && document.activeElement === first) {
      e.preventDefault();
      last.focus();
    } else if (!e.shiftKey && document.activeElement === last) {
      e.preventDefault();
      first.focus();
    }
  }

  async function closeStartModal() {
    if (!showStartModal) return;
    showStartModal = false;
    await tick();
    startTriggerEl?.focus();
  }

  $: if (browser) document.body.style.overflow = showStartModal ? 'hidden' : '';
  onDestroy(() => {
    if (browser) document.body.style.overflow = '';
  });
</script>

<svelte:head>
  <title>Know Your CS · Atlas da Computação</title>
</svelte:head>

<svelte:window on:keydown={(e) => { if (e.key === 'Escape') closeStartModal(); }} />

<!-- TESTE vitrine: billboard + fileira (reverte com git se não colar) -->
<div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
  <header class="pt-6 sm:pt-10">
    <div class="billboard-in relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[420px] sm:min-h-[480px] flex">
      {#if heroCover}
        <img
          src={heroCover}
          alt=""
          aria-hidden="true"
          on:error={onHeroError}
          class="absolute inset-0 h-full w-full object-cover opacity-[0.62] transition-opacity duration-500"
        />
      {/if}
      <div class="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/45 to-stone-950/55"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/70 to-stone-950/25"></div>

      <div class="relative mt-auto w-full p-6 sm:p-10">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}</p>
        <h1 class="serif text-4xl sm:text-6xl leading-[1.02] mt-2 font-bold max-w-5xl">
          {$t('circuit_title_a')}<br />{$t('circuit_title_b')}
          <Typewriter {words} />
        </h1>
        <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('circuit_lede')}</p>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          {#if nextId && nextBlock && nextOpen}
            <a
              href={startHref}
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {doneCount > 0 ? `${$t('continue_cta')} · ${nextBlock.title}` : $t('start_circuit')}
            </a>
          {:else}
            <a
              href="/campos"
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {$t('start_circuit')}
            </a>
          {/if}
          <button
            bind:this={startTriggerEl}
            type="button"
            on:click={openStartModal}
            class="rounded-xl border border-stone-50/40 font-bold text-sm px-6 py-3 hover:bg-stone-50/10 transition-colors cursor-pointer"
          >
            {$t('how_it_works_short')}
          </button>
          <span class="mono text-[11px] uppercase tracking-[0.15em] opacity-70 tabular-nums">
            {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')} · {doneCount}/{allIds.length}
          </span>
        </div>
        {#if doneCount > 0 && nextField}
          <!-- Onde o aluno está: Parte + Campo do próximo passo (C2). -->
          <p class="mono mt-3 text-[11px] uppercase tracking-[0.15em] text-amber-200/90 tabular-nums">
            {partLabel(nextField.part, $locale)} · {$locale === 'pt' ? 'Campo' : 'Field'} {fieldLabel(nextField, $locale).num} — {fieldLabel(nextField, $locale).title}
          </p>
        {/if}
      </div>
    </div>
  </header>

  <!-- PRÓXIMO PASSO: o que fazer agora, com dados reais de progresso -->
  <section class="mt-4" aria-label={doneCount > 0 ? $t('continue_where') : $t('next_step')}>
    <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 px-4 py-3 sm:px-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div class="min-w-0 flex-1">
          <p class="mono text-[10px] uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 sm:text-[11px] sm:tracking-[0.2em]">
            {doneCount > 0 ? $t('continue_where') : $t('next_step')}
          </p>
          {#if nextBlock && nextMeta}
            <p class="font-semibold text-[15px] leading-snug mt-0.5 line-clamp-2">{nextBlock.title}</p>
            <p class="text-xs text-stone-600 dark:text-stone-400 mt-0.5">{nextMeta} · {doneCount}/{allIds.length} {$t('topics')}</p>
          {:else}
            <p class="font-semibold text-[15px] leading-snug mt-0.5">{$t('journey_complete')}</p>
          {/if}
        </div>
        <div class="flex items-center gap-2 shrink-0">
          {#if nextId && nextBlock && nextOpen}
            <a href={startHref} class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-4 py-2.5 hover:opacity-90 transition-opacity">
              {$t('continue_cta')} →
            </a>
          {/if}
          <a href="/campos" class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-2.5 hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors">
            {$t('see_plan')}
          </a>
        </div>
      </div>
      <p class="mt-2 text-[11px] leading-relaxed text-stone-600 dark:text-stone-400">{$t('parallel_note')}</p>
    </div>
  </section>

  <!-- MESA DE ESTUDO (piloto mantido): nível, ritmo e revisão do dia -->
  <section class="mt-4" aria-label={$locale === 'pt' ? 'Mesa de estudo' : 'Study desk'}>
    <div class="rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass px-4 py-3 sm:px-5">
      <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div class="min-w-0 flex-1">
          <p class="mono text-[10px] uppercase tracking-[0.16em] text-stone-600 dark:text-stone-400 sm:text-[11px] sm:tracking-[0.2em]">
            {$locale === 'pt' ? 'Mesa de estudo' : 'Study desk'}
          </p>
          <p class="mono mt-1 text-[12px] tabular-nums text-stone-700 dark:text-stone-300">
            {doneCount}/{allIds.length} {$t('topics')} · ⚡{$gamification.xp} {$t('header_xp')} · {$t('header_level')} {lvl.level} · {lvlName} · 🔥{$gamification.streak} {$t('header_streak')} · {$locale === 'pt' ? 'Revisão pendente' : 'Review due'} {dueIds.length}
          </p>
          {#if dueIds.length && dueIds[0]}
            <p class="mt-1 text-[12.5px] text-stone-600 dark:text-stone-400">
              {$locale === 'pt' ? 'Voltou para revisar hoje:' : 'Back for review today:'} <span class="font-semibold text-stone-800 dark:text-stone-200">{dueTitle}</span>
            </p>
          {:else}
            <p class="mt-1 text-[12.5px] text-stone-600 dark:text-stone-400">
              {$locale === 'pt' ? 'Nenhuma revisão vencida hoje. Conclua um bloco e ele volta aqui em três dias.' : 'No review due today. Finish a block and it comes back here in three days.'}
            </p>
          {/if}
        </div>
        {#if dueIds.length && dueIds[0]}
          <a href={`/bloco/${dueIds[0]}`} class="rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-4 py-2.5 hover:opacity-90 transition-opacity shrink-0">
            {$locale === 'pt' ? 'Revisar agora' : 'Review now'} →
          </a>
        {/if}
      </div>
    </div>
  </section>

  <!-- MAPA DAS 7 PARTES (C2): clique → /campos já filtrado na Parte (hash #part-N). -->
  <section class="mt-8" aria-label={$t('parts_map_title')}>
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
      <h2 class="font-bold text-lg sm:text-xl">{$t('parts_map_title')}</h2>
      <p class="mono text-[11px] text-stone-600 dark:text-stone-400">0 → 6</p>
    </div>
    <p class="px-1 mt-1 text-[13px] text-stone-600 dark:text-stone-400">{$t('parts_map_hint')}</p>
    <div class="mt-3 grid grid-cols-2 gap-2 sm:grid-cols-4 lg:grid-cols-7">
      {#each partStats as s (s.p)}
        <a
          href="/campos#part-{s.p}"
          aria-label={`${partLabel(s.p, $locale)} · ${s.done}/${s.total} ${$t('topics')} · ${s.fieldsDone}/${s.fields} ${$t('parts_map_fields')}`}
          class="group min-w-0 rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass p-3 shadow-sm transition-all hover:-translate-y-0.5 hover:shadow-md {s.p === 6 ? 'col-span-2 sm:col-span-1' : ''}"
        >
          <p class="mono flex items-baseline justify-between gap-2 text-[10px] uppercase tracking-[0.16em]">
            <span class="font-bold text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'Parte' : 'Part'} {s.p}</span>
            <span class="tabular-nums text-stone-500 dark:text-stone-400">{s.pct}%</span>
          </p>
          <p class="mt-1.5 min-h-[2.1rem] text-[12.5px] font-semibold leading-tight line-clamp-2">{s.name}</p>
          <p class="mt-1 text-[11px] leading-snug text-stone-600 dark:text-stone-400 line-clamp-3" title={partDesc[s.p]?.second}>{partDesc[s.p]?.body}</p>
          <div class="mt-2 h-1.5 overflow-hidden rounded-full bg-stone-200 dark:bg-stone-800" aria-hidden="true">
            <div class="h-full rounded-full bg-amber-500 transition-all duration-300" style="width: {s.pct}%"></div>
          </div>
          <p class="mono mt-2 text-[10px] leading-snug text-stone-600 dark:text-stone-400 tabular-nums">
            {s.done}/{s.total} {$t('topics')} · {s.fieldsDone}/{s.fields} {$t('parts_map_fields')}
          </p>
        </a>
      {/each}
    </div>
  </section>

  <!-- PILOTOS INTERATIVOS (mantidos): os 3 blocos-modelo ao vivo -->
  <section class="mt-8" aria-label={$locale === 'pt' ? 'Blocos-modelo ao vivo' : 'Live model blocks'}>
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
      <h2 class="font-bold text-lg sm:text-xl">{$locale === 'pt' ? 'Três blocos para ver o atlas funcionando' : 'Three blocks to see the atlas working'}</h2>
      <p class="mono text-[11px] text-stone-600 dark:text-stone-400">{$locale === 'pt' ? 'Pilotos interativos' : 'Interactive pilots'}</p>
    </div>
    <div class="mt-3 grid gap-3 sm:grid-cols-3">
      {#each modelBlocks as mb (mb.id)}
        <article class="min-w-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass shadow-sm">
          <a href={`/bloco/${mb.id}`} class="block" aria-label={mb.title}>
            <img src={mb.cover} alt="" loading="lazy" class="block w-full aspect-video object-cover" />
          </a>
          <div class="p-4">
            <p class="mono text-[10px] uppercase tracking-[0.14em] text-amber-700 dark:text-amber-200">{mb.fieldLabel}</p>
            <h3 class="mt-1.5 text-[15px] font-semibold leading-snug">{mb.title}</h3>
            <p class="mt-1 text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{mb.line}</p>
            <a href={`/bloco/${mb.id}`} class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
              {$locale === 'pt' ? 'Ver o bloco ao vivo' : 'See the live block'} →
            </a>
          </div>
        </article>
      {/each}
    </div>
  </section>

  <!-- VITRINE: os 32 campos em laço contínuo, capa + número + nome (pedido 2026-09-10) -->
  <section class="mt-8" aria-label={$locale === 'pt' ? 'Visão geral' : 'Overview'}>
    <h2 class="font-bold text-lg sm:text-xl px-1">{$locale === 'pt' ? 'Visão geral' : 'Overview'}</h2>
    <div class="mt-3">
      <FieldMarquee />
    </div>
  </section>

  <!-- Breve história (mantida do layout anterior) -->
  <section class="mt-8 mb-10">
    <div class="rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass shadow-sm p-4 sm:p-5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-600 dark:text-stone-400 mb-2">{$t('brief_kicker')}</p>
      <div class="grid gap-2 text-sm text-stone-700 dark:text-stone-300 leading-relaxed">
        <p>{$t('brief_p1')}</p>
        <p>{$t('brief_p2')}</p>
        <p>{$t('brief_p3')}</p>
      </div>
      <a
        href={`/bloco/${firstId}`}
        class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80"
      >
        {$t('first_lesson')}
      </a>
    </div>
  </section>
</div>

{#if showStartModal}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="start-modal-title" tabindex="-1" on:keydown={onModalKey}>
    <button type="button" aria-label={$t('start_modal_back')} class="absolute inset-0 bg-black/50 cursor-default" on:click={closeStartModal}></button>
    <div bind:this={modalEl} class="relative rounded-3xl bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 shadow-xl p-6 sm:p-7 max-w-md">
      <h2 id="start-modal-title" class="serif text-xl font-bold">{$t('start_modal_title')}</h2>
      <p class="text-sm text-stone-600 dark:text-stone-300 mt-2 leading-relaxed">{$t('start_modal_body')}</p>
      <div class="mt-4 grid gap-2.5 text-left">
        <div>
          <p class="font-semibold text-sm">{$t('how_1_t')}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-300 leading-relaxed">{$t('how_1_d')}</p>
        </div>
        <div>
          <p class="font-semibold text-sm">{$t('how_2_t')}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-300 leading-relaxed">{$t('how_2_d')}</p>
        </div>
        <div>
          <p class="font-semibold text-sm">{$t('how_3_t')}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-300 leading-relaxed">{$t('how_3_d')}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-2 justify-center">
        <a
          href={startHref}
          class="inline-block rounded-lg bg-stone-950 text-stone-50 dark:bg-stone-50 dark:text-stone-950 font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
        >
          {$t('start_modal_go')}
        </a>
        <button
          type="button"
          on:click={closeStartModal}
          class="inline-block rounded-lg ring-1 ring-stone-900/15 dark:ring-white/15 font-semibold text-sm px-6 py-3 hover:opacity-80 transition-opacity cursor-pointer"
        >
          {$t('start_modal_back')}
        </button>
      </div>
    </div>
  </div>
{/if}
