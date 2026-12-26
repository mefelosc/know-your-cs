<script lang="ts">
  import type { Locale } from '$lib/i18n';
  import { PRESET_KEYS, normalizeTraceKey, traceKey } from '$lib/keyTrace';

  export let locale: Locale = 'pt';

  let activeChar = 'A';
  let activeStage: 0 | 1 | 2 | 3 | null = null;

  $: trace = traceKey(activeChar);

  function selectKey(ch: string) {
    activeChar = ch;
  }

  function onWindowKey(e: KeyboardEvent) {
    if (e.metaKey || e.ctrlKey || e.altKey) return;
    const target = e.target as HTMLElement | null;
    if (target?.closest('input, textarea, select, [contenteditable], [role="dialog"]')) return;
    const next = normalizeTraceKey(e.key);
    if (next) activeChar = next;
  }

  const stageStories: Record<0 | 1 | 2 | 3, { pt: { label: string; text: string; part: string }; en: { label: string; text: string; part: string } }> = {
    0: {
      pt: {
        label: 'Silício & sinal',
        text: 'Antes de existir código, a tecla fecha um circuito e vira pulso de 3,3 V viajando no cobre.',
        part: 'Parte 1 · Hardware'
      },
      en: {
        label: 'Silicon & signal',
        text: 'Before any code exists, the key closes a circuit and becomes a 3.3 V pulse traveling across copper.',
        part: 'Part 1 · Hardware'
      }
    },
    1: {
      pt: {
        label: 'Bits & portas lógicas',
        text: '8 pulsos viram um byte real — e portas NAND juntas aprendem a somar, comparar e guardar memória.',
        part: 'Parte 1 · Lógica digital'
      },
      en: {
        label: 'Bits & logic gates',
        text: '8 pulses become a real byte — and NAND gates combined learn to add, compare and hold memory.',
        part: 'Part 1 · Digital logic'
      }
    },
    2: {
      pt: {
        label: 'CPU, Assembly & Kernel',
        text: 'Uma interrupção acorda o sistema operacional, a CPU executa a instrução e o byte chega ao programa.',
        part: 'Partes 2–4 · Sistemas'
      },
      en: {
        label: 'CPU, Assembly & Kernel',
        text: 'An interrupt wakes the operating system, the CPU runs the instruction and the byte reaches your program.',
        part: 'Parts 2–4 · Systems'
      }
    },
    3: {
      pt: {
        label: 'Pixel & modelo de IA',
        text: 'Os mesmos bits acendem uma matriz na GPU ou viram um vetor numérico dentro de um Transformer.',
        part: 'Parte 6 · IA & Gráficos'
      },
      en: {
        label: 'Pixel & AI model',
        text: 'The very same bits light up a matrix on the GPU or become a numerical vector inside a Transformer.',
        part: 'Part 6 · AI & Graphics'
      }
    }
  };
</script>

<svelte:window on:keydown={onWindowKey} />

