<script lang="ts">
  import { onDestroy, tick } from 'svelte';
  import { browser } from '$app/environment';
  import { locale, t } from '$lib/i18n';
  import { fieldLabel, unlockDependencies, FIELDS, type FieldMeta } from '$lib/fields';
  import { getFieldBridge } from '$lib/fieldBridges';
  import { getBlock, resourceCounts } from '$lib/curriculum';
  import { partLabel } from '$lib/layers';
  import { progress, isBlockDone } from '$lib/progress';
  import { fieldLock, isOnDemandField, nextOpenBlock } from '$lib/unlock';
  import { devBypass } from '$lib/devMode';
  import { freeNav } from '$lib/freeNav';
  import { portal } from '$lib/portal';
  import { lockBodyScroll, unlockBodyScroll } from '$lib/lightbox';

  export let field: FieldMeta | null = null;
  export let onClose: () => void = () => {};

  let modalEl: HTMLElement | null = null;

  $: counts = resourceCounts($locale);
  $: unlockedAll = $freeNav || $devBypass;
  $: nextId = nextOpenBlock($progress, counts, unlockedAll);
  $: lbl = field ? fieldLabel(field, $locale) : { num: '', title: '' };
  $: partText = field ? partLabel(field.part, $locale) : '';
  $: lock = field ? fieldLock($progress, counts, field.id, unlockedAll) : { open: true, missing: [] };
  $: onDemand = field ? isOnDemandField(field.id) : false;
  $: deps = field ? unlockDependencies(field.id) : [];
  $: bridge = field ? getFieldBridge(field.id, $locale) : null;
  $: feedsNames = bridge
    ? bridge.appliesTo
        .slice(0, 3)
        .map((a) => FIELDS.find((f) => f.id === a.fieldId))
        .filter((f): f is FieldMeta => !!f)
        .map((f) => fieldLabel(f, $locale).title)
    : [];
  $: blocks = field
    ? field.blockIds.map((bid, i) => ({
        id: bid,
        idx: i + 1,
        title: getBlock($locale, bid)?.block.title ?? bid,
        done: isBlockDone($progress, bid, counts[bid] ?? 0)
      }))
    : [];

  $: if (field && browser) {
    void tick().then(() => modalEl?.querySelector<HTMLElement>('button, a')?.focus());
  }

  let scrollLocked = false;
  $: if (browser) {
    if (field && !scrollLocked) {
      scrollLocked = true;
      lockBodyScroll();
    } else if (!field && scrollLocked) {
      scrollLocked = false;
      unlockBodyScroll();
    }
  }
  onDestroy(() => {
    if (browser && scrollLocked) {
      scrollLocked = false;
      unlockBodyScroll();
    }
  });

  function onModalKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      onClose();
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
</script>

