<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  // DFA: termina em "01" — A inicial, B (viu 0), C aceita (viu 01)
  const TRANS: Record<string, Record<string, string>> = {
    A: { '0': 'B', '1': 'A' },
    B: { '0': 'B', '1': 'C' },
    C: { '0': 'B', '1': 'A' }
  };
  const POS: Record<string, [number, number]> = { A: [80, 90], B: [230, 90], C: [380, 90] };

  let input = '1101';
  let pos = 0;
  let state = 'A';
  let log: string[] = [];
  let done: boolean | null = null;

  function reset() {
    pos = 0;
    state = 'A';
    log = [];
    done = null;
  }

  function clean(s: string): string {
    return s.replace(/[^01]/g, '').slice(0, 12);
  }

  function step() {
    const s = clean(input);
    if (done !== null || pos >= s.length) {
      if (done === null) done = state === 'C';
      return;
    }
    const ch = s[pos];
    const next = TRANS[state][ch];
    log = [...log, `${state} −${ch}→ ${next}`];
    state = next;
    pos += 1;
    if (pos >= s.length) done = state === 'C';
  }

  function run() {
    reset();
    const s = clean(input);
    for (let i = 0; i < s.length; i++) step();
    if (done === null) done = state === 'C';
  }

  $: T =
    locale === 'pt'
      ? { run: 'Rodar', step: 'Passo', reset: 'Zerar', accept: 'ACEITA ✓', reject: 'REJEITA ✗', hint: 'DFA que aceita strings terminadas em “01”. Digite 0s e 1s.' }
      : { run: 'Run', step: 'Step', reset: 'Reset', accept: 'ACCEPTS ✓', reject: 'REJECTS ✗', hint: 'DFA accepting strings ending in “01”. Type 0s and 1s.' };
</script>

<p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mb-3">{T.hint}</p>
<div class="flex gap-2 mb-3">
  <input
    value={input}
    on:input={(e) => {
      input = (e.target as HTMLInputElement).value;
      reset();
    }}
    aria-label="input"
    spellcheck="false"
    class="mono flex-1 min-w-0 rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-3 py-2 text-sm tabular-nums"
  />
  <button on:click={run} class="mono rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.run}</button>
</div>
<svg viewBox="0 0 460 180" class="w-full h-auto rounded-lg bg-stone-100/70 dark:bg-white/[0.03] border border-stone-200 dark:border-stone-800" role="img" aria-label="DFA">
  <defs>
    <marker id="dfa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>
  <line x1="8" y1="90" x2="38" y2="90" stroke="currentColor" stroke-width="2" marker-end="url(#dfa-arrow)" />
  {#each Object.entries(POS) as [name, [x, y]]}
    {@const active = state === name}
    {#if name === 'C'}
      <circle cx={x} cy={y} r="34" fill="none" stroke="currentColor" stroke-width="2" />
      <circle cx={x} cy={y} r="27" fill="none" stroke="currentColor" stroke-width="1.5" />
    {:else}
      <circle cx={x} cy={y} r="34" fill="none" stroke="currentColor" stroke-width="2" />
    {/if}
    {#if active}
      <circle cx={x} cy={y} r="41" fill="none" stroke="currentColor" stroke-width="1.5" stroke-dasharray="4 3" opacity="0.7" />
    {/if}
    <text x={x} y={y + 7} text-anchor="middle" font-size="20" fill="currentColor" font-family="monospace">{name}</text>
  {/each}
  <path d="M 118 78 C 150 50, 190 50, 212 66" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#dfa-arrow)" />
  <text x="165" y="52" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">1</text>
  <path d="M 268 78 C 300 50, 340 50, 362 66" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#dfa-arrow)" />
  <text x="315" y="52" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">1</text>
  <path d="M 230 128 C 230 160, 80 160, 52 120" fill="none" stroke="currentColor" stroke-width="1.5" marker-end="url(#dfa-arrow)" />
  <text x="150" y="162" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">0</text>
</svg>
<div class="mono flex items-center gap-2 mt-3 text-xs">
  <button on:click={step} disabled={done !== null} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 disabled:opacity-30 transition-colors">{T.step}</button>
  <button on:click={reset} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
  <span class="tabular-nums text-stone-500 dark:text-stone-400">{clean(input).slice(0, pos)}<strong class="text-stone-900 dark:text-stone-100">{clean(input).slice(pos)}</strong></span>
  {#if done !== null}
    <span class="ml-auto font-bold {done ? '' : 'text-stone-500 dark:text-stone-400'}">{done ? T.accept : T.reject}</span>
  {/if}
</div>
{#if log.length}
  <p class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400 tabular-nums mt-2">{log.join(' · ')}</p>
{/if}
