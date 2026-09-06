<script lang="ts">
  import { onMount, onDestroy } from 'svelte';

  export let locale: 'pt' | 'en' = 'pt';

  interface Stage {
    y: string;
    pt: string;
    en: string;
    g: 'abacus' | 'gear' | 'tape' | 'switch' | 'transistor' | 'chip' | 'cpu' | 'phone' | 'net';
  }

  const STAGES: Stage[] = [
    { y: '≈3000 a.C.', pt: 'Ábaco', en: 'Abacus', g: 'abacus' },
    { y: '1837', pt: 'Motor Analítico', en: 'Analytical Engine', g: 'gear' },
    { y: '1936', pt: 'Máquina de Turing', en: 'Turing machine', g: 'tape' },
    { y: '1937', pt: 'Shannon: o bit', en: 'Shannon: the bit', g: 'switch' },
    { y: '1947', pt: 'Transistor', en: 'Transistor', g: 'transistor' },
    { y: '1958', pt: 'Circuito integrado', en: 'Integrated circuit', g: 'chip' },
    { y: '1971', pt: 'Microprocessador', en: 'Microprocessor', g: 'cpu' },
    { y: '2007', pt: 'Mobile', en: 'Mobile', g: 'phone' },
    { y: 'Hoje', pt: 'IA', en: 'AI today', g: 'net' }
  ];

  let i = 0;
  let timer: ReturnType<typeof setInterval> | null = null;
  const reduceMotion =
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;

  onMount(() => {
    if (reduceMotion) return;
    timer = setInterval(() => {
      i = (i + 1) % STAGES.length;
    }, 1900);
  });

  onDestroy(() => {
    if (timer) clearInterval(timer);
  });

  $: st = STAGES[i];
</script>

