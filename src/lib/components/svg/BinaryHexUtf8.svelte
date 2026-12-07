<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const BITS = ['0', '1', '0', '0', '0', '0', '0', '1'];

  const T =
    locale === 'pt'
      ? {
          binary: 'binário',
          hex: 'hexadecimal',
          utf8: 'UTF-8',
          high: 'nibble alto = 4',
          low: 'nibble baixo = 1',
          decimal: '= 65',
          char: '= “A”',
          note: 'um byte, três leituras: a convenção decide o sentido'
        }
      : {
          binary: 'binary',
          hex: 'hexadecimal',
          utf8: 'UTF-8',
          high: 'high nibble = 4',
          low: 'low nibble = 1',
          decimal: '= 65',
          char: '= “A”',
          note: 'one byte, three readings: the convention decides the meaning'
        };
</script>

<svg
  viewBox="0 0 640 300"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'O byte 0100 0001 mostrado como binário, hexadecimal 41 e o caractere UTF-8 A, com o valor decimal 65'
    : 'The byte 0100 0001 shown as binary, hexadecimal 41, and the UTF-8 character A, with decimal value 65'}
>
  <title>{locale === 'pt' ? 'O mesmo byte em binário, hexadecimal e UTF-8' : 'The same byte in binary, hexadecimal, and UTF-8'}</title>
  <defs>
    <marker id="byte-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <!-- binário -->
  <text x="28" y="54" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.binary}</text>
  {#each BITS as bit, i}
    {@const x = 176 + i * 36 + (i > 3 ? 12 : 0)}
    <rect x={x} y="28" width="30" height="40" rx="6" fill="none" stroke="currentColor" stroke-width="1.5" opacity={i % 2 === 0 ? 0.9 : 0.55} />
    <text x={x + 15} y="55" text-anchor="middle" font-size="17" font-weight="700" fill="currentColor" font-family="monospace">{bit}</text>
  {/each}
  <rect x="170" y="22" width="156" height="52" rx="10" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
  <rect x="338" y="22" width="156" height="52" rx="10" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
  <text x="248" y="94" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.high}</text>
  <text x="416" y="94" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.65" font-family="monospace">{T.low}</text>

  <!-- seta -->
  <line x1="320" y1="112" x2="320" y2="136" stroke="currentColor" stroke-width="1.5" marker-end="url(#byte-arrow)" opacity="0.6" />

  <!-- hexadecimal -->
  <text x="28" y="170" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.hex}</text>
  <rect x="176" y="142" width="60" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="206" y="171" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor" font-family="monospace">4</text>
  <rect x="244" y="142" width="60" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="274" y="171" text-anchor="middle" font-size="20" font-weight="700" fill="currentColor" font-family="monospace">1</text>
  <text x="330" y="171" font-size="12" fill="currentColor" opacity="0.7" font-family="monospace">0x41 {T.decimal}</text>

  <!-- seta -->
  <line x1="320" y1="196" x2="320" y2="220" stroke="currentColor" stroke-width="1.5" marker-end="url(#byte-arrow)" class="text-amber-600 dark:text-amber-400" />

  <!-- UTF-8 -->
  <text x="28" y="254" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">{T.utf8}</text>
  <rect x="176" y="226" width="60" height="44" rx="8" fill="none" stroke="currentColor" stroke-width="2" class="text-amber-600 dark:text-amber-400" />
  <text x="206" y="257" text-anchor="middle" font-size="24" font-weight="700" fill="currentColor" font-family="monospace">A</text>
  <text x="260" y="255" font-size="12" fill="currentColor" opacity="0.7" font-family="monospace">{T.char} · U+0041</text>

  <text x="320" y="294" text-anchor="middle" font-size="11" fill="currentColor" opacity="0.65" font-family="monospace">{T.note}</text>
</svg>
