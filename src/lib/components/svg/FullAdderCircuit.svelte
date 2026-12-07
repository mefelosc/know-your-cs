<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          sum: 'Soma',
          carry: 'Vai-um',
          sumFull: 'Soma de três bits',
          note: 'o vai-um (âmbar) sobe quando pelo menos dois bits valem 1; cruzamento sem bolinha não conecta.',
          inputs: 'entradas',
          outputs: 'saídas'
        }
      : {
          sum: 'Sum',
          carry: 'Carry',
          sumFull: 'Three-bit sum',
          note: 'the carry (amber) rises when at least two bits are 1; a crossing without a dot is not a connection.',
          inputs: 'inputs',
          outputs: 'outputs'
        };
</script>

<svg
  viewBox="0 0 700 430"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Circuito do somador completo com duas portas XOR, duas AND e uma OR, entradas A, B e Cin e saídas Soma e Vai-um, com o caminho do vai-um destacado'
    : 'Full adder circuit with two XOR, two AND, and one OR gate, inputs A, B, and Cin, and Sum and Carry outputs, with the carry path highlighted'}
>
  <title>{T.sumFull}</title>
  <defs>
    <marker id="fa-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="fa-arrow-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="36" y="34" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.inputs.toUpperCase()}</text>
  <text x="664" y="34" text-anchor="end" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.outputs.toUpperCase()}</text>

  <!-- entradas -->
  <text x="36" y="98" text-anchor="end" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">A</text>
  <text x="36" y="118" text-anchor="end" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">B</text>
  <text x="36" y="304" text-anchor="end" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">Cin</text>

  <path d="M 44 94 L 170 94" fill="none" stroke="currentColor" stroke-width="1.8" />
  <path d="M 44 114 L 170 114" fill="none" stroke="currentColor" stroke-width="1.8" />
  <path d="M 44 300 L 330 300" fill="none" stroke="currentColor" stroke-width="1.8" />

  <!-- ramos de A e B para a AND 1 -->
  <path d="M 90 94 L 90 254 L 170 254" fill="none" stroke="currentColor" stroke-width="1.8" />
  <path d="M 140 114 L 140 274 L 170 274" fill="none" stroke="currentColor" stroke-width="1.8" />
  <circle cx="90" cy="94" r="2.6" fill="currentColor" />
  <circle cx="140" cy="114" r="2.6" fill="currentColor" />

  <!-- S1 = A xor B -->
  <path d="M 226 104 L 300 104 L 300 324 L 380 324" fill="none" stroke="currentColor" stroke-width="1.8" />
  <path d="M 300 144 L 380 144" fill="none" stroke="currentColor" stroke-width="1.8" />
  <circle cx="300" cy="144" r="2.6" fill="currentColor" />
  <text x="262" y="96" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.5" font-family="monospace">A ⊕ B</text>

  <!-- Cin sobe para a XOR 2 e para a AND 2 -->
  <path d="M 330 304 L 330 164 L 380 164" fill="none" stroke="currentColor" stroke-width="1.8" />
  <path d="M 330 304 L 380 304" fill="none" stroke="currentColor" stroke-width="1.8" />
  <circle cx="330" cy="300" r="2.6" fill="currentColor" />

  <!-- portas -->
  <g>
    <text x="198" y="72" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">XOR 1</text>
    <rect x="170" y="80" width="56" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" />
    <text x="198" y="109" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">=1</text>

    <text x="408" y="122" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">XOR 2</text>
    <rect x="380" y="130" width="56" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" />
    <text x="408" y="159" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">=1</text>

    <text x="198" y="232" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">AND 1</text>
    <rect x="170" y="240" width="56" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" />
    <text x="198" y="269" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">&amp;</text>

    <text x="408" y="282" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">AND 2</text>
    <rect x="380" y="290" width="56" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" />
    <text x="408" y="319" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">&amp;</text>

    <text x="588" y="322" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">OR</text>
    <rect x="560" y="330" width="56" height="48" rx="7" fill="none" stroke="currentColor" stroke-width="2.2" class="text-amber-600 dark:text-amber-400" />
    <text x="588" y="359" text-anchor="middle" font-size="14" fill="currentColor" font-family="monospace">≥1</text>
  </g>

  <!-- caminho do vai-um -->
  <path
    d="M 226 264 L 470 264 L 470 344 L 560 344"
    fill="none"
    stroke="currentColor"
    stroke-width="2.4"
    class="text-amber-600 dark:text-amber-400"
    marker-end="url(#fa-arrow-amber)"
  />
  <path
    d="M 436 314 L 450 314 L 450 364 L 560 364"
    fill="none"
    stroke="currentColor"
    stroke-width="2.4"
    class="text-amber-600 dark:text-amber-400"
    marker-end="url(#fa-arrow-amber)"
  />
  <path
    d="M 616 354 L 638 354"
    fill="none"
    stroke="currentColor"
    stroke-width="2.4"
    class="text-amber-600 dark:text-amber-400"
    marker-end="url(#fa-arrow-amber)"
  />

  <!-- saídas -->
  <path d="M 436 154 L 620 154" fill="none" stroke="currentColor" stroke-width="2" marker-end="url(#fa-arrow)" />
  <text x="628" y="158" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.sum}</text>
  <text x="646" y="358" font-size="13" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.carry}</text>

  <text x="350" y="412" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
