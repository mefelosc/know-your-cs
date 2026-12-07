<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          alias: 'b = a · mesmo objeto (alias)',
          copy: 'b = a.copy() · objeto novo (cópia)',
          shared: 'um objeto, dois nomes',
          diff: 'objetos distintos, mesmo conteúdo',
          isTrue: 'a is b → True',
          isFalse: 'a is b → False',
          eq: 'a == b → True',
          note: 'nome é etiqueta: a seta aponta para a caixa, não carrega o valor dentro de si',
          title: 'Nomes, referências e cópia de listas em Python'
        }
      : {
          alias: 'b = a · same object (alias)',
          copy: 'b = a.copy() · new object (copy)',
          shared: 'one object, two names',
          diff: 'distinct objects, same contents',
          isTrue: 'a is b → True',
          isFalse: 'a is b → False',
          eq: 'a == b → True',
          note: 'a name is a label: the arrow points at the box, it does not carry the value inside itself',
          title: 'Names, references, and list copies in Python'
        };
</script>

<svg
  viewBox="0 0 640 330"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Comparação entre b igual a, que aponta dois nomes para a mesma lista, e b igual a cópia, que cria uma lista independente'
    : 'Comparison between b equals a, pointing two names at the same list, and b equals a copy, creating an independent list'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="refs-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- painel alias -->
  <rect x="16" y="14" width="608" height="140" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35" />
  <text x="32" y="38" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.alias}</text>

  <rect x="36" y="58" width="46" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="59" y="77" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">a</text>
  <rect x="36" y="106" width="46" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="59" y="125" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">b</text>

  <line x1="86" y1="72" x2="204" y2="80" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#refs-arrow)" />
  <line x1="86" y1="120" x2="204" y2="104" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" marker-end="url(#refs-arrow)" />

  <rect x="212" y="62" width="190" height="72" rx="10" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <text x="307" y="55" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">list · id 0x1f2a</text>
  {#each [1, 2, 3] as item, i}
    <rect x={226 + i * 56} y="82" width="44" height="32" rx="6" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.65" />
    <text x={248 + i * 56} y="103" text-anchor="middle" font-size="13" fill="currentColor" font-family="monospace">{item}</text>
  {/each}

  <text x="432" y="88" font-size="11" fill="currentColor" font-family="monospace">{T.isTrue}</text>
  <text x="432" y="110" font-size="11" fill="currentColor" opacity="0.7" font-family="monospace">{T.shared}</text>

  <!-- painel cópia -->
  <rect x="16" y="168" width="608" height="146" rx="14" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.35" />
  <text x="32" y="192" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.copy}</text>

  <rect x="36" y="208" width="46" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="59" y="227" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">a</text>
  <rect x="36" y="262" width="46" height="28" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="59" y="281" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">b</text>

  <line x1="86" y1="220" x2="204" y2="220" stroke="currentColor" stroke-width="2" marker-end="url(#refs-arrow)" opacity="0.8" />
  <line x1="86" y1="274" x2="204" y2="274" stroke="currentColor" stroke-width="2" marker-end="url(#refs-arrow)" opacity="0.8" />

  <rect x="212" y="200" width="150" height="42" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="287" y="226" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">[1, 2, 3]</text>
  <rect x="212" y="254" width="150" height="42" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="287" y="280" text-anchor="middle" font-size="12" fill="currentColor" font-family="monospace">[1, 2, 3]</text>

  <text x="392" y="218" font-size="11" fill="currentColor" font-family="monospace">{T.isFalse}</text>
  <text x="392" y="238" font-size="11" fill="currentColor" font-family="monospace">{T.eq}</text>
  <text x="392" y="270" font-size="11" fill="currentColor" opacity="0.7" font-family="monospace">{T.diff}</text>

  <text x="320" y="328" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