<div class="text-stone-200">
  {#key i}
    <div class="animate-evo">
      <svg viewBox="0 0 200 120" class="mx-auto h-40 w-auto" role="img" aria-label={st.y}>
        <g stroke="currentColor" stroke-width="3" fill="none" stroke-linecap="round">
          {#if st.g === 'abacus'}
            {#each [30, 60, 90] as y, r}
              <line x1="40" y1={y} x2="160" y2={y} opacity="0.45" />
              {#each [0, 1, 2, 3, 4] as b}
                <circle cx={62 + b * 20 + (r === 1 ? 10 : 0)} cy={y} r="7" fill="currentColor" stroke="none" opacity={b === 4 ? 0.35 : 0.95} />
              {/each}
            {/each}
          {:else if st.g === 'gear'}
            {#each [0, 45, 90, 135] as a}
              <line x1="100" y1="22" x2="100" y2="98" transform="rotate({a} 100 60)" />
              <line x1="100" y1="22" x2="100" y2="98" transform="rotate({a + 22} 100 60)" opacity="0.35" />
            {/each}
            <circle cx="100" cy="60" r="26" fill="#000" />
            <circle cx="100" cy="60" r="7" fill="currentColor" stroke="none" />
          {:else if st.g === 'tape'}
            {#each [0, 1, 2, 3, 4, 5] as c}
              <rect x={28 + c * 24} y="34" width="24" height="30" opacity="0.8" />
            {/each}
            <text x="40" y="56" font-size="15" fill="currentColor" stroke="none" text-anchor="middle" font-family="monospace">1</text>
            <text x="88" y="56" font-size="15" fill="currentColor" stroke="none" text-anchor="middle" font-family="monospace">0</text>
            <text x="136" y="56" font-size="15" fill="currentColor" stroke="none" text-anchor="middle" font-family="monospace">1</text>
            <path d="M 100 78 L 92 94 L 108 94 Z" fill="currentColor" stroke="none" />
          {:else if st.g === 'switch'}
            <circle cx="60" cy="92" r="6" fill="currentColor" stroke="none" />
            <circle cx="140" cy="92" r="6" fill="currentColor" stroke="none" />
            <line x1="60" y1="92" x2="118" y2="44" />
            <circle cx="60" cy="92" r="10" />
            <text x="140" y="34" font-size="16" fill="currentColor" stroke="none" text-anchor="middle" font-family="monospace">1</text>
            <text x="52" y="34" font-size="16" fill="currentColor" stroke="none" text-anchor="middle" font-family="monospace" opacity="0.4">0</text>
          {:else if st.g === 'transistor'}
            <circle cx="100" cy="58" r="30" />
            <line x1="100" y1="88" x2="100" y2="112" />
            <line x1="100" y1="28" x2="100" y2="8" />
            <line x1="78" y1="72" x2="52" y2="96" />
            <circle cx="100" cy="58" r="5" fill="currentColor" stroke="none" />
          {:else if st.g === 'chip'}
            <rect x="60" y="30" width="80" height="60" rx="6" />
            {#each [0, 1, 2, 3] as p}
              <line x1={74 + p * 18} y1="18" x2={74 + p * 18} y2="30" />
              <line x1={74 + p * 18} y1="90" x2={74 + p * 18} y2="102" />
              <line x1="48" y1={42 + p * 12} x2="60" y2={42 + p * 12} />
              <line x1="140" y1={42 + p * 12} x2="152" y2={42 + p * 12} />
            {/each}
            <circle cx="100" cy="60" r="6" fill="currentColor" stroke="none" />
          {:else if st.g === 'cpu'}
            <rect x="70" y="32" width="60" height="56" rx="4" />
            {#each [0, 1, 2, 3, 4, 5] as p}
              <line x1={80 + p * 8} y1="22" x2={80 + p * 8} y2="32" opacity="0.7" />
              <line x1={80 + p * 8} y1="88" x2={80 + p * 8} y2="98" opacity="0.7" />
            {/each}
            {#each [0, 1, 2] as r}
              {#each [0, 1, 2] as c}
                <circle cx={88 + c * 12} cy={50 + r * 10} r="2.5" fill="currentColor" stroke="none" opacity="0.8" />
              {/each}
            {/each}
          {:else if st.g === 'phone'}
            <rect x="76" y="14" width="48" height="92" rx="10" />
            <line x1="88" y1="30" x2="112" y2="30" opacity="0.7" />
            <line x1="88" y1="44" x2="112" y2="44" opacity="0.45" />
            <line x1="88" y1="58" x2="104" y2="58" opacity="0.45" />
            <circle cx="100" cy="94" r="3.5" fill="currentColor" stroke="none" />
          {:else}
            <circle cx="52" cy="38" r="9" fill="currentColor" stroke="none" opacity="0.9" />
            <circle cx="52" cy="82" r="9" fill="currentColor" stroke="none" opacity="0.9" />
            <circle cx="148" cy="60" r="12" />
            <circle cx="148" cy="60" r="4" fill="currentColor" stroke="none" />
            <line x1="60" y1="42" x2="136" y2="56" opacity="0.7" />
            <line x1="60" y1="78" x2="136" y2="64" opacity="0.7" />
          {/if}
        </g>
      </svg>
      <p class="mono mt-1 text-center text-3xl font-bold tabular-nums text-stone-50">{st.y}</p>
      <p class="mt-1 text-center text-sm text-stone-300">{locale === 'pt' ? st.pt : st.en}</p>
    </div>
  {/key}
  <div class="mt-4 flex items-center justify-center gap-1.5" role="group" aria-label={locale === 'pt' ? 'Marcos' : 'Milestones'}>
    {#each STAGES as s, k}
      <button
        on:click={() => (i = k)}
        aria-label={s.y}
        aria-current={k === i}
        class="h-1.5 rounded-full transition-all {k === i ? 'w-6 bg-stone-50' : 'w-1.5 bg-white/25 hover:bg-white/50'}"
      ></button>
    {/each}
    <span class="mono ml-2 text-[11px] tabular-nums text-stone-500">{i + 1}/{STAGES.length}</span>
  </div>
</div>
