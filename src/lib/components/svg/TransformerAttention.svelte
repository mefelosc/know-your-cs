<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'self-attention · o que o pronome olha',
          meta: 'SCALED DOT-PRODUCT · VASWANI 2017',
          tokens: '1 · TOKENS → Q · K · V (PROJEÇÕES APRENDIDAS)',
          tokensRight: 'W_Q · W_K · W_V',
          q: 'Q',
          k: 'K',
          v: 'V',
          qSub: 'query',
          kSub: 'key',
          vSub: 'value',
          tokensNote: 'Q pergunta, K responde “quem sou eu”, V carrega o conteúdo — os três saem do mesmo token.',
          scores: '2 · Q·Kᵀ / √d_k → SOFTMAX',
          softmaxLabel: 'SOFTMAX · LINHA “ela”',
          softmaxNote: 'pesos somam 1 · 87% do contexto de “ela” vem de “raposa”',
          why: 'POR QUE √d_k?',
          why1: 'soma de d produtos',
          why2: 'cresce com √d',
          why3: 'divide para não',
          why4: 'saturar o softmax',
          why5: 'd = dimensão',
          sum: '3 · SOMA PONDERADA COM V',
          weight: 'peso',
          output: 'SAÍDA',
          outputSub: 'contexto',
          outputHot: 'de “ela”',
          sumNote1: 'o resultado é um vetor de contexto:',
          sumNote2: '“ela” passa a carregar o sentido de “raposa”.',
          formula: 'z = Σ wᵢ · vᵢ',
          foot: 'sem recorrência: todos os tokens olham para todos em paralelo — é isso que “self” significa.',
          aria: 'Mecanismo de self-attention em três painéis. No primeiro, cinco tokens (a, raposa, correu, e, ela) passam pelas projeções aprendidas W_Q, W_K e W_V e geram um vetor Q, um K e um V por token. No segundo, uma matriz 5 por 5 de scores Q·Kᵀ divididos por raiz de d_k; a linha do token ela é destacada e, após o softmax, a coluna raposa recebe 87% do peso, em âmbar. No terceiro, os vetores V são somados com esses pesos: a saída de ela é um vetor de contexto que carrega o sentido de raposa'
        }
      : {
          title: 'self-attention · what the pronoun looks at',
          meta: 'SCALED DOT-PRODUCT · VASWANI 2017',
          tokens: '1 · TOKENS → Q · K · V (LEARNED PROJECTIONS)',
          tokensRight: 'W_Q · W_K · W_V',
          q: 'Q',
          k: 'K',
          v: 'V',
          qSub: 'query',
          kSub: 'key',
          vSub: 'value',
          tokensNote: 'Q asks, K answers “who am I”, V carries the content — all three come from the same token.',
          scores: '2 · Q·Kᵀ / √d_k → SOFTMAX',
          softmaxLabel: 'SOFTMAX · “it” ROW',
          softmaxNote: 'weights sum to 1 · 87% of “it” context comes from “fox”',
          why: 'WHY √d_k?',
          why1: 'sum of d products',
          why2: 'grows with √d',
          why3: 'divide so it does not',
          why4: 'saturate the softmax',
          why5: 'd = dimension',
          sum: '3 · WEIGHTED SUM WITH V',
          weight: 'weight',
          output: 'OUTPUT',
          outputSub: 'context',
          outputHot: 'of “it”',
          sumNote1: 'the result is a context vector:',
          sumNote2: '“it” now carries the meaning of “fox”.',
          formula: 'z = Σ wᵢ · vᵢ',
          foot: 'no recurrence: every token looks at every token in parallel — that is what “self” means.',
          aria: 'Self-attention mechanism in three panels. In the first, five tokens (the, fox, ran, and, it) go through the learned projections W_Q, W_K and W_V and produce one Q, one K and one V vector per token. In the second, a 5 by 5 matrix of Q·Kᵀ scores divided by the square root of d_k; the row for the token it is highlighted and, after softmax, the fox column gets 87% of the weight, in amber. In the third, the V vectors are summed with those weights: the output of it is a context vector that carries the meaning of fox'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const TOKENS = locale === 'pt' ? ['a', 'raposa', 'correu', 'e', 'ela'] : ['the', 'fox', 'ran', 'and', 'it'];

  const ROWS = [
    { label: TOKENS[0], scores: [1.1, 0.3, 0.2, 0.4, 0.5] },
    { label: TOKENS[1], scores: [0.5, 3.1, 1.2, 0.2, 0.6] },
    { label: TOKENS[2], scores: [0.8, 2.4, 1.9, 0.3, 0.5] },
    { label: TOKENS[3], scores: [0.3, 0.6, 0.4, 1.7, 0.9] },
    { label: TOKENS[4], scores: [0.3, 3.6, 0.6, 0.2, 0.1] }
  ];

  const WEIGHTS = [0.03, 0.87, 0.04, 0.03, 0.03];
  const COL_X = [128, 184, 240, 296, 352];
  const ROW_Y = [344, 376, 408, 440, 472];

  function weightHeight(w: number): number {
    return Math.max(3, w * 34);
  }
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="att-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="att-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- painel 1: tokens → Q, K, V -->
  <rect x="16" y="46" width="868" height="208" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.tokens}</text>
  <text x="868" y="68" text-anchor="end" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.tokensRight}</text>

  {#each TOKENS as token, i}
    {@const cx = 128 + i * 164}
    <rect x={cx - 52} y="80" width="104" height="38" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
    <text x={cx} y="104" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{token}</text>
    <line x1={cx} y1="118" x2={cx} y2="132" stroke="currentColor" stroke-width="1" opacity="0.4" marker-end="url(#att-arrow)" />
    <rect x={cx - 52} y="132" width="104" height="24" rx="5" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1" />
    <text x={cx} y="148" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.q}</text>
    <rect x={cx - 52} y="162" width="104" height="24" rx="5" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
    <text x={cx} y="178" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" opacity="0.7" font-family="monospace">{T.k}</text>
    <rect x={cx - 52} y="192" width="104" height="24" rx="5" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
    <text x={cx} y="208" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" opacity="0.7" font-family="monospace">{T.v}</text>
  {/each}

  <text x="24" y="148" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.q}</text>
  <text x="36" y="148" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.qSub}</text>
  <text x="24" y="178" font-size="10" font-weight="700" fill="currentColor" opacity="0.7" font-family="monospace">{T.k}</text>
  <text x="36" y="178" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.kSub}</text>
  <text x="24" y="208" font-size="10" font-weight="700" fill="currentColor" opacity="0.7" font-family="monospace">{T.v}</text>
  <text x="36" y="208" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.vSub}</text>

  <text x="32" y="238" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.tokensNote}</text>

  <!-- painel 2: scores + softmax -->
  <rect x="16" y="266" width="520" height="306" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="288" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.scores}</text>

  {#each TOKENS as token, ci}
    <text x={COL_X[ci]} y="318" text-anchor="middle" font-size="7.5" font-weight={ci === 1 ? '700' : '400'} fill="currentColor" class={ci === 1 ? AMBER : MUTED} font-family="monospace">{token}</text>
  {/each}

  {#each ROWS as row, ri}
    <text x="94" y={ROW_Y[ri] + 3} text-anchor="end" font-size="7.5" font-weight={ri === 4 ? '700' : '400'} fill="currentColor" class={ri === 4 ? AMBER : MUTED} font-family="monospace">{row.label}</text>
    {#each row.scores as score, ci}
      {@const hot = ri === 4 && ci === 1}
      {@const inRow = ri === 4}
      {@const inCol = ci === 1}
      <rect
        x={COL_X[ci] - 26}
        y={ROW_Y[ri] - 15}
        width="52"
        height="30"
        rx="4"
        fill="currentColor"
        class={hot || inRow || inCol ? AMBER : undefined}
        fill-opacity={hot ? 0.18 : inRow || inCol ? 0.04 : 0.02}
        stroke="currentColor"
        stroke-width={hot ? 1.3 : 0.7}
        stroke-opacity={hot ? 1 : inRow || inCol ? 0.4 : 0.2}
      />
      <text
        x={COL_X[ci]}
        y={ROW_Y[ri] + 3}
        text-anchor="middle"
        font-size="7.5"
        font-weight={hot ? '700' : '400'}
        fill="currentColor"
        opacity={hot ? 1 : inRow ? 0.8 : 0.4}
        class={hot ? AMBER : undefined}
        font-family="monospace"
      >{score.toFixed(1)}</text>
    {/each}
  {/each}

  <rect x="380" y="326" width="142" height="118" rx="8" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.35" stroke-dasharray="4 3" />
  <text x="388" y="344" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.why}</text>
  <text x="388" y="362" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.why1}</text>
  <text x="388" y="376" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.why2}</text>
  <text x="388" y="390" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.why3}</text>
  <text x="388" y="404" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.why4}</text>
  <text x="388" y="424" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.why5}</text>

  <text x="74" y="504" font-size="8" font-weight="700" fill="currentColor" font-family="monospace">{T.softmaxLabel}</text>
  <line x1="100" y1="552" x2="380" y2="552" stroke="currentColor" stroke-width="1" opacity="0.25" />
  {#each WEIGHTS as w, i}
    {@const h = weightHeight(w)}
    <rect x={COL_X[i] - 11} y={552 - h} width="22" height={h} rx="2" fill="currentColor" class={AMBER} opacity={w > 0.2 ? 0.75 : 0.3} />
    <text x={COL_X[i]} y={552 - h - 4} text-anchor="middle" font-size="7" font-weight={w > 0.2 ? '700' : '400'} fill="currentColor" class={w > 0.2 ? AMBER : MUTED} font-family="monospace">{Math.round(w * 100)}%</text>
  {/each}
  <text x="74" y="566" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.softmaxNote}</text>

  <!-- painel 3: soma ponderada -->
  <rect x="552" y="266" width="332" height="306" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="568" y="288" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.sum}</text>

  {#each TOKENS as token, i}
    {@const y = 330 + i * 34}
    {@const hot = i === 1}
    <rect x="568" y={y} width="56" height="24" rx="5" fill="currentColor" class={hot ? AMBER : undefined} fill-opacity={hot ? 0.1 : 0.03} stroke="currentColor" stroke-width={hot ? 1.2 : 0.8} stroke-opacity={hot ? 1 : 0.35} />
    <text x="596" y={y + 16} text-anchor="middle" font-size="7.5" font-weight={hot ? '700' : '400'} fill="currentColor" class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.65} font-family="monospace">v<tspan baseline-shift="sub" font-size="5.5"> {token}</tspan></text>
    <text x="642" y={y + 16} font-size="7.5" font-weight={hot ? '700' : '400'} fill="currentColor" class={hot ? AMBER : MUTED} font-family="monospace">{WEIGHTS[i].toFixed(2)}×</text>
    <line x1="626" y1={y + 12} x2="728" y2="400" stroke="currentColor" stroke-width={hot ? 2.6 : 1} class={hot ? AMBER : undefined} opacity={hot ? 1 : 0.22} />
  {/each}

  <circle cx="748" cy="400" r="20" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.3" />
  <text x="748" y="406" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">Σ</text>
  <line x1="768" y1="400" x2="780" y2="400" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#att-amber)" />

  <rect x="780" y="372" width="92" height="56" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.4" />
  <text x="826" y="392" text-anchor="middle" font-size="7" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.output}</text>
  <text x="826" y="406" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{T.outputSub}</text>
  <text x="826" y="420" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.outputHot}</text>

  <text x="568" y="510" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.sumNote1}</text>
  <text x="568" y="524" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.sumNote2}</text>
  <text x="568" y="548" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.formula}</text>

  <text x="32" y="596" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
