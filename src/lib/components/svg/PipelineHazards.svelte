<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: T =
    locale === 'pt'
      ? {
          title: 'hazards no pipeline de 5 estágios',
          cycle: 'ciclo',
          stages: 'IF · ID · EX · MEM · WB',
          add: 'ADD x1, x2, x3',
          sub: 'SUB x4, x1, x5',
          lw: 'LW x6, 0(x7)',
          and: 'AND x8, x6, x9',
          forward: 'forwarding',
          stall: 'stall',
          legendTitle: 'legenda',
          amberLegend: 'âmbar = dependência de dados entre instruções',
          forwardLegend: 'ADD produz x1 no EX; o SUB lê x1 no EX do ciclo seguinte — o forwarding (EX/MEM → EX) evita a bolha.',
          stallLegend: 'LW só tem x6 depois do MEM; o AND precisa esperar 1 ciclo (bolha) mesmo com forwarding.',
          note: 'sem forwarding, o ADD→SUB custaria 2 bolhas; o load-use custa 1 bolha em qualquer caso.'
        }
      : {
          title: 'hazards in the 5-stage pipeline',
          cycle: 'cycle',
          stages: 'IF · ID · EX · MEM · WB',
          add: 'ADD x1, x2, x3',
          sub: 'SUB x4, x1, x5',
          lw: 'LW x6, 0(x7)',
          and: 'AND x8, x6, x9',
          forward: 'forwarding',
          stall: 'stall',
          legendTitle: 'legend',
          amberLegend: 'amber = data dependency between instructions',
          forwardLegend: 'ADD produces x1 in EX; SUB reads x1 in EX on the next cycle — forwarding (EX/MEM → EX) avoids the bubble.',
          stallLegend: 'LW only has x6 after MEM; AND must wait 1 cycle (bubble) even with forwarding.',
          note: 'without forwarding, ADD→SUB would cost 2 bubbles; load-use costs 1 bubble either way.'
        };

  type Tone = 'plain' | 'amber' | 'stall';
  type Cell = { stage: string; cycle: number; tone: Tone };

  const Y = [84, 138, 196, 250];
  let ROWS: { label: string; cells: Cell[] }[];
  $: ROWS = [
    {
      label: T.add,
      cells: [
        { stage: 'IF', cycle: 1, tone: 'plain' },
        { stage: 'ID', cycle: 2, tone: 'plain' },
        { stage: 'EX', cycle: 3, tone: 'amber' },
        { stage: 'MEM', cycle: 4, tone: 'plain' },
        { stage: 'WB', cycle: 5, tone: 'plain' }
      ]
    },
    {
      label: T.sub,
      cells: [
        { stage: 'IF', cycle: 2, tone: 'plain' },
        { stage: 'ID', cycle: 3, tone: 'plain' },
        { stage: 'EX', cycle: 4, tone: 'amber' },
        { stage: 'MEM', cycle: 5, tone: 'plain' },
        { stage: 'WB', cycle: 6, tone: 'plain' }
      ]
    },
    {
      label: T.lw,
      cells: [
        { stage: 'IF', cycle: 3, tone: 'plain' },
        { stage: 'ID', cycle: 4, tone: 'plain' },
        { stage: 'EX', cycle: 5, tone: 'plain' },
        { stage: 'MEM', cycle: 6, tone: 'amber' },
        { stage: 'WB', cycle: 7, tone: 'plain' }
      ]
    },
    {
      label: T.and,
      cells: [
        { stage: 'IF', cycle: 4, tone: 'plain' },
        { stage: 'ID', cycle: 5, tone: 'plain' },
        { stage: 'stall', cycle: 6, tone: 'stall' },
        { stage: 'EX', cycle: 7, tone: 'amber' },
        { stage: 'MEM', cycle: 8, tone: 'plain' },
        { stage: 'WB', cycle: 9, tone: 'plain' }
      ]
    }
  ];

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const cellX = (cycle: number) => 170 + (cycle - 1) * 70;
</script>

<svg
  viewBox="0 0 820 420"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Diagrama de ciclos do pipeline IF, ID, EX, MEM e WB com um hazard de dados entre ADD e SUB resolvido por forwarding em âmbar e um hazard load-use entre LW e AND que exige um ciclo de stall'
    : 'Pipeline cycle diagram with IF, ID, EX, MEM, and WB stages showing a data hazard between ADD and SUB solved by amber forwarding and a load-use hazard between LW and AND that needs one stall cycle'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="plh-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="796" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.stages}</text>

  <text x="160" y="72" text-anchor="end" font-size="8" letter-spacing="1" fill="currentColor" opacity="0.4" font-family="monospace">{T.cycle} →</text>
  {#each Array(9) as _, i}
    <text x={cellX(i + 1) + 33} y="72" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.5" font-family="monospace">{i + 1}</text>
    <line x1={cellX(i + 1) - 3} y1="80" x2={cellX(i + 1) - 3} y2="284" stroke="currentColor" stroke-width="1" opacity="0.07" />
  {/each}

  {#each ROWS as row, r}
    <text x="24" y={Y[r] + 19} font-size="10" font-weight="700" fill="currentColor" opacity="0.85" font-family="monospace">{row.label}</text>
    {#each row.cells as cell}
      <rect
        x={cellX(cell.cycle)}
        y={Y[r]}
        width="66"
        height="30"
        rx="6"
        fill={cell.tone === 'amber' ? 'currentColor' : 'none'}
        class={cell.tone === 'amber' ? AMBER : ''}
        opacity={cell.tone === 'amber' ? 0.1 : 1}
      />
      <rect
        x={cellX(cell.cycle)}
        y={Y[r]}
        width="66"
        height="30"
        rx="6"
        fill="none"
        stroke="currentColor"
        stroke-width={cell.tone === 'plain' ? 1.2 : 1.8}
        stroke-dasharray={cell.tone === 'stall' ? '4 4' : 'none'}
        class={cell.tone !== 'plain' ? AMBER : ''}
        opacity={cell.tone === 'plain' ? 0.35 : 1}
      />
      <text
        x={cellX(cell.cycle) + 33}
        y={Y[r] + 19}
        text-anchor="middle"
        font-size="9"
        font-weight={cell.tone === 'plain' ? '400' : '700'}
        fill="currentColor"
        class={cell.tone !== 'plain' ? AMBER : ''}
        opacity={cell.tone === 'plain' ? 0.5 : 1}
        font-family="monospace"
      >{cell.stage.toUpperCase()}</text>
    {/each}
  {/each}

  <!-- forwarding ADD.EX → SUB.EX -->
  <line x1="369" y1="114" x2="405" y2="138" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#plh-amber)" />
  <text x="364" y="131" text-anchor="end" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">F</text>

  <!-- load-use LW.MEM → AND.EX -->
  <line x1="553" y1="226" x2="619" y2="250" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#plh-amber)" />
  <text x="634" y="240" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">1 stall</text>

  <line x1="24" y1="300" x2="796" y2="300" stroke="currentColor" stroke-width="1" opacity="0.12" />

  <text x="24" y="320" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.legendTitle.toUpperCase()}</text>
  <text x="76" y="320" font-size="8.5" fill="currentColor" opacity="0.7" font-family="monospace">{T.amberLegend}</text>
  <text x="24" y="340" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.forwardLegend}</text>
  <text x="24" y="356" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.stallLegend}</text>
  <text x="24" y="384" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.note}</text>
</svg>
