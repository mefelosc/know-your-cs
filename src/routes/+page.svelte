<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock } from '$lib/curriculum';
  import { FIELDS, fieldOrder, fieldLabel, isBlockOpen, blockField, isFieldDone } from '$lib/fields';
  import { partLabel } from '$lib/layers';
  import ScrollyHome from '$lib/components/ScrollyHome.svelte';
  import { gamification, levelForXp, todayLocal } from '$lib/gamification';
  import { review, dueBlocks } from '$lib/review';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = allIds.find((id) => !isBlockDone($progress, id, counts[id] ?? 0));
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: nextPos = nextId ? blockField(nextId) : null;
  $: nextField = nextPos?.field;
  $: nextOpen = nextId ? isBlockOpen($progress, counts, nextId) : false;
  $: startHref =
    doneCount === 0 ? '/bloco/por-que-computar' : nextId && nextOpen ? `/bloco/${nextId}` : '/campos';
  $: nextMeta =
    nextField && nextPos
      ? `${partLabel(nextField.part, $locale)} · ${$locale === 'pt' ? 'Campo' : 'Field'} ${fieldLabel(nextField, $locale).num} — ${fieldLabel(nextField, $locale).title} · ${nextPos.blockIdx + 1}/${nextField.blockIds.length}`
      : '';
  $: nextCover = nextBlock?.cover?.src ?? (nextId ? `/covers/blocks/${nextId}.webp` : '');

  $: lvl = levelForXp($gamification.xp);
  $: lvlName = $locale === 'pt' ? lvl.pt : lvl.en;
  $: dueIds = dueBlocks($review, todayLocal());
  $: dueCount = dueIds.length;
  $: dueTitle = dueIds[0] ? getBlock($locale, dueIds[0])?.block.title ?? dueIds[0] : '';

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
    const entry = getBlock($locale, mid);
    const b = entry?.block;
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

  $: partStats = [0, 1, 2, 3, 4, 5, 6].map((p) => {
    const fields = FIELDS.filter((f) => f.part === p);
    const ids = fields.flatMap((f) => f.blockIds);
    const done = ids.filter((bid) => isBlockDone($progress, bid, counts[bid] ?? 0)).length;
    const fieldsDone = fields.filter((f) => isFieldDone($progress, counts, f.id)).length;
    return {
      p,
      name: partLabel(p, $locale).split('· ')[1] ?? partLabel(p, $locale),
      fields: fields.length,
      fieldsDone,
      total: ids.length,
      done,
      pct: ids.length ? Math.round((done / ids.length) * 100) : 0
    };
  });
</script>

<svelte:head>
  <title>Know Your CS · Atlas da Computação</title>
</svelte:head>

<ScrollyHome
  ctaHref={startHref}
  ctaLabel={doneCount > 0 && nextBlock && nextOpen ? `${$t('continue_cta')} · ${nextBlock.title}` : undefined}
  totalFields={FIELDS.length}
  totalBlocks={allIds.length}
/>

