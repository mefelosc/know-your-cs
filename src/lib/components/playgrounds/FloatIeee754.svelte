<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  $: T =
    locale === 'pt'
      ? {
          title: 'Ponto flutuante IEEE 754',
          subtitle: '32 bits · precisão simples',
          sign: 'Sinal',
          exponent: 'Expoente',
          mantissa: 'Mantissa',
          oneBit: '1 bit',
          eightBits: '8 bits',
          bits23: '23 bits',
          presets: 'presets',
          formula: 'fórmula',
          stored: 'valor exato armazenado',
          hex: 'hexadecimal',
          special: 'caso especial',
          zero: 'zero',
          subnormal: 'subnormal (e = 0)',
          inf: 'infinito',
          nan: 'NaN',
          clickHint: 'clique nos bits para editar',
          note: '0.1 e 0.2 não têm representação exata: a soma cai no vizinho representável, e é por isso que 0.1 + 0.2 ≠ 0.3.'
        }
      : {
          title: 'IEEE 754 floating point',
          subtitle: '32 bits · single precision',
          sign: 'Sign',
          exponent: 'Exponent',
          mantissa: 'Mantissa',
          oneBit: '1 bit',
          eightBits: '8 bits',
          bits23: '23 bits',
          presets: 'presets',
          formula: 'formula',
          stored: 'exact stored value',
          hex: 'hexadecimal',
          special: 'special case',
          zero: 'zero',
          subnormal: 'subnormal (e = 0)',
          inf: 'infinity',
          nan: 'NaN',
          clickHint: 'click the bits to edit',
          note: '0.1 and 0.2 have no exact representation: the sum lands on the nearest representable neighbor, which is why 0.1 + 0.2 ≠ 0.3.'
        };

  const GENERIC = '(−1)^s × (1 + f) × 2^(e − 127)';

  const PRESETS: { label: string; value: number }[] = [
    { label: '0.1', value: 0.1 },
    { label: '0.2', value: 0.2 },
    { label: '0.1 + 0.2', value: 0.1 + 0.2 },
    { label: '−42.5', value: -42.5 },
    { label: '∞', value: Infinity },
    { label: 'NaN', value: NaN },
    { label: '0.0', value: 0 }
  ];

  function toBits(v: number): boolean[] {
    const dv = new DataView(new ArrayBuffer(4));
    dv.setFloat32(0, v);
    const u = dv.getUint32(0);
    return u.toString(2).padStart(32, '0').split('').map((c) => c === '1');
  }

  function fromBits(b: boolean[]): number {
    let u = 0;
    for (const bit of b) u = u * 2 + (bit ? 1 : 0);
    const dv = new DataView(new ArrayBuffer(4));
    dv.setUint32(0, u);
    return dv.getFloat32(0);
  }

  function toInt(b: boolean[]): number {
    return b.reduce((acc, bit) => acc * 2 + (bit ? 1 : 0), 0);
  }

  function formatValue(v: number, zero: boolean, sign: number): string {
    if (Number.isNaN(v)) return 'NaN';
    if (v === Infinity) return '+∞';
    if (v === -Infinity) return '−∞';
    if (zero) return sign ? '−0' : '0';
    return String(v).replace(/-/g, '−');
  }

  let bits: boolean[] = toBits(0.1);

  $: value = fromBits(bits);
  $: uint = toInt(bits);
  $: hex = '0x' + uint.toString(16).toUpperCase().padStart(8, '0');
  $: signBit = bits[0] ? 1 : 0;
  $: expInt = toInt(bits.slice(1, 9));
  $: fracInt = toInt(bits.slice(9));
  $: fracStr = bits.slice(9).map((bit) => (bit ? '1' : '0')).join('');
  $: isZero = expInt === 0 && fracInt === 0;
  $: isSub = expInt === 0 && fracInt !== 0;
  $: isInf = expInt === 255 && fracInt === 0;
  $: isNan = expInt === 255 && fracInt !== 0;
  $: valueStr = formatValue(value, isZero, signBit);

  $: specialLabel = isNan ? T.nan : isInf ? T.inf : isZero ? T.zero : isSub ? T.subnormal : '';

  $: formula = isNan
    ? 'e = 255 · f ≠ 0 → NaN'
    : isInf
      ? `e = 255 · f = 0 → ${signBit ? '−∞' : '+∞'}`
      : isZero
        ? `e = 0 · f = 0 → ${signBit ? '−0' : '+0'}`
        : isSub
          ? `(−1)^${signBit} × (0 + 0.${fracStr}₂) × 2^(−126)`
          : `(−1)^${signBit} × (1 + 0.${fracStr}₂) × 2^(${expInt} − 127)`;

  $: expDisplay = expInt === 255 || isZero ? '—' : expInt === 0 ? '2^(−126)' : `2^(${expInt - 127})`;
  $: signDisplay = signBit ? '−' : '+';

  function toggle(i: number) {
    bits = bits.map((bit, j) => (j === i ? !bit : bit));
  }
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <div>
      <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
      <p class="text-[0.6875rem] text-stone-500 dark:text-stone-400">{T.subtitle}</p>
    </div>
    <span class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.6875rem] font-bold tabular-nums text-stone-700 dark:text-stone-200">{hex}</span>
  </div>

  {#if specialLabel}
    <p class="mono mb-2 inline-block rounded-md border border-amber-600 dark:border-amber-400 px-2 py-1 text-[0.625rem] font-bold uppercase tracking-wider text-amber-700 dark:text-amber-300">
      {T.special}: {specialLabel}
    </p>
  {/if}

  <div class="space-y-2">
    <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-2">
      <div class="flex items-baseline justify-between">
        <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.sign}</span>
        <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.oneBit}</span>
      </div>
      <div class="mt-1.5 flex flex-wrap gap-1.5">
        <button
          type="button"
          aria-pressed={bits[0]}
          aria-label={`bit 31: ${bits[0] ? 1 : 0}`}
          on:click={() => toggle(0)}
          class="mono h-9 w-9 rounded-md border text-xs font-bold tabular-nums transition-colors motion-safe:transition-colors {bits[0] ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 hover:border-stone-500'}"
        >{bits[0] ? 1 : 0}</button>
      </div>
    </div>

    <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-2">
      <div class="flex items-baseline justify-between">
        <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.exponent}</span>
        <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.eightBits}</span>
      </div>
      <div class="mt-1.5 flex flex-wrap gap-1.5">
        {#each bits.slice(1, 9) as bit, i}
          <button
            type="button"
            aria-pressed={bit}
            aria-label={`bit ${30 - i}: ${bit ? 1 : 0}`}
            on:click={() => toggle(i + 1)}
            class="mono h-9 w-9 rounded-md border text-xs font-bold tabular-nums transition-colors motion-safe:transition-colors {bit ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 hover:border-stone-500'}"
          >{bit ? 1 : 0}</button>
        {/each}
      </div>
    </div>

    <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-2">
      <div class="flex items-baseline justify-between">
        <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.mantissa}</span>
        <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.bits23}</span>
      </div>
      <div class="mt-1.5 flex max-w-[500px] flex-wrap gap-1.5">
        {#each bits.slice(9) as bit, i}
          <button
            type="button"
            aria-pressed={bit}
            aria-label={`bit ${22 - i}: ${bit ? 1 : 0}`}
            on:click={() => toggle(i + 9)}
            class="mono h-9 w-9 rounded-md border text-xs font-bold tabular-nums transition-colors motion-safe:transition-colors {bit ? 'bg-stone-900 text-stone-50 border-stone-900 dark:bg-stone-100 dark:text-stone-900 dark:border-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-400 hover:border-stone-500'}"
          >{bit ? 1 : 0}</button>
        {/each}
      </div>
    </div>
  </div>
  <p class="mt-1.5 text-[0.625rem] text-stone-400 dark:text-stone-500">{T.clickHint}</p>

  <div class="mt-3 flex flex-wrap items-center gap-1.5" role="group" aria-label={T.presets}>
    <span class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.presets}</span>
    {#each PRESETS as p}
      <button
        type="button"
        on:click={() => (bits = toBits(p.value))}
        class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1 text-[0.625rem] font-bold tabular-nums text-stone-600 dark:text-stone-300 hover:border-stone-500 transition-colors motion-safe:transition-colors"
      >{p.label}</button>
    {/each}
  </div>

  <div class="mt-4 grid gap-3 sm:grid-cols-2">
    <div class="rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-2">
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.stored}</p>
      <p class="mono mt-0.5 break-all text-lg font-bold tabular-nums text-amber-700 dark:text-amber-300">{valueStr}</p>
    </div>
    <div class="rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-2">
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.hex}</p>
      <p class="mono mt-0.5 text-lg font-bold tabular-nums text-stone-800 dark:text-stone-100">{hex}</p>
    </div>
  </div>

  <div class="mt-3 rounded-lg border border-stone-200 dark:border-stone-800 px-3 py-2">
    <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.formula}</p>
    <p class="mono mt-1 text-[0.65625rem] text-stone-400 dark:text-stone-500">{GENERIC}</p>
    <p class="mono mt-1 break-all text-[0.75rem] leading-relaxed text-stone-800 dark:text-stone-100">{formula}</p>
  </div>

  <dl class="mono mt-3 grid grid-cols-[auto_minmax(0,1fr)] gap-x-3 gap-y-1 text-[0.6875rem] tabular-nums">
    <dt class="text-stone-500 dark:text-stone-400">s</dt>
    <dd class="text-stone-800 dark:text-stone-100">{signBit} → {signDisplay}</dd>
    <dt class="text-stone-500 dark:text-stone-400">e</dt>
    <dd class="text-stone-800 dark:text-stone-100">{expInt} → {expDisplay}</dd>
    <dt class="text-stone-500 dark:text-stone-400">f</dt>
    <dd class="break-all text-stone-800 dark:text-stone-100">0.{fracStr}₂</dd>
  </dl>

  <p class="mt-3 text-[0.75rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
