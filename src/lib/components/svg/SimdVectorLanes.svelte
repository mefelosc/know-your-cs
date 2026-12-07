<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'simd: uma instrução, quatro lanes',
          scalar: 'ESCALAR · 1 soma por ciclo',
          scalarCycles: '4 ciclos',
          lane: 'lane',
          cycle: 'ciclo',
          idle: 'ociosa',
          simd: 'SIMD VETORIAL · 1 instrução',
          simdCycles: '1 ciclo',
          simdSub: 'a mesma operação vale para os 4 pares ao mesmo tempo',
          scalarNote: 'a ULA escalar soma um par por vez: 3 ciclos ficam ociosos.',
          note: 'o ganho vem da largura: 4 lanes = 4× menos ciclos para o mesmo trabalho.'
        }
      : {
          title: 'simd: one instruction, four lanes',
          scalar: 'SCALAR · 1 sum per cycle',
          scalarCycles: '4 cycles',
          lane: 'lane',
          cycle: 'cycle',
          idle: 'idle',
          simd: 'SIMD VECTOR · 1 instruction',
          simdCycles: '1 cycle',
          simdSub: 'the same operation covers all 4 pairs at once',
          scalarNote: 'the scalar ALU adds one pair at a time: 3 cycles sit idle.',
          note: 'the win comes from width: 4 lanes = 4× fewer cycles for the same work.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const LANE_X = (i: number) => 150 + i * 140;
  const LANE_C = (i: number) => LANE_X(i) + 66;
  const PAIRS = ['a0+b0', 'a1+b1', 'a2+b2', 'a3+b3'];
</script>

<svg
  viewBox="0 0 760 440"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Comparação entre execução escalar, que soma quatro pares em quatro ciclos com três lanes ociosas, e uma instrução SIMD vetorial que soma os quatro pares em um único ciclo nas quatro lanes em âmbar'
    : 'Comparison between scalar execution, adding four pairs across four cycles with three idle lanes, and a single SIMD vector instruction adding all four pairs in one cycle across four amber lanes'}
>
  <title>{T.title}</title>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="736" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">4 × int32</text>

  <!-- painel escalar -->
  <rect x="24" y="46" width="712" height="196" rx="12" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.5" />
  <text x="44" y="72" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.scalar.toUpperCase()}</text>
  <text x="716" y="72" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" opacity="0.6" font-family="monospace">{T.scalarCycles}</text>

  {#each Array(4) as _, j}
    <text x={LANE_C(j)} y="94" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.lane} {j}</text>
  {/each}

  {#each Array(4) as _, i}
    <text x="136" y={104 + i * 30 + 17} text-anchor="end" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.cycle} {i + 1}</text>
    {#each Array(4) as _, j}
      <rect
        x={LANE_X(j)}
        y={104 + i * 30}
        width="132"
        height="26"
        rx="6"
        fill={j === i ? 'currentColor' : 'none'}
        class={j === i ? AMBER : ''}
        opacity={j === i ? 0.1 : 1}
      />
      <rect
        x={LANE_X(j)}
        y={104 + i * 30}
        width="132"
        height="26"
        rx="6"
        fill="none"
        stroke="currentColor"
        stroke-width={j === i ? 1.8 : 1}
        stroke-dasharray={j === i ? 'none' : '3 4'}
        class={j === i ? AMBER : ''}
        opacity={j === i ? 1 : 0.22}
      />
      <text
        x={LANE_C(j)}
        y={104 + i * 30 + 17}
        text-anchor="middle"
        font-size="9.5"
        font-weight={j === i ? '700' : '400'}
        fill="currentColor"
        class={j === i ? AMBER : ''}
        opacity={j === i ? 1 : 0.3}
        font-family="monospace"
      >{j === i ? PAIRS[j] : T.idle}</text>
    {/each}
  {/each}

  <text x="44" y="232" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.scalarNote}</text>

  <!-- painel SIMD -->
  <rect x="24" y="258" width="712" height="148" rx="12" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.5" />
  <text x="44" y="284" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.simd.toUpperCase()}</text>
  <text x="716" y="284" text-anchor="end" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.simdCycles}</text>
  <text x="44" y="300" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.simdSub}</text>

  {#each Array(4) as _, j}
    <text x={LANE_C(j)} y="316" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.lane} {j}</text>
    <rect x={LANE_X(j)} y="322" width="132" height="36" rx="7" fill="currentColor" class={AMBER} opacity="0.1" />
    <rect x={LANE_X(j)} y="322" width="132" height="36" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
    <text x={LANE_C(j)} y="344" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{PAIRS[j]}</text>
  {/each}

  <text x="44" y="382" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">lanes = faixas paralelas da ULA vetorial</text>

  <text x="380" y="428" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