<!-- Mesa de Estudo: próximo bloco (esquerda) + progresso e revisão (direita) -->
<section class="mx-auto max-w-[1080px] px-6 pt-14 sm:pt-20" aria-label={$locale === 'pt' ? 'Mesa de estudo' : 'Study desk'}>
  <div class="grid gap-10 md:grid-cols-2 md:gap-12">
    <div class="min-w-0">
      <p class="f-eyebrow">{doneCount > 0 ? $t('continue_where') : $t('next_step')}</p>
      {#if nextBlock && nextMeta}
        {#if nextCover}
          <img src={nextCover} alt="" loading="lazy" class="block w-full aspect-[16/9] object-cover rounded-[20px] border" style="border-color: var(--f-border);" />
        {/if}
        <h2 class="f-display text-2xl sm:text-3xl font-bold leading-tight mt-5">{nextBlock.title}</h2>
        <p class="mt-2 text-sm" style="color: var(--f-muted);">{nextMeta}</p>
        <div class="mt-5">
          {#if nextId && nextOpen}
            <a href={startHref} class="f-btn f-btn-primary">
              {doneCount > 0 ? $t('continue_cta') : $locale === 'pt' ? 'Começar' : 'Start'} →
            </a>
          {:else}
            <a href="/campos" class="f-btn f-btn-primary">{$t('see_plan')} →</a>
          {/if}
        </div>
      {:else}
        <h2 class="f-display text-2xl sm:text-3xl font-bold leading-tight mt-1">{$t('journey_complete')}</h2>
        <div class="mt-5">
          <a href="/campos" class="f-btn f-btn-primary">{$t('see_plan')} →</a>
        </div>
      {/if}
      <p class="mt-4 text-[12px] leading-relaxed" style="color: var(--f-muted);">{$t('parallel_note')}</p>
    </div>

    <div class="min-w-0">
      <p class="f-eyebrow">{$locale === 'pt' ? 'Progresso' : 'Progress'}</p>
      <dl class="mt-1">
        <div class="flex items-baseline justify-between gap-4 py-3 border-b" style="border-color: var(--f-border);">
          <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_done_of')}</dt>
          <dd class="mono text-[15px] font-semibold tabular-nums m-0">{doneCount}/{allIds.length} {$t('topics')}</dd>
        </div>
        <div class="flex items-baseline justify-between gap-4 py-3 border-b" style="border-color: var(--f-border);">
          <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_xp')}</dt>
          <dd class="mono text-[15px] font-semibold tabular-nums m-0">{$gamification.xp}</dd>
        </div>
        <div class="flex items-baseline justify-between gap-4 py-3 border-b" style="border-color: var(--f-border);">
          <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_level')}</dt>
          <dd class="mono text-[15px] font-semibold tabular-nums m-0">{lvl.level} · {lvlName}</dd>
        </div>
        <div class="flex items-baseline justify-between gap-4 py-3 border-b" style="border-color: var(--f-border);">
          <dt class="text-[13.5px]" style="color: var(--f-muted);">{$t('header_streak')}</dt>
          <dd class="mono text-[15px] font-semibold tabular-nums m-0">{$gamification.streak}</dd>
        </div>
        <div class="flex items-baseline justify-between gap-4 py-3">
          <dt class="text-[13.5px]" style="color: var(--f-muted);">{$locale === 'pt' ? 'Revisão pendente' : 'Review due'}</dt>
          <dd class="mono text-[15px] font-semibold tabular-nums m-0">{dueCount}</dd>
        </div>
      </dl>
      {#if dueCount > 0 && dueIds[0]}
        <div class="mt-4">
          <a href={`/bloco/${dueIds[0]}`} class="f-btn f-btn-secondary">{$locale === 'pt' ? 'Revisar agora' : 'Review now'} →</a>
          {#if dueTitle}
            <p class="mt-2.5 text-[12px]" style="color: var(--f-muted);">{dueTitle}</p>
          {/if}
        </div>
      {:else}
        <p class="mt-4 text-[13px] leading-relaxed" style="color: var(--f-muted);">
          {$locale === 'pt'
            ? 'Nenhuma revisão vencida hoje. Conclua um bloco e ele volta aqui em três dias.'
            : 'No review due today. Finish a block and it comes back here in three days.'}
        </p>
      {/if}
    </div>
  </div>
</section>

<!-- Os 3 Pilotos Interativos: faixa escura contrastada -->
<section class="mt-20 sm:mt-24 py-16 sm:py-20" style="background: var(--f-dark-band); color: var(--f-dark-band-ink);" aria-label={$locale === 'pt' ? 'Blocos-modelo ao vivo' : 'Live model blocks'}>
  <div class="mx-auto max-w-[1080px] px-6">
    <p class="f-eyebrow" style="color: var(--f-dark-band-muted);">{$locale === 'pt' ? 'Pilotos interativos' : 'Interactive pilots'}</p>
    <h2 class="f-display text-3xl sm:text-[2.75rem] font-bold leading-[1.12] max-w-2xl">
      {$locale === 'pt' ? 'Três blocos para ver o atlas funcionando.' : 'Three blocks to see the atlas working.'}
    </h2>
    <div class="mt-12 grid gap-8 lg:grid-cols-3">
      {#each modelBlocks as mb (mb.id)}
        <article class="flex flex-col min-w-0">
          <a href={`/bloco/${mb.id}`} class="block hover:no-underline" aria-label={mb.title}>
            <img src={mb.cover} alt="" loading="lazy" class="block w-full aspect-[16/9] object-cover rounded-[20px]" />
          </a>
          <p class="mono text-[11px] font-semibold uppercase tracking-[0.12em] mt-5 mb-0" style="color: var(--f-dark-band-muted);">{mb.fieldLabel}</p>
          <h3 class="f-display text-xl font-bold leading-snug mt-2 mb-0">{mb.title}</h3>
          <p class="text-sm leading-relaxed mt-2 mb-0" style="color: var(--f-dark-band-muted);">{mb.line}</p>
          <div class="mt-4">
            <a href={`/bloco/${mb.id}`} class="text-sm font-semibold underline underline-offset-4" style="color: var(--f-dark-band-ink);">
              {$locale === 'pt' ? 'Ver o bloco ao vivo →' : 'See the live block →'}
            </a>
          </div>
        </article>
      {/each}
    </div>
    <p class="mono tabular-nums text-[13.5px] mt-12 pt-6 border-t flex flex-wrap gap-x-7 gap-y-2" style="border-color: var(--f-dark-band-border); color: var(--f-dark-band-muted);">
      <span><strong style="color: var(--f-dark-band-ink);">{FIELDS.length}</strong> {$locale === 'pt' ? 'campos' : 'fields'}</span>
      <span><strong style="color: var(--f-dark-band-ink);">{allIds.length}</strong> {$t('topics')}</span>
      <span><strong style="color: var(--f-dark-band-ink);">{allIds.length * 10}</strong> {$t('questions')}</span>
      <span><strong style="color: var(--f-dark-band-ink);">{doneCount}/{allIds.length}</strong> {$t('header_done_of')}</span>
    </p>
  </div>
</section>

<!-- Índice editorial das 7 Partes -->
<section class="mx-auto max-w-[1080px] px-6 py-16 sm:py-20" aria-label={$t('parts_map_title')}>
  <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
    <h2 class="f-display font-bold text-2xl sm:text-3xl">{$t('parts_map_title')}</h2>
    <p class="mono text-[11px] tabular-nums" style="color: var(--f-muted);">00 → 06</p>
  </div>
  <p class="mt-2 text-[13.5px]" style="color: var(--f-muted);">{$t('parts_map_hint')}</p>

  <div class="mt-8 border-t" style="border-color: var(--f-border);">
    {#each partStats as s (s.p)}
      <a
        href="/campos#part-{s.p}"
        class="group grid grid-cols-[auto_minmax(0,1fr)_auto] items-baseline gap-x-4 sm:gap-x-8 py-5 border-b hover:no-underline"
        style="border-color: var(--f-border);"
        aria-label={`${partLabel(s.p, $locale)} · ${s.done}/${s.total} ${$t('topics')} · ${s.fieldsDone}/${s.fields} ${$t('parts_map_fields')}`}
      >
        <span class="f-display text-3xl sm:text-5xl font-bold leading-none tabular-nums" style="color: var(--f-accent);">{String(s.p).padStart(2, '0')}</span>
        <span class="min-w-0">
          <span class="block text-[16px] sm:text-lg font-semibold leading-snug group-hover:underline underline-offset-4">{s.name}</span>
          <span class="mono block mt-1 text-[11px] tabular-nums" style="color: var(--f-muted);">
            {s.done}/{s.total} {$t('topics')} · {s.fieldsDone}/{s.fields} {$t('parts_map_fields')} · {s.pct}%
          </span>
        </span>
        <span class="mono text-[13px] font-semibold" style="color: var(--f-accent);" aria-hidden="true">→</span>
      </a>
    {/each}
  </div>
</section>
