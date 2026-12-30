<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: pt = locale === 'pt';

  let mode: 'abacus' | 'estimate' = 'abacus';
  // Dígitos posicionais: milhares, centenas, dezenas, unidades
  let digits = [1, 2, 3, 4];
  const PLACES = [1000, 100, 10, 1];

  function stepDigit(idx: number, delta: number) {
    const next = [...digits];
    let v = next[idx] + delta;
    if (v > 9) {
      next[idx] = 0;
      if (idx > 0) next[idx - 1] = Math.min(9, next[idx - 1] + 1);
    } else if (v < 0) {
      next[idx] = 0;
    } else {
      next[idx] = v;
    }
    digits = next;
  }

  $: totalAbacus = digits.reduce((acc, d, i) => acc + d * PLACES[i], 0);

  // Modo estimativa vs exato (mesma ideia da Etapa 3/6 de numeros-e-operacoes)
  const BASKETS = [
    { labelPt: 'Compra do mercado', labelEn: 'Grocery basket', items: [19.9, 14.8, 9.95, 11.1, 3.8] },
    { labelPt: 'Custo de servidor (mês)', labelEn: 'Monthly server bill', items: [48.5, 29.9, 19.2, 103.4, 8.9] },
    { labelPt: 'Tempo de build (s)', labelEn: 'Build stages (s)', items: [12.4, 38.7, 9.8, 21.3, 18.6] }
  ];
  let basketIdx = 0;
  let guess = '';
  let revealed = false;

  $: basket = BASKETS[basketIdx];
  $: exactSum = Number(basket.items.reduce((a, b) => a + b, 0).toFixed(2));
  $: roundedSum = basket.items.reduce((a, b) => a + Math.round(b / 5) * 5, 0);
  $: guessNum = Number(guess.replace(',', '.'));
  $: guessValid = guess.trim() !== '' && Number.isFinite(guessNum);
  $: errorPct = guessValid && exactSum > 0 ? Math.abs(guessNum - exactSum) / exactSum : null;

  function switchBasket(i: number) {
    basketIdx = i;
    guess = '';
    revealed = false;
  }
</script>

