<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Policy = 'direct' | '2way';
  type Line = { valid: boolean; tag: number; used: number };
  type Step = { addr: number; tag: number; set: number; offset: number; hit: boolean; way: number; evicted: number | null };
  type Sim = { sets: Line[][]; steps: Step[]; hits: number; misses: number };

  const SETS = 8;
  const WAYS: Record<Policy, number> = { direct: 1, '2way': 2 };

  $: T =
    locale === 'pt'
      ? {
          title: 'Simulador de cache',
          policy: 'política',
          direct: 'Direct-Mapped',
          twoWay: '2-Way LRU',
          presets: 'traços prontos',
          seq: 'sequencial',
          thrash: 'conflito',
          loop: 'localidade',
          addr: 'endereço',
          tag: 'tag',
          set: 'set',
          offset: 'offset',
          step: 'Passo',
          run: 'Rodar tudo',
          reset: 'Reset',
          table: 'linhas da cache',
          way: 'via',
          empty: 'vazia',
          access: 'acessar',
          hit: 'HIT',
          miss: 'MISS',
          evicted: 'despejou',
          progress: 'acessos',
          rate: 'taxa de hits',
          hint: 'offset = 4 bits · set = 3 bits · tag = bits restantes',
          note: 'no direct-mapped, 0x000 e 0x080 caem no mesmo set e se expulsam; no 2-way as duas vias coexistem.',
          noStep: 'pressione Passo para executar o primeiro acesso.'
        }
      : {
          title: 'Cache simulator',
          policy: 'policy',
          direct: 'Direct-Mapped',
          twoWay: '2-Way LRU',
          presets: 'preset traces',
          seq: 'sequential',
          thrash: 'conflict',
          loop: 'locality',
          addr: 'address',
          tag: 'tag',
          set: 'set',
          offset: 'offset',
          step: 'Step',
          run: 'Run all',
          reset: 'Reset',
          table: 'cache lines',
          way: 'way',
          empty: 'empty',
          access: 'access',
          hit: 'HIT',
          miss: 'MISS',
          evicted: 'evicted',
          progress: 'accesses',
          rate: 'hit rate',
          hint: 'offset = 4 bits · set = 3 bits · tag = remaining bits',
          note: 'in direct-mapped, 0x000 and 0x080 land in the same set and evict each other; 2-way keeps both ways.',
          noStep: 'press Step to run the first access.'
        };

  const PRESETS: { id: 'seq' | 'thrash' | 'loop'; addrs: number[] }[] = [
    { id: 'seq', addrs: [0x000, 0x010, 0x020, 0x030, 0x040, 0x050, 0x060, 0x070, 0x000, 0x010] },
    { id: 'thrash', addrs: [0x000, 0x080, 0x000, 0x080, 0x000, 0x080, 0x000, 0x080] },
    { id: 'loop', addrs: [0x000, 0x004, 0x008, 0x00c, 0x010, 0x014, 0x000, 0x004, 0x010, 0x014] }
  ];

  const CHIPS = [0x000, 0x004, 0x010, 0x080, 0x084, 0x100, 0x180];

  let policy: Policy = 'direct';
  let trace: number[] = [...PRESETS[1].addrs];
  let cursor = 0;

  function simulate(addrs: number[], pol: Policy): Sim {
    const ways = WAYS[pol];
    const sets: Line[][] = Array.from({ length: SETS }, () =>
      Array.from({ length: ways }, () => ({ valid: false, tag: 0, used: 0 }))
    );
    const steps: Step[] = [];
    let hits = 0;
    let misses = 0;
    let clock = 0;

    for (const addr of addrs) {
      const tag = addr >> 7;
      const set = (addr >> 4) & 7;
      const offset = addr & 15;
      clock += 1;
      const lines = sets[set];
      const hitWay = lines.findIndex((line) => line.valid && line.tag === tag);
      let way = hitWay;
      let evicted: number | null = null;

      if (hitWay >= 0) {
        hits += 1;
        lines[hitWay].used = clock;
      } else {
        misses += 1;
        const empty = lines.findIndex((line) => !line.valid);
        if (empty >= 0) {
          way = empty;
        } else {
          let victim = 0;
          for (let i = 1; i < lines.length; i += 1) {
            if (lines[i].used < lines[victim].used) victim = i;
          }
          way = victim;
          evicted = lines[victim].tag;
        }
        lines[way] = { valid: true, tag, used: clock };
      }

      steps.push({ addr, tag, set, offset, hit: hitWay >= 0, way, evicted });
    }

    return { sets, steps, hits, misses };
  }

  function hex(n: number, width = 3): string {
    return `0x${n.toString(16).toUpperCase().padStart(width, '0')}`;
  }

  function step() {
    if (cursor < trace.length) cursor += 1;
  }

  function runAll() {
    cursor = trace.length;
  }

  function reset() {
    cursor = 0;
  }

  function usePreset(index: number) {
    trace = [...PRESETS[index].addrs];
    cursor = 0;
  }

  function pushAddress(addr: number) {
    trace = [...trace, addr];
    cursor = trace.length;
  }

  $: view = simulate(trace.slice(0, cursor), policy);
  $: current = view.steps.length > 0 ? view.steps[view.steps.length - 1] : null;
  $: total = view.hits + view.misses;
  $: rate = total > 0 ? Math.round((view.hits / total) * 100) : 0;
  $: activeSet = current ? current.set : -1;
  $: activeWay = current ? current.way : -1;
  $: ways = WAYS[policy];

  const AMBER = 'text-amber-600 dark:text-amber-400';
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
      {T.rate}: <strong class={AMBER}>{rate}%</strong> · {view.hits}/{total}
    </p>
  </div>

  <div class="grid gap-3 sm:grid-cols-[auto_minmax(0,1fr)] sm:items-start">
    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.policy}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.policy}>
        {#each ['direct', '2way'] as pol}
          <button
            type="button"
            aria-pressed={policy === pol}
            on:click={() => (policy = pol as Policy)}
            class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors {policy === pol ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 dark:text-stone-500 hover:border-stone-500'}"
          >{pol === 'direct' ? T.direct : T.twoWay}</button>
        {/each}
      </div>
    </div>

    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.presets}</p>
      <div class="flex flex-wrap gap-1.5">
        {#each PRESETS as preset, i}
          <button
            type="button"
            on:click={() => usePreset(i)}
            class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-2.5 py-1.5 text-[0.6875rem] text-stone-600 dark:text-stone-300 hover:border-stone-500 motion-safe:transition-colors"
          >{T[preset.id]}</button>
        {/each}
      </div>
    </div>
  </div>

  <div class="mt-3 grid grid-cols-3 gap-2">
    <div class="mono rounded-lg border border-stone-200 dark:border-stone-800 px-2 py-1.5">
      <p class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">{T.tag}</p>
      <p class="text-sm font-bold tabular-nums">{current ? hex(current.tag, 2) : '—'}</p>
    </div>
    <div class="mono rounded-lg border border-stone-200 dark:border-stone-800 px-2 py-1.5">
      <p class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">{T.set}</p>
      <p class="text-sm font-bold tabular-nums">{current ? current.set : '—'}</p>
    </div>
    <div class="mono rounded-lg border border-stone-200 dark:border-stone-800 px-2 py-1.5">
      <p class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">{T.offset}</p>
      <p class="text-sm font-bold tabular-nums">{current ? hex(current.offset, 1) : '—'}</p>
    </div>
  </div>

  <div class="mt-3 flex flex-wrap items-center gap-2">
    <button
      type="button"
      on:click={step}
      disabled={cursor >= trace.length}
      class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors"
    >{T.step}</button>
    <button
      type="button"
      on:click={runAll}
      disabled={cursor >= trace.length}
      class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors"
    >{T.run}</button>
    <button
      type="button"
      on:click={reset}
      disabled={cursor === 0}
      class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors"
    >{T.reset}</button>

    {#if current}
      <span class="mono rounded-md border px-2 py-1 text-[0.6875rem] font-bold {current.hit ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400'}">
        {hex(current.addr)} · {current.hit ? T.hit : T.miss}
      </span>
    {/if}
    <span class="mono text-[0.625rem] tabular-nums text-stone-400 dark:text-stone-500">{cursor}/{trace.length} {T.progress}</span>
  </div>

  <p class="mono mt-2 min-h-[18px] text-[0.6875rem] text-stone-600 dark:text-stone-300" aria-live="polite">
    {#if current}
      {T.addr} {hex(current.addr)} · {T.tag} {hex(current.tag, 2)} · {T.set} {current.set} · {T.offset} {hex(current.offset, 1)}
      {#if !current.hit && current.evicted !== null}
        · {T.evicted} tag {hex(current.evicted, 2)}
      {/if}
    {:else}
      {T.noStep}
    {/if}
  </p>

  <p class="mono text-[0.625rem] text-stone-400 dark:text-stone-500 mb-1 mt-2">{T.table}</p>
  <div class="overflow-x-auto">
    <table class="w-full mono text-[0.6875rem] tabular-nums">
      <thead>
        <tr class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500 text-left">
          <th class="py-1 pr-2 font-medium">set</th>
          {#each Array(ways) as _, w}
            <th class="py-1 pr-2 font-medium">{T.way} {w}</th>
          {/each}
        </tr>
      </thead>
      <tbody>
        {#each view.sets as lines, s}
          <tr class={s === activeSet ? 'bg-amber-50 dark:bg-amber-400/10' : ''}>
            <td class="py-1 pr-2 {s === activeSet ? 'text-amber-700 dark:text-amber-300 font-bold' : 'text-stone-500 dark:text-stone-400'}">{s}</td>
            {#each lines as line, w}
              <td class="py-1 pr-2">
                <span class="inline-flex items-center gap-1.5 rounded-md border px-1.5 py-0.5 {s === activeSet && w === activeWay ? 'border-amber-600 dark:border-amber-400 text-amber-700 dark:text-amber-300 font-bold' : 'border-transparent text-stone-500 dark:text-stone-400'}">
                  {#if line.valid}
                    tag {hex(line.tag, 2)}
                    <span class="text-[0.5625rem] opacity-50">V</span>
                  {:else}
                    {T.empty}
                  {/if}
                </span>
              </td>
            {/each}
          </tr>
        {/each}
      </tbody>
    </table>
  </div>

  <div class="mt-3">
    <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.access}</p>
    <div class="flex flex-wrap gap-1.5">
      {#each CHIPS as addr}
        <button
          type="button"
          on:click={() => pushAddress(addr)}
          class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] tabular-nums hover:border-stone-500 motion-safe:transition-colors"
        >{hex(addr)}</button>
      {/each}
    </div>
    <p class="mono mt-2 text-[0.625rem] text-stone-400 dark:text-stone-500">{T.hint}</p>
  </div>

  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
