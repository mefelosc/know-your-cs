<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: pt = locale === 'pt';

  // 4 linhas x 8 furos: um cartão perfurado estilo Jacquard (tecelagem) / Hollerith (regra cega).
  let rows: boolean[][] = [
    [false, true, true, false, false, true, true, false],
    [true, false, false, true, true, false, false, true],
    [true, false, false, false, false, false, false, true],
    [false, true, false, true, true, false, true, false]
  ];

  let activeRow = 0;

  function toggleHole(r: number, c: number) {
    rows = rows.map((row, ri) => (ri === r ? row.map((v, ci) => (ci === c ? !v : v)) : row));
    activeRow = r;
  }

  function applyPreset(kind: 'weave' | 'census' | 'clear') {
    if (kind === 'weave') {
      rows = [
        [true, false, true, false, true, false, true, false],
        [false, true, false, true, false, true, false, true],
        [true, false, true, false, true, false, true, false],
        [false, true, false, true, false, true, false, true]
      ];
    } else if (kind === 'census') {
      rows = [
        [false, false, true, false, false, false, true, false],
        [false, true, false, false, false, false, true, true],
        [true, false, false, false, false, true, false, true],
        [false, false, false, true, false, false, true, false]
      ];
    } else {
      rows = Array.from({ length: 4 }, () => Array(8).fill(false));
    }
    activeRow = 0;
  }

  $: totalHoles = rows.reduce((sum, r) => sum + r.filter(Boolean).length, 0);
  $: activeBits = rows[activeRow].map((v) => (v ? '1' : '0')).join('');
  $: activeDecimal = parseInt(activeBits, 2);
</script>

<div class="space-y-4">
  <div class="flex flex-wrap items-center justify-between gap-2">
    <p class="text-[0.8125rem] text-stone-600 dark:text-stone-400">
      {pt
        ? 'Clique em qualquer posição do cartão para furar (1) ou tampar (0). A máquina só enxerga onde o pino passa.'
        : 'Click any slot on the card to punch (1) or plug (0). The machine only senses where a pin passes through.'}
    </p>
    <div class="flex flex-wrap gap-1.5">
      <button
        type="button"
        on:click={() => applyPreset('weave')}
        class="mono rounded-lg border border-stone-300 px-2.5 py-1 text-[0.6875rem] font-semibold hover:border-stone-500 dark:border-stone-700"
      >{pt ? 'Xadrez Jacquard' : 'Jacquard weave'}</button>
      <button
        type="button"
        on:click={() => applyPreset('census')}
        class="mono rounded-lg border border-stone-300 px-2.5 py-1 text-[0.6875rem] font-semibold hover:border-stone-500 dark:border-stone-700"
      >{pt ? 'Censo 1890' : '1890 Census'}</button>
      <button
        type="button"
        on:click={() => applyPreset('clear')}
        class="mono rounded-lg border border-stone-300 px-2.5 py-1 text-[0.6875rem] font-semibold hover:border-stone-500 dark:border-stone-700"
      >{pt ? 'Limpar' : 'Clear'}</button>
    </div>
  </div>

  <div class="grid gap-4 sm:grid-cols-[minmax(0,1fr)_minmax(0,0.8fr)]">
    <!-- Cartão perfurado clicável -->
    <div class="rounded-2xl border border-stone-300 bg-white/80 p-3.5 dark:border-stone-700 dark:bg-stone-950/60">
      <p class="mono mb-2 text-[0.625rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
        {pt ? 'Cartão de entrada (4 linhas × 8 colunas)' : 'Input card (4 rows × 8 columns)'}
      </p>
      <div class="space-y-1.5">
        {#each rows as row, r}
          <div class="flex items-center gap-1.5">
            <button
              type="button"
              on:click={() => (activeRow = r)}
              class="mono w-7 shrink-0 rounded px-1 py-1 text-[0.625rem] font-bold tabular-nums {activeRow === r
                ? 'bg-amber-500/20 text-amber-800 dark:text-amber-200'
                : 'text-stone-400 hover:text-stone-700 dark:hover:text-stone-200'}"
              title={pt ? `Selecionar linha ${r + 1}` : `Select row ${r + 1}`}
            >L{r + 1}</button>
            <div class="grid flex-1 grid-cols-8 gap-1">
              {#each row as hole, c}
                <button
                  type="button"
                  on:click={() => toggleHole(r, c)}
                  aria-pressed={hole}
                  aria-label={`${pt ? 'Linha' : 'Row'} ${r + 1}, ${pt ? 'coluna' : 'column'} ${c + 1}: ${hole ? (pt ? 'furado' : 'punched') : (pt ? 'fechado' : 'solid')}`}
                  class="mono grid h-8 place-items-center rounded-md border text-[0.6875rem] font-bold transition-colors {hole
                    ? 'border-stone-900 bg-stone-900 text-stone-50 dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                    : 'border-stone-300 bg-stone-100/60 text-stone-400 hover:border-stone-500 dark:border-stone-700 dark:bg-stone-900/70 dark:text-stone-500'}"
                >{hole ? '●' : '·'}</button>
              {/each}
            </div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Saída física / regra cega -->
    <div class="flex flex-col justify-between rounded-2xl border border-stone-200 bg-stone-100/70 p-3.5 dark:border-stone-800 dark:bg-white/[0.03]">
      <div>
        <p class="mono text-[0.625rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400">
          {pt ? 'Saída tecida (regra fixa)' : 'Woven output (fixed rule)'}
        </p>
        <div class="mt-2 space-y-1" aria-hidden="true">
          {#each rows as row, r}
            <div class="grid grid-cols-8 gap-0.5 rounded p-0.5 {activeRow === r ? 'ring-1 ring-amber-500/70' : ''}">
              {#each row as hole}
                <span class="h-4 rounded-[3px] {hole ? 'bg-amber-600 dark:bg-amber-400' : 'bg-stone-300/70 dark:bg-stone-800'}"></span>
              {/each}
            </div>
          {/each}
        </div>
      </div>

      <div class="mono mt-3 space-y-1 border-t border-stone-200 pt-2.5 text-[0.71875rem] tabular-nums text-stone-600 dark:border-stone-800 dark:text-stone-300">
        <p>{pt ? `Linha L${activeRow + 1}:` : `Row L${activeRow + 1}:`} <strong>{activeBits}</strong> ({activeDecimal})</p>
        <p>{pt ? 'Furos ativos (circuitos fechados):' : 'Active holes (closed circuits):'} <strong>{totalHoles}/32</strong></p>
      </div>
    </div>
  </div>
</div>
