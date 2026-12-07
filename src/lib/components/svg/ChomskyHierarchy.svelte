<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'hierarquia de chomsky · quatro classes aninhadas',
          re: 'Recursivamente enumeráveis',
          reSub: 'Máquina de Turing · exemplo ',
          cs: 'Sensíveis ao contexto',
          csSub: 'LBA · exemplo ',
          cf: 'Livres de contexto',
          cfSub: 'PDA / CFG · exemplo ',
          regular: 'Regulares',
          regularSub: 'DFA / regex',
          regularExample: 'a*b',
          prod0: 'tipo 0 · γ → β (sem restrição)',
          prod1: 'tipo 1 · αAβ → αγβ',
          prod2: 'tipo 2 · A → γ',
          prod3: 'tipo 3 · A → aB | a',
          note: 'quanto mais poderosa a máquina, mais linguagens ela reconhece — e mais caro fica decidir.'
        }
      : {
          title: 'chomsky hierarchy · four nested classes',
          re: 'Recursively enumerable',
          reSub: 'Turing machine · example ',
          cs: 'Context-sensitive',
          csSub: 'LBA · example ',
          cf: 'Context-free',
          cfSub: 'PDA / CFG · example ',
          regular: 'Regular',
          regularSub: 'DFA / regex',
          regularExample: 'a*b',
          prod0: 'type 0 · γ → β (unrestricted)',
          prod1: 'type 1 · αAβ → αγβ',
          prod2: 'type 2 · A → γ',
          prod3: 'type 3 · A → aB | a',
          note: 'the more powerful the machine, the more languages it recognizes — and the costlier deciding becomes.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 840 600"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Quatro elipses concêntricas da hierarquia de Chomsky, de fora para dentro: recursivamente enumeráveis com máquina de Turing e exemplo HALT, sensíveis ao contexto com LBA e aⁿbⁿcⁿ, livres de contexto com PDA e aⁿbⁿ, e regulares com DFA e a*b; cada anel também mostra a forma da gramática'
    : 'Four concentric Chomsky hierarchy ellipses, from outside in: recursively enumerable with a Turing machine and example HALT, context-sensitive with an LBA and aⁿbⁿcⁿ, context-free with a PDA and aⁿbⁿ, and regular with a DFA and a*b; each ring also shows the grammar form'}
>
  <title>{T.title}</title>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="816" y="28" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">R ⊂ LC ⊂ SC ⊂ RE</text>

  <!-- recursivamente enumeráveis -->
  <ellipse cx="420" cy="290" rx="390" ry="244" fill="currentColor" opacity="0.015" />
  <ellipse cx="420" cy="290" rx="390" ry="244" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.4" />
  <text x="420" y="72" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.re}</text>
  <text x="420" y="86" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.reSub}<tspan fill="currentColor" class={AMBER} font-weight="700">HALT</tspan></text>
  <text x="420" y="510" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.prod0}</text>

  <!-- sensíveis ao contexto -->
  <ellipse cx="420" cy="290" rx="318" ry="192" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.38" />
  <text x="420" y="124" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.cs}</text>
  <text x="420" y="138" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.csSub}<tspan fill="currentColor" class={AMBER} font-weight="700">aⁿbⁿcⁿ</tspan></text>
  <text x="420" y="456" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.prod1}</text>

  <!-- livres de contexto -->
  <ellipse cx="420" cy="290" rx="236" ry="138" fill="currentColor" opacity="0.015" />
  <ellipse cx="420" cy="290" rx="236" ry="138" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.38" />
  <text x="420" y="178" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.cf}</text>
  <text x="420" y="192" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.cfSub}<tspan fill="currentColor" class={AMBER} font-weight="700">aⁿbⁿ</tspan></text>
  <text x="420" y="404" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.prod2}</text>

  <!-- regulares -->
  <ellipse cx="420" cy="290" rx="148" ry="86" fill="currentColor" opacity="0.035" />
  <ellipse cx="420" cy="290" rx="148" ry="86" fill="none" stroke="currentColor" stroke-width="1.6" opacity="0.5" />
  <text x="420" y="236" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.regular}</text>
  <text x="420" y="252" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.regularSub}</text>
  <text x="420" y="280" text-anchor="middle" font-size="15" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.regularExample}</text>
  <text x="420" y="320" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.prod3}</text>

  <text x="420" y="572" text-anchor="middle" font-size="9" fill="currentColor" class={MUTED} font-family="monospace">{T.note}</text>
</svg>
