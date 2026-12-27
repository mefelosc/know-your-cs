<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';
</script>

<svg viewBox="0 0 640 190" class="w-full h-auto" role="img" aria-label={pt ? 'Compilação separada: vários .c viram .o e o linker gera o executável' : 'Separate compilation: multiple .c files become .o and the linker builds the executable'}>
  <!-- Module A -->
  <rect x="20" y="24" width="120" height="46" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" />
  <text x="80" y="46" text-anchor="middle" font-size="12" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">main.c</text>
  <text x="80" y="61" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.7">{pt ? 'chama soma()' : 'calls sum()'}</text>

  <!-- Module B -->
  <rect x="20" y="110" width="120" height="46" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.55" />
  <text x="80" y="132" text-anchor="middle" font-size="12" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">math.c</text>
  <text x="80" y="147" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.7">{pt ? 'define soma()' : 'defines sum()'}</text>

  <!-- Arrows to .o -->
  <line x1="140" y1="47" x2="188" y2="47" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5" />
  <line x1="140" y1="133" x2="188" y2="133" stroke="currentColor" stroke-opacity="0.55" stroke-width="1.5" />

  <!-- Object files -->
  <rect x="190" y="24" width="130" height="46" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.55" />
  <text x="255" y="46" text-anchor="middle" font-size="12" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">main.o</text>
  <text x="255" y="61" text-anchor="middle" font-size="9.5" fill="#d97706">U soma (undef)</text>

  <rect x="190" y="110" width="130" height="46" rx="8" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-opacity="0.55" />
  <text x="255" y="132" text-anchor="middle" font-size="12" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">math.o</text>
  <text x="255" y="147" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">T soma (0x00)</text>

  <!-- Arrows converging into Linker -->
  <path d="M 320 47 L 372 86" fill="none" stroke="#d97706" stroke-width="1.7" />
  <path d="M 320 133 L 372 94" fill="none" stroke="#d97706" stroke-width="1.7" />

  <!-- Linker -->
  <rect x="374" y="56" width="110" height="68" rx="10" fill="#d97706" fill-opacity="0.14" stroke="#d97706" stroke-width="1.8" />
  <text x="429" y="86" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Linker (ld)</text>
  <text x="429" y="104" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.75">{pt ? 'resolve símbolos' : 'resolves symbols'}</text>

  <line x1="484" y1="90" x2="516" y2="90" stroke="currentColor" stroke-opacity="0.65" stroke-width="1.6" />

  <!-- Binary -->
  <rect x="518" y="60" width="104" height="60" rx="10" fill="currentColor" fill-opacity="0.08" stroke="currentColor" stroke-opacity="0.75" />
  <text x="570" y="88" text-anchor="middle" font-size="12.5" font-family="ui-monospace, monospace" font-weight="700" fill="currentColor">./app</text>
  <text x="570" y="105" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.7">ELF / Mach-O</text>
</svg>
