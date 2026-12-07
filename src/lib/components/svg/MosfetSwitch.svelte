<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          off: 'corte · desligado',
          on: 'condução · ligado',
          source: 'S · fonte',
          drain: 'D · dreno',
          gate0: 'G = 0 V',
          gate1: 'G = Vdd',
          closed: 'canal fechado',
          open: 'canal aberto',
          noCurrent: 'I = 0',
          current: 'corrente',
          bit0: 'sem corrente → bit 0',
          bit1: 'corrente flui → bit 1',
          note: 'a tensão no gate abre ou fecha o canal: é assim que a física vira o bit 0 ou o bit 1.'
        }
      : {
          off: 'cutoff · off',
          on: 'conduction · on',
          source: 'S · source',
          drain: 'D · drain',
          gate0: 'G = 0 V',
          gate1: 'G = Vdd',
          closed: 'channel closed',
          open: 'channel open',
          noCurrent: 'I = 0',
          current: 'current',
          bit0: 'no current → bit 0',
          bit1: 'current flows → bit 1',
          note: 'the gate voltage opens or closes the channel: this is how physics becomes bit 0 or bit 1.'
        };
</script>

<svg
  viewBox="0 0 680 360"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Comparação de um MOSFET em corte com o canal fechado e sem corrente e em condução com o canal aberto e corrente entre dreno e fonte'
    : 'Comparison of a MOSFET in cutoff with the channel closed and no current and in conduction with the channel open and current between drain and source'}
>
  <title>{T.off} · {T.on}</title>
  <defs>
    <marker id="mos-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <!-- painel desligado -->
  <g>
    <rect x="30" y="40" width="300" height="270" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
    <text x="50" y="66" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.off.toUpperCase()}</text>
    <rect x="258" y="50" width="56" height="20" rx="10" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
    <text x="286" y="64" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.65" font-family="monospace">bit 0</text>

    <text x="90" y="100" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.source}</text>
    <text x="270" y="100" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.drain}</text>
    <text x="180" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.gate0}</text>

    <line x1="90" y1="106" x2="90" y2="172" stroke="currentColor" stroke-width="1.8" />
    <line x1="270" y1="106" x2="270" y2="172" stroke="currentColor" stroke-width="1.8" />
    <line x1="180" y1="106" x2="180" y2="146" stroke="currentColor" stroke-width="1.8" />

    <rect x="114" y="146" width="132" height="10" rx="2" fill="currentColor" opacity="0.25" />
    <line x1="114" y1="160" x2="246" y2="160" stroke="currentColor" stroke-width="2.4" opacity="0.6" />

    <rect x="60" y="164" width="240" height="68" rx="6" fill="currentColor" opacity="0.03" />
    <rect x="60" y="164" width="240" height="68" rx="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.28" />
    <rect x="68" y="172" width="44" height="20" fill="currentColor" opacity="0.16" />
    <rect x="248" y="172" width="44" height="20" fill="currentColor" opacity="0.16" />

    <line x1="112" y1="182" x2="248" y2="182" stroke="currentColor" stroke-width="2" stroke-dasharray="4 5" opacity="0.45" />
    <text x="180" y="212" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.55" font-family="monospace">{T.noCurrent}</text>

    <text x="180" y="258" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.closed}</text>
    <text x="180" y="280" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.bit0}</text>
  </g>

  <!-- painel conduzindo -->
  <g>
    <rect x="350" y="40" width="300" height="270" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
    <text x="370" y="66" font-size="12" font-weight="700" fill="currentColor" font-family="monospace">{T.on.toUpperCase()}</text>
    <rect x="578" y="50" width="56" height="20" rx="10" fill="none" stroke="currentColor" stroke-width="1.4" class="text-amber-600 dark:text-amber-400" />
    <text x="606" y="64" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">bit 1</text>

    <text x="410" y="100" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.source}</text>
    <text x="590" y="100" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.65" font-family="monospace">{T.drain}</text>
    <text x="500" y="100" text-anchor="middle" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">{T.gate1}</text>

    <line x1="410" y1="106" x2="410" y2="172" stroke="currentColor" stroke-width="1.8" />
    <line x1="590" y1="106" x2="590" y2="172" stroke="currentColor" stroke-width="1.8" />
    <line x1="500" y1="106" x2="500" y2="146" stroke="currentColor" stroke-width="1.8" />

    <rect x="434" y="146" width="132" height="10" rx="2" fill="currentColor" opacity="0.25" />
    <line x1="434" y1="160" x2="566" y2="160" stroke="currentColor" stroke-width="2.4" opacity="0.6" />

    <rect x="380" y="164" width="240" height="68" rx="6" fill="currentColor" opacity="0.03" />
    <rect x="380" y="164" width="240" height="68" rx="6" fill="none" stroke="currentColor" stroke-width="1" opacity="0.28" />
    <rect x="388" y="172" width="44" height="20" fill="currentColor" opacity="0.16" />
    <rect x="568" y="172" width="44" height="20" fill="currentColor" opacity="0.16" />

    <line x1="432" y1="182" x2="568" y2="182" stroke="currentColor" stroke-width="4" class="text-amber-600 dark:text-amber-400" />

    <path
      d="M 548 210 L 452 210"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      class="text-amber-600 dark:text-amber-400"
      marker-end="url(#mos-arrow)"
    />
    <text x="500" y="228" text-anchor="middle" font-size="9.5" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.current}</text>

    <text x="500" y="258" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.open}</text>
    <text x="500" y="280" text-anchor="middle" font-size="10" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">{T.bit1}</text>
  </g>

  <text x="340" y="338" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
