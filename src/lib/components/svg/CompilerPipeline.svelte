<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'pipeline do compilador · o mesmo x = a + 2 em seis formas',
          source: 'CÓDIGO-FONTE',
          lexer: 'LEXER',
          parser: 'PARSER',
          semantic: 'SEMÂNTICA',
          ir: 'IR / SSA',
          machine: 'CÓDIGO DE MÁQUINA',
          sourceNote: 'front-end lê esta string',
          sourceSub: 'texto UTF-8 · 11 bytes',
          lexerNote: 'tipo + lexema',
          lexerNote2: 'espaços somem',
          parserNote: 'gramática define a forma',
          semanticNote: 'tabela de símbolos + escopos',
          semanticOk: '✓ tipos batem',
          irNote: 'otimizador: CSE · DCE · constantes',
          irSub: 'cada valor definido 1×',
          machineNote: 'registradores + memória',
          machineSub: 'ABI · calling convention',
          wrap: 'continua no back-end',
          backend: 'front-end → back-end',
          note1: 'o lexer não sabe o que é variável; o parser não sabe o que é tipo; cada etapa confia só na anterior.',
          note2: 'SSA: cada valor é definido uma única vez — é o que deixa o otimizador simples.'
        }
      : {
          title: 'compiler pipeline · the same x = a + 2 in six forms',
          source: 'SOURCE CODE',
          lexer: 'LEXER',
          parser: 'PARSER',
          semantic: 'SEMANTICS',
          ir: 'IR / SSA',
          machine: 'MACHINE CODE',
          sourceNote: 'front-end reads this string',
          sourceSub: 'UTF-8 text · 11 bytes',
          lexerNote: 'type + lexeme',
          lexerNote2: 'whitespace is gone',
          parserNote: 'the grammar defines the shape',
          semanticNote: 'symbol table + scopes',
          semanticOk: '✓ types check',
          irNote: 'optimizer: CSE · DCE · constants',
          irSub: 'each value defined once',
          machineNote: 'registers + memory',
          machineSub: 'ABI · calling convention',
          wrap: 'continues in the back-end',
          backend: 'front-end → back-end',
          note1: 'the lexer does not know what a variable is; the parser does not know what a type is; each stage trusts only the previous one.',
          note2: 'SSA: every value is defined exactly once — that is what keeps the optimizer simple.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const BOXES = [
    { x: 32, y: 64 },
    { x: 326, y: 64 },
    { x: 620, y: 64 },
    { x: 32, y: 246 },
    { x: 326, y: 246 },
    { x: 620, y: 246 }
  ];
</script>

<svg
  viewBox="0 0 920 480"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Pipeline do compilador em seis etapas, com o programa x = a + 2 transformado em tokens, árvore sintática, checagem de tipos, IR em SSA com otimizador e código de máquina; as três primeiras etapas formam o front-end e as três últimas o back-end'
    : 'Six-stage compiler pipeline showing x = a + 2 turned into tokens, an abstract syntax tree, type checking, SSA intermediate representation with an optimizer, and machine code; the first three stages form the front-end and the last three the back-end'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="cp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="cp-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="896" y="28" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.backend}</text>

  {#each BOXES as box, i}
    <rect x={box.x} y={box.y} width="268" height="136" rx="10" fill="currentColor" opacity="0.02" />
    <rect x={box.x} y={box.y} width="268" height="136" rx="10" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.3" />
    <circle cx={box.x + 20} cy={box.y + 22} r="9" fill="none" stroke="currentColor" stroke-width="1.1" class={AMBER} />
    <text x={box.x + 20} y={box.y + 26} text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{i + 1}</text>
  {/each}

  <!-- 1: fonte -->
  <text x="68" y="90" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.source}</text>
  <text x="48" y="130" font-size="13" font-weight="700" fill="currentColor" font-family="monospace">x = a + 2;</text>
  <text x="48" y="152" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.sourceSub}</text>
  <text x="48" y="186" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.sourceNote}</text>

  <!-- 2: lexer -->
  <text x="362" y="90" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.lexer}</text>
  <text x="342" y="128" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">ID:x  =  ID:a  +</text>
  <text x="342" y="148" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace"><tspan fill="currentColor" class={AMBER}>NUM:2</tspan>  ;</text>
  <text x="342" y="172" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.lexerNote2}</text>
  <text x="342" y="190" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.lexerNote}</text>

  <!-- 3: parser -->
  <text x="656" y="90" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.parser}</text>
  <line x1="754" y1="108" x2="724" y2="136" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
  <line x1="754" y1="108" x2="784" y2="136" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
  <line x1="784" y1="136" x2="764" y2="162" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
  <line x1="784" y1="136" x2="804" y2="162" stroke="currentColor" stroke-width="1.2" opacity="0.6" />
  <circle cx="754" cy="108" r="11" fill="currentColor" opacity="0.05" />
  <circle cx="754" cy="108" r="11" fill="none" stroke="currentColor" stroke-width="1.3" />
  <circle cx="724" cy="136" r="11" fill="currentColor" opacity="0.05" />
  <circle cx="724" cy="136" r="11" fill="none" stroke="currentColor" stroke-width="1.3" />
  <circle cx="784" cy="136" r="11" fill="currentColor" class={AMBER} opacity="0.12" />
  <circle cx="784" cy="136" r="11" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} />
  <circle cx="764" cy="162" r="11" fill="currentColor" opacity="0.05" />
  <circle cx="764" cy="162" r="11" fill="none" stroke="currentColor" stroke-width="1.3" />
  <circle cx="804" cy="162" r="11" fill="currentColor" opacity="0.05" />
  <circle cx="804" cy="162" r="11" fill="none" stroke="currentColor" stroke-width="1.3" />
  <text x="754" y="112" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">=</text>
  <text x="724" y="140" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">x</text>
  <text x="784" y="140" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">+</text>
  <text x="764" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">a</text>
  <text x="804" y="166" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">2</text>
  <text x="656" y="190" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.parserNote}</text>

  <!-- 4: semântica -->
  <text x="68" y="272" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.semantic}</text>
  <text x="48" y="310" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">x: int    a: int</text>
  <text x="48" y="330" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">2: int</text>
  <text x="48" y="356" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.semanticOk}</text>
  <text x="48" y="372" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.semanticNote}</text>

  <!-- 5: IR / SSA -->
  <text x="362" y="272" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.ir}</text>
  <text x="342" y="308" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">%1 = add i32 %a, 2</text>
  <text x="342" y="328" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">store i32 %1, @x</text>
  <text x="342" y="354" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.irNote}</text>
  <text x="342" y="370" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.irSub}</text>

  <!-- 6: máquina -->
  <text x="656" y="272" font-size="8.5" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.machine}</text>
  <text x="636" y="308" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">addi a1, a0, 2</text>
  <text x="636" y="328" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">sd a1, 0(s0)</text>
  <text x="636" y="354" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.machineNote}</text>
  <text x="636" y="370" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.machineSub}</text>

  <!-- fluxo -->
  <line x1="302" y1="132" x2="322" y2="132" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#cp-amber)" />
  <line x1="596" y1="132" x2="616" y2="132" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#cp-amber)" />
  <line x1="302" y1="314" x2="322" y2="314" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#cp-amber)" />
  <line x1="596" y1="314" x2="616" y2="314" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#cp-amber)" />

  <path d="M 754 200 L 754 220 L 166 220 L 166 242" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#cp-amber)" />
  <text x="460" y="214" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.wrap}</text>

  <text x="460" y="432" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="460" y="450" text-anchor="middle" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
</svg>
