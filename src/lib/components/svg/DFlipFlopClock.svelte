<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          flipflop: 'flip-flop d',
          timing: 'formas de onda',
          capture: 'captura',
          equation: 'Q(t+1) = D',
          memory: 'memória de 1 bit',
          note: 'Q captura D na borda de subida do CLK; entre as bordas, D pode mudar à vontade.'
        }
      : {
          flipflop: 'd flip-flop',
          timing: 'waveforms',
          capture: 'capture',
          equation: 'Q(t+1) = D',
          memory: '1-bit memory',
          note: 'Q captures D on the rising edge of CLK; between edges, D may change freely.'
        };
</script>

<svg
  viewBox="0 0 720 340"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Símbolo do flip-flop D com entradas D e CLK e saídas Q e Q barrado, ao lado de um diagrama de tempo mostrando que Q só captura D na borda de subida do clock'
    : 'D flip-flop symbol with D and CLK inputs and Q and Q-bar outputs, next to a timing diagram showing that Q only captures D on the rising clock edge'}
>
  <title>{T.flipflop} · {T.timing}</title>
  <defs>
    <marker id="dff-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="dff-arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <!-- símbolo -->
  <text x="40" y="34" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.flipflop.toUpperCase()}</text>
  <rect x="90" y="70" width="150" height="120" rx="8" fill="none" stroke="currentColor" stroke-width="2" />

  <line x1="40" y1="100" x2="90" y2="100" stroke="currentColor" stroke-width="1.8" />
  <text x="32" y="104" text-anchor="end" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">D</text>

  <line x1="40" y1="160" x2="90" y2="160" stroke="currentColor" stroke-width="1.8" />
  <text x="32" y="164" text-anchor="end" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">CLK</text>
  <path d="M 90 152 L 102 160 L 90 168 Z" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linejoin="round" />

  <line x1="240" y1="100" x2="300" y2="100" stroke="currentColor" stroke-width="1.8" />
  <text x="308" y="104" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">Q</text>

  <line x1="240" y1="160" x2="300" y2="160" stroke="currentColor" stroke-width="1.8" />
  <text x="308" y="164" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">Q</text>
  <line x1="307" y1="153" x2="317" y2="153" stroke="currentColor" stroke-width="1.4" />

  <text x="165" y="135" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.4" font-family="monospace">FF-D</text>

  <text x="165" y="225" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">{T.equation}</text>
  <text x="165" y="248" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.memory}</text>

  <!-- diagrama de tempo -->
  <text x="420" y="34" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.timing.toUpperCase()}</text>

  <text x="402" y="84" text-anchor="end" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">CLK</text>
  <text x="402" y="144" text-anchor="end" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">D</text>
  <text x="402" y="204" text-anchor="end" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">Q</text>

  <!-- CLK: quatro períodos, bordas de subida em 452, 517, 582 e 647 -->
  <path
    d="M 420 96 L 452 96 L 452 72 L 485 72 L 485 96 L 517 96 L 517 72 L 550 72 L 550 96 L 582 96 L 582 72 L 615 72 L 615 96 L 647 96 L 647 72 L 680 72"
    fill="none"
    stroke="currentColor"
    stroke-width="2"
  />

  <!-- D -->
  <path d="M 420 156 L 480 156 L 480 132 L 560 132 L 560 156 L 680 156" fill="none" stroke="currentColor" stroke-width="2" />

  <!-- Q -->
  <path d="M 420 216 L 517 216 L 517 192 L 582 192 L 582 216 L 680 216" fill="none" stroke="currentColor" stroke-width="2" />

  <!-- setas âmbar nas bordas de subida -->
  {#each [452, 517, 582, 647] as x}
    <path
      d="M {x} 94 L {x} 68"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      class="text-amber-600 dark:text-amber-400"
      marker-end="url(#dff-arrow-amber)"
    />
  {/each}

  <!-- linhas de captura: o valor de D no instante da subida -->
  {#each [517, 582] as x}
    <line
      x1={x}
      y1="110"
      x2={x}
      y2="222"
      stroke="currentColor"
      stroke-width="1"
      stroke-dasharray="2 4"
      opacity="0.4"
      class="text-amber-600 dark:text-amber-400"
    />
  {/each}
  <text x="522" y="112" font-size="9" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.capture}</text>

  <!-- eixo do tempo -->
  <line x1="420" y1="258" x2="692" y2="258" stroke="currentColor" stroke-width="1.4" opacity="0.6" marker-end="url(#dff-arrow)" />
  <text x="700" y="262" font-size="11" fill="currentColor" opacity="0.6" font-family="monospace">t</text>

  <text x="360" y="326" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
