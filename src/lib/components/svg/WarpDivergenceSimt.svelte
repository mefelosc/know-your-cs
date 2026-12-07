<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'simt · um warp, 32 lanes',
          meta: 'LOCKSTEP · DIVERGENCE',
          uniform: '1 · FLUXO UNIFORME · TODAS AS LANES FAZEM A MESMA COISA',
          pc: 'PC = 0x1A',
          uniformText: 'PC único: todas executam a mesma instrução no mesmo ciclo.',
          uniformBar: '1 passada · 32/32 lanes ativas · 100% de utilização',
          uniformNote1: 'sem branches divergentes, o warp inteiro avança junto: é o melhor caso do SIMT.',
          uniformNote2: 'o hardware executa 32 threads como se fossem uma só instrução.',
          divergent: '2 · DIVERGÊNCIA · if (tid % 2 == 0) { A } else { B }',
          rowLabel: 'cada lane escolhe um caminho',
          pass1: 'PASSADA 1 · branch A (lanes pares ativas)',
          pass2: 'PASSADA 2 · branch B (lanes ímpares ativas)',
          pass1Bar: 'branch A · lanes ímpares mascaradas',
          pass2Bar: 'branch B · lanes pares mascaradas',
          timeBar: '2× o tempo',
          note1: 'a divergência serializa: o warp executa os dois caminhos em sequência, mascarando metade das lanes em cada um.',
          note2: 'evite if/else dentro do warp: branches por lane custam 2×.',
          active: 'ativa',
          masked: 'mascarada',
          aria: 'SIMT em dois painéis. Em cima, um warp de 32 lanes executa um caminho uniforme: todas as 32 lanes estão ativas, o PC é compartilhado e uma única passada usa 100% do warp. Embaixo, um if/else por lane causa divergência: na primeira passada só as lanes pares do branch A ficam ativas, em âmbar, e as ímpares aparecem mascaradas com um xis; na segunda passada acontece o inverso com o branch B. O resultado são duas passadas seriais, marcadas em âmbar como o dobro do tempo, com metade das lanes ociosa em cada uma'
        }
      : {
          title: 'simt · one warp, 32 lanes',
          meta: 'LOCKSTEP · DIVERGENCE',
          uniform: '1 · UNIFORM PATH · ALL LANES DO THE SAME THING',
          pc: 'PC = 0x1A',
          uniformText: 'Single PC: every lane runs the same instruction in the same cycle.',
          uniformBar: '1 pass · 32/32 lanes active · 100% utilization',
          uniformNote1: 'without divergent branches, the whole warp moves together: the best case for SIMT.',
          uniformNote2: 'the hardware runs 32 threads as if they were a single instruction.',
          divergent: '2 · DIVERGENCE · if (tid % 2 == 0) { A } else { B }',
          rowLabel: 'each lane picks a path',
          pass1: 'PASS 1 · branch A (even lanes active)',
          pass2: 'PASS 2 · branch B (odd lanes active)',
          pass1Bar: 'branch A · odd lanes masked',
          pass2Bar: 'branch B · even lanes masked',
          timeBar: '2× the time',
          note1: 'divergence serializes: the warp runs both paths in sequence, masking half of the lanes in each one.',
          note2: 'avoid if/else inside a warp: per-lane branches cost 2×.',
          active: 'active',
          masked: 'masked',
          aria: 'SIMT in two panels. On top, a warp of 32 lanes runs a uniform path: all 32 lanes are active, the PC is shared and a single pass uses 100% of the warp. Below, a per-lane if/else causes divergence: in the first pass only the even lanes of branch A stay active, in amber, and the odd ones appear masked with a cross; in the second pass the opposite happens with branch B. The result is two serial passes, marked in amber as twice the time, with half of the lanes idle in each one'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const LANES = Array.from({ length: 32 }, (_, i) => i);
</script>

<svg
  viewBox="0 0 900 600"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="warp-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- caminho uniforme -->
  <rect x="16" y="46" width="868" height="196" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.uniform}</text>
  <text x="868" y="70" text-anchor="end" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.pc}</text>

  {#each LANES as lane}
    <rect x={36 + lane * 26} y="84" width="22" height="36" rx="3" fill="currentColor" class={AMBER} fill-opacity="0.1" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.5" />
    <text x={47 + lane * 26} y="107" text-anchor="middle" font-size="7" fill="currentColor" font-family="monospace">{lane}</text>
  {/each}

  <text x="36" y="138" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.uniformText}</text>

  <rect x="36" y="154" width="828" height="22" rx="4" fill="currentColor" class={AMBER} fill-opacity="0.1" stroke="currentColor" stroke-width="1.1" />
  <text x="450" y="169" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.uniformBar}</text>

  <text x="32" y="206" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.uniformNote1}</text>
  <text x="32" y="220" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.uniformNote2}</text>

  <!-- divergência -->
  <rect x="16" y="258" width="868" height="292" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="280" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.divergent}</text>
  <text x="868" y="282" text-anchor="end" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.rowLabel}</text>

  {#each LANES as lane}
    {@const even = lane % 2 === 0}
    <rect x={36 + lane * 26} y="296" width="22" height="32" rx="3" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="0.8" stroke-opacity="0.35" />
    <text x={47 + lane * 26} y="316" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{even ? 'A' : 'B'}</text>
  {/each}

  <text x="32" y="352" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pass1}</text>
  {#each LANES as lane}
    {@const active = lane % 2 === 0}
    <rect
      x={36 + lane * 26}
      y="360"
      width="22"
      height="28"
      rx="3"
      fill="currentColor"
      class={active ? AMBER : undefined}
      fill-opacity={active ? 0.16 : 0.015}
      stroke="currentColor"
      stroke-width={active ? 1 : 0.6}
      stroke-opacity={active ? 1 : 0.22}
    />
    {#if !active}
      <text x={47 + lane * 26} y="379" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.3" font-family="monospace">✕</text>
    {/if}
  {/each}

  <text x="32" y="412" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pass2}</text>
  {#each LANES as lane}
    {@const active = lane % 2 === 1}
    <rect
      x={36 + lane * 26}
      y="420"
      width="22"
      height="28"
      rx="3"
      fill="currentColor"
      class={active ? AMBER : undefined}
      fill-opacity={active ? 0.16 : 0.015}
      stroke="currentColor"
      stroke-width={active ? 1 : 0.6}
      stroke-opacity={active ? 1 : 0.22}
    />
    {#if !active}
      <text x={47 + lane * 26} y="439" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.3" font-family="monospace">✕</text>
    {/if}
  {/each}

  <rect x="36" y="468" width="414" height="26" rx="4" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.1" />
  <rect x="450" y="468" width="414" height="26" rx="4" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.1" />
  <text x="48" y="486" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pass1Bar}</text>
  <text x="462" y="486" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pass2Bar}</text>
  <text x="868" y="462" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.timeBar}</text>

  <text x="32" y="516" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="32" y="532" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>

  <rect x="700" y="524" width="10" height="10" rx="2" fill="currentColor" class={AMBER} fill-opacity="0.16" stroke="currentColor" stroke-width="1" />
  <text x="716" y="533" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.active}</text>
  <rect x="766" y="524" width="10" height="10" rx="2" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="0.6" stroke-opacity="0.2" />
  <text x="782" y="533" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.masked}</text>
</svg>
