<script lang="ts">
  import { onMount, onDestroy, tick } from 'svelte';
  import { browser } from '$app/environment';
  import { locale, t } from '$lib/i18n';
  import { FIELDS, fieldLabel, unlockDependencies, type FieldMeta } from '$lib/fields';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { partLabel } from '$lib/layers';
  import { progress, isBlockDone } from '$lib/progress';
  import { fieldLock, isOnDemandField, nextOpenBlock } from '$lib/unlock';

  /**
   * Vitrine horizontal dos 32 campos (fita infinita estilo catálogo + modal de prévia).
   * - Usa as capas locais de cada campo (`/covers/fields/*.webp`).
   * - Pausa no hover e no foco de teclado; respeita `prefers-reduced-motion`.
   * - Clicar em qualquer cartão abre um modal de prévia (estilo Netflix editorial)
   *   mostrando o que se aprende naquele campo, a lista de blocos e o caminho certo.
   */

  $: counts = resourceCounts($locale);
  $: nextId = nextOpenBlock($progress, counts);

  $: cards = FIELDS.map((field) => {
    const { num, title } = fieldLabel(field, $locale);
    const partName = partLabel(field.part, $locale).split('· ')[1] ?? '';
    return {
      field,
      num,
      title,
      partName,
      blockCount: field.blockIds.length
    };
  });

  let trackEl: HTMLElement | null = null;
  let selectedField: FieldMeta | null = null;
  let modalEl: HTMLElement | null = null;
  let lastTrigger: HTMLElement | null = null;

  $: selectedLabel = selectedField ? fieldLabel(selectedField, $locale) : { num: '', title: '' };
  $: selectedPart = selectedField ? partLabel(selectedField.part, $locale) : '';
  $: selectedLock = selectedField ? fieldLock($progress, counts, selectedField.id) : { open: true, missing: [] };
  $: selectedOnDemand = selectedField ? isOnDemandField(selectedField.id) : false;
  $: selectedDeps = selectedField ? unlockDependencies(selectedField.id) : [];
  $: selectedBlocks = selectedField
    ? selectedField.blockIds.map((bid, i) => ({
        id: bid,
        idx: i + 1,
        title: getBlock($locale, bid)?.block.title ?? bid,
        done: isBlockDone($progress, bid, counts[bid] ?? 0)
      }))
    : [];

  async function openPreview(field: FieldMeta, e: MouseEvent) {
    lastTrigger = e.currentTarget as HTMLElement;
    selectedField = field;
    await tick();
    modalEl?.querySelector<HTMLElement>('button, a')?.focus();
  }

  async function closePreview() {
    if (!selectedField) return;
    selectedField = null;
    await tick();
    lastTrigger?.focus();
  }

  function onModalKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      void closePreview();
      return;
    }
    if (e.key !== 'Tab' || !modalEl) return;
    const focusables = Array.from(
      modalEl.querySelectorAll<HTMLElement>('a[href], button:not([disabled])')
    );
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

  $: if (browser) document.body.style.overflow = selectedField ? 'hidden' : '';

  onMount(() => {
    if (!trackEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const half = trackEl.scrollWidth / 2;
    // ~48 px/s: ritmo calmo, fácil de ler sem cansar.
    if (half > 0) trackEl.style.setProperty('--marquee-duration', `${Math.round(half / 48)}s`);
  });

  onDestroy(() => {
    if (browser) document.body.style.overflow = '';
  });
</script>

<section class="mt-14 sm:mt-20" aria-label={$locale === 'pt' ? 'Vitrine dos 32 campos' : 'Showcase of all 32 fields'}>
  <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 flex flex-wrap items-end justify-between gap-3">
    <div>
      <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
        {$locale === 'pt' ? 'Por dentro do atlas' : 'Inside the atlas'}
      </p>
      <h2 class="serif mt-1 text-2xl sm:text-3xl font-bold leading-tight">
        {$locale === 'pt' ? 'Os 32 campos, do silício à fronteira.' : 'All 32 fields, from silicon to the frontier.'}
      </h2>
    </div>
    <p class="text-[13px] text-stone-600 dark:text-stone-400">
      {$locale === 'pt' ? 'Clique em qualquer campo para ver o que tem dentro.' : 'Click any field to preview what is inside.'}
    </p>
  </div>

  <div class="mt-5 marquee" bind:this={trackEl}>
    <div class="marquee-track py-2">
      {#each [0, 1] as copy (copy)}
        {#each cards as c (copy + '-' + c.field.id)}
          <button
            type="button"
            tabindex={copy === 0 ? 0 : -1}
            aria-hidden={copy === 1 ? 'true' : undefined}
            on:click={(e) => openPreview(c.field, e)}
            class="group relative mr-3.5 sm:mr-4 flex w-64 sm:w-72 shrink-0 flex-col overflow-hidden rounded-2xl border border-stone-200 bg-[#faf6ee] text-left shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-stone-400 hover:shadow-md dark:border-stone-800 dark:bg-stone-900/75 dark:hover:border-stone-600"
          >
            <div class="relative aspect-[16/9] w-full overflow-hidden bg-stone-200 dark:bg-stone-800">
              <img
                src={c.field.cover.src}
                alt={copy === 0 ? c.field.cover.alt[$locale] : ''}
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-stone-950/85 via-stone-950/20 to-stone-950/15"></div>
              <span class="mono absolute left-2.5 top-2.5 rounded-full bg-stone-950/65 px-2 py-0.5 text-[10px] uppercase tracking-[0.14em] text-stone-100 tabular-nums backdrop-blur-sm">
                {$locale === 'pt' ? 'Parte' : 'Part'} {c.field.part}
              </span>
              <span class="mono absolute right-2.5 top-2.5 rounded-full bg-stone-950/65 px-2 py-0.5 text-[10px] tabular-nums text-stone-200 backdrop-blur-sm">
                {c.blockCount} {$t('topics')}
              </span>
              <div class="absolute inset-x-3 bottom-2.5">
                <p class="mono text-[10px] uppercase tracking-[0.18em] text-amber-200 tabular-nums">
                  {$locale === 'pt' ? 'Campo' : 'Field'} {c.num}
                </p>
                <p class="serif mt-0.5 truncate text-[17px] font-bold leading-snug text-stone-50">
                  {c.title}
                </p>
              </div>
            </div>
            <div class="flex flex-1 flex-col justify-between p-3.5">
              <p class="line-clamp-2 text-[12.5px] leading-snug text-stone-600 dark:text-stone-300">
                {c.field[$locale].tagline}
              </p>
              <p class="mono mt-2.5 flex items-center justify-between text-[10.5px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">
                <span class="truncate">{c.partName}</span>
                <span class="shrink-0 font-semibold text-amber-700 transition-transform group-hover:translate-x-0.5 dark:text-amber-200">
                  {$locale === 'pt' ? 'Espiar →' : 'Preview →'}
                </span>
              </p>
            </div>
          </button>
        {/each}
      {/each}
    </div>
  </div>
</section>

<!-- MODAL DE PRÉVIA DO CAMPO (estilo catálogo Netflix, editorial e leve) -->
{#if selectedField}
  <div
    class="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-5"
    role="dialog"
    aria-modal="true"
    tabindex="-1"
    aria-labelledby="field-preview-title"
    on:keydown={onModalKey}
  >
    <button
      type="button"
      aria-label={$locale === 'pt' ? 'Fechar prévia' : 'Close preview'}
      on:click={closePreview}
      class="absolute inset-0 bg-stone-950/70 backdrop-blur-sm cursor-default"
    ></button>

    <div
      bind:this={modalEl}
      class="animate-pop-in relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-stone-200 bg-[#faf6ee] shadow-2xl dark:border-stone-700 dark:bg-stone-900"
    >
      <!-- Capa + título -->
      <div class="relative aspect-[21/9] w-full shrink-0 overflow-hidden bg-stone-900">
        <img
          src={selectedField.cover.src}
          alt={selectedField.cover.alt[$locale]}
          class="h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/40 to-stone-950/25"></div>
        <button
          type="button"
          on:click={closePreview}
          aria-label={$locale === 'pt' ? 'Fechar' : 'Close'}
          class="absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full bg-stone-950/70 text-sm font-bold text-stone-100 backdrop-blur-sm transition-colors hover:bg-stone-950"
        >✕</button>
        <div class="absolute inset-x-5 bottom-4 sm:inset-x-6">
          <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-amber-200 tabular-nums">
            {selectedPart} · {$locale === 'pt' ? 'Campo' : 'Field'} {selectedLabel.num} · {selectedField.blockIds.length} {$t('topics')}
          </p>
          <h3 id="field-preview-title" class="serif mt-1 text-2xl sm:text-3xl font-bold leading-tight text-stone-50">
            {selectedLabel.title}
          </h3>
        </div>
      </div>

      <!-- Conteúdo rolável do modal -->
      <div class="overflow-y-auto px-5 py-5 sm:px-6">
        <p class="text-[15px] leading-relaxed text-stone-700 dark:text-stone-200">
          {selectedField[$locale].tagline}
        </p>
        <p class="mono mt-2 text-[11.5px] text-amber-800 dark:text-amber-200">
          {selectedField[$locale].milestone}
        </p>

        <!-- Regra de acesso honesta -->
        <p class="mt-3 rounded-xl border border-stone-200 bg-stone-100/70 px-3.5 py-2 text-[12.5px] text-stone-600 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-400">
          {#if selectedOnDemand}
            {$locale === 'pt'
              ? 'Prateleira sob demanda: todos os 17 blocos de Matemática ficam abertos para consulta a qualquer momento.'
              : 'On-demand shelf: all 17 Mathematics blocks stay open for reference at any time.'}
          {:else if selectedLock.open}
            {$locale === 'pt'
              ? 'Este campo já está aberto para você estudar agora.'
              : 'This field is already open for you to study now.'}
          {:else if selectedDeps.length}
            🔒 {$locale === 'pt' ? 'Abre na sequência após concluir:' : 'Unlocks in sequence after completing:'}
            <span class="font-semibold text-stone-800 dark:text-stone-200">
              {selectedDeps.map((d) => fieldLabel(d, $locale).title).join(' + ')}
            </span>.
          {/if}
        </p>

        <!-- Blocos que existem neste campo -->
        <div class="mt-5">
          <p class="mono text-[10.5px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            {$locale === 'pt' ? 'O que você vai dominar aqui' : 'What you will master here'}
          </p>
          <ol class="mt-2.5 grid gap-1.5 sm:grid-cols-2">
            {#each selectedBlocks as b (b.id)}
              <li class="flex items-baseline gap-2 rounded-lg border border-stone-200/80 bg-white/60 px-3 py-2 text-[13px] dark:border-stone-800 dark:bg-stone-950/50">
                <span class="mono shrink-0 text-[10.5px] tabular-nums {b.done ? 'font-bold text-stone-900 dark:text-stone-100' : 'text-stone-400 dark:text-stone-500'}">
                  {b.done ? '✓' : String(b.idx).padStart(2, '0')}
                </span>
                <span class="min-w-0 truncate font-medium text-stone-800 dark:text-stone-200">{b.title}</span>
              </li>
            {/each}
          </ol>
        </div>
      </div>

      <!-- Rodapé do modal -->
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-stone-50/90 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-950/80 sm:px-6">
        {#if selectedLock.open}
          <a
            href={`/campo/${selectedField.id}`}
            on:click={() => (selectedField = null)}
            class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
          >
            {$locale === 'pt' ? 'Abrir este campo →' : 'Open this field →'}
          </a>
        {:else if nextId}
          <a
            href={`/bloco/${nextId}`}
            on:click={() => (selectedField = null)}
            class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
          >
            {$locale === 'pt' ? 'Ir para o meu próximo passo →' : 'Go to my next step →'}
          </a>
        {/if}
        <a
          href={`/campos#part-${selectedField.part}`}
          on:click={() => (selectedField = null)}
          class="text-[13px] font-semibold underline underline-offset-4 text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
        >
          {$locale === 'pt' ? 'Ver na Jornada' : 'See in the Journey'}
        </a>
      </div>
    </div>
  </div>
{/if}
