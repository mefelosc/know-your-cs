<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  // 4x4 Grid World: start (0,0), goal (3,3) +10, hazards (1,2) & (2,1) -10, step -0.1
  const N = 4;
  const GOAL = 15;
  const HAZARDS = new Set([6, 9]); // (1,2) and (2,1)
  const DIRS = [
    { dr: -1, dc: 0, arrow: '↑' },
    { dr: 0, dc: 1, arrow: '→' },
    { dr: 1, dc: 0, arrow: '↓' },
    { dr: 0, dc: -1, arrow: '←' }
  ];

  let alpha = 0.25;
  let gamma = 0.9;
  let epsilon = 0.2;
  let episodes = 0;
  let lastSteps = 0;
  let seed = 1337;
  let q: number[][] = Array.from({ length: N * N }, () => [0, 0, 0, 0]);

  function nextRand(): number {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  }

  function stepEnv(s: number, a: number): { ns: number; reward: number; done: boolean } {
    const r = Math.floor(s / N);
    const c = s % N;
    const nr = Math.max(0, Math.min(N - 1, r + DIRS[a].dr));
    const nc = Math.max(0, Math.min(N - 1, c + DIRS[a].dc));
    const ns = nr * N + nc;
    if (ns === GOAL) return { ns, reward: 10, done: true };
    if (HAZARDS.has(ns)) return { ns, reward: -10, done: true };
    return { ns, reward: -0.1, done: false };
  }

  function bestAction(row: number[]): number {
    let best = 0;
    for (let i = 1; i < row.length; i++) if (row[i] > row[best]) best = i;
    return best;
  }

  function runEpisodes(count: number) {
    const nextQ = q.map((row) => [...row]);
    let steps = 0;
    for (let ep = 0; ep < count; ep++) {
      let s = 0;
      steps = 0;
      for (let t = 0; t < 40; t++) {
        steps += 1;
        const a = nextRand() < epsilon ? Math.floor(nextRand() * 4) : bestAction(nextQ[s]);
        const { ns, reward, done } = stepEnv(s, a);
        const maxNext = done ? 0 : Math.max(...nextQ[ns]);
        nextQ[s][a] += alpha * (reward + gamma * maxNext - nextQ[s][a]);
        s = ns;
        if (done) break;
      }
      episodes += 1;
    }
    q = nextQ;
    lastSteps = steps;
  }

  function reset() {
    q = Array.from({ length: N * N }, () => [0, 0, 0, 0]);
    episodes = 0;
    lastSteps = 0;
    seed = 1337;
  }

  $: T =
    locale === 'pt'
      ? {
          kicker: 'Q-learning tabular · grade 4×4 (meta +10, abismo -10, passo -0,1)',
          run1: '+1 episódio',
          run25: '+25 episódios',
          run100: '+100 episódios',
          reset: 'Zerar',
          eps: 'episódios',
          steps: 'passos no último'
        }
      : {
          kicker: 'tabular Q-learning · 4×4 grid (goal +10, hazard -10, step -0.1)',
          run1: '+1 episode',
          run25: '+25 episodes',
          run100: '+100 episodes',
          reset: 'Reset',
          eps: 'episodes',
          steps: 'steps in last'
        };
</script>

<p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{T.kicker}</p>

<div class="grid grid-cols-4 gap-1.5 max-w-xs mb-4" role="grid" aria-label="Q-learning grid">
  {#each q as row, s}
    {@const maxV = Math.max(...row)}
    {@const isGoal = s === GOAL}
    {@const isHazard = HAZARDS.has(s)}
    {@const arrow = DIRS[bestAction(row)].arrow}
    <div
      class="aspect-square rounded-lg border flex flex-col items-center justify-center mono text-xs tabular-nums transition-colors {isGoal
        ? 'border-amber-600 bg-amber-500/20 text-amber-800 dark:border-amber-400 dark:text-amber-200 font-bold'
        : isHazard
          ? 'border-stone-500 bg-stone-900 text-stone-100 dark:bg-stone-200 dark:text-stone-900 font-bold'
          : maxV > 0.5
            ? 'border-amber-500/50 bg-amber-500/10'
            : 'border-stone-200 dark:border-stone-800'}"
    >
      {#if isGoal}
        <span>★ +10</span>
      {:else if isHazard}
        <span>× -10</span>
      {:else}
        <span class="text-sm font-bold">{episodes > 0 ? arrow : '·'}</span>
        <span class="text-[0.625rem] text-stone-500 dark:text-stone-400">{maxV.toFixed(1)}</span>
      {/if}
    </div>
  {/each}
</div>

<div class="grid sm:grid-cols-3 gap-2.5 mb-3 mono text-[0.6875rem]">
  <label class="block">
    <span class="text-stone-500 dark:text-stone-400">α (taxa): {alpha.toFixed(2)}</span>
    <input type="range" min="0.05" max="0.8" step="0.05" bind:value={alpha} class="w-full accent-amber-600" />
  </label>
  <label class="block">
    <span class="text-stone-500 dark:text-stone-400">γ (desconto): {gamma.toFixed(2)}</span>
    <input type="range" min="0.5" max="0.99" step="0.01" bind:value={gamma} class="w-full accent-amber-600" />
  </label>
  <label class="block">
    <span class="text-stone-500 dark:text-stone-400">ε (explorar): {epsilon.toFixed(2)}</span>
    <input type="range" min="0" max="0.8" step="0.05" bind:value={epsilon} class="w-full accent-amber-600" />
  </label>
</div>

<div class="mono flex flex-wrap items-center gap-2 text-xs">
  <button type="button" on:click={() => runEpisodes(1)} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-2 hover:border-stone-500">{T.run1}</button>
  <button type="button" on:click={() => runEpisodes(25)} class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold px-3 py-2 hover:opacity-90">{T.run25}</button>
  <button type="button" on:click={() => runEpisodes(100)} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-2 hover:border-stone-500">{T.run100}</button>
  <button type="button" on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-2 hover:border-stone-500">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400 ml-auto">{episodes} {T.eps}{#if lastSteps} · {lastSteps} {T.steps}{/if}</span>
</div>
