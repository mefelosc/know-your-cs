<script lang="ts">
  import { LAYERS } from '$lib/layers';
  import type { Locale } from '$lib/i18n';

  export let locale: Locale = 'pt';

  // Corte vertical da máquina: do andar mais alto (7 · IA) ao piso físico (0 · Silício).
  const stack = [...LAYERS].reverse();
  let activeLayer = 7;

  const layerSamples: Record<number, { pt: string; en: string }> = {
    7: { pt: 'Transformers · CUDA · Ray tracing · Qubits', en: 'Transformers · CUDA · Ray tracing · Qubits' },
    6: { pt: 'Web · Arquitetura · Distribuídos · Cloud', en: 'Web · Architecture · Distributed · Cloud' },
    5: { pt: 'TCP/IP · DNS · HTTP · B-trees · ACID · TLS', en: 'TCP/IP · DNS · HTTP · B-trees · ACID · TLS' },
    4: { pt: 'Processos · Memória virtual · Compiladores · Git', en: 'Processes · Virtual memory · Compilers · Git' },
    3: { pt: 'RISC-V · Montador · C · Ponteiros · Shell', en: 'RISC-V · Assembler · C · Pointers · Shell' },
    2: { pt: 'ULA · Registradores · Pipeline · Cache · CPU', en: 'ALU · Registers · Pipeline · Cache · CPU' },
    1: { pt: 'Boole · Portas NAND · Somadores · Flip-flops', en: 'Boole · NAND gates · Adders · Flip-flops' },
    0: { pt: 'Semicondutores · Relés · Transistores · CMOS', en: 'Semiconductors · Relays · Transistors · CMOS' }
  };

  $: activeMeta = LAYERS.find((l) => l.layer === activeLayer) ?? LAYERS[7];
  $: activeSample = layerSamples[activeLayer]?.[locale] ?? '';
</script>

<!-- Peça gráfica leve em HTML/SVG: corte arquitetural das 8 camadas do atlas.
     Zero foto pesada, zero animação em loop, nítida em tema claro e escuro. -->
<div
  class="relative overflow-hidden rounded-3xl border border-stone-200/90 bg-[#f4ede0]/85 p-5 sm:p-6 dark:border-stone-800 dark:bg-stone-900/75"
  aria-label={locale === 'pt' ? 'As 8 camadas do atlas, do silício à IA' : 'The 8 layers of the atlas, from silicon to AI'}
>
  <!-- Malha arquitetural sutil em SVG puro -->
  <svg
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 h-full w-full opacity-[0.35] dark:opacity-[0.18]"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="kyc-atlas-grid" width="24" height="24" patternUnits="userSpaceOnUse">
        <path d="M 24 0 L 0 0 0 24" fill="none" stroke="currentColor" stroke-width="0.6" class="text-stone-400 dark:text-stone-600" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#kyc-atlas-grid)" />
  </svg>

  <div class="relative">
    <div class="flex items-center justify-between gap-2 pb-3 border-b border-stone-300/70 dark:border-stone-700/80">
      <p class="mono text-[10px] uppercase tracking-[0.22em] text-amber-800 dark:text-amber-200">
        {locale === 'pt' ? 'Arquitetura do atlas · 8 andares' : 'Atlas architecture · 8 floors'}
      </p>
      <span class="mono text-[10px] tabular-nums text-stone-500 dark:text-stone-400">L0 → L7</span>
    </div>

    <div class="mt-3.5 grid gap-1.5" role="list">
      {#each stack as layer (layer.layer)}
        {@const isActive = activeLayer === layer.layer}
        <button
          type="button"
          on:mouseenter={() => (activeLayer = layer.layer)}
          on:focus={() => (activeLayer = layer.layer)}
          on:click={() => (activeLayer = layer.layer)}
          aria-pressed={isActive}
          class="group flex w-full items-center gap-3 rounded-xl border px-3 py-2 text-left transition-colors {isActive
            ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
            : 'border-stone-300/70 bg-stone-50/85 text-stone-800 hover:border-stone-500 dark:border-stone-800 dark:bg-stone-950/70 dark:text-stone-200 dark:hover:border-stone-600'}"
        >
          <span class="mono w-6 shrink-0 text-[10.5px] font-bold tabular-nums {isActive ? 'text-amber-300 dark:text-amber-700' : 'text-amber-700 dark:text-amber-300'}">
            0{layer.layer}
          </span>
          <span class="min-w-0 flex-1 truncate text-[13px] font-semibold leading-tight">
            {layer[locale].name}
          </span>
          <!-- Mini indicador vetorial de largura crescente da pilha -->
          <svg viewBox="0 0 44 8" class="hidden sm:block h-2 w-11 shrink-0" aria-hidden="true">
            <rect
              x="0"
              y="2"
              width={14 + layer.layer * 4}
              height="4"
              rx="2"
              class={isActive ? 'fill-amber-300 dark:fill-amber-600' : 'fill-stone-300 dark:fill-stone-700'}
            />
          </svg>
        </button>
      {/each}
    </div>

    <!-- Legenda viva da camada selecionada -->
    <div class="mt-3.5 rounded-xl border border-stone-300/70 bg-stone-50/90 px-3.5 py-2.5 dark:border-stone-800 dark:bg-stone-950/80">
      <p class="mono text-[10px] uppercase tracking-[0.18em] text-amber-800 dark:text-amber-200 tabular-nums">
        {locale === 'pt' ? `Camada 0${activeMeta.layer}` : `Layer 0${activeMeta.layer}`} · {activeSample}
      </p>
      <p class="mt-1 text-[12.5px] leading-snug text-stone-600 dark:text-stone-300">
        {activeMeta[locale].hint}
      </p>
    </div>
  </div>
</div>
