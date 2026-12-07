<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'toolchain nativa: compilar, linkar, carregar',
          stageSources: '1 · fontes',
          stageCompile: '2 · compilar',
          stageObjects: '3 · objetos',
          stageLink: '4 · linkar',
          stageElf: '5 · executável elf',
          stageLoad: '6 · carregar',
          unit: 'unidade de tradução',
          compiler: 'gcc -c main.c util.c',
          compilerSub: 'cada .c vira um .o isolado, sem resolver chamadas externas',
          undefinedHint: 'U = indefinido · T = definido neste objeto',
          linker: 'ld · linker',
          linkerSub: 'resolve símbolos, reloca endereços e junta as seções',
          resolve: 'soma ← util.o',
          resolveLib: 'printf ← libc (PLT)',
          elf: 'binário ELF',
          elfSub: 'cabeçalho + seções + símbolos',
          entry: 'entry 0x401000',
          loader: 'loader',
          loaderSub: 'execve + mmap',
          memory: 'memória do processo',
          memorySub: '.text · .rodata · .data',
          memorySub2: 'heap ↑ · stack ↓',
          note: 'o compilador não sabe onde printf mora; o linker costura os objetos e o loader mapeia o ELF em páginas.'
        }
      : {
          title: 'native toolchain: compile, link, load',
          stageSources: '1 · sources',
          stageCompile: '2 · compile',
          stageObjects: '3 · objects',
          stageLink: '4 · link',
          stageElf: '5 · elf executable',
          stageLoad: '6 · load',
          unit: 'translation unit',
          compiler: 'gcc -c main.c util.c',
          compilerSub: 'each .c becomes its own .o, external calls still unresolved',
          undefinedHint: 'U = undefined · T = defined in this object',
          linker: 'ld · linker',
          linkerSub: 'resolves symbols, relocates addresses and merges sections',
          resolve: 'soma ← util.o',
          resolveLib: 'printf ← libc (PLT)',
          elf: 'ELF binary',
          elfSub: 'header + sections + symbols',
          entry: 'entry 0x401000',
          loader: 'loader',
          loaderSub: 'execve + mmap',
          memory: 'process memory',
          memorySub: '.text · .rodata · .data',
          memorySub2: 'heap ↑ · stack ↓',
          note: 'the compiler does not know where printf lives; the linker stitches objects together and the loader maps the ELF into pages.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
</script>

<svg
  viewBox="0 0 720 640"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Pipeline da toolchain nativa: main.c e util.c são compilados em objetos com símbolos indefinidos, o linker resolve e reloca, gera um binário ELF e o loader o mapeia na memória do processo'
    : 'Native toolchain pipeline: main.c and util.c are compiled into objects with undefined symbols, the linker resolves and relocates them into an ELF binary, and the loader maps it into process memory'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="elf-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="696" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">ELF · x86-64</text>

  <!-- 1 · fontes -->
  <text x="24" y="56" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stageSources.toUpperCase()}</text>
  <rect x="24" y="64" width="196" height="52" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="38" y="86" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">main.c</text>
  <text x="38" y="103" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">main() chama soma() e printf()</text>

  <rect x="244" y="64" width="196" height="52" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="258" y="86" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">util.c</text>
  <text x="258" y="103" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">int soma(int a, int b)</text>

  <text x="464" y="84" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.unit}</text>
  <text x="464" y="99" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">× 2</text>

  <line x1="340" y1="116" x2="340" y2="138" stroke="currentColor" stroke-width="1.6" marker-end="url(#elf-arrow)" />

  <!-- 2 · compilar -->
  <text x="24" y="160" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stageCompile.toUpperCase()}</text>
  <rect x="24" y="168" width="416" height="54" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="38" y="190" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.compiler}</text>
  <text x="38" y="207" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.compilerSub}</text>

  <line x1="340" y1="222" x2="340" y2="244" stroke="currentColor" stroke-width="1.6" marker-end="url(#elf-arrow)" />

  <!-- 3 · objetos -->
  <text x="24" y="266" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stageObjects.toUpperCase()}</text>
  <rect x="24" y="274" width="196" height="72" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="38" y="296" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">main.o</text>
  <text x="38" y="313" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">T main</text>
  <text x="38" y="331" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">U soma · U printf</text>

  <rect x="244" y="274" width="196" height="72" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="258" y="296" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">util.o</text>
  <text x="258" y="313" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">T soma</text>
  <text x="258" y="331" font-size="9" fill="currentColor" opacity="0.35" font-family="monospace">—</text>

  <text x="464" y="304" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.undefinedHint}</text>

  <line x1="340" y1="346" x2="340" y2="368" stroke="currentColor" stroke-width="1.6" marker-end="url(#elf-arrow)" />

  <!-- 4 · linker -->
  <text x="24" y="390" font-size="9" letter-spacing="1.5" fill="currentColor" class={AMBER} font-family="monospace">{T.stageLink.toUpperCase()}</text>
  <rect x="24" y="398" width="416" height="76" rx="9" fill="currentColor" class={AMBER} opacity="0.05" />
  <rect x="24" y="398" width="416" height="76" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="38" y="420" font-size="12" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.linker}</text>
  <text x="38" y="437" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.linkerSub}</text>
  <text x="38" y="458" font-size="9" fill="currentColor" opacity="0.8" font-family="monospace">{T.resolve}</text>
  <text x="238" y="458" font-size="9" fill="currentColor" opacity="0.8" font-family="monospace">{T.resolveLib}</text>

  <line x1="232" y1="474" x2="232" y2="496" stroke="currentColor" stroke-width="1.6" marker-end="url(#elf-arrow)" />

  <!-- 5 · ELF -->
  <text x="24" y="518" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stageElf.toUpperCase()}</text>
  <rect x="24" y="526" width="260" height="76" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="38" y="548" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.elf}</text>
  <text x="38" y="564" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.elfSub}</text>
  <text x="38" y="580" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.entry}</text>
  <g font-size="8" fill="currentColor" font-family="monospace">
    <rect x="164" y="570" width="34" height="15" rx="4" fill="none" stroke="currentColor" opacity="0.45" />
    <text x="181" y="581" text-anchor="middle" opacity="0.7">.text</text>
    <rect x="202" y="570" width="34" height="15" rx="4" fill="none" stroke="currentColor" opacity="0.45" />
    <text x="219" y="581" text-anchor="middle" opacity="0.7">.data</text>
    <rect x="240" y="570" width="36" height="15" rx="4" fill="none" stroke="currentColor" opacity="0.45" />
    <text x="258" y="581" text-anchor="middle" opacity="0.7">.sym</text>
  </g>

  <!-- 6 · loader + memória -->
  <text x="310" y="518" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.stageLoad.toUpperCase()}</text>
  <line x1="284" y1="564" x2="310" y2="564" stroke="currentColor" stroke-width="1.6" marker-end="url(#elf-arrow)" />

  <rect x="310" y="526" width="140" height="76" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="324" y="548" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.loader}</text>
  <text x="324" y="565" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.loaderSub}</text>
  <text x="324" y="584" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">mmap(PROT_READ…)</text>

  <line x1="450" y1="564" x2="476" y2="564" stroke="currentColor" stroke-width="1.6" marker-end="url(#elf-arrow)" />

  <rect x="476" y="526" width="220" height="76" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="490" y="548" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{T.memory}</text>
  <text x="490" y="565" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.memorySub}</text>
  <text x="490" y="582" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.memorySub2}</text>

  <text x="360" y="624" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
