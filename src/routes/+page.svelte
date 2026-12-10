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
  import ScrollyHome from '$lib/components/ScrollyHome.svelte';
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
  $: startHref = doneCount === 0 ? '/bloco/por-que-computar' : nextId && nextOpen ? `/bloco/${nextId}` : '/campos';
  $: nextMeta = nextField && nextPos
    ? `${partLabel(nextField.part, $locale)} · ${$locale === 'pt' ? 'Campo' : 'Field'} ${fieldLabel(nextField, $locale).num} — ${fieldLabel(nextField, $locale).title} · ${nextPos.blockIdx + 1}/${nextField.blockIds.length}`
    : '';

  // Telemetria real: XP/nível/sequência da gamificação + revisão espaçada vencida hoje.
  $: lvl = levelForXp($gamification.xp);
  $: lvlName = $locale === 'pt' ? lvl.pt : lvl.en;
  $: dueIds = dueBlocks($review, todayLocal());
  $: dueCount = dueIds.length;
  $: dueTitle = dueIds[0] ? getBlock($locale, dueIds[0])?.block.title ?? dueIds[0] : '';

  const MODEL_IDS = ['da-tecla-ao-pixel', 'ordenacao-algoritmos', 'so-processos'] as const;
  $: modelBlocks = MODEL_IDS.map((mid) => {
    const entry = getBlock($locale, mid);
    const b = entry?.block;
    const pos = blockField(mid);
    const field = pos?.field;
    return {
      id: mid,
      title: b?.title ?? mid,
      why: b?.why ?? '',
      cover: b?.cover?.src ?? `/covers/blocks/${mid}.webp`,
      fieldLabel: field ? `${partLabel(field.part, $locale)} · ${$locale === 'pt' ? 'Campo' : 'Field'} ${fieldLabel(field, $locale).num} — ${fieldLabel(field, $locale).title}` : ''
    };
  });

  // Mapa das 7 Partes: progresso vivo por Parte — blocos e campos concluídos.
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

<ScrollyHome
  ctaHref={startHref}
  ctaLabel={doneCount > 0 && nextBlock && nextOpen ? `${$t('continue_cta')} · ${nextBlock.title}` : undefined}
  totalFields={FIELDS.length}
  totalBlocks={allIds.length}
/>

