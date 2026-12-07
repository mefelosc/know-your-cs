<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          stack: 'pilha de chamadas',
          top: 'topo',
          ret: 'retornos desempilhando',
          r2: 'f(2) retorna 2',
          r3: 'f(3) retorna 6',
          main: 'main recebe 6',
          order: 'ordem das chamadas: main() → f(3) → f(2) → f(1)',
          note: 'cada retorno desempilha um frame; os locais morrem com a chamada',
          title: 'Pilha de chamadas com frames de main, f de 3 e f de 2'
        }
      : {
          stack: 'call stack',
          top: 'top',
          ret: 'returns popping frames',
          r2: 'f(2) returns 2',
          r3: 'f(3) returns 6',
          main: 'main receives 6',
          order: 'call order: main() → f(3) → f(2) → f(1)',
          note: 'each return pops a frame; locals die with the call',
          title: 'Call stack with frames for main, f of 3, and f of 2'
        };
</script>

<svg
  viewBox="0 0 640 330"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Pilha de chamadas com main na base, f de 3 no meio e f de 2 no topo, mostrando os retornos desempilhando'
    : 'Call stack with main at the bottom, f of 3 in the middle, and f of 2 on top, showing returns popping frames'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="stack-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="200" y="24" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.stack}</text>
  <text x="200" y="48" text-anchor="middle" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.top.toUpperCase()} ↑</text>

  <rect x="40" y="54" width="320" height="240" rx="14" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.7" />

  <!-- frame f(2) -->
  <rect x="56" y="72" width="288" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <text x="72" y="95" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">f(2)</text>
  <text x="72" y="114" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">n = 2 · return 2 * f(1)</text>

  <!-- frame f(3) -->
  <rect x="56" y="136" width="288" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="72" y="159" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">f(3)</text>
  <text x="72" y="178" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">n = 3 · return 3 * f(2)</text>

  <!-- frame main -->
  <rect x="56" y="200" width="288" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="72" y="223" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">main()</text>
  <text x="72" y="242" font-size="10" fill="currentColor" opacity="0.75" font-family="monospace">total = 0 · chama f(3)</text>

  <!-- retornos -->
  <text x="470" y="70" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.ret}</text>
  <path d="M 350 100 C 390 100, 390 164, 350 164" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#stack-arrow)" />
  <path d="M 350 164 C 396 164, 396 228, 350 228" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#stack-arrow)" />
  <text x="402" y="118" font-size="10" fill="currentColor" font-family="monospace">{T.r2}</text>
  <text x="402" y="198" font-size="10" fill="currentColor" font-family="monospace">{T.r3}</text>
  <text x="402" y="258" font-size="10" fill="currentColor" font-family="monospace">{T.main}</text>

  <text x="320" y="312" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.order}</text>
  <text x="320" y="326" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
