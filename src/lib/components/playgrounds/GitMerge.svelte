<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Phase = 'branches' | 'conflict' | 'done';

  let phase: Phase = 'branches';
  let pick: 'ours' | 'theirs' | null = null;

  $: line1 = locale === 'pt' ? 'linha 1: ok' : 'line 1: ok';
  $: line3 = locale === 'pt' ? 'linha 3: ok' : 'line 3: ok';
  $: mainVer = locale === 'pt' ? 'VERSÃO: main' : 'VERSION: main';
  $: featVer = locale === 'pt' ? 'VERSÃO: feature' : 'VERSION: feature';
  $: MAIN = [line1, mainVer, line3];
  $: FEAT = [line1, featVer, line3];

  function merge() {
    phase = 'conflict';
    pick = null;
  }

  function reset() {
    phase = 'branches';
    pick = null;
  }

  $: T =
    locale === 'pt'
      ? {
          main: 'main: A──B',
          feat: 'feature: A──C (mesma linha!)',
          merge: 'Mergear feature em main',
          conflict: 'CONFLITO em config.txt: as duas mudaram a linha 2. Escolha um lado.',
          ours: 'ficar com main',
          theirs: 'ficar com feature',
          done: 'Merge concluído: histórico preservado, conflito resolvido.',
          reset: 'Zerar'
        }
      : {
          main: 'main: A──B',
          feat: 'feature: A──C (same line!)',
          merge: 'Merge feature into main',
          conflict: 'CONFLICT in config.txt: both changed line 2. Pick a side.',
          ours: 'keep main',
          theirs: 'keep feature',
          done: 'Merge done: history kept, conflict resolved.',
          reset: 'Reset'
        };
</script>

<div class="mono grid sm:grid-cols-2 gap-2 mb-3 text-xs">
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 px-4 py-3">
    <p class="font-bold mb-1">main</p>
    {#each MAIN as line}<p class="tabular-nums">{line}</p>{/each}
  </div>
  <div class="rounded-xl border border-stone-200 dark:border-stone-800 px-4 py-3">
    <p class="font-bold mb-1">feature</p>
    {#each FEAT as line}<p class="tabular-nums">{line}</p>{/each}
  </div>
</div>
<p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mb-3">{T.main} · {T.feat}</p>

{#if phase === 'branches'}
  <button on:click={merge} class="mono rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 text-xs font-bold px-4 py-2.5 hover:opacity-90 transition-opacity">git merge feature</button>
{:else if phase === 'conflict'}
  <pre class="mono rounded-xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-4 py-3 text-xs leading-relaxed overflow-x-auto">{line1}
&lt;&lt;&lt;&lt;&lt;&lt;&lt; HEAD (main)
{mainVer}
=======
{featVer}
&gt;&gt;&gt;&gt;&gt;&gt;&gt; feature</pre>
  <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mt-3 mb-2">{T.conflict}</p>
  <div class="mono flex gap-2 text-xs">
    <button on:click={() => ((pick = 'ours'), (phase = 'done'))} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.ours}</button>
    <button on:click={() => ((pick = 'theirs'), (phase = 'done'))} class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.theirs}</button>
  </div>
{:else}
  <pre class="mono rounded-xl bg-stone-900 text-stone-100 dark:bg-black dark:border dark:border-stone-800 px-4 py-3 text-xs leading-relaxed overflow-x-auto">{line1}
{pick === 'ours' ? mainVer : featVer}
{line3}</pre>
  <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400 mt-2">✓ {T.done}</p>
  <button on:click={reset} class="mono mt-2 rounded-lg border border-stone-300 dark:border-stone-700 text-xs font-bold px-4 py-2 hover:border-stone-500 transition-colors">{T.reset}</button>
{/if}
