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
  import { todayLocal } from '$lib/gamification';
  import { review, dueBlocks } from '$lib/review';

  let showStartModal = false;
  let modalEl: HTMLElement | null = null;
  let startTriggerEl: HTMLButtonElement | null = null;

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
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

  // Revisão vencida: a única informação da antiga Mesa de Estudo que merecia
  // a home — vira CTA dentro do cartão Próximo passo, só quando há o que revisar.
  $: dueIds = dueBlocks($review, todayLocal());
  $: dueTitle = dueIds[0] ? getBlock($locale, dueIds[0])?.block.title ?? dueIds[0] : '';

  // Descrição das 7 Partes (texto do piloto Gemini, agora no índice editorial).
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
            {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')}{#if doneCount > 0} · {doneCount}/{allIds.length}{/if}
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
          {#if dueIds.length && dueIds[0]}
            <p class="mt-1.5 text-xs text-stone-600 dark:text-stone-400">
              {$locale === 'pt' ? 'Revisão de hoje:' : 'Due for review today:'}
              <span class="font-semibold text-stone-800 dark:text-stone-200">{dueTitle}</span>
              {#if dueIds.length > 1}<span class="tabular-nums"> (+{dueIds.length - 1})</span>{/if}
            </p>
          {/if}
        </div>
        <div class="flex flex-wrap items-center gap-2 shrink-0">
          {#if dueIds.length && dueIds[0]}
            <a href={`/bloco/${dueIds[0]}`} class="rounded-xl border border-stone-300 dark:border-stone-700 font-semibold text-sm px-4 py-2.5 hover:bg-stone-200/60 dark:hover:bg-white/5 transition-colors">
              {$locale === 'pt' ? 'Revisar agora' : 'Review now'} →
            </a>
          {/if}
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

  <!-- MAPA DAS 7 PARTES (C2): clique → /campos já filtrado na Parte (hash #part-N). -->
  <section class="mt-12 sm:mt-16" aria-label={$t('parts_map_title')}>
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1 px-1">
      <h2 class="serif font-bold text-2xl sm:text-3xl">{$t('parts_map_title')}</h2>
      <p class="mono text-[11px] text-stone-500 dark:text-stone-400">00 → 06</p>
    </div>
    <p class="px-1 mt-1.5 text-[13px] text-stone-600 dark:text-stone-400">{$t('parts_map_hint')}</p>
    <div class="mt-4 border-t border-stone-200 dark:border-stone-800">
      {#each partStats as s (s.p)}
        <a
          href="/campos#part-{s.p}"
          title={partDesc[s.p]?.second}
          aria-label={`${partLabel(s.p, $locale)} · ${s.total} ${$t('topics')} · ${s.fields} ${$t('parts_map_fields')}${s.pct ? ` · ${s.pct}%` : ''}`}
          class="group grid grid-cols-[3.25rem_minmax(0,1fr)_auto] items-baseline gap-x-3 sm:gap-x-6 border-b border-stone-200 dark:border-stone-800 px-1 py-4 sm:py-5 transition-colors hover:bg-stone-100/60 dark:hover:bg-white/5 hover:no-underline"
        >
          <span class="serif text-2xl sm:text-[2rem] font-bold leading-none tabular-nums text-amber-700 dark:text-amber-200" aria-hidden="true">{String(s.p).padStart(2, '0')}</span>
          <span class="min-w-0">
            <span class="block text-[15px] sm:text-base font-semibold leading-snug group-hover:underline underline-offset-4">{s.name}</span>
            <span class="mt-1 block text-[12.5px] leading-snug text-stone-600 dark:text-stone-400">{partDesc[s.p]?.body}</span>
          </span>
          <span class="mono whitespace-nowrap text-right text-[11px] tabular-nums text-stone-500 dark:text-stone-400">
            <span class="hidden sm:inline">{s.fields} {$t('parts_map_fields')} · </span>{s.total} {$t('topics')}{#if s.pct} · <span class="font-semibold text-amber-700 dark:text-amber-200">{s.pct}%</span>{/if}
            <span class="ml-1.5 font-semibold text-amber-700 dark:text-amber-200" aria-hidden="true">→</span>
          </span>
        </a>
      {/each}
    </div>
  </section>

  <!-- VITRINE: os 32 campos em laço contínuo, capa + número + nome (pedido 2026-09-10) -->
  <section class="mt-12 sm:mt-16 mb-12 sm:mb-16" aria-label={$locale === 'pt' ? 'Visão geral' : 'Overview'}>
    <h2 class="font-bold text-lg sm:text-xl px-1">{$locale === 'pt' ? 'Visão geral' : 'Overview'}</h2>
    <div class="mt-3">
      <FieldMarquee />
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