{#if field}
  <div
    use:portal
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
      on:click={onClose}
      class="absolute inset-0 bg-stone-950/70 backdrop-blur-sm cursor-default"
    ></button>

    <div
      bind:this={modalEl}
      class="animate-pop-in relative z-10 flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden rounded-3xl border border-stone-200 bg-[#faf6ee] shadow-2xl dark:border-stone-700 dark:bg-stone-900"
    >
      <div class="relative aspect-[21/9] w-full shrink-0 overflow-hidden bg-stone-900">
        <img
          src={field.cover.src}
          alt={field.cover.alt[$locale]}
          class="h-full w-full object-cover"
        />
        <div class="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/40 to-stone-950/20"></div>
        <button
          type="button"
          on:click={onClose}
          aria-label={$locale === 'pt' ? 'Fechar' : 'Close'}
          class="absolute right-3.5 top-3.5 grid h-9 w-9 place-items-center rounded-full bg-stone-950/70 text-sm font-bold text-stone-100 backdrop-blur-sm transition-colors hover:bg-stone-950"
        >✕</button>
        <div class="absolute inset-x-5 bottom-4 sm:inset-x-6">
          <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-amber-200 tabular-nums">
            {partText} · {$locale === 'pt' ? 'Campo' : 'Field'} {lbl.num}
          </p>
          <h3 id="field-preview-title" class="serif mt-1 text-3xl sm:text-4xl leading-[1.02] text-stone-50">
            {lbl.title}
          </h3>
        </div>
      </div>

      <div class="overflow-y-auto px-5 py-5 sm:px-6">
        <p class="text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-200">
          {field[$locale].tagline}
        </p>
        <p class="mono mt-2 text-[0.71875rem] text-amber-800 dark:text-amber-200">
          {field[$locale].milestone}
        </p>

        {#if deps.length || feedsNames.length}
          <p class="mt-2 text-[0.78125rem] leading-snug text-stone-600 dark:text-stone-400">
            {#if deps.length}
              <span class="font-semibold text-stone-800 dark:text-stone-200">{$locale === 'pt' ? 'Base:' : 'Base:'}</span>
              {deps.map((d) => fieldLabel(d, $locale).title).join(', ')}
            {/if}
            {#if deps.length && feedsNames.length} · {/if}
            {#if feedsNames.length}
              <span class="font-semibold text-stone-800 dark:text-stone-200">{$locale === 'pt' ? 'Alimenta:' : 'Feeds:'}</span>
              {feedsNames.join(', ')}
            {/if}
          </p>
        {/if}

        <p class="mt-3 rounded-xl border border-stone-200 bg-stone-100/70 px-3.5 py-2 text-[0.78125rem] text-stone-600 dark:border-stone-800 dark:bg-stone-950/60 dark:text-stone-400">
          {#if onDemand}
            {$locale === 'pt'
              ? 'Prateleira sob demanda: todos os blocos de Matemática ficam abertos para consulta a qualquer momento.'
              : 'On-demand shelf: every Mathematics block stays open for reference at any time.'}
          {:else if lock.open}
            {$locale === 'pt'
              ? 'Este campo já está aberto para você estudar agora.'
              : 'This field is already open for you to study now.'}
          {:else if deps.length}
            🔒 {$locale === 'pt' ? 'Abre na sequência após concluir:' : 'Unlocks in sequence after completing:'}
            <span class="font-semibold text-stone-800 dark:text-stone-200">
              {deps.map((d) => fieldLabel(d, $locale).title).join(' + ')}
            </span>.
          {/if}
        </p>

        <div class="mt-5">
          <p class="mono text-[0.65625rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">
            {$locale === 'pt' ? 'O que você vai dominar aqui' : 'What you will master here'}
          </p>
          <ol class="mt-2.5 grid gap-1.5 sm:grid-cols-2">
            {#each blocks as b (b.id)}
              <li class="flex items-baseline gap-2 rounded-lg border border-stone-200/80 bg-white/60 px-3 py-2 text-[0.8125rem] dark:border-stone-800 dark:bg-stone-950/50">
                <span class="mono shrink-0 text-[0.65625rem] tabular-nums {b.done ? 'font-bold text-stone-900 dark:text-stone-100' : 'text-stone-400 dark:text-stone-500'}">
                  {b.done ? '✓' : String(b.idx).padStart(2, '0')}
                </span>
                <span class="min-w-0 truncate font-medium text-stone-800 dark:text-stone-200">{b.title}</span>
              </li>
            {/each}
          </ol>
        </div>
      </div>

      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-stone-200 bg-stone-50/90 px-5 py-3.5 dark:border-stone-800 dark:bg-stone-950/80 sm:px-6">
        {#if lock.open}
          <a
            href={`/campo/${field.id}`}
            on:click={onClose}
            class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
          >
            {$locale === 'pt' ? 'Abrir este campo →' : 'Open this field →'}
          </a>
        {:else if nextId}
          <a
            href={`/bloco/${nextId}`}
            on:click={onClose}
            class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-bold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
          >
            {$locale === 'pt' ? 'Ir para o meu próximo passo →' : 'Go to my next step →'}
          </a>
        {/if}
        <a
          href={`/campos#part-${field.part}`}
          on:click={onClose}
          class="text-[0.8125rem] font-semibold underline underline-offset-4 text-stone-600 hover:text-stone-950 dark:text-stone-400 dark:hover:text-white"
        >
          {$locale === 'pt' ? 'Ver na Jornada' : 'See in the Journey'}
        </a>
      </div>
    </div>
  </div>
{/if}
