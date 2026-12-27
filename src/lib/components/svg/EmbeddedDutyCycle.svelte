<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';
  $: pt = locale === 'pt';
</script>

<svg viewBox="0 0 640 220" class="w-full h-auto" role="img" aria-label={pt ? 'Arquitetura interna de um microcontrolador' : 'Internal architecture of a microcontroller'}>
  <rect x="16" y="14" width="608" height="192" rx="12" fill="none" stroke="currentColor" stroke-opacity="0.28" stroke-dasharray="5 4" />
  <text x="32" y="36" font-size="11" font-weight="700" font-family="ui-monospace, monospace" fill="currentColor" opacity="0.7">
    {pt ? 'MICROCONTROLADOR (TUDO NO MESMO CHIP)' : 'MICROCONTROLLER (ALL ON ONE CHIP)'}
  </text>

  <!-- CPU -->
  <rect x="36" y="54" width="136" height="62" rx="8" fill="currentColor" fill-opacity="0.06" stroke="currentColor" stroke-opacity="0.65" />
  <text x="104" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">CPU Core</text>
  <text x="104" y="99" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.7">{pt ? 'ARM Cortex-M / RISC-V' : 'ARM Cortex-M / RISC-V'}</text>

  <!-- Flash -->
  <rect x="200" y="54" width="128" height="62" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.5" />
  <text x="264" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">Flash</text>
  <text x="264" y="99" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.7">{pt ? 'código não volátil' : 'non-volatile code'}</text>

  <!-- SRAM -->
  <rect x="352" y="54" width="122" height="62" rx="8" fill="none" stroke="currentColor" stroke-opacity="0.5" />
  <text x="413" y="80" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor">SRAM</text>
  <text x="413" y="99" text-anchor="middle" font-size="10.5" fill="currentColor" opacity="0.7">{pt ? 'pilha e variáveis' : 'stack & variables'}</text>

  <!-- Timers/IRQ -->
  <rect x="498" y="54" width="108" height="62" rx="8" fill="#d97706" fill-opacity="0.12" stroke="#d97706" stroke-opacity="0.8" />
  <text x="552" y="80" text-anchor="middle" font-size="12" font-weight="700" fill="currentColor">Timer / IRQ</text>
  <text x="552" y="99" text-anchor="middle" font-size="10" fill="currentColor" opacity="0.75">{pt ? 'acorda do sleep' : 'wakes from sleep'}</text>

  <!-- Shared Bus -->
  <line x1="36" y1="138" x2="606" y2="138" stroke="#d97706" stroke-width="2.5" />
  <text x="320" y="132" text-anchor="middle" font-size="10" font-family="ui-monospace, monospace" fill="#d97706" font-weight="700">
    {pt ? 'BARRAMENTO INTERNO + REGISTRADORES MMIO' : 'INTERNAL BUS + MMIO REGISTERS'}
  </text>

  {#each [104, 264, 413, 552] as x}
    <line x1={x} y1="116" x2={x} y2="138" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5" />
  {/each}

  <!-- Peripherals -->
  {#each [
    { x: 36, label: 'GPIO', sub: pt ? 'pinos 0/1' : 'digital pins' },
    { x: 184, label: 'ADC / PWM', sub: pt ? 'analógico' : 'analog I/O' },
    { x: 332, label: 'UART / I2C / SPI', sub: pt ? 'sensores' : 'sensors' },
    { x: 480, label: 'Watchdog', sub: pt ? 'reset seguro' : 'safe reset' }
  ] as p}
    <line x1={p.x + 62} y1="138" x2={p.x + 62} y2="154" stroke="currentColor" stroke-opacity="0.5" stroke-width="1.5" />
    <rect x={p.x} y="154" width="124" height="40" rx="7" fill="none" stroke="currentColor" stroke-opacity="0.5" />
    <text x={p.x + 62} y="172" text-anchor="middle" font-size="11.5" font-weight="700" fill="currentColor">{p.label}</text>
    <text x={p.x + 62} y="186" text-anchor="middle" font-size="9.5" fill="currentColor" opacity="0.7">{p.sub}</text>
  {/each}
</svg>
