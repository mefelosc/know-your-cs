<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  interface Sentence {
    label: string;
    tokens: string[];
    query: number;
    focus: Record<number, Record<number, number>>;
  }

  $: T =
    locale === 'pt'
      ? {
          title: 'self-attention · uma linha por vez',
          subtitle: 'Q·Kᵀ / √d → softmax · d = 4',
          sentence: 'frase',
          sent1: 'pronome',
          sent2: 'sintaxe',
          instruction: 'clique em uma palavra para usá-la como Query.',
          query: 'Query',
          querySub: 'palavra clicada',
          attention: 'linhas de atenção',
          target: 'token · Key',
          weight: 'peso',
          score: 'score',
          top: 'maior peso',
          sum: 'os pesos da linha somam 100%',
          note: 'O softmax transforma scores em uma distribuição: linhas mais grossas carregam mais peso. Ao clicar em “ele”, o modelo concentra a atenção em “cartão” — é assim que a referência do pronome é resolvida dentro do contexto.',
          aria: 'Visualizador de self-attention. A frase aparece em palavras clicáveis; a palavra escolhida vira a Query. Abaixo, o painel mostra o score Q·Kᵀ dividido por raiz de d, a barra de peso depois do softmax e a linha de atenção de espessura proporcional ao peso. O maior peso fica em âmbar.'
        }
      : {
          title: 'self-attention · one row at a time',
          subtitle: 'Q·Kᵀ / √d → softmax · d = 4',
          sentence: 'sentence',
          sent1: 'pronoun',
          sent2: 'syntax',
          instruction: 'click any word to use it as the Query.',
          query: 'Query',
          querySub: 'clicked word',
          attention: 'attention lines',
          target: 'token · Key',
          weight: 'weight',
          score: 'score',
          top: 'top weight',
          sum: 'the row weights sum to 100%',
          note: 'Softmax turns scores into a distribution: thicker lines carry more weight. Click “it” and the model concentrates on “card” — that is how pronoun reference is resolved inside the context.',
          aria: 'Self-attention visualizer. The sentence appears as clickable words; the chosen word becomes the Query. Below, the panel shows the Q·Kᵀ score divided by the square root of d, the weight bar after softmax, and the attention line whose thickness follows the weight. The largest weight is amber.'
        };

  function buildSentences(loc: 'pt' | 'en', sent1: string, sent2: string): Sentence[] {
    return loc === 'pt'
      ? [
          {
            label: sent1,
            tokens: ['O', 'banco', 'bloqueou', 'o', 'cartão', 'porque', 'ele', 'expirou'],
            query: 6,
            focus: { 6: { 4: 4.6, 1: 1.3, 2: 0.7 } }
          },
          {
            label: sent2,
            tokens: ['Pilha', 'cresce', 'para', 'baixo,', 'heap', 'cresce', 'para', 'cima'],
            query: 1,
            focus: { 1: { 0: 3.8, 4: 0.5 }, 5: { 4: 3.8, 0: 0.5 } }
          }
        ]
      : [
          {
            label: sent1,
            tokens: ['The', 'bank', 'blocked', 'the', 'card', 'because', 'it', 'expired'],
            query: 6,
            focus: { 6: { 4: 4.6, 1: 1.3, 2: 0.7 } }
          },
          {
            label: sent2,
            tokens: ['The', 'stack', 'grows', 'down,', 'the', 'heap', 'grows', 'up'],
            query: 2,
            focus: { 2: { 1: 3.8, 5: 0.5 }, 6: { 5: 3.8, 1: 0.5 } }
          }
        ];
  }

  $: SENTENCES = buildSentences(locale, T.sent1, T.sent2);

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
  const BAR_X = 214;
  const BAR_MAX = 280;
  const ROW_TOP = 164;
  const ROW_STEP = 31;

  let sid = 0;
  let qi = 6;

  function rawScore(sentence: Sentence, q: number, k: number): number {
    let value = 0.55 + 0.4 * Math.abs(Math.sin(q * 1.7 + k * 0.9));
    if (q === k) value += 1.9;
    if (Math.abs(q - k) === 1) value += 0.75;
    const boost = sentence.focus[q]?.[k];
    if (boost !== undefined) value = Math.max(value, boost);
    return value;
  }

  function chooseSentence(index: number) {
    sid = index;
    qi = SENTENCES[index].query;
  }

  $: sentence = SENTENCES[sid];
  $: tokens = sentence.tokens;
  $: scores = tokens.map((_, k) => rawScore(sentence, qi, k));
  $: exps = scores.map((value) => Math.exp(value / 2));
  $: denom = exps.reduce((a, b) => a + b, 0);
  $: weights = exps.map((value) => value / denom);
  $: maxWeight = Math.max(...weights);
  $: rawPct = weights.map((value) => value * 100);
  $: pcts = (() => {
    const out = rawPct.map((value) => Math.floor(value));
    let rest = 100 - out.reduce((a, b) => a + b, 0);
    const order = rawPct
      .map((value, i) => ({ i, frac: value - Math.floor(value) }))
      .sort((a, b) => b.frac - a.frac);
    let k = 0;
    while (rest > 0) {
      out[order[k % order.length].i] += 1;
      rest -= 1;
      k += 1;
    }
    return out;
  })();
  $: rows = tokens.map((token, k) => {
    const weight = weights[k];
    return {
      token,
      k,
      score: scores[k],
      weight,
      pct: pcts[k],
      hot: weight === maxWeight,
      y: ROW_TOP + k * ROW_STEP
    };
  });
  $: top = rows.reduce((a, b) => (b.weight > a.weight ? b : a));
  $: queryToken = tokens[qi];
  $: height = ROW_TOP + tokens.length * ROW_STEP + 18;
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500 mt-0.5">{T.subtitle}</p>
    </div>
    <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.instruction}</p>
  </div>

  <div class="flex flex-wrap items-center gap-1.5">
    <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.sentence}</span>
    {#each SENTENCES as option, i}
      <button
        type="button"
        aria-pressed={sid === i}
        on:click={() => chooseSentence(i)}
        class="mono rounded-md border px-2 py-1 text-[0.625rem] font-bold motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {sid === i ? 'border-stone-500 bg-stone-100 dark:bg-white/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
      >{i + 1} · {option.label}</button>
    {/each}
  </div>

  <div class="mt-2 flex flex-wrap gap-1.5" role="group" aria-label={T.sentence}>
    {#each tokens as token, i}
      <button
        type="button"
        aria-pressed={qi === i}
        on:click={() => (qi = i)}
        class="mono rounded-md border px-2 py-1 text-[0.6875rem] motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {qi === i ? 'border-amber-600 dark:border-amber-400 bg-amber-500/10 font-bold ' + AMBER : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300 hover:border-stone-400'}"
      >{token}</button>
    {/each}
  </div>

  <div class="mt-3 rounded-lg border border-stone-200/70 dark:border-stone-800/70 bg-stone-50/50 dark:bg-white/[0.02]">
    <svg viewBox="0 0 760 {height}" class="w-full h-auto" role="img" aria-label={T.aria}>
      <title>{T.title}</title>
      <defs>
        <marker id="attw-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
          <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
        </marker>
      </defs>

      <rect x="20" y="28" width="154" height="56" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.4" />
      <text x="32" y="47" font-size="8" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace" font-weight="700">{T.query}</text>
      <text x="32" y="55" font-size="6.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.querySub}</text>
      <text x="32" y="73" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{queryToken}</text>

      <text x="196" y="46" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.attention}</text>
      <text x="196" y="60" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">w = softmax(Q·Kᵀ / √d)</text>
      <text x="740" y="46" text-anchor="end" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.weight} · d = 4</text>

      <text x={BAR_X} y="142" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.weight}</text>
      <text x="502" y="142" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">%</text>
      <text x="552" y="142" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.target}</text>
      <text x="740" y="142" text-anchor="end" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.score}</text>

      {#each rows as row}
        {#if row.k > 0}
          <line x1="20" y1={row.y - ROW_STEP / 2} x2="740" y2={row.y - ROW_STEP / 2} stroke="currentColor" stroke-width="0.7" opacity="0.08" />
        {/if}
        <line
          x1="177"
          y1="76"
          x2={BAR_X - 5}
          y2={row.y}
          stroke="currentColor"
          stroke-width={0.6 + row.weight * 7}
          stroke-linecap="round"
          class={row.hot ? AMBER : undefined}
          opacity={row.hot ? 1 : 0.18 + row.weight * 0.8}
        />
        <rect
          x={BAR_X}
          y={row.y - 6}
          width={Math.max(2, row.weight * BAR_MAX)}
          height="12"
          rx="2"
          fill="currentColor"
          class={row.hot ? AMBER : 'text-stone-400 dark:text-stone-500'}
          opacity={row.hot ? 0.9 : 0.5}
        />
        <text
          x="502"
          y={row.y + 3.5}
          font-size="8"
          font-weight={row.hot ? '700' : '400'}
          fill="currentColor"
          class={row.hot ? AMBER : MUTED}
          font-family="monospace"
        >{row.pct}%</text>
        <text
          x="552"
          y={row.y + 3.5}
          font-size="9"
          font-weight={row.hot ? '700' : '400'}
          fill="currentColor"
          class={row.hot ? AMBER : undefined}
          opacity={row.hot ? 1 : 0.7}
          font-family="monospace"
        >{row.token}</text>
        <text
          x="740"
          y={row.y + 3.5}
          text-anchor="end"
          font-size="8"
          fill="currentColor"
          class={row.hot ? AMBER : MUTED}
          opacity={row.hot ? 1 : 0.55}
          font-family="monospace"
        >{row.score.toFixed(1)}</text>
      {/each}

      <line x1="20" y1={height - 24} x2="740" y2={height - 24} stroke="currentColor" stroke-width="0.8" opacity="0.15" />
      <text x="20" y={height - 9} font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.sum}</text>
      <text x="740" y={height - 9} text-anchor="end" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.top}: {top.token} {top.pct}%</text>
    </svg>
  </div>

  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
