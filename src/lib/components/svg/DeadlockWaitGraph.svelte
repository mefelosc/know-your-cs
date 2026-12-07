<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'deadlock: espera circular por dois mutexes',
          threadA: 'Thread A',
          threadB: 'Thread B',
          holds: 'segura',
          holdsM1: 'segura M1',
          holdsM2: 'segura M2',
          waitsM2: 'espera M2',
          waitsM1: 'espera M1',
          mutex: 'Mutex',
          mutexSub: '1 dono por vez',
          cycle: 'ciclo de espera: ninguém libera o que o outro precisa.',
          coffman: '4 CONDIÇÕES DE COFFMAN',
          all: 'todas presentes → deadlock',
          c1: 'Exclusão mútua',
          c1s: 'o recurso tem um dono',
          c2: 'Segurar e esperar',
          c2s: 'segura um e pede outro',
          c3: 'Sem preempção',
          c3s: 'ninguém é forçado a soltar',
          c4: 'Espera circular',
          c4s: 'ciclo no grafo de espera',
          present: '✓ presente',
          note: 'basta quebrar uma das quatro condições para o deadlock desaparecer.'
        }
      : {
          title: 'deadlock: circular wait on two mutexes',
          threadA: 'Thread A',
          threadB: 'Thread B',
          holds: 'holds',
          holdsM1: 'holds M1',
          holdsM2: 'holds M2',
          waitsM2: 'waits M2',
          waitsM1: 'waits M1',
          mutex: 'Mutex',
          mutexSub: '1 owner at a time',
          cycle: 'wait cycle: neither releases what the other needs.',
          coffman: '4 COFFMAN CONDITIONS',
          all: 'all present → deadlock',
          c1: 'Mutual exclusion',
          c1s: 'the resource has one owner',
          c2: 'Hold and wait',
          c2s: 'holds one, asks for another',
          c3: 'No preemption',
          c3s: 'nobody is forced to release',
          c4: 'Circular wait',
          c4s: 'cycle in the wait graph',
          present: '✓ present',
          note: 'breaking any one of the four conditions makes the deadlock disappear.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';

  const CARDS = [
    { n: '1', t: T.c1, s: T.c1s },
    { n: '2', t: T.c2, s: T.c2s },
    { n: '3', t: T.c3, s: T.c3s },
    { n: '4', t: T.c4, s: T.c4s }
  ];
</script>

<svg
  viewBox="0 0 760 540"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Grafo de espera com deadlock: a Thread A segura o Mutex 1 e espera o Mutex 2, enquanto a Thread B segura o Mutex 2 e espera o Mutex 1, formando um ciclo em âmbar; abaixo, as quatro condições de Coffman'
    : 'Wait-for graph with a deadlock: Thread A holds Mutex 1 and waits for Mutex 2, while Thread B holds Mutex 2 and waits for Mutex 1, forming an amber cycle; below, the four Coffman conditions'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="dwg-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="dwg-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>

  <!-- threads -->
  <rect x="120" y="80" width="150" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="195" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.threadA}</text>
  <text x="195" y="122" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">mutex_lock(M2)</text>

  <rect x="490" y="80" width="150" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.8" />
  <text x="565" y="104" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.threadB}</text>
  <text x="565" y="122" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">mutex_lock(M1)</text>

  <!-- mutexes -->
  <rect x="120" y="270" width="150" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="195" y="294" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.mutex} 1</text>
  <text x="195" y="312" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.mutexSub}</text>

  <rect x="490" y="270" width="150" height="56" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="565" y="294" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.mutex} 2</text>
  <text x="565" y="312" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.mutexSub}</text>

  <!-- posses -->
  <line x1="195" y1="136" x2="195" y2="266" stroke="currentColor" stroke-width="1.8" marker-end="url(#dwg-arrow)" />
  <text x="203" y="205" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.holdsM1}</text>

  <line x1="565" y1="136" x2="565" y2="266" stroke="currentColor" stroke-width="1.8" marker-end="url(#dwg-arrow)" />
  <text x="573" y="205" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.holdsM2}</text>

  <!-- esperas cruzadas: o ciclo -->
  <line x1="254" y1="136" x2="500" y2="266" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#dwg-amber)" />
  <line x1="506" y1="136" x2="260" y2="266" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#dwg-amber)" />

  <text x="336" y="162" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.waitsM2} →</text>
  <text x="424" y="258" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">← {T.waitsM1}</text>

  <text x="380" y="356" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cycle}</text>

  <!-- Coffman -->
  <rect x="24" y="378" width="712" height="122" rx="12" fill="none" stroke="currentColor" stroke-width="1.3" opacity="0.5" />
  <text x="44" y="402" font-size="9" letter-spacing="1.4" fill="currentColor" opacity="0.55" font-family="monospace">{T.coffman}</text>
  <text x="716" y="402" text-anchor="end" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{T.all}</text>

  {#each CARDS as card, i}
    {@const x = 44 + i * 170}
    <rect x={x} y="414" width="158" height="72" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5" />
    <text x={x + 12} y="436" font-size="10" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{card.n}</text>
    <text x={x + 28} y="436" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{card.t}</text>
    <text x={x + 12} y="456" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{card.s}</text>
    <text x={x + 12} y="474" font-size="8" fill="currentColor" class={AMBER} opacity="0.85" font-family="monospace">{T.present}</text>
  {/each}

  <text x="380" y="524" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
