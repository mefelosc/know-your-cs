<script lang="ts">
  import { onMount } from 'svelte';
  import { locale } from '$lib/i18n';
  import { FIELDS, fieldLabel } from '$lib/fields';
  import { getBlock } from '$lib/curriculum';
  import { dragscroll } from '$lib/dragscroll';

  /**
   * Vitrine da home: os 17 campos em laço contínuo, da direita para a esquerda.
   * A capa de cada campo é a do seu primeiro bloco (as capas históricas do acervo);
   * o cartão mostra só número + nome, como pedido.
   * Duas cópias idênticas da fileira + translateX(-50%) = laço sem emenda.
   */

  interface CartaoCampo {
    id: string;
    num: string;
    title: string;
    src?: string;
  }

  $: cartoes = FIELDS.map((f) => {
    const { num, title } = fieldLabel(f, $locale);
    return { id: f.id, num, title, src: getBlock($locale, f.blockIds[0])?.block.cover?.src } as CartaoCampo;
  });

  let track: HTMLElement | null = null;

  // Velocidade constante (~52 px/s) em vez de duração fixa: com 240px no celular
  // e 288px no desktop a fileira tem larguras diferentes, e duração fixa deixaria
  // o laço visivelmente mais lento numa tela do que na outra.
  onMount(() => {
    if (!track) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const meia = track.scrollWidth / 2;
    if (meia > 0) track.style.setProperty('--marquee-duration', `${Math.round(meia / 52)}s`);
  });
</script>

<div
  class="marquee"
  bind:this={track}
  use:dragscroll
  role="group"
  aria-label={$locale === 'pt' ? 'Visão geral dos 17 campos' : 'Overview of the 17 fields'}
>
  <div class="marquee-track">
    {#each [0, 1] as copia}
      {#each cartoes as c (copia + c.id)}
        <a
          href={`/campo/${c.id}`}
          tabindex={copia === 1 ? -1 : 0}
          aria-hidden={copia === 1 ? 'true' : undefined}
          class="group relative mr-3 sm:mr-4 w-60 sm:w-72 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass transition-transform duration-200 hover:-translate-y-1 hover:scale-[1.02] hover:shadow-xl"
        >
          <div class="relative aspect-video overflow-hidden bg-stone-200 dark:bg-stone-800">
            {#if c.src}
              <img
                src={c.src}
                alt=""
                loading="lazy"
                class="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
            {/if}
            <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
            <span class="mono absolute left-2.5 bottom-2 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums">
              {$locale === 'pt' ? 'Campo' : 'Field'} {c.num}
            </span>
          </div>
          <div class="p-3">
            <p class="font-bold text-sm leading-snug truncate">{c.title}</p>
          </div>
        </a>
      {/each}
    {/each}
  </div>
</div>
