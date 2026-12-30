<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type Bit = { value: string; network: boolean };
  type Octet = { value: number; bits: Bit[] };

  const PRESETS = ['192.168.1.42', '10.0.15.200', '172.16.5.10'];

  let ip = PRESETS[0];
  let prefix = 24;

  function parseIp(value: string): number {
    const parts = value.split('.').map((part) => Number(part) & 255);
    return ((parts[0] << 24) | (parts[1] << 16) | (parts[2] << 8) | parts[3]) >>> 0;
  }

  function maskFor(bits: number): number {
    return bits === 0 ? 0 : (0xffffffff << (32 - bits)) >>> 0;
  }

  function formatIp(value: number): string {
    return [24, 16, 8, 0].map((shift) => (value >>> shift) & 255).join('.');
  }

  function formatNumber(value: number): string {
    return value.toLocaleString(locale === 'pt' ? 'pt-BR' : 'en-US');
  }

  function buildOctets(address: number, networkBits: number): Octet[] {
    return [24, 16, 8, 0].map((shift) => {
      const byte = (address >>> shift) & 255;
      const first = 24 - shift;
      const bits = byte
        .toString(2)
        .padStart(8, '0')
        .split('')
        .map((bit, i) => ({ value: bit, network: first + i < networkBits }));
      return { value: byte, bits };
    });
  }

  $: address = parseIp(ip);
  $: mask = maskFor(prefix);
  $: network = (address & mask) >>> 0;
  $: broadcast = (network | (~mask >>> 0)) >>> 0;
  $: total = 2 ** (32 - prefix);
  $: firstHost = (network + 1) >>> 0;
  $: lastHost = (broadcast - 1) >>> 0;
  $: octets = buildOctets(address, prefix);
  $: maskText = formatIp(mask);
  $: networkText = formatIp(network);
  $: broadcastText = formatIp(broadcast);
  $: hostRange = `${formatIp(firstHost)} – ${formatIp(lastHost)}`;
  $: totalText = formatNumber(total);
  $: hostText = formatNumber(total - 2);

  $: T =
    locale === 'pt'
      ? {
          title: 'Calculadora de sub-redes IPv4 · CIDR',
          presets: 'endereços prontos',
          prefix: 'prefixo de rede',
          prefixAria: 'comprimento do prefixo de rede, de 8 a 30 bits',
          bitsTitle: '32 bits · rede em âmbar, host neutro',
          networkLegend: 'bits de rede',
          hostLegend: 'bits de host',
          octet: 'octeto',
          mask: 'Máscara',
          network: 'Endereço de rede',
          broadcast: 'Broadcast',
          range: 'Faixa de hosts úteis',
          total: 'Total de endereços',
          hosts: 'Hosts úteis',
          cidr: 'Notação CIDR',
          note: 'os bits de rede identificam a sub-rede; os bits de host endereçam cada máquina. O primeiro e o último endereço são reservados.',
          hint: 'arraste o prefixo e veja os bits de rede crescerem.'
        }
      : {
          title: 'IPv4 subnet calculator · CIDR',
          presets: 'ready-made addresses',
          prefix: 'network prefix',
          prefixAria: 'network prefix length, from 8 to 30 bits',
          bitsTitle: '32 bits · network in amber, host neutral',
          networkLegend: 'network bits',
          hostLegend: 'host bits',
          octet: 'octet',
          mask: 'Mask',
          network: 'Network address',
          broadcast: 'Broadcast',
          range: 'Usable host range',
          total: 'Total addresses',
          hosts: 'Usable hosts',
          cidr: 'CIDR notation',
          note: 'network bits identify the subnet; host bits address each machine. The first and last addresses are reserved.',
          hint: 'drag the prefix and watch the network bits grow.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    <p class="mono text-sm font-bold tabular-nums {AMBER}">{ip}/{prefix}</p>
  </div>

  <div class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end">
    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.presets}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.presets}>
        {#each PRESETS as preset}
          <button
            type="button"
            aria-pressed={ip === preset}
            on:click={() => (ip = preset)}
            class="mono rounded-lg border px-2.5 py-1.5 text-[0.6875rem] tabular-nums motion-safe:transition-colors {ip === preset ? 'border-stone-500 bg-stone-100 dark:bg-stone-100/10 text-stone-900 dark:text-stone-100' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400 hover:border-stone-500'}"
          >{preset}</button>
        {/each}
      </div>
    </div>

    <div class="sm:w-56">
      <label for="cidr-prefix" class="flex items-baseline justify-between gap-2 mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">
        <span>{T.prefix}</span>
        <strong class="text-xs tabular-nums {AMBER}">/{prefix}</strong>
      </label>
      <input
        id="cidr-prefix"
        type="range"
        min="8"
        max="30"
        step="1"
        bind:value={prefix}
        aria-label={T.prefixAria}
        aria-valuetext="/{prefix}"
        class="w-full accent-amber-600 cursor-pointer"
      />
    </div>
  </div>

  <div class="mt-4">
    <div class="flex flex-wrap items-baseline justify-between gap-2 mb-2">
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400">{T.bitsTitle}</p>
      <div class="flex items-center gap-3">
        <span class="flex items-center gap-1.5 mono text-[0.5625rem] text-stone-500 dark:text-stone-400">
          <span class="inline-block h-2.5 w-2.5 rounded-sm border border-amber-600/70 bg-amber-500/20"></span>{T.networkLegend}
        </span>
        <span class="flex items-center gap-1.5 mono text-[0.5625rem] text-stone-500 dark:text-stone-400">
          <span class="inline-block h-2.5 w-2.5 rounded-sm border border-stone-300 dark:border-stone-700"></span>{T.hostLegend}
        </span>
      </div>
    </div>

    <div class="grid grid-cols-2 gap-3 sm:grid-cols-4" aria-hidden="true">
      {#each octets as octet, o}
        <div class="min-w-0">
          <div class="flex items-baseline justify-between mb-1">
            <span class="mono text-xs font-bold tabular-nums">{octet.value}</span>
            <span class="mono text-[0.5rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">{T.octet} {o + 1}</span>
          </div>
          <div class="grid grid-cols-8 gap-[2px]">
            {#each octet.bits as bit}
              <span
                class="mono rounded-sm border py-1 text-center text-[0.625rem] tabular-nums sm:text-[0.6875rem] {bit.network ? 'border-amber-600/70 bg-amber-500/15 text-amber-700 dark:text-amber-300' : 'border-stone-200 text-stone-500 dark:border-stone-800 dark:text-stone-400'}"
              >{bit.value}</span>
            {/each}
          </div>
        </div>
      {/each}
    </div>
  </div>

  <dl class="mono mt-4 grid gap-x-5 gap-y-1 text-[0.6875rem] sm:grid-cols-2">
    {#each [
      { label: T.cidr, value: `${ip}/${prefix}`, hot: true },
      { label: T.mask, value: maskText, hot: false },
      { label: T.network, value: networkText, hot: false },
      { label: T.broadcast, value: broadcastText, hot: false },
      { label: T.range, value: hostRange, hot: false },
      { label: T.total, value: totalText, hot: false },
      { label: T.hosts, value: hostText, hot: false }
    ] as row}
      <div class="flex items-baseline justify-between gap-3 border-b border-stone-200/70 dark:border-stone-800/70 py-1">
        <dt class="text-stone-500 dark:text-stone-400">{row.label}</dt>
        <dd class="font-bold tabular-nums text-right {row.hot ? AMBER : ''}">{row.value}</dd>
      </div>
    {/each}
  </dl>

  <p class="mono mt-3 text-[0.625rem] text-stone-400 dark:text-stone-500">{T.hint}</p>
  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note}</p>
</div>