<!-- RAIO-X DE UMA TECLA: instrumento vivo em HTML/SVG puro.
     Aperte qualquer tecla (A–Z, 0–9, ?, !, #) ou clique nos botões para ver
     o sinal elétrico, os 8 bits, a instrução da CPU, o glifo 8×8 e o token de IA. -->
<div
  class="relative overflow-hidden rounded-3xl border border-stone-300/80 bg-[#f6efe2] p-4 sm:p-5 shadow-[0_24px_60px_-28px_rgb(28_25_23/0.25)] dark:border-stone-800 dark:bg-[#141210] dark:shadow-[0_28px_70px_-24px_rgb(0_0_0/0.8)]"
  aria-label={locale === 'pt' ? 'Simulador interativo: o que acontece quando você aperta uma tecla' : 'Interactive trace: what happens when you press a key'}
>
  <!-- Malha de bancada técnica em SVG sutil -->
  <svg
    aria-hidden="true"
    class="pointer-events-none absolute inset-0 h-full w-full opacity-[0.3] dark:opacity-[0.14]"
    xmlns="http://www.w3.org/2000/svg"
  >
    <defs>
      <pattern id="kyc-bench-grid" width="20" height="20" patternUnits="userSpaceOnUse">
        <path d="M 20 0 L 0 0 0 20" fill="none" stroke="currentColor" stroke-width="0.55" class="text-stone-400 dark:text-stone-600" />
      </pattern>
    </defs>
    <rect width="100%" height="100%" fill="url(#kyc-bench-grid)" />
  </svg>

  <div class="relative">
    <!-- TOPO: título do instrumento + keycaps clicáveis -->
    <div class="flex flex-wrap items-center justify-between gap-2 pb-3.5 border-b border-stone-300/75 dark:border-stone-800">
      <div class="flex items-center gap-2">
        <span class="relative flex h-2 w-2" aria-hidden="true">
          <span class="animate-soft-pulse absolute inline-flex h-full w-full rounded-full bg-amber-500"></span>
          <span class="relative inline-flex h-2 w-2 rounded-full bg-amber-500"></span>
        </span>
        <p class="mono text-[10px] font-semibold uppercase tracking-[0.2em] text-amber-800 dark:text-amber-300">
          {locale === 'pt' ? 'Raio-X de uma tecla' : 'Keystroke X-ray'}
        </p>
      </div>

      <div class="flex items-center gap-1.5" role="group" aria-label={locale === 'pt' ? 'Escolher tecla' : 'Choose a key'}>
        <span class="mono mr-1 hidden sm:inline text-[10px] text-stone-500 dark:text-stone-400">
          {locale === 'pt' ? 'digite ou clique' : 'type or click'}
        </span>
        {#each PRESET_KEYS as key (key)}
          {@const selected = trace.char === key}
          <button
            type="button"
            on:click={() => selectKey(key)}
            aria-pressed={selected}
            class="mono grid h-7 w-7 place-items-center rounded-lg border text-[12px] font-bold transition-all {selected
              ? 'border-amber-600 bg-stone-900 text-amber-300 shadow-[0_2px_0_0_rgb(180_83_9)] dark:border-amber-400 dark:bg-amber-400 dark:text-stone-950 dark:shadow-[0_2px_0_0_rgb(180_83_9)] -translate-y-px'
              : 'border-stone-300 bg-stone-50 text-stone-700 shadow-[0_2px_0_0_rgb(28_25_23/0.15)] hover:border-stone-500 dark:border-stone-700 dark:bg-stone-900 dark:text-stone-200 dark:shadow-[0_2px_0_0_rgb(0_0_0/0.6)] dark:hover:border-stone-500'}"
          >
            {key}
          </button>
        {/each}
        {#if !PRESET_KEYS.includes(trace.char as (typeof PRESET_KEYS)[number])}
          <span class="mono grid h-7 min-w-7 px-1.5 place-items-center rounded-lg border border-amber-500 bg-amber-500/15 text-[12px] font-bold text-amber-800 dark:text-amber-300">
            {trace.char}
          </span>
        {/if}
      </div>
    </div>

    <!-- ESTÁGIO 1: OSCILOSCÓPIO ELÉTRICO (3.3V / 0V) -->
    <div
      role="button"
      tabindex="0"
      on:mouseenter={() => (activeStage = 0)}
      on:mouseleave={() => (activeStage = null)}
      on:focus={() => (activeStage = 0)}
      on:blur={() => (activeStage = null)}
      on:click={() => (activeStage = activeStage === 0 ? null : 0)}
      on:keydown={(e) => e.key === 'Enter' && (activeStage = activeStage === 0 ? null : 0)}
      class="mt-3.5 rounded-2xl border px-3.5 py-2.5 transition-colors cursor-pointer {activeStage === 0
        ? 'border-amber-600/80 bg-amber-500/[0.08] dark:border-amber-400/70 dark:bg-amber-500/[0.08]'
        : 'border-stone-300/70 bg-stone-50/85 hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950/75 dark:hover:border-stone-700'}"
    >
      <div class="flex items-center justify-between gap-2">
        <span class="mono text-[9.5px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
          01 · {locale === 'pt' ? 'Pulso elétrico no fio' : 'Electric pulse on the wire'}
        </span>
        <span class="mono text-[10px] tabular-nums text-amber-800 dark:text-amber-300">
          3.3V / 0V
        </span>
      </div>
      <svg viewBox="0 0 480 44" preserveAspectRatio="none" class="mt-1.5 h-11 w-full overflow-visible" aria-hidden="true">
        <!-- Linhas guia 3.3V e 0V -->
        <line x1="0" y1="8" x2="480" y2="8" stroke="currentColor" stroke-dasharray="3 4" stroke-width="0.7" class="text-stone-300 dark:text-stone-800" />
        <line x1="0" y1="36" x2="480" y2="36" stroke="currentColor" stroke-dasharray="3 4" stroke-width="0.7" class="text-stone-300 dark:text-stone-800" />
        {#each [1, 2, 3, 4, 5, 6, 7] as div}
          <line x1={div * 60} y1="2" x2={div * 60} y2="42" stroke="currentColor" stroke-width="0.6" class="text-stone-200 dark:text-stone-800/80" />
        {/each}
        <!-- Onda base -->
        <path
          d={trace.waveformPath}
          fill="none"
          stroke="currentColor"
          stroke-width="2.2"
          vector-effect="non-scaling-stroke"
          stroke-linejoin="round"
          class="text-amber-700 dark:text-amber-400 transition-all duration-200"
        />
        <!-- Pulso animado correndo sobre a onda -->
        <path
          d={trace.waveformPath}
          fill="none"
          stroke="currentColor"
          stroke-width="2.6"
          vector-effect="non-scaling-stroke"
          stroke-linecap="round"
          stroke-linejoin="round"
          class="kyc-signal-dash text-amber-400 dark:text-amber-200 opacity-90"
        />
      </svg>
    </div>

    <!-- CONECTOR VETORIAL -->
    <div class="flex justify-center" aria-hidden="true">
      <svg viewBox="0 0 16 14" class="h-3.5 w-4 text-amber-600/70 dark:text-amber-400/60">
        <path d="M8 0 V12 M4 8 L8 12 L12 8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <!-- ESTÁGIO 2: BITS & REGISTRADORES + ESTÁGIO 3: CPU -->
    <div class="grid gap-2.5 sm:grid-cols-[minmax(0,1.25fr)_minmax(0,0.95fr)]">
      <div
        role="button"
        tabindex="0"
        on:mouseenter={() => (activeStage = 1)}
        on:mouseleave={() => (activeStage = null)}
        on:focus={() => (activeStage = 1)}
        on:blur={() => (activeStage = null)}
        on:click={() => (activeStage = activeStage === 1 ? null : 1)}
        on:keydown={(e) => e.key === 'Enter' && (activeStage = activeStage === 1 ? null : 1)}
        class="rounded-2xl border px-3.5 py-2.5 transition-colors cursor-pointer {activeStage === 1
          ? 'border-amber-600/80 bg-amber-500/[0.08] dark:border-amber-400/70 dark:bg-amber-500/[0.08]'
          : 'border-stone-300/70 bg-stone-50/85 hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950/75 dark:hover:border-stone-700'}"
      >
        <div class="flex items-center justify-between gap-1">
          <span class="mono text-[9.5px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
            02 · {locale === 'pt' ? 'Byte (8 bits)' : 'Byte (8 bits)'}
          </span>
          <span class="mono text-[10px] tabular-nums text-stone-600 dark:text-stone-300">
            {trace.hex} · {trace.code}
          </span>
        </div>
        <div class="mt-2 grid grid-cols-8 gap-1">
          {#each trace.bits as bit, idx (idx)}
            <span
              class="mono grid h-7 place-items-center rounded-md border text-[11.5px] font-bold tabular-nums transition-all duration-150 {bit === 1
                ? 'border-amber-600 bg-amber-600 text-white shadow-[0_0_12px_rgb(245_158_11/0.25)] dark:border-amber-400/80 dark:bg-amber-400/20 dark:text-amber-300'
                : 'border-stone-300/80 bg-stone-100/80 text-stone-400 dark:border-stone-800 dark:bg-stone-900/90 dark:text-stone-600'}"
            >
              {bit}
            </span>
          {/each}
        </div>
      </div>

      <div
        role="button"
        tabindex="0"
        on:mouseenter={() => (activeStage = 2)}
        on:mouseleave={() => (activeStage = null)}
        on:focus={() => (activeStage = 2)}
        on:blur={() => (activeStage = null)}
        on:click={() => (activeStage = activeStage === 2 ? null : 2)}
        on:keydown={(e) => e.key === 'Enter' && (activeStage = activeStage === 2 ? null : 2)}
        class="rounded-2xl border px-3.5 py-2.5 transition-colors cursor-pointer {activeStage === 2
          ? 'border-amber-600/80 bg-amber-500/[0.08] dark:border-amber-400/70 dark:bg-amber-500/[0.08]'
          : 'border-stone-300/70 bg-stone-50/85 hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950/75 dark:hover:border-stone-700'}"
      >
        <span class="mono block text-[9.5px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
          03 · CPU & Kernel
        </span>
        <p class="mono mt-1.5 text-[12px] font-semibold text-stone-900 dark:text-stone-100 tabular-nums">
          {trace.asm}
        </p>
        <p class="mono mt-0.5 truncate text-[10.5px] text-amber-800 dark:text-amber-300/90">
          IRQ#1 → write(1, "{trace.char}")
        </p>
      </div>
    </div>

    <!-- CONECTOR VETORIAL -->
    <div class="flex justify-center" aria-hidden="true">
      <svg viewBox="0 0 16 14" class="h-3.5 w-4 text-amber-600/70 dark:text-amber-400/60">
        <path d="M8 0 V12 M4 8 L8 12 L12 8" fill="none" stroke="currentColor" stroke-width="1.3" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>

    <!-- ESTÁGIO 4: MATRIZ 8×8 DE PIXELS + TOKEN / VETOR DE IA -->
    <div
      role="button"
      tabindex="0"
      on:mouseenter={() => (activeStage = 3)}
      on:mouseleave={() => (activeStage = null)}
      on:focus={() => (activeStage = 3)}
      on:blur={() => (activeStage = null)}
      on:click={() => (activeStage = activeStage === 3 ? null : 3)}
      on:keydown={(e) => e.key === 'Enter' && (activeStage = activeStage === 3 ? null : 3)}
      class="rounded-2xl border px-3.5 py-3 transition-colors cursor-pointer {activeStage === 3
        ? 'border-amber-600/80 bg-amber-500/[0.08] dark:border-amber-400/70 dark:bg-amber-500/[0.08]'
        : 'border-stone-300/70 bg-stone-50/85 hover:border-stone-400 dark:border-stone-800 dark:bg-stone-950/75 dark:hover:border-stone-700'}"
    >
      <div class="flex items-center justify-between gap-2">
        <span class="mono text-[9.5px] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
          04 · {locale === 'pt' ? 'Pixel na tela · Vetor na IA' : 'Pixel on screen · Vector in AI'}
        </span>
        <span class="mono text-[10px] tabular-nums text-stone-500 dark:text-stone-400">
          token #{trace.tokenId}
        </span>
      </div>

      <div class="mt-2.5 flex items-center gap-4">
        <!-- Matriz 8×8 real do caractere -->
        <div class="shrink-0 rounded-xl border border-stone-300/80 bg-stone-950 p-2 dark:border-stone-700">
          <svg viewBox="0 0 80 80" class="h-14 w-14" aria-hidden="true">
            {#each trace.bitmap as row, r (r)}
              {#each row as px, c (c)}
                <rect
                  x={c * 10 + 1}
                  y={r * 10 + 1}
                  width="8"
                  height="8"
                  rx="2"
                  class={px === 1 ? 'fill-amber-300' : 'fill-stone-800/85'}
                />
              {/each}
            {/each}
          </svg>
        </div>

        <!-- Espectro vetorial (embedding do token no Transformer) -->
        <div class="min-w-0 flex-1">
          <div class="flex items-baseline justify-between gap-2">
            <p class="text-[12.5px] font-semibold text-stone-900 dark:text-stone-100">
              {locale === 'pt' ? `Embedding de "${trace.char}"` : `Embedding of "${trace.char}"`}
            </p>
            <span class="mono text-[10px] text-amber-800 dark:text-amber-300">ℝᵈ</span>
          </div>
          <div class="mt-2 grid grid-cols-8 items-end gap-1 h-9" aria-hidden="true">
            {#each trace.vector as val, vi (vi)}
              {@const h = Math.max(18, Math.round(Math.abs(val) * 100))}
              <div class="flex h-full flex-col justify-end">
                <span
                  class="block w-full rounded-sm transition-all duration-200 {val >= 0
                    ? 'bg-amber-600 dark:bg-amber-400'
                    : 'bg-stone-400 dark:bg-stone-600'}"
                  style="height: {h}%"
                ></span>
              </div>
            {/each}
          </div>
          <p class="mono mt-1.5 truncate text-[10px] tabular-nums text-stone-500 dark:text-stone-400">
            [{trace.vector.slice(0, 4).map((v) => (v >= 0 ? `+${v.toFixed(2)}` : v.toFixed(2))).join(', ')}, …]
          </p>
        </div>
      </div>
    </div>

    <!-- LEGENDA NARRATIVA: o gancho que instiga a começar -->
    <div class="mt-3.5 rounded-xl bg-stone-900 px-3.5 py-2.5 text-stone-100 dark:bg-stone-900/90 dark:border dark:border-stone-800">
      {#if activeStage !== null}
        {@const story = stageStories[activeStage][locale]}
        <div class="flex items-center justify-between gap-2">
          <p class="mono text-[10px] uppercase tracking-[0.18em] text-amber-300">{story.label}</p>
          <span class="mono text-[10px] text-stone-400">{story.part}</span>
        </div>
        <p class="mt-1 text-[12.5px] leading-snug text-stone-200">{story.text}</p>
      {:else}
        <p class="text-[12.5px] leading-snug text-stone-200">
          {#if locale === 'pt'}
            Tudo isso acontece em bilionésimos de segundo quando você aperta <strong class="mono text-amber-300">{trace.char}</strong>. Este atlas abre cada camada por dentro — passe o mouse nos estágios ou digite outra tecla.
          {:else}
            All of this happens in billionths of a second when you press <strong class="mono text-amber-300">{trace.char}</strong>. This atlas opens every layer from the inside — hover any stage or type another key.
          {/if}
        </p>
      {/if}
    </div>
  </div>
</div>
