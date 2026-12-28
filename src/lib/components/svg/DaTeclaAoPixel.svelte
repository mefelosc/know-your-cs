<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Station = { name: string; owner: string };
  type Copy = { stations: Station[]; note: string; aria: string };
  let T: Copy;
  $: T =
    locale === 'pt'
      ? {
          stations: [
            { name: 'Tecla', owner: 'matriz de contatos' },
            { name: 'Controlador', owner: 'código de varredura' },
            { name: 'Portas', owner: 'transistor e lógica' },
            { name: 'CPU', owner: 'busca, decodifica, executa' },
            { name: 'Instruções', owner: 'ISA e código de máquina' },
            { name: 'C e compilador', owner: 'texto vira endereço' },
            { name: 'Sistema operacional', owner: 'driver e escalonador' },
            { name: 'Processo e janela', owner: 'evento e compositor' },
            { name: 'GPU', owner: 'fragmento e textura' },
            { name: 'Pixel', owner: 'framebuffer e luz' }
          ],
          note: 'cada estação tem um dono e um contrato',
          aria: 'Dez estações em sequência vertical, da tecla ao pixel, cada uma com o contrato que protege'
        }
      : {
          stations: [
            { name: 'Key', owner: 'contact matrix' },
            { name: 'Controller', owner: 'scan code' },
            { name: 'Gates', owner: 'transistor and logic' },
            { name: 'CPU', owner: 'fetch, decode, execute' },
            { name: 'Instructions', owner: 'ISA and machine code' },
            { name: 'C and compiler', owner: 'text becomes address' },
            { name: 'Operating system', owner: 'driver and scheduler' },
            { name: 'Process and window', owner: 'event and compositor' },
            { name: 'GPU', owner: 'fragment and texture' },
            { name: 'Pixel', owner: 'framebuffer and light' }
          ],
          note: 'every station has an owner and a contract',
          aria: 'Ten stations in a vertical sequence, from key to pixel, each with the contract it protects'
        };

  const TOP = 16;
  const ROW = 56;
  const H = 44;
</script>

<svg
  viewBox="0 0 640 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{locale === 'pt' ? 'Da tecla ao pixel: as dez estações' : 'From key to pixel: the ten stations'}</title>
  <defs>
    <marker id="dtp-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
  </defs>

  {#each T.stations as station, i (station.name)}
    <g>
      <rect
        x="24"
        y={TOP + i * ROW}
        width="592"
        height={H}
        rx="10"
        fill="none"
        stroke="currentColor"
        stroke-width={i === 0 || i === 9 ? 2 : 1.4}
        opacity={i === 0 || i === 9 ? 0.95 : 0.7}
      />
      <text
        x="44"
        y={TOP + i * ROW + 28}
        font-size="12"
        font-family="monospace"
        fill="currentColor"
        opacity="0.55"
      >{String(i + 1).padStart(2, '0')}</text>
      <text
        x="76"
        y={TOP + i * ROW + 28}
        font-size="14"
        font-weight="700"
        font-family="monospace"
        fill="currentColor"
        class={i === 0 || i === 9 ? 'text-amber-600 dark:text-amber-400' : ''}
      >{station.name}</text>
      <text
        x="592"
        y={TOP + i * ROW + 28}
        text-anchor="end"
        font-size="11"
        font-family="monospace"
        fill="currentColor"
        opacity="0.6"
      >{station.owner}</text>
      {#if i < 9}
        <line
          x1="44"
          y1={TOP + i * ROW + H}
          x2="44"
          y2={TOP + (i + 1) * ROW - 2}
          stroke="currentColor"
          stroke-width="1.4"
          opacity="0.5"
          marker-end="url(#dtp-arrow)"
        />
      {/if}
    </g>
  {/each}

  <text
    x="320"
    y={TOP + 10 * ROW + 14}
    text-anchor="middle"
    font-size="11"
    font-family="monospace"
    fill="currentColor"
    opacity="0.65">{T.note}</text>
</svg>