<div class="space-y-4">
  <div class="inline-flex rounded-lg border border-stone-300 p-0.5 text-[0.75rem] font-semibold dark:border-stone-700" role="tablist">
    <button
      type="button"
      role="tab"
      aria-selected={mode === 'abacus'}
      on:click={() => (mode = 'abacus')}
      class="rounded-md px-3 py-1 transition-colors {mode === 'abacus'
        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
        : 'text-stone-600 dark:text-stone-400'}"
    >{pt ? 'Valor posicional (Ábaco)' : 'Place value (Abacus)'}</button>
    <button
      type="button"
      role="tab"
      aria-selected={mode === 'estimate'}
      on:click={() => (mode = 'estimate')}
      class="rounded-md px-3 py-1 transition-colors {mode === 'estimate'
        ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900'
        : 'text-stone-600 dark:text-stone-400'}"
    >{pt ? 'Estimar antes de somar' : 'Estimate before summing'}</button>
  </div>

  {#if mode === 'abacus'}
    <div class="grid grid-cols-4 gap-2">
      {#each digits as d, i}
        <div class="rounded-2xl border border-stone-200 bg-white/80 p-3 text-center dark:border-stone-800 dark:bg-stone-950/60">
          <p class="mono text-[0.625rem] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400">×{PLACES[i]}</p>
          <p class="serif mt-1 text-3xl font-bold tabular-nums">{d}</p>
          <div class="mt-2 flex justify-center gap-1">
            <button
              type="button"
              on:click={() => stepDigit(i, -1)}
              aria-label={pt ? `Diminuir casa ${PLACES[i]}` : `Decrease ${PLACES[i]}s place`}
              class="mono h-7 w-7 rounded-lg border border-stone-300 text-xs font-bold hover:border-stone-500 dark:border-stone-700"
            >−</button>
            <button
              type="button"
              on:click={() => stepDigit(i, 1)}
              aria-label={pt ? `Aumentar casa ${PLACES[i]}` : `Increase ${PLACES[i]}s place`}
              class="mono h-7 w-7 rounded-lg border border-stone-300 text-xs font-bold hover:border-stone-500 dark:border-stone-700"
            >+</button>
          </div>
          <p class="mono mt-2 text-[0.6875rem] tabular-nums text-stone-500 dark:text-stone-400">{d * PLACES[i]}</p>
        </div>
      {/each}
    </div>
    <p class="mono text-[0.78125rem] tabular-nums text-stone-700 dark:text-stone-300">
      {digits.map((d, i) => `${d}×${PLACES[i]}`).join(' + ')} = <strong>{totalAbacus}</strong>
      <span class="ml-2 text-stone-500 dark:text-stone-400">
        ({pt ? 'passe de 9 na direita para ver o vai-um' : 'push past 9 on the right to see carry'})
      </span>
    </p>
  {:else}
    <div class="flex flex-wrap gap-1.5">
      {#each BASKETS as b, i}
        <button
          type="button"
          on:click={() => switchBasket(i)}
          class="mono rounded-full border px-2.5 py-1 text-[0.6875rem] font-semibold {basketIdx === i
            ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-900'
            : 'border-stone-300 text-stone-600 dark:border-stone-700 dark:text-stone-400'}"
        >{pt ? b.labelPt : b.labelEn}</button>
      {/each}
    </div>
    <div class="flex flex-wrap gap-2">
      {#each basket.items as n}
        <span class="mono rounded-xl border border-stone-200 bg-white/80 px-3 py-1.5 text-sm font-semibold tabular-nums dark:border-stone-800 dark:bg-stone-950/60">
          {n.toFixed(2)}
        </span>
      {/each}
    </div>
    <div class="flex flex-wrap items-center gap-2">
      <input
        type="text"
        inputmode="decimal"
        bind:value={guess}
        placeholder={pt ? 'Sua estimativa de cabeça...' : 'Your mental estimate...'}
        aria-label={pt ? 'Sua estimativa' : 'Your estimate'}
        class="mono w-56 rounded-xl border border-stone-300 bg-white/80 px-3 py-2 text-sm tabular-nums dark:border-stone-700 dark:bg-stone-950/60"
      />
      <button
        type="button"
        on:click={() => (revealed = true)}
        class="rounded-xl bg-stone-900 px-4 py-2 text-xs font-bold text-white hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
      >{pt ? 'Conferir conta' : 'Check total'}</button>
    </div>
    {#if revealed}
      <div class="rounded-2xl border border-stone-200 bg-stone-100/70 p-3.5 text-[0.8125rem] dark:border-stone-800 dark:bg-white/[0.03]">
        <p class="mono tabular-nums">
          {pt ? 'Soma exata:' : 'Exact sum:'} <strong>{exactSum.toFixed(2)}</strong> ·
          {pt ? 'Arredondando de 5 em 5:' : 'Rounded to nearest 5:'} <strong>{roundedSum}</strong>
        </p>
        {#if errorPct !== null}
          <p class="mt-1 text-stone-700 dark:text-stone-300">
            {errorPct <= 0.1
              ? pt
                ? `✓ Ótima ordem de grandeza (erro de ${(errorPct * 100).toFixed(1)}%, abaixo de 10%).`
                : `✓ Solid order of magnitude (${(errorPct * 100).toFixed(1)}% off, under 10%).`
              : pt
                ? `Sua estimativa ficou ${(errorPct * 100).toFixed(1)}% distante. Tente arredondar cada número para múltiplos de 5 antes de somar.`
                : `Your estimate was ${(errorPct * 100).toFixed(1)}% off. Try rounding each item to a multiple of 5 before adding.`}
          </p>
        {/if}
      </div>
    {/if}
  {/if}
</div>
