<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Entry = { key: string; value: string };

  $: T =
    locale === 'pt'
      ? {
          title: 'Tabela hash com encadeamento',
          key: 'Chave',
          value: 'Valor',
          insert: 'Inserir',
          search: 'Buscar',
          rehash: 'Rehash (dobrar)',
          clear: 'Limpar',
          slot: 'slot',
          load: 'fator de carga α = n/m',
          capacity: 'capacidade m',
          entries: 'itens n',
          collision: 'colisão',
          found: 'achado',
          absent: 'não está na tabela',
          inserted: 'inserido',
          updated: 'valor atualizado',
          rehashed: 'tabela dobrada e reespalhada',
          cleared: 'tabela zerada',
          empty: 'vazio',
          needKey: 'digite uma chave',
          hint: 'hash(chave) % m decide a gaveta; a corrente resolve a colisão.',
          high: 'α acima de 0,75: considere o rehash.',
          low: 'α baixo: as correntes ficam curtas.',
          example: 'Experimente ana, bia, caio e duda.'
        }
      : {
          title: 'Hash table with chaining',
          key: 'Key',
          value: 'Value',
          insert: 'Insert',
          search: 'Search',
          rehash: 'Rehash (double)',
          clear: 'Clear',
          slot: 'slot',
          load: 'load factor α = n/m',
          capacity: 'capacity m',
          entries: 'items n',
          collision: 'collision',
          found: 'found',
          absent: 'not in the table',
          inserted: 'inserted',
          updated: 'value updated',
          rehashed: 'table doubled and rehashed',
          cleared: 'table cleared',
          empty: 'empty',
          needKey: 'type a key',
          hint: 'hash(key) % m picks the bucket; the chain resolves collisions.',
          high: 'α above 0.75: consider rehashing.',
          low: 'α is low: chains stay short.',
          example: 'Try ana, bia, caio and duda.'
        };

  let m = 4;
  let buckets: Entry[][] = Array.from({ length: m }, () => []);
  let n = 0;
  let keyInput = '';
  let valueInput = '';
  let message: string | null = null;
  let lastSlot: number | null = null;
  let lastKey = '';

  function hashKey(key: string): number {
    let h = 5381;
    for (let i = 0; i < key.length; i++) h = (h * 33 + key.charCodeAt(i)) % 2147483647;
    return h;
  }

  function slotOf(key: string): number {
    return hashKey(key) % m;
  }

  function rebuild(size: number) {
    const next: Entry[][] = Array.from({ length: size }, () => []);
    for (const bucket of buckets) {
      for (const entry of bucket) {
        const slot = hashKey(entry.key) % size;
        next[slot].push(entry);
      }
    }
    buckets = next;
    m = size;
  }

  function insert() {
    const key = keyInput.trim();
    const value = valueInput.trim();
    if (!key) {
      message = T.needKey;
      return;
    }
    const slot = slotOf(key);
    lastSlot = slot;
    lastKey = key;
    const existing = buckets[slot].find((e) => e.key === key);
    if (existing) {
      existing.value = value;
      message = `${T.updated}: ${key} → ${value} · ${T.slot} ${slot}`;
    } else {
      buckets[slot].push({ key, value });
      n += 1;
      message = `${T.inserted}: ${key} → ${value} · ${T.slot} ${slot}`;
    }
    buckets = buckets;
    keyInput = '';
    valueInput = '';
  }

  function search() {
    const key = keyInput.trim();
    if (!key) {
      message = T.needKey;
      return;
    }
    const slot = slotOf(key);
    lastSlot = slot;
    lastKey = key;
    const found = buckets[slot].find((e) => e.key === key);
    message = found
      ? `${T.found}: ${key} → ${found.value} · ${T.slot} ${slot}`
      : `${T.absent}: ${key} · ${T.slot} ${slot}`;
  }

  function rehash() {
    rebuild(m * 2);
    lastSlot = null;
    lastKey = '';
    message = `${T.rehashed} · m = ${m}`;
  }

  function clear() {
    m = 4;
    buckets = Array.from({ length: m }, () => []);
    n = 0;
    lastSlot = null;
    lastKey = '';
    message = T.cleared;
  }

  $: alpha = n / m;
  $: alphaLabel = alpha.toFixed(2);
  $: highLoad = alpha > 0.75;
  $: previewSlot = keyInput.trim() ? slotOf(keyInput.trim()) : null;
  $: focusedSlot = lastSlot;
  $: shownMessage = message ?? T.example;
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">
      {T.capacity} {m} · {T.entries} {n} · α = {alphaLabel}
    </p>
  </div>

  <form class="flex flex-wrap items-end gap-2" on:submit|preventDefault={insert}>
    <label class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400">
      <span class="block mb-1">{T.key}</span>
      <input
        bind:value={keyInput}
        class="w-28 rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1.5 text-sm mono"
        autocomplete="off"
        spellcheck="false"
      />
    </label>
    <label class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400">
      <span class="block mb-1">{T.value}</span>
      <input
        bind:value={valueInput}
        class="w-28 rounded-lg border border-stone-300 dark:border-stone-700 bg-transparent px-2 py-1.5 text-sm mono"
        autocomplete="off"
        spellcheck="false"
      />
    </label>
    <button type="submit" class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 transition-colors">{T.insert}</button>
    <button type="button" on:click={search} class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 transition-colors">{T.search}</button>
    <button type="button" on:click={rehash} class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 transition-colors">{T.rehash}</button>
    <button type="button" on:click={clear} class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 text-xs font-bold hover:border-stone-500 transition-colors">{T.clear}</button>
  </form>

  <div class="mono flex flex-wrap items-center gap-x-4 gap-y-1 mt-3 text-[0.625rem] text-stone-500 dark:text-stone-400">
    <span>{T.hint}</span>
    {#if previewSlot !== null}
      <span class="text-amber-600 dark:text-amber-400">hash({keyInput.trim()}) % {m} = {previewSlot}</span>
    {/if}
  </div>

  <div class="grid gap-2 mt-4" style="grid-template-columns: repeat({m}, minmax(0, 1fr));">
    {#each buckets as bucket, slot}
      <div class="rounded-lg border {slot === focusedSlot ? 'border-amber-600 dark:border-amber-400' : 'border-stone-200 dark:border-stone-800'} p-2 min-h-[92px]">
        <p class="mono text-[0.625rem] text-stone-500 dark:text-stone-400 mb-1">{T.slot} {slot}</p>
        {#if bucket.length === 0}
          <p class="mono text-[0.625rem] text-stone-400 dark:text-stone-500">{T.empty}</p>
        {:else}
          <ul class="space-y-1">
            {#each bucket as entry, at}
              <li class="mono text-[0.6875rem] leading-tight">
                {#if at > 0}<span class="text-amber-600 dark:text-amber-400">↳ {T.collision}</span>{/if}
                <span class="block">{entry.key}{entry.value ? ` → ${entry.value}` : ''}</span>
              </li>
            {/each}
          </ul>
        {/if}
      </div>
    {/each}
  </div>

  <div class="mono flex items-center justify-between gap-2 mt-3 text-[0.625rem] text-stone-500 dark:text-stone-400">
    <span>{T.load}: {alphaLabel}</span>
    <span class={highLoad ? 'text-amber-600 dark:text-amber-400' : ''}>{highLoad ? T.high : T.low}</span>
  </div>

  <p class="mono text-xs text-stone-600 dark:text-stone-300 mt-3 min-h-[18px]" aria-live="polite">{shownMessage}</p>
</div>
