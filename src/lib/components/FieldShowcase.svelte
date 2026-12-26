<script lang="ts">
  import { onMount } from 'svelte';
  import { locale } from '$lib/i18n';
  import { FIELDS, fieldLabel, type FieldMeta } from '$lib/fields';

  export let onSelectField: (field: FieldMeta) => void = () => {};

  $: cards = FIELDS.map((field) => {
    const { num, title } = fieldLabel(field, $locale);
    return { field, num, title };
  });

  let trackEl: HTMLElement | null = null;

  onMount(() => {
    if (!trackEl) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const half = trackEl.scrollWidth / 2;
    if (half > 0) trackEl.style.setProperty('--marquee-duration', `${Math.round(half / 46)}s`);
  });
</script>

<!-- Fita horizontal contínua dos campos (estilo catálogo Netflix limpo, clicável para prévia). -->
<section class="mt-14 sm:mt-20" aria-label={$locale === 'pt' ? 'Catálogo dos campos' : 'Field catalogue'}>
  <div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 flex flex-wrap items-baseline justify-between gap-2">
    <p class="mono text-[11px] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">
      {$locale === 'pt' ? 'Todo o catálogo' : 'The full catalogue'}
    </p>
    <p class="text-[13px] text-stone-500 dark:text-stone-400">
      {$locale === 'pt' ? 'Passe o mouse para pausar · clique para espiar' : 'Hover to pause · click to preview'}
    </p>
  </div>

  <div class="mt-3 marquee" bind:this={trackEl}>
    <div class="marquee-track py-2">
      {#each [0, 1] as copy (copy)}
        {#each cards as c (copy + '-' + c.field.id)}
          <button
            type="button"
            tabindex={copy === 0 ? 0 : -1}
            aria-hidden={copy === 1 ? 'true' : undefined}
            on:click={() => onSelectField(c.field)}
            class="group relative mr-3.5 sm:mr-4 w-60 sm:w-64 shrink-0 overflow-hidden rounded-2xl border border-stone-200/80 bg-stone-900 text-left transition-transform duration-200 hover:-translate-y-0.5 hover:border-stone-400 dark:border-stone-800 dark:hover:border-stone-600"
          >
            <div class="relative aspect-[16/10] w-full overflow-hidden">
              <img
                src={c.field.cover.src}
                alt={copy === 0 ? c.field.cover.alt[$locale] : ''}
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.05]"
              />
              <div class="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/25 to-transparent"></div>
              <div class="absolute inset-x-3.5 bottom-3">
                <p class="mono text-[10px] uppercase tracking-[0.18em] text-amber-200/90 tabular-nums">
                  {$locale === 'pt' ? 'Campo' : 'Field'} {c.num}
                </p>
                <p class="serif mt-0.5 truncate text-[16px] font-bold leading-snug text-stone-50">
                  {c.title}
                </p>
              </div>
            </div>
          </button>
        {/each}
      {/each}
    </div>
  </div>
</section>
