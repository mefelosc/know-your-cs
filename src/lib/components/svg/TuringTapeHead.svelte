<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'máquina de turing · fita, cabeçote e δ',
          current: 'ESTADO ATUAL',
          head: 'cabeçote',
          reads: 'lê',
          tape: 'fita infinita · branco = _',
          rules: 'tabela de transição δ(q, s) → (q′, s′, L/R)',
          state: 'estado',
          read: 'lê',
          write: 'escreve',
          move: 'move',
          next: 'próximo',
          note: 'L = esquerda · R = direita · _ = célula branca · qHALT aceita e para',
          active: 'regra ativa'
        }
      : {
          title: 'turing machine · tape, head, and δ',
          current: 'CURRENT STATE',
          head: 'head',
          reads: 'reads',
          tape: 'infinite tape · blank = _',
          rules: 'transition table δ(q, s) → (q′, s′, L/R)',
          state: 'state',
          read: 'read',
          write: 'write',
          move: 'move',
          next: 'next',
          note: 'L = left · R = right · _ = blank cell · qHALT accepts and halts',
          active: 'active rule'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const CELLS = ['…', '1', '0', '1', '_', '1', '0', '1', '0', '…'];
  const ACTIVE = 4;

  type Rule = { state: string; read: string; write: string; move: 'L' | 'R'; next: string; active?: boolean };

  const RULES: Rule[] = [
    { state: 'q₁', read: '0', write: '1', move: 'R', next: 'q₁' },
    { state: 'q₁', read: '1', write: '0', move: 'R', next: 'q₁' },
    { state: 'q₁', read: '_', write: '1', move: 'L', next: 'q₂', active: true },
    { state: 'q₂', read: '_', write: '_', move: 'R', next: 'qHALT' }
  ];
</script>

<svg
  viewBox="0 0 860 500"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Máquina de Turing: fita com as células reticências, 1, 0, 1, branco, 1, 0, 1, 0, reticências; o cabeçote em âmbar aponta para a célula branca, o estado atual é q1 e a tabela de transição destaca δ(q1, branco) para q2, escrevendo 1 e movendo à esquerda'
    : 'Turing machine: tape with cells ellipsis, 1, 0, 1, blank, 1, 0, 1, 0, ellipsis; the amber head points at the blank cell, the current state is q1, and the transition table highlights δ(q1, blank) to q2, writing 1 and moving left'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="tth-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="tth-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- estado atual -->
  <rect x="329" y="60" width="120" height="58" rx="9" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="329" y="60" width="120" height="58" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" class={AMBER} />
  <text x="389" y="78" text-anchor="middle" font-size="7" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.current}</text>
  <text x="389" y="104" text-anchor="middle" font-size="21" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">q₁</text>

  <line x1="389" y1="118" x2="389" y2="144" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#tth-amber)" />

  <!-- cabeçote -->
  <path d="M 365 148 L 413 148 L 389 168 Z" fill="currentColor" class={AMBER} opacity="0.85" />
  <text x="355" y="162" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.head}</text>

  <!-- fita -->
  {#each CELLS as cell, i}
    {@const x = 110 + i * 62}
    {@const isActive = i === ACTIVE}
    {@const isEnd = i === 0 || i === CELLS.length - 1}
    <rect
      x={x}
      y="172"
      width="62"
      height="64"
      rx="6"
      fill="currentColor"
      class={isActive ? AMBER : undefined}
      opacity={isActive ? 0.15 : 0.03}
    />
    <rect
      x={x}
      y="172"
      width="62"
      height="64"
      rx="6"
      fill="none"
      stroke="currentColor"
      stroke-width={isActive ? 2 : 1.1}
      class={isActive ? AMBER : undefined}
      opacity={isActive ? 1 : isEnd ? 0.25 : 0.5}
      stroke-dasharray={isEnd ? '4 4' : undefined}
    />
    <text
      x={x + 31}
      y="212"
      text-anchor="middle"
      font-size={isEnd ? 20 : 24}
      font-weight="700"
      fill="currentColor"
      class={isActive ? AMBER : undefined}
      opacity={isActive ? 1 : 0.8}
      font-family="monospace"
    >{cell}</text>
    <text
      x={x + 31}
      y="252"
      text-anchor="middle"
      font-size="7"
      fill="currentColor"
      class={isActive ? AMBER : undefined}
      opacity={isActive ? 1 : 0.35}
      font-family="monospace"
    >{i}</text>
  {/each}

  <text x="110" y="270" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.tape}</text>

  <!-- tabela δ -->
  <text x="110" y="298" font-size="9" font-weight="700" fill="currentColor" opacity="0.7" font-family="monospace">{T.rules}</text>
  <rect x="110" y="308" width="620" height="26" fill="currentColor" opacity="0.04" />
  <line x1="110" y1="334" x2="730" y2="334" stroke="currentColor" stroke-width="1" opacity="0.25" />

  <text x="124" y="325" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.45" font-family="monospace">{T.state}</text>
  <text x="244" y="325" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.45" font-family="monospace">{T.read}</text>
  <text x="344" y="325" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.45" font-family="monospace">{T.write}</text>
  <text x="444" y="325" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.45" font-family="monospace">{T.move}</text>
  <text x="540" y="325" font-size="7.5" letter-spacing="0.8" fill="currentColor" opacity="0.45" font-family="monospace">{T.next}</text>

  {#each RULES as rule, i}
    {@const ry = 334 + i * 28}
    <rect x="110" y={ry} width="620" height="28" fill="currentColor" class={rule.active ? AMBER : undefined} opacity={rule.active ? 0.1 : 0} />
    {#if rule.active}
      <line x1="110" y1={ry} x2="730" y2={ry} stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.55" />
      <line x1="110" y1={ry + 28} x2="730" y2={ry + 28} stroke="currentColor" stroke-width="1.2" class={AMBER} opacity="0.55" />
    {:else}
      <line x1="110" y1={ry + 28} x2="730" y2={ry + 28} stroke="currentColor" stroke-width="1" opacity="0.12" />
    {/if}
    <text x="124" y={ry + 19} font-size="9.5" font-weight="700" fill="currentColor" class={rule.active ? AMBER : undefined} font-family="monospace">{rule.state}</text>
    <text x="244" y={ry + 19} font-size="9.5" fill="currentColor" class={rule.active ? AMBER : undefined} font-family="monospace">{rule.read}</text>
    <text x="344" y={ry + 19} font-size="9.5" fill="currentColor" class={rule.active ? AMBER : undefined} font-family="monospace">{rule.write}</text>
    <text x="444" y={ry + 19} font-size="9.5" fill="currentColor" class={rule.active ? AMBER : undefined} font-family="monospace">{rule.move === 'L' ? '← L' : '→ R'}</text>
    <text x="540" y={ry + 19} font-size="9.5" font-weight="700" fill="currentColor" class={rule.active ? AMBER : undefined} font-family="monospace">{rule.next}</text>
  {/each}

  <text x="110" y="470" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.note}</text>
  <text x="740" y="409" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.active}</text>
</svg>