<div class="max-w-[1080px] mx-auto px-6">
  <!-- Título editorial (preservado do hero anterior) + Typewriter -->
  <header class="pt-10 sm:pt-14">
    <p class="mono text-[11px] uppercase tracking-[0.25em]" style="color: var(--f-muted);">{$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}</p>
    <h2 class="serif text-3xl sm:text-5xl leading-[1.05] mt-2 font-bold max-w-4xl">
      {$t('circuit_title_a')}<br />{$t('circuit_title_b')}
      <Typewriter {words} />
    </h2>
    <p class="mt-3 text-sm sm:text-base leading-relaxed max-w-2xl" style="color: var(--f-muted);">{$t('circuit_lede')}</p>
  </header>

  <!-- RETOMADA + TELEMETRIA: faixa de retomada e telemetria real -->
  <section class="mt-8" aria-label={doneCount > 0 ? $t('continue_where') : $t('next_step')}>
    <div class="grid gap-6 md:grid-cols-[minmax(0,1.65fr)_minmax(0,1fr)] items-stretch">
      <div class="f-card">
        <p class="f-eyebrow">{doneCount > 0 ? $t('continue_where') : $t('next_step')}</p>
        {#if nextBlock && nextMeta}
          <h3 class="f-display text-2xl sm:text-3xl font-bold leading-tight mt-1">{nextBlock.title}</h3>
          <p class="mt-3 text-sm" style="color: var(--f-muted);">{nextMeta} · {doneCount}/{allIds.length} {$t('topics')}</p>
        {:else}
          <h3 class="f-display text-2xl sm:text-3xl font-bold leading-tight mt-1">{$t('journey_complete')}</h3>
        {/if}
        <div class="mt-5 flex flex-wrap gap-2.5">
          {#if nextId && nextBlock && nextOpen}
            <a href={startHref} class="f-btn f-btn-primary">{$t('continue_cta')} →</a>
          {/if}
          <a href="/campos" class="f-btn f-btn-secondary">{$t('see_plan')}</a>
          <button bind:this={startTriggerEl} type="button" on:click={openStartModal} class="f-btn f-btn-secondary">
            {$t('how_it_works_short')}
          </button>
        </div>
        <p class="mt-4 text-[12px] leading-relaxed" style="color: var(--f-muted);">{$t('parallel_note')}</p>
      </div>

      <div class="f-card flex flex-col">
        <h3 class="f-display text-lg font-bold">{$locale === 'pt' ? 'Telemetria' : 'Telemetry'}</h3>
        <dl class="mt-2 mb-5">
          <div class="flex items-baseline justify-between gap-4 py-2.5 border-b" style="border-color: var(--f-border);">
            <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_done_of')}</dt>
            <dd class="mono text-[15px] font-semibold tabular-nums">{doneCount}/{allIds.length}</dd>
          </div>
          <div class="flex items-baseline justify-between gap-4 py-2.5 border-b" style="border-color: var(--f-border);">
            <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_xp')}</dt>
            <dd class="mono text-[15px] font-semibold tabular-nums">{$gamification.xp}</dd>
          </div>
          <div class="flex items-baseline justify-between gap-4 py-2.5 border-b" style="border-color: var(--f-border);">
            <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_level')}</dt>
            <dd class="mono text-[15px] font-semibold tabular-nums">{lvl.level} · {lvlName}</dd>
          </div>
          <div class="flex items-baseline justify-between gap-4 py-2.5 border-b" style="border-color: var(--f-border);">
            <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_streak')}</dt>
            <dd class="mono text-[15px] font-semibold tabular-nums">🔥 {$gamification.streak}</dd>
          </div>
          <div class="flex items-baseline justify-between gap-4 py-2.5">
            <dt class="text-[13.5px]" style="color: var(--f-muted);">{$locale === 'pt' ? 'Revisão pendente' : 'Review due'}</dt>
            <dd class="mono text-[15px] font-semibold tabular-nums">{dueCount}</dd>
          </div>
        </dl>
        <div class="mt-auto flex flex-wrap gap-2.5">
          {#if dueCount > 0 && dueIds[0]}
            <a href={`/bloco/${dueIds[0]}`} class="f-btn f-btn-primary">{$locale === 'pt' ? 'Revisar agora' : 'Review now'} →</a>
          {/if}
          <a href="/campos" class="f-btn f-btn-secondary">{$t('see_plan')}</a>
        </div>
        {#if dueCount > 0 && dueTitle}
          <p class="mt-3 text-[12px]" style="color: var(--f-muted);">{dueTitle}</p>
        {/if}
      </div>
    </div>
  </section>
</div>

<!-- 3 BLOCOS-MODELO AO VIVO: faixa contrastada -->
<section class="mt-16 py-16 sm:py-20" style="background: var(--f-dark-band); color: var(--f-dark-band-ink);" aria-label={$locale === 'pt' ? 'Blocos-modelo ao vivo' : 'Live model blocks'}>
  <div class="max-w-[1080px] mx-auto px-6">
    <p class="f-eyebrow">{$locale === 'pt' ? 'Blocos-modelo ao vivo' : 'Live model blocks'}</p>
    <h2 class="f-display text-3xl sm:text-[2.75rem] font-bold leading-[1.12] max-w-2xl">
      {$locale === 'pt' ? 'Três blocos para ver o atlas funcionando.' : 'Three blocks to see the atlas working.'}
    </h2>
    <p class="mt-3 text-[17px] leading-relaxed max-w-[62ch]" style="color: var(--f-dark-band-muted);">
      {$locale === 'pt'
        ? 'A tecla que vira pixel, a corrida entre algoritmos e o processo por dentro — cada um com o palco interativo ligado.'
        : 'The keypress that becomes a pixel, the race between algorithms and the process from the inside — each with its interactive stage on.'}
    </p>
    <div class="mt-10 grid gap-5 lg:grid-cols-3">
      {#each modelBlocks as mb (mb.id)}
        <article class="rounded-[18px] overflow-hidden flex flex-col min-w-0" style="border: 1px solid var(--f-dark-band-border); background: rgb(255 255 255 / 0.045);">
          <img src={mb.cover} alt="" loading="lazy" class="block w-full aspect-[16/9] object-cover bg-white/5" />
          <div class="p-5 flex flex-col flex-1 min-w-0">
            <p class="mono text-[11px] font-semibold uppercase tracking-[0.12em] m-0" style="color: var(--f-dark-band-muted);">{mb.fieldLabel}</p>
            <h3 class="f-display text-xl font-bold leading-snug mt-2">{mb.title}</h3>
            <p class="text-sm leading-relaxed mt-2.5 mb-5 line-clamp-3" style="color: var(--f-dark-band-muted);">{mb.why}</p>
            <div class="mt-auto">
              <a href={`/bloco/${mb.id}`} class="f-btn f-btn-primary">{$locale === 'pt' ? 'Ver o bloco ao vivo →' : 'See the live block →'}</a>
            </div>
          </div>
        </article>
      {/each}
    </div>
    <p class="mono tabular-nums text-[13.5px] mt-8 pt-5 border-t flex flex-wrap gap-x-7 gap-y-2" style="border-color: var(--f-dark-band-border);">
      <span><strong>{FIELDS.length}</strong> {$locale === 'pt' ? 'campos' : 'fields'}</span>
      <span><strong>{allIds.length}</strong> {$t('topics')}</span>
      <span><strong>{allIds.length * 10}</strong> {$t('questions')}</span>
      <span><strong>{doneCount}/{allIds.length}</strong> {$t('header_done_of')}</span>
    </p>
  </div>
</section>

<div class="max-w-[1080px] mx-auto px-6">
  <!-- Resumo limpo das 7 Partes → /campos#part-N -->
  <section class="mt-16" aria-label={$t('parts_map_title')}>
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <h2 class="f-display font-bold text-xl sm:text-2xl">{$t('parts_map_title')}</h2>
      <p class="mono text-[11px]" style="color: var(--f-muted);">0 → 6</p>
    </div>
    <p class="mt-1.5 text-[13px]" style="color: var(--f-muted);">{$t('parts_map_hint')}</p>
    <div class="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4 lg:grid-cols-7">
      {#each partStats as s (s.p)}
        <a
          href="/campos#part-{s.p}"
          aria-label={`${partLabel(s.p, $locale)} · ${s.done}/${s.total} ${$t('topics')} · ${s.fieldsDone}/${s.fields} ${$t('parts_map_fields')}`}
          class="f-card group min-w-0 !p-4 transition-transform hover:-translate-y-0.5 {s.p === 6 ? 'col-span-2 sm:col-span-1' : ''}"
        >
          <p class="mono flex items-baseline justify-between gap-2 text-[10px] uppercase tracking-[0.16em]">
            <span class="font-bold" style="color: var(--f-accent);">{$locale === 'pt' ? 'Parte' : 'Part'} {s.p}</span>
            <span class="tabular-nums" style="color: var(--f-muted);">{s.pct}%</span>
          </p>
          <p class="mt-1.5 min-h-[2.1rem] text-[12.5px] font-semibold leading-tight line-clamp-2">{s.name}</p>
          <div class="mt-2 h-1.5 overflow-hidden rounded-full" style="background: var(--f-surface-alt); border: 1px solid var(--f-border);" aria-hidden="true">
            <div class="h-full rounded-full transition-all duration-300" style="width: {s.pct}%; background: var(--f-accent);"></div>
          </div>
          <p class="mono mt-2 text-[10px] leading-snug tabular-nums" style="color: var(--f-muted);">
            {s.done}/{s.total} {$t('topics')} · {s.fieldsDone}/{s.fields} {$t('parts_map_fields')}
          </p>
        </a>
      {/each}
    </div>
  </section>

  <!-- Overview: os 32 campos em laço contínuo (preservado) -->
  <section class="mt-12" aria-label={$locale === 'pt' ? 'Visão geral' : 'Overview'}>
    <h2 class="f-display font-bold text-xl sm:text-2xl">{$locale === 'pt' ? 'Visão geral' : 'Overview'}</h2>
    <div class="mt-3">
      <FieldMarquee />
    </div>
  </section>

  <!-- Breve história (mantida) -->
  <section class="mt-12 mb-14">
    <div class="f-card">
      <p class="mono text-[11px] uppercase tracking-[0.2em] mb-2" style="color: var(--f-muted);">{$t('brief_kicker')}</p>
      <div class="grid gap-2 text-sm leading-relaxed" style="color: var(--f-muted);">
        <p>{$t('brief_p1')}</p>
        <p>{$t('brief_p2')}</p>
        <p>{$t('brief_p3')}</p>
      </div>
      <a
        href={`/bloco/${firstId}`}
        class="inline-block mt-3 text-sm font-semibold underline underline-offset-4 hover:opacity-80"
        style="color: var(--f-accent);"
      >
        {$t('first_lesson')}
      </a>
    </div>
  </section>
</div>

{#if showStartModal}
  <div class="fixed inset-0 z-50 flex items-center justify-center p-4" role="dialog" aria-modal="true" aria-labelledby="start-modal-title" tabindex="-1" on:keydown={onModalKey}>
    <button type="button" aria-label={$t('start_modal_back')} class="absolute inset-0 bg-black/50 cursor-default" on:click={closeStartModal}></button>
    <div bind:this={modalEl} class="relative rounded-3xl shadow-xl p-6 sm:p-7 max-w-md border" style="background: var(--f-surface); border-color: var(--f-border);">
      <h2 id="start-modal-title" class="serif text-xl font-bold">{$t('start_modal_title')}</h2>
      <p class="text-sm mt-2 leading-relaxed" style="color: var(--f-muted);">{$t('start_modal_body')}</p>
      <div class="mt-4 grid gap-2.5 text-left">
        <div>
          <p class="font-semibold text-sm">{$t('how_1_t')}</p>
          <p class="text-[13px] leading-relaxed" style="color: var(--f-muted);">{$t('how_1_d')}</p>
        </div>
        <div>
          <p class="font-semibold text-sm">{$t('how_2_t')}</p>
          <p class="text-[13px] leading-relaxed" style="color: var(--f-muted);">{$t('how_2_d')}</p>
        </div>
        <div>
          <p class="font-semibold text-sm">{$t('how_3_t')}</p>
          <p class="text-[13px] leading-relaxed" style="color: var(--f-muted);">{$t('how_3_d')}</p>
        </div>
      </div>
      <div class="mt-5 flex flex-wrap gap-2 justify-center">
        <a
          href={startHref}
          class="inline-block rounded-full font-semibold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
          style="background: var(--f-accent); color: #ffffff;"
        >
          {$t('start_modal_go')}
        </a>
        <button
          type="button"
          on:click={closeStartModal}
          class="inline-block rounded-full font-semibold text-sm px-6 py-3 border hover:opacity-80 transition-opacity cursor-pointer"
          style="border-color: var(--f-border); color: var(--f-ink);"
        >
          {$t('start_modal_back')}
        </button>
      </div>
    </div>
  </div>
{/if}
