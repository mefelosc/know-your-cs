<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Gate = 'AND' | 'OR' | 'NAND' | 'NOR' | 'XOR';
  type Tab = 'gates' | 'adder';

  const GATES: Gate[] = ['AND', 'OR', 'NAND', 'NOR', 'XOR'];

  // linhas na ordem (A,B) = (0,0), (0,1), (1,0), (1,1)
  const TRUTH: Record<Gate, number[][]> = {
    AND: [[0, 0, 0], [0, 1, 0], [1, 0, 0], [1, 1, 1]],
    OR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 1]],
    NAND: [[0, 0, 1], [0, 1, 1], [1, 0, 1], [1, 1, 0]],
    NOR: [[0, 0, 1], [0, 1, 0], [1, 0, 0], [1, 1, 0]],
    XOR: [[0, 0, 0], [0, 1, 1], [1, 0, 1], [1, 1, 0]]
  };

  const IEC: Record<Gate, string> = { AND: '&', OR: '≥1', NAND: '&', NOR: '≥1', XOR: '=1' };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const DIM = 'text-stone-400 dark:text-stone-600';

  $: T =
    locale === 'pt'
      ? {
          title: 'Bancada de portas lógicas',
          tabGates: 'portas básicas',
          tabAdder: 'somador completo',
          gate: 'porta',
          truth: 'tabela-verdade',
          sum: 'Soma',
          carry: 'Vai-um',
          decimal: 'valor decimal',
          result: 'resultado',
          noteGates: '1 acende o fio em âmbar; a linha ativa da tabela é a combinação atual.',
          noteAdder: 'o somador completo soma três bits e devolve dois: Soma e Vai-um.',
          symBasic: 'Símbolo da porta de duas entradas',
          symAdder: 'Circuito do somador completo com duas portas XOR, duas AND e uma OR'
        }
      : {
          title: 'Logic gate bench',
          tabGates: 'basic gates',
          tabAdder: 'full adder',
          gate: 'gate',
          truth: 'truth table',
          sum: 'Sum',
          carry: 'Carry',
          decimal: 'decimal value',
          result: 'result',
          noteGates: '1 lights the wire amber; the active table row is the current combination.',
          noteAdder: 'the full adder adds three bits and returns two: Sum and Carry.',
          symBasic: 'Two-input gate symbol',
          symAdder: 'Full adder circuit with two XOR, two AND, and one OR gate'
        };

  let tab: Tab = 'gates';
  let gate: Gate = 'AND';
  let a = 0;
  let b = 0;
  let faA = 0;
  let faB = 0;
  let faCin = 0;

  $: out = TRUTH[gate][a * 2 + b][2];
  $: activeRow = a * 2 + b;
  $: curved = gate === 'OR' || gate === 'NOR' || gate === 'XOR';
  $: inverting = gate === 'NAND' || gate === 'NOR';
  $: inputEnd = gate === 'XOR' ? 106 : curved ? 116 : 110;

  $: s1 = faA ^ faB;
  $: sum = s1 ^ faCin;
  $: c1 = faA & faB;
  $: c2 = s1 & faCin;
  $: cout = c1 | c2;
  $: total = faA + faB + faCin;
  $: activeAdder = faA * 4 + faB * 2 + faCin;

  function toggle(v: number): number {
    return v ? 0 : 1;
  }

  const ADDER_ROWS: number[][] = [
    [0, 0, 0, 0, 0],
    [0, 0, 1, 1, 0],
    [0, 1, 0, 1, 0],
    [0, 1, 1, 0, 1],
    [1, 0, 0, 1, 0],
    [1, 0, 1, 0, 1],
    [1, 1, 0, 0, 1],
    [1, 1, 1, 1, 1]
  ];
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <span class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-0.5 text-[0.625rem] font-bold text-stone-600 dark:text-stone-300">
      {tab === 'gates' ? `${gate} · ${IEC[gate]}` : 'Σ · 3 bits'}
    </span>
  </div>

  <div class="flex gap-1.5" role="tablist" aria-label={T.title}>
    <button
      type="button"
      role="tab"
      aria-selected={tab === 'gates'}
      on:click={() => (tab = 'gates')}
      class="mono flex-1 rounded-lg border px-3 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors {tab === 'gates' ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
    >{T.tabGates}</button>
    <button
      type="button"
      role="tab"
      aria-selected={tab === 'adder'}
      on:click={() => (tab = 'adder')}
      class="mono flex-1 rounded-lg border px-3 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors {tab === 'adder' ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
    >{T.tabAdder}</button>
  </div>

  {#if tab === 'gates'}
    <div role="tabpanel" aria-label={T.tabGates}>
      <div class="mt-3 flex flex-wrap gap-1.5" role="group" aria-label={T.gate}>
        {#each GATES as g}
          <button
            type="button"
            aria-pressed={gate === g}
            on:click={() => (gate = g)}
            class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] font-bold motion-safe:transition-colors {gate === g ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 dark:text-stone-500 hover:border-stone-500'}"
          >{g}</button>
        {/each}
      </div>

      <div class="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px] items-start">
        <div>
          <svg
            viewBox="0 0 360 200"
            class="w-full h-auto"
            role="img"
            aria-label="{T.symBasic}: {gate}"
          >
            <!-- fios de entrada -->
            <line x1="60" y1="70" x2={inputEnd} y2="70" stroke="currentColor" stroke-width="2" class={a === 1 ? AMBER : DIM} />
            <line x1="60" y1="110" x2={inputEnd} y2="110" stroke="currentColor" stroke-width="2" class={b === 1 ? AMBER : DIM} />

            <!-- corpo da porta -->
            {#if curved}
              <path
                d="M 110 50 Q 142 52 180 90 Q 142 128 110 130 Q 126 90 110 50 Z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
              />
              {#if gate === 'XOR'}
                <path d="M 100 50 Q 116 90 100 130" fill="none" stroke="currentColor" stroke-width="2" />
              {/if}
            {:else}
              <path
                d="M 110 50 L 140 50 A 40 40 0 0 1 140 130 L 110 130 Z"
                fill="none"
                stroke="currentColor"
                stroke-width="2"
                stroke-linejoin="round"
              />
            {/if}

            {#if inverting}
              <circle cx="186" cy="90" r="6" fill="none" stroke="currentColor" stroke-width="2" />
              <line x1="192" y1="90" x2="250" y2="90" stroke="currentColor" stroke-width="2" class={out === 1 ? AMBER : DIM} />
            {:else}
              <line x1="180" y1="90" x2="250" y2="90" stroke="currentColor" stroke-width="2" class={out === 1 ? AMBER : DIM} />
            {/if}

            <!-- terminais -->
            <circle cx="60" cy="70" r="4.5" fill="currentColor" class={a === 1 ? AMBER : DIM} />
            <circle cx="60" cy="110" r="4.5" fill="currentColor" class={b === 1 ? AMBER : DIM} />
            <circle cx="250" cy="90" r="4.5" fill="currentColor" class={out === 1 ? AMBER : DIM} />
            <text x="46" y="74" text-anchor="end" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">A</text>
            <text x="46" y="114" text-anchor="end" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">B</text>
            <text x="262" y="94" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">Y</text>

            <text x="180" y="168" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.45" font-family="monospace">{IEC[gate]}</text>
          </svg>

          <div class="mt-2 grid grid-cols-3 gap-2">
            <button
              type="button"
              aria-pressed={a === 1}
              on:click={() => (a = toggle(a))}
              class="mono rounded-lg border py-2 text-sm font-bold tabular-nums motion-safe:transition-colors {a === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10' : 'border-stone-300 dark:border-stone-700 text-stone-500 hover:border-stone-500'}"
            >A = {a}</button>
            <button
              type="button"
              aria-pressed={b === 1}
              on:click={() => (b = toggle(b))}
              class="mono rounded-lg border py-2 text-sm font-bold tabular-nums motion-safe:transition-colors {b === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10' : 'border-stone-300 dark:border-stone-700 text-stone-500 hover:border-stone-500'}"
            >B = {b}</button>
            <div class="mono rounded-lg border py-2 text-center text-sm font-bold tabular-nums {out === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300' : 'border-stone-200 dark:border-stone-800 text-stone-400 dark:text-stone-500'}">
              Y = {out}
            </div>
          </div>
        </div>

        <div>
          <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.truth}</p>
          <table class="w-full mono text-[0.6875rem] tabular-nums text-center">
            <thead>
              <tr class="text-[0.625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">
                <th class="py-1 font-medium">A</th>
                <th class="py-1 font-medium">B</th>
                <th class="py-1 font-medium">Y</th>
              </tr>
            </thead>
            <tbody>
              {#each TRUTH[gate] as row, r}
                <tr class={r === activeRow ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-500 dark:text-stone-400'}>
                  <td class="py-1">{row[0]}</td>
                  <td class="py-1">{row[1]}</td>
                  <td class="py-1 font-bold">{row[2]}</td>
                </tr>
              {/each}
            </tbody>
          </table>
          <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.noteGates}</p>
        </div>
      </div>
    </div>
  {:else}
    <div role="tabpanel" aria-label={T.tabAdder}>
      <div class="mt-3 grid gap-4 sm:grid-cols-[minmax(0,1fr)_180px] items-start">
        <div>
          <svg
            viewBox="0 0 500 280"
            class="w-full h-auto"
            role="img"
            aria-label={T.symAdder}
          >
            <text x="34" y="54" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">A</text>
            <text x="34" y="78" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">B</text>
            <text x="34" y="244" text-anchor="end" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">Cin</text>

            <!-- entradas -->
            <path d="M 40 50 L 100 50" fill="none" stroke="currentColor" stroke-width="1.8" class={faA === 1 ? AMBER : DIM} />
            <path d="M 60 50 L 60 162 L 100 162" fill="none" stroke="currentColor" stroke-width="1.8" class={faA === 1 ? AMBER : DIM} />
            <path d="M 40 74 L 100 74" fill="none" stroke="currentColor" stroke-width="1.8" class={faB === 1 ? AMBER : DIM} />
            <path d="M 80 74 L 80 186 L 100 186" fill="none" stroke="currentColor" stroke-width="1.8" class={faB === 1 ? AMBER : DIM} />
            <circle cx="60" cy="50" r="2.4" fill="currentColor" class={faA === 1 ? AMBER : DIM} />
            <circle cx="80" cy="74" r="2.4" fill="currentColor" class={faB === 1 ? AMBER : DIM} />

            <!-- Cin -->
            <path d="M 40 240 L 230 240 L 230 106 L 250 106" fill="none" stroke="currentColor" stroke-width="1.8" class={faCin === 1 ? AMBER : DIM} />
            <path d="M 230 226 L 250 226" fill="none" stroke="currentColor" stroke-width="1.8" class={faCin === 1 ? AMBER : DIM} />
            <circle cx="230" cy="226" r="2.4" fill="currentColor" class={faCin === 1 ? AMBER : DIM} />

            <!-- s1 = A xor B -->
            <path d="M 154 62 L 190 62 L 190 82 L 250 82" fill="none" stroke="currentColor" stroke-width="1.8" class={s1 === 1 ? AMBER : DIM} />
            <path d="M 190 62 L 190 202 L 250 202" fill="none" stroke="currentColor" stroke-width="1.8" class={s1 === 1 ? AMBER : DIM} />
            <circle cx="190" cy="82" r="2.4" fill="currentColor" class={s1 === 1 ? AMBER : DIM} />

            <!-- portas -->
            <rect x="100" y="38" width="54" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
            <text x="127" y="67" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">=1</text>
            <rect x="250" y="70" width="54" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
            <text x="277" y="99" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">=1</text>
            <rect x="100" y="150" width="54" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
            <text x="127" y="179" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">&amp;</text>
            <rect x="250" y="190" width="54" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
            <text x="277" y="219" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">&amp;</text>
            <rect x="370" y="162" width="54" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
            <text x="397" y="191" text-anchor="middle" font-size="11" fill="currentColor" font-family="monospace">≥1</text>

            <!-- carry -->
            <path d="M 154 174 L 370 174" fill="none" stroke="currentColor" stroke-width="2" class={c1 === 1 ? AMBER : DIM} />
            <path d="M 304 214 L 340 214 L 340 198 L 370 198" fill="none" stroke="currentColor" stroke-width="2" class={c2 === 1 ? AMBER : DIM} />

            <!-- saídas -->
            <path d="M 304 94 L 436 94" fill="none" stroke="currentColor" stroke-width="1.8" class={sum === 1 ? AMBER : DIM} />
            <path d="M 424 186 L 444 186" fill="none" stroke="currentColor" stroke-width="1.8" class={cout === 1 ? AMBER : DIM} />
            <text x="444" y="98" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.sum}</text>
            <text x="452" y="190" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.carry}</text>
          </svg>

          <div class="mt-2 grid grid-cols-3 gap-2">
            <button
              type="button"
              aria-pressed={faA === 1}
              on:click={() => (faA = toggle(faA))}
              class="mono rounded-lg border py-2 text-xs font-bold tabular-nums motion-safe:transition-colors {faA === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10' : 'border-stone-300 dark:border-stone-700 text-stone-500 hover:border-stone-500'}"
            >A = {faA}</button>
            <button
              type="button"
              aria-pressed={faB === 1}
              on:click={() => (faB = toggle(faB))}
              class="mono rounded-lg border py-2 text-xs font-bold tabular-nums motion-safe:transition-colors {faB === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10' : 'border-stone-300 dark:border-stone-700 text-stone-500 hover:border-stone-500'}"
            >B = {faB}</button>
            <button
              type="button"
              aria-pressed={faCin === 1}
              on:click={() => (faCin = toggle(faCin))}
              class="mono rounded-lg border py-2 text-xs font-bold tabular-nums motion-safe:transition-colors {faCin === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 bg-amber-50 dark:bg-amber-400/10' : 'border-stone-300 dark:border-stone-700 text-stone-500 hover:border-stone-500'}"
            >Cin = {faCin}</button>
          </div>

          <div class="mt-2 grid grid-cols-2 gap-2">
            <div class="mono rounded-lg border py-2 text-center text-sm font-bold tabular-nums {sum === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300' : 'border-stone-200 dark:border-stone-800 text-stone-400 dark:text-stone-500'}">
              {T.sum} = {sum}
            </div>
            <div class="mono rounded-lg border py-2 text-center text-sm font-bold tabular-nums {cout === 1 ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300' : 'border-stone-200 dark:border-stone-800 text-stone-400 dark:text-stone-500'}">
              {T.carry} = {cout}
            </div>
          </div>

          <p class="mono mt-2 text-[0.75rem] tabular-nums text-stone-600 dark:text-stone-400">
            {T.decimal}: {faA} + {faB} + {faCin} =
            <strong class="text-amber-700 dark:text-amber-300">{total}</strong>
            <span class="opacity-40"> · </span>
            {T.result} = <span class="font-bold">{cout}{sum}₂</span>
          </p>
        </div>

        <div>
          <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.truth}</p>
          <table class="w-full mono text-[0.65625rem] tabular-nums text-center">
            <thead>
              <tr class="text-[0.5625rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">
                <th class="py-0.5 font-medium">A</th>
                <th class="py-0.5 font-medium">B</th>
                <th class="py-0.5 font-medium">Cin</th>
                <th class="py-0.5 font-medium">{T.sum}</th>
                <th class="py-0.5 font-medium">{T.carry}</th>
              </tr>
            </thead>
            <tbody>
              {#each ADDER_ROWS as row, r}
                <tr class={r === activeAdder ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900' : 'text-stone-500 dark:text-stone-400'}>
                  <td class="py-0.5">{row[0]}</td>
                  <td class="py-0.5">{row[1]}</td>
                  <td class="py-0.5">{row[2]}</td>
                  <td class="py-0.5 font-bold">{row[3]}</td>
                  <td class="py-0.5 font-bold">{row[4]}</td>
                </tr>
              {/each}
            </tbody>
          </table>
          <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.noteAdder}</p>
        </div>
      </div>
    </div>
  {/if}
</div>
