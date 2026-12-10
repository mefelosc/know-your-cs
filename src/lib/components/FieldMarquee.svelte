<script lang="ts">
  import { onMount } from 'svelte';
  import { locale } from '$lib/i18n';
  import { FIELDS, fieldLabel } from '$lib/fields';
  import { getBlock } from '$lib/curriculum';
  import { dragscroll } from '$lib/dragscroll';
  import { partLabel } from '$lib/layers';
  import { coverFit } from '$lib/media';

  /**
   * Vitrine da home: os 20 campos em laço contínuo, da direita para a esquerda.
   * A capa de cada campo é a do seu primeiro bloco (as capas históricas do acervo);
   * o cartão mostra só número + nome.
   * NÃO é clicável de propósito (decisão do dono, 2026-09-10): é vitrine, não porta —
   * os campos continuam acessíveis pela Jornada. Pelo mesmo motivo o bloco inteiro é
   * decorativo para leitores de tela (aria-hidden) e quem pede menos movimento recebe
   * a fileira parada e rolável.
   * Duas cópias idênticas da fileira + translateX(-50%) = laço sem emenda.
   */

  interface CartaoCampo {
    id: string;
    num: string;
    title: string;
    src?: string;
    /** Parte 0–6 do campo (selo superior do cartão) e nome curto dela. */
    part: number;
    partName: string;
    /** Diagrama (B3): capa inteira em moldura neutra, nunca recortada na miniatura. */
    contain: boolean;
  }

  $: cartoes = FIELDS.map((f) => {
    const { num, title } = fieldLabel(f, $locale);
    const cover = getBlock($locale, f.blockIds[0])?.block.cover;
    return {
      id: f.id,
      num,
      title,
      src: cover?.src,
      part: f.part,
      partName: partLabel(f.part, $locale).split('· ')[1] ?? '',
      contain: coverFit(cover) === 'contain'
    } as CartaoCampo;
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

<div class="marquee" bind:this={track} use:dragscroll aria-hidden="true">
  <div class="marquee-track">
    {#each [0, 1] as copia}
      {#each cartoes as c (copia + c.id)}
        <div
          class="relative mr-3 sm:mr-4 w-60 sm:w-72 shrink-0 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 bg-[#faf6ee] dark:bg-stone-900/40 glass"
        >
          <div
            class="relative aspect-[16/9] overflow-hidden {c.contain
              ? 'bg-stone-100/80 dark:bg-stone-900/70 p-3'
              : 'bg-stone-200 dark:bg-stone-800'}"
          >
            {#if c.src}
              <img
                src={c.src}
                alt=""
                loading="lazy"
                class="h-full w-full {c.contain ? 'object-contain' : 'object-cover transition-transform duration-300'}"
              />
            {/if}
            {#if !c.contain}
              <div class="absolute inset-0 bg-gradient-to-t from-stone-950/70 via-transparent to-transparent"></div>
            {/if}
            <span class="mono absolute left-2.5 bottom-2 rounded-full bg-stone-950/55 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums backdrop-blur-sm">
              {$locale === 'pt' ? 'Campo' : 'Field'} {c.num}
            </span>
            <span class="mono absolute right-2.5 top-2 rounded-full bg-stone-950/55 px-2 py-0.5 text-[10px] uppercase tracking-[0.15em] text-stone-100 tabular-nums backdrop-blur-sm" title={c.partName}>
              {$locale === 'pt' ? 'Parte' : 'Part'} {c.part}
            </span>
          </div>
          <div class="p-3">
            <p class="font-bold text-sm leading-snug truncate">{c.title}</p>
            {#if c.partName}
              <p class="mono mt-0.5 truncate text-[10px] uppercase tracking-[0.14em] text-stone-500 dark:text-stone-400">{c.partName}</p>
            {/if}
          </div>
        </div>
      {/each}
    {/each}
  </div>
</div>
