<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  let step = 1;
  const LAST = 5;

  $: T =
    locale === 'pt'
      ? {
          title: 'Referências em Python, passo a passo',
          step: 'Passo',
          of: 'de',
          prev: 'Anterior',
          next: 'Próximo',
          reset: 'Zerar',
          mutable: 'list · mutável',
          immutable: 'int · imutável',
          same: 'mesma lista (alias)',
          fresh: 'lista nova (cópia)',
          note1: 'reatribuir x cria outro inteiro;',
          note2: 'y continua no 10',
          note3: 'a is b → True · a is c → False',
          note4: 'a == c → True',
          legAlias: 'âmbar: objeto compartilhado',
          legCopy: 'cinza: objeto independente'
        }
      : {
          title: 'Python references, step by step',
          step: 'Step',
          of: 'of',
          prev: 'Previous',
          next: 'Next',
          reset: 'Reset',
          mutable: 'list · mutable',
          immutable: 'int · immutable',
          same: 'same list (alias)',
          fresh: 'new list (copy)',
          note1: 'rebinding x creates another integer;',
          note2: 'y stays at 10',
          note3: 'a is b → True · a is c → False',
          note4: 'a == c → True',
          legAlias: 'âmbar: objeto compartilhado',
          legCopy: 'cinza: objeto independente'
        };

  const NOTES: [string, string][] = [
    [
      'a = [1, 2, 3] cria a lista; a é uma etiqueta apontando para essa caixa.',
      'a = [1, 2, 3] creates the list; a is a label pointing at that box.'
    ],
    [
      'b = a copia a seta, não a lista: dois nomes, um objeto só.',
      'b = a copies the arrow, not the list: two names, a single object.'
    ],
    [
      'b.append(99) altera o objeto compartilhado, então a também vê 99. x = 11 só muda a seta de x; y continua 10.',
      'b.append(99) changes the shared object, so a also sees 99. x = 11 only moves the arrow of x; y stays 10.'
    ],
    [
      'c = a.copy() cria uma lista nova com o mesmo conteúdo: a is c é False, mas a == c é True.',
      'c = a.copy() creates a new list with the same contents: a is c is False, but a == c is True.'
    ],
    [
      'c.append(7) mexe só na lista de c. a e b continuam iguais; y nunca mudou porque inteiro é imutável.',
      'c.append(7) touches only the list of c. a and b stay the same; y never changed because integers are immutable.'
    ]
  ];

  $: abItems = step >= 3 ? [1, 2, 3, 99] : [1, 2, 3];
  $: hasB = step >= 2;
  $: hasC = step >= 4;
  $: cItems = step >= 5 ? [1, 2, 3, 99, 7] : [1, 2, 3, 99];
  $: xValue = step >= 3 ? 11 : 10;
  $: note = locale === 'pt' ? NOTES[step - 1][0] : NOTES[step - 1][1];

  function go(delta: number) {
    step = Math.min(LAST, Math.max(1, step + delta));
  }
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{T.step} {step} {T.of} {LAST}</p>
  </div>

  <svg viewBox="0 0 600 240" class="w-full h-auto" role="img" aria-label={T.title}>
    <defs>
      <marker id="pyref-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
        <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
      </marker>
    </defs>

    <!-- etiquetas de nome -->
    <rect x="18" y="30" width="44" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
    <text x="40" y="48" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">a</text>
    {#if hasB}
      <rect x="18" y="68" width="44" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
      <text x="40" y="86" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">b</text>
    {/if}
    {#if hasC}
      <rect x="18" y="150" width="44" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
      <text x="40" y="168" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">c</text>
    {/if}

    <!-- setas para o objeto mutável -->
    <line x1="66" y1="43" x2="186" y2="54" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#pyref-arrow)" />
    {#if hasB}
      <line x1="66" y1="81" x2="186" y2="70" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#pyref-arrow)" />
    {/if}
    {#if hasC}
      <line x1="66" y1="163" x2="186" y2="170" stroke="currentColor" stroke-width="2" marker-end="url(#pyref-arrow)" opacity="0.8" />
    {/if}

    <!-- caixa compartilhada -->
    <rect x="192" y="28" width="180" height="66" rx="9" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
    <text x="282" y="22" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.same}</text>
    {#each abItems as item, i}
      <rect x={204 + i * 39} y="44" width="32" height="32" rx="6" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.7" />
      <text x={220 + i * 39} y="65" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">{item}</text>
    {/each}

    <!-- caixa da cópia -->
    {#if hasC}
      <rect x="192" y="136" width="200" height="66" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.8" />
      <text x="292" y="130" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.fresh}</text>
      {#each cItems as item, i}
        <rect x={204 + i * 37} y="152" width="30" height="32" rx="6" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
        <text x={219 + i * 37} y="173" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">{item}</text>
      {/each}
    {/if}

    <!-- painel dos inteiros -->
    <line x1="410" y1="14" x2="410" y2="214" stroke="currentColor" stroke-width="1" opacity="0.2" />
    <text x="500" y="24" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.immutable}</text>

    <rect x="424" y="42" width="40" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
    <text x="444" y="60" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">x</text>
    <line x1="468" y1="55" x2="486" y2="55" stroke="currentColor" stroke-width="1.8" marker-end="url(#pyref-arrow)" opacity="0.8" />
    <rect x="492" y="40" width="72" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
    <text x="528" y="61" text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">{xValue}</text>

    {#if hasB}
      <rect x="424" y="96" width="40" height="26" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" />
      <text x="444" y="114" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">y</text>
      <line x1="468" y1="109" x2="486" y2="109" stroke="currentColor" stroke-width="1.8" marker-end="url(#pyref-arrow)" opacity="0.8" />
      <rect x="492" y="94" width="72" height="30" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
      <text x="528" y="115" text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">10</text>
    {/if}

    <text x="500" y="146" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.note1}</text>
    <text x="500" y="158" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.note2}</text>
    <text x="500" y="178" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.note3}</text>
    <text x="500" y="190" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.note4}</text>
  </svg>

  <p class="text-[0.8125rem] leading-relaxed text-stone-600 dark:text-stone-400 mt-2 min-h-[40px]" aria-live="polite">{note}</p>

  <div class="mono flex flex-wrap gap-x-4 gap-y-1 text-[0.625rem] text-stone-500 dark:text-stone-400">
    <span><span class="inline-block w-2 h-2 rounded-full bg-amber-600 dark:bg-amber-400 align-middle"></span> {T.legAlias}</span>
    <span><span class="inline-block w-2 h-2 rounded-full bg-stone-500 dark:bg-stone-400 align-middle"></span> {T.legCopy}</span>
  </div>

  <div class="mono flex items-center gap-2 text-xs mt-2">
    <button
      type="button"
      on:click={() => go(-1)}
      disabled={step <= 1}
      class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-1.5 hover:border-stone-500 disabled:opacity-30 transition-colors"
    >{T.prev}</button>
    <button
      type="button"
      on:click={() => go(1)}
      disabled={step >= LAST}
      class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-1.5 hover:border-stone-500 disabled:opacity-30 transition-colors"
    >{T.next}</button>
    <button
      type="button"
      on:click={() => (step = 1)}
      class="rounded-lg border border-stone-300 dark:border-stone-700 font-bold px-3 py-1.5 hover:border-stone-500 transition-colors"
    >{T.reset}</button>
    <span class="ml-auto tabular-nums text-stone-500 dark:text-stone-400">{step}/{LAST}</span>
  </div>
</div>
