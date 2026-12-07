<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          sramSub: '6 transistores · par de inversores',
          dramSub: '1 transistor + 1 capacitor',
          sramFast: 'rápida',
          noRefresh: 'sem refresh',
          sramSix: '6 transistores por bit',
          sramArea: 'mais área, mais custo',
          dramDense: 'densa',
          oneTOneC: '1T + 1C',
          dramCheap: 'barata por bit',
          dramLeak: 'perde carga',
          refresh: 'refresh',
          note: 'SRAM guarda o bit em dois inversores; DRAM guarda carga em um capacitor — por isso uma é rápida e a outra é densa.'
        }
      : {
          sramSub: '6 transistors · cross-coupled inverters',
          dramSub: '1 transistor + 1 capacitor',
          sramFast: 'fast',
          noRefresh: 'no refresh',
          sramSix: '6 transistors per bit',
          sramArea: 'more area, more cost',
          dramDense: 'dense',
          oneTOneC: '1T + 1C',
          dramCheap: 'cheap per bit',
          dramLeak: 'loses charge',
          refresh: 'refresh',
          note: 'SRAM stores the bit in two inverters; DRAM stores charge in a capacitor — that is why one is fast and the other is dense.'
        };
</script>

<svg
  viewBox="0 0 700 410"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Comparação entre a célula SRAM de seis transistores com inversores acoplados e a célula DRAM de um transistor e um capacitor que perde carga e exige refresh'
    : 'Comparison between the six-transistor SRAM cell with cross-coupled inverters and the one-transistor one-capacitor DRAM cell that leaks charge and needs refresh'}
>
  <title>{locale === 'pt' ? 'Célula SRAM versus célula DRAM' : 'SRAM cell versus DRAM cell'}</title>

  <!-- painel SRAM -->
  <rect x="20" y="24" width="320" height="346" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="40" y="52" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">SRAM</text>
  <text x="40" y="70" font-size="9.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.sramSub}</text>

  <text x="40" y="86" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">WL</text>
  <line x1="40" y1="92" x2="320" y2="92" stroke="currentColor" stroke-width="1.2" opacity="0.5" />

  <!-- transistores de acesso -->
  <line x1="89" y1="92" x2="89" y2="138" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3" opacity="0.45" />
  <line x1="271" y1="92" x2="271" y2="138" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3" opacity="0.45" />
  <rect x="76" y="138" width="26" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="89" y="157" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">T5</text>
  <rect x="258" y="138" width="26" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="271" y="157" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">T6</text>

  <!-- par de inversores acoplados -->
  <path d="M 158 110 L 158 150 L 203 130 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M 203 170 L 203 210 L 158 190 Z" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linejoin="round" />
  <path d="M 203 130 L 244 130 L 244 190 L 203 190" fill="none" stroke="currentColor" stroke-width="1.5" />
  <path d="M 158 190 L 116 190 L 116 130 L 158 130" fill="none" stroke="currentColor" stroke-width="1.5" />

  <line x1="244" y1="151" x2="258" y2="151" stroke="currentColor" stroke-width="1.5" />
  <line x1="116" y1="151" x2="102" y2="151" stroke="currentColor" stroke-width="1.5" />
  <circle cx="244" cy="151" r="3" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
  <circle cx="116" cy="151" r="3" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
  <text x="234" y="144" text-anchor="end" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">Q</text>
  <text x="126" y="144" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">Q</text>
  <line x1="125" y1="136" x2="135" y2="136" stroke="currentColor" stroke-width="1" opacity="0.55" />

  <!-- linhas de bit -->
  <path d="M 76 151 L 62 151 L 62 225" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="62" y="243" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" font-family="monospace">BL</text>
  <path d="M 284 151 L 304 151 L 304 225" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="304" y="243" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" font-family="monospace">BL</text>
  <line x1="295" y1="234" x2="313" y2="234" stroke="currentColor" stroke-width="1" opacity="0.6" />

  <!-- vantagens e custos -->
  <text x="40" y="290" font-size="9.5" fill="currentColor" class="text-stone-500 dark:text-stone-400" font-family="monospace">
    {T.sramFast} · <tspan class="text-amber-600 dark:text-amber-400">{T.noRefresh}</tspan>
  </text>
  <text x="40" y="310" font-size="9.5" fill="currentColor" class="text-stone-500 dark:text-stone-400" font-family="monospace">{T.sramSix}</text>
  <text x="40" y="330" font-size="9.5" fill="currentColor" class="text-stone-500 dark:text-stone-400" font-family="monospace">{T.sramArea}</text>

  <!-- painel DRAM -->
  <rect x="360" y="24" width="320" height="346" rx="14" fill="none" stroke="currentColor" stroke-width="1" opacity="0.22" />
  <text x="380" y="52" font-size="14" font-weight="700" fill="currentColor" font-family="monospace">DRAM</text>
  <text x="380" y="70" font-size="9.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.dramSub}</text>

  <text x="380" y="86" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">WL</text>
  <line x1="380" y1="92" x2="660" y2="92" stroke="currentColor" stroke-width="1.2" opacity="0.5" />

  <!-- transistor de acesso -->
  <line x1="483" y1="92" x2="483" y2="138" stroke="currentColor" stroke-width="1" stroke-dasharray="2 3" opacity="0.45" />
  <rect x="470" y="138" width="26" height="26" rx="4" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="483" y="157" text-anchor="middle" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">T1</text>

  <!-- linha de bit -->
  <path d="M 470 151 L 440 151 L 440 225" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="440" y="243" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.6" font-family="monospace">BL</text>

  <!-- capacitor + terra -->
  <path d="M 496 151 L 560 151 L 560 162" fill="none" stroke="currentColor" stroke-width="1.5" />
  <line x1="540" y1="162" x2="580" y2="162" stroke="currentColor" stroke-width="2.2" />
  <line x1="540" y1="172" x2="580" y2="172" stroke="currentColor" stroke-width="2.2" />
  <line x1="560" y1="172" x2="560" y2="182" stroke="currentColor" stroke-width="1.5" />
  <line x1="548" y1="182" x2="572" y2="182" stroke="currentColor" stroke-width="1.5" />
  <line x1="552" y1="188" x2="568" y2="188" stroke="currentColor" stroke-width="1.5" />
  <line x1="556" y1="194" x2="564" y2="194" stroke="currentColor" stroke-width="1.5" />
  <text x="588" y="170" font-size="10" fill="currentColor" opacity="0.6" font-family="monospace">C</text>
  <text x="592" y="156" font-size="10" fill="currentColor" class="text-amber-600 dark:text-amber-400" font-family="monospace">+</text>

  <!-- vantagens e custos -->
  <text x="380" y="290" font-size="9.5" fill="currentColor" class="text-stone-500 dark:text-stone-400" font-family="monospace">
    {T.dramDense} · <tspan class="text-amber-600 dark:text-amber-400">{T.oneTOneC}</tspan>
  </text>
  <text x="380" y="310" font-size="9.5" fill="currentColor" class="text-stone-500 dark:text-stone-400" font-family="monospace">{T.dramCheap}</text>
  <text x="380" y="330" font-size="9.5" fill="currentColor" class="text-stone-500 dark:text-stone-400" font-family="monospace">
    {T.dramLeak} · <tspan class="text-amber-600 dark:text-amber-400">{T.refresh}</tspan>
  </text>

  <text x="350" y="394" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.note}</text>
</svg>
