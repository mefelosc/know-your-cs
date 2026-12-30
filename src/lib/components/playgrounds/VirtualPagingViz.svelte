<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  type TlbEntry = { vpn: number; pfn: number };
  type Result = {
    addr: number;
    vpn: number;
    offset: number;
    tlbHit: boolean;
    pfn: number | null;
    fault: boolean;
    physical: number | null;
  };

  const TLB_SIZE = 4;
  const PAGE_TABLE: (number | null)[] = [5, null, 9, 1, 12, 7, null, 2, 10, null, 3, 14, 6, 11, 4, null];
  const INITIAL_TLB: TlbEntry[] = [
    { vpn: 2, pfn: 9 },
    { vpn: 5, pfn: 7 }
  ];
  const PRESETS = [0x2a, 0x5f, 0x14, 0xe3];

  $: T =
    locale === 'pt'
      ? {
          title: 'Tradutor de endereço virtual',
          subtitle: '8 bits · página de 16 B',
          address: 'Endereço virtual (hex)',
          addressAria: 'endereço virtual de 8 bits em hexadecimal, de 00 a FF',
          translate: 'Traduzir',
          nextStage: 'Próximo passo',
          showAll: 'Ver tudo',
          reset: 'Zerar',
          presets: 'endereços prontos',
          invalid: 'Digite um endereço hex de 00 a FF (ex.: 0x2A).',
          bits: '8 bits',
          vpn: 'VPN · 4 bits',
          offset: 'OFFSET · 4 bits',
          idle: 'Escolha um endereço e clique em Traduzir.',
          tlb: 'TLB · cache da tabela',
          tlbSize: '4 entradas · FIFO',
          tlbClear: 'Esvaziar',
          tlbEmpty: 'TLB vazia: toda tradução começa com MISS.',
          tlbLoaded: 'inserida agora',
          valid: 'válida',
          hit: 'HIT',
          miss: 'MISS',
          pageTable: 'Tabela de páginas',
          pageTableSub: 'VPN → PFN · 16 páginas de 16 B',
          pageHint: '— = página não presente',
          fault: 'PAGE FAULT',
          physical: 'Endereço físico',
          physSub: 'PFN | OFFSET · 8 bits',
          walk: 'tradução, passo a passo',
          step1: 'Consulta na TLB',
          step1Sub: 'o VPN é comparado com as entradas',
          step2: 'Lookup na tabela de páginas',
          step2Sub: 'só acontece quando a TLB erra',
          skipped: 'pulado',
          hitSkip: 'a TLB acertou; a tabela de páginas não é consultada.',
          step3: 'Concatenação PFN | Offset',
          step3Sub: 'o offset não muda na tradução',
          hitText: 'VPN {vpn} está na TLB → PFN {pfn}',
          missText: 'VPN {vpn} não está na TLB → consultar a RAM',
          tableText: 'VPN {vpn} → PFN {pfn}',
          faultText: 'VPN {vpn} sem página presente → o SO trata o fault',
          physText: 'PFN {pfn} | offset {offset} → {phys}',
          noPhys: 'sem endereço físico até a página ser carregada',
          waiting: 'aguardando tradução',
          note1: 'o TLB hit evita o acesso à tabela de páginas; o miss com página presente preenche a TLB.',
          note2: 'page fault não é erro do programa: o SO carrega a página do disco e repete a instrução.',
          note3: '8 bits = 4 de VPN + 4 de offset; o endereço físico também tem 8 bits.'
        }
      : {
          title: 'Virtual address translator',
          subtitle: '8 bits · 16 B pages',
          address: 'Virtual address (hex)',
          addressAria: '8-bit virtual address in hexadecimal, from 00 to FF',
          translate: 'Translate',
          nextStage: 'Next step',
          showAll: 'Show all',
          reset: 'Reset',
          presets: 'ready-made addresses',
          invalid: 'Type a hex address from 00 to FF (e.g. 0x2A).',
          bits: '8 bits',
          vpn: 'VPN · 4 bits',
          offset: 'OFFSET · 4 bits',
          idle: 'Pick an address and press Translate.',
          tlb: 'TLB · page table cache',
          tlbSize: '4 entries · FIFO',
          tlbClear: 'Empty',
          tlbEmpty: 'Empty TLB: every translation starts with a MISS.',
          tlbLoaded: 'just loaded',
          valid: 'valid',
          hit: 'HIT',
          miss: 'MISS',
          pageTable: 'Page table',
          pageTableSub: 'VPN → PFN · 16 pages of 16 B',
          pageHint: '— = page not present',
          fault: 'PAGE FAULT',
          physical: 'Physical address',
          physSub: 'PFN | OFFSET · 8 bits',
          walk: 'translation, step by step',
          step1: 'TLB lookup',
          step1Sub: 'the VPN is compared with the entries',
          step2: 'Page table lookup',
          step2Sub: 'only happens when the TLB misses',
          skipped: 'skipped',
          hitSkip: 'the TLB hit; the page table is not consulted.',
          step3: 'PFN | Offset concatenation',
          step3Sub: 'the offset never changes in translation',
          hitText: 'VPN {vpn} is in the TLB → PFN {pfn}',
          missText: 'VPN {vpn} is not in the TLB → consult RAM',
          tableText: 'VPN {vpn} → PFN {pfn}',
          faultText: 'VPN {vpn} has no present page → the OS handles the fault',
          physText: 'PFN {pfn} | offset {offset} → {phys}',
          noPhys: 'no physical address until the page is loaded',
          waiting: 'waiting for translation',
          note1: 'a TLB hit avoids the page table walk; a miss with a present page fills the TLB.',
          note2: 'a page fault is not a program error: the OS loads the page from disk and retries the instruction.',
          note3: '8 bits = 4 VPN + 4 offset; the physical address also has 8 bits.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  let addrText = '0x2A';
  let error = false;
  let result: Result | null = null;
  let stage = 0;
  let tlb: TlbEntry[] = [...INITIAL_TLB];

  function hex2(value: number): string {
    return `0x${value.toString(16).toUpperCase().padStart(2, '0')}`;
  }

  function hex1(value: number): string {
    return value.toString(16).toUpperCase();
  }

  function binary(value: number, width: number): string {
    return value.toString(2).padStart(width, '0');
  }

  function parseAddress(text: string): number | null {
    const clean = text.trim().toLowerCase().replace(/^0x/, '');
    if (!/^[0-9a-f]{1,2}$/.test(clean)) return null;
    return Number.parseInt(clean, 16);
  }

  function translate() {
    const addr = parseAddress(addrText);
    if (addr === null) {
      error = true;
      result = null;
      stage = 0;
      return;
    }

    error = false;
    const vpn = addr >> 4;
    const offset = addr & 0xf;
    const hit = tlb.find((entry) => entry.vpn === vpn) ?? null;
    const tablePfn = PAGE_TABLE[vpn] ?? null;
    const pfn = hit ? hit.pfn : tablePfn;

    result = {
      addr,
      vpn,
      offset,
      tlbHit: hit !== null,
      pfn,
      fault: pfn === null,
      physical: pfn === null ? null : (pfn << 4) | offset
    };
    stage = 1;

    if (!hit && tablePfn !== null) {
      tlb = [{ vpn, pfn: tablePfn }, ...tlb].slice(0, TLB_SIZE);
    }
  }

  function nextStage() {
    if (result) stage = Math.min(3, stage + 1);
  }

  function reset() {
    addrText = '0x2A';
    error = false;
    result = null;
    stage = 0;
    tlb = [...INITIAL_TLB];
  }

  function clearTlb() {
    tlb = [];
    result = null;
    stage = 0;
  }

  function usePreset(value: number) {
    addrText = hex2(value);
    translate();
  }

  function resetTyping() {
    error = false;
    result = null;
    stage = 0;
  }

  $: preview = parseAddress(addrText);
  $: shown = result ?? null;
  $: bitsAddr = shown ? shown.addr : preview;
  $: bits = bitsAddr === null ? '--------' : binary(bitsAddr, 8);
  $: vpnValue = bitsAddr === null ? null : Number.parseInt(bits.slice(0, 4), 2);
  $: offsetValue = bitsAddr === null ? null : Number.parseInt(bits.slice(4), 2);
  $: vpnLabel = vpnValue === null ? '—' : `${vpnValue} · 0x${vpnValue.toString(16).toUpperCase()}`;
  $: offsetLabel = offsetValue === null ? '—' : `${offsetValue} · 0x${offsetValue.toString(16).toUpperCase()}`;
  $: tlbBadge = result ? (result.tlbHit ? T.hit : T.miss) : '';
  $: pageBadge = result ? (result.fault ? T.fault : `PFN ${result.pfn}`) : '';
  $: physBadge = result
    ? result.physical === null
      ? T.fault
      : hex2(result.physical)
    : '';
  $: tlbLine = result
    ? result.tlbHit
      ? T.hitText.replace('{vpn}', hex1(result.vpn)).replace('{pfn}', String(result.pfn))
      : T.missText.replace('{vpn}', hex1(result.vpn))
    : '';
  $: pageLine = result
    ? result.fault
      ? T.faultText.replace('{vpn}', hex1(result.vpn))
      : T.tableText.replace('{vpn}', hex1(result.vpn)).replace('{pfn}', String(result.pfn))
    : '';
  $: physLine =
    result && result.physical !== null && result.pfn !== null
      ? T.physText
          .replace('{pfn}', binary(result.pfn, 4))
          .replace('{offset}', binary(result.offset, 4))
          .replace('{phys}', hex2(result.physical))
      : T.noPhys;
  $: svgAria =
    bitsAddr === null
      ? T.idle
      : locale === 'pt'
        ? `Endereço de 8 bits ${hex2(bitsAddr)} dividido em VPN ${bits.slice(0, 4)} e offset ${bits.slice(4)}`
        : `8-bit address ${hex2(bitsAddr)} split into VPN ${bits.slice(0, 4)} and offset ${bits.slice(4)}`;
  $: steps = [
    {
      n: '1',
      label: T.step1,
      sub: T.step1Sub,
      active: stage >= 1,
      hot: !!result?.tlbHit,
      badge: tlbBadge,
      line: tlbLine
    },
    {
      n: '2',
      label: T.step2,
      sub: T.step2Sub,
      active: stage >= 2,
      hot: !!result && !result.tlbHit,
      badge: result ? (result.tlbHit ? T.skipped : pageBadge) : '',
      line: result ? (result.tlbHit ? T.hitSkip : pageLine) : ''
    },
    {
      n: '3',
      label: T.step3,
      sub: T.step3Sub,
      active: stage >= 3,
      hot: !!result,
      badge: physBadge,
      line: physLine
    }
  ];
</script>

<div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
  <div class="flex flex-wrap items-baseline justify-between gap-2 mb-3">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400">{T.title}</p>
    {#if result}
      <p class="mono text-xs tabular-nums text-stone-500 dark:text-stone-400">
        {hex2(result.addr)} →
        <strong class={result.physical === null ? 'text-stone-700 dark:text-stone-200' : AMBER}>
          {result.physical === null ? T.fault : hex2(result.physical)}
        </strong>
      </p>
    {:else}
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-400 dark:text-stone-500">{T.subtitle}</p>
    {/if}
  </div>

  <form class="grid gap-3 sm:grid-cols-[minmax(0,1fr)_auto] sm:items-end" on:submit|preventDefault={translate}>
    <div>
      <label for="vpn-address" class="mono block text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.address}</label>
      <div class="flex flex-wrap items-center gap-2">
        <input
          id="vpn-address"
          type="text"
          bind:value={addrText}
          on:input={resetTyping}
          spellcheck="false"
          autocomplete="off"
          inputmode="text"
          aria-label={T.addressAria}
          aria-invalid={error}
          aria-describedby="vpn-error"
          class="mono w-32 rounded-lg border bg-transparent px-3 py-2 text-[0.8125rem] text-stone-800 dark:text-stone-100 focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600 {error ? 'border-amber-600' : 'border-stone-300 dark:border-stone-700'}"
        />
        <button
          type="submit"
          class="mono rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-2 text-xs font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
        >{T.translate}</button>
      </div>
      <p id="vpn-error" class="mono mt-1 min-h-[14px] text-[0.5625rem] text-amber-700 dark:text-amber-300" aria-live="polite">{error ? T.invalid : ''}</p>
    </div>

    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.presets}</p>
      <div class="flex flex-wrap gap-1.5" role="group" aria-label={T.presets}>
        {#each PRESETS as value}
          <button
            type="button"
            on:click={() => usePreset(value)}
            class="mono rounded-md border border-stone-300 dark:border-stone-700 px-2 py-1.5 text-[0.625rem] tabular-nums hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
          >{hex2(value)}</button>
        {/each}
      </div>
    </div>
  </form>

  <svg viewBox="0 0 440 108" class="mt-2 w-full h-auto" role="img" aria-label={svgAria}>
    <title>{T.title}</title>
    <text x="8" y="56" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.bits}</text>

    <text x="130" y="20" text-anchor="middle" font-size="8" font-weight="700" letter-spacing="0.6" fill="currentColor" class={result ? AMBER : MUTED} font-family="monospace">{T.vpn}</text>
    <text x="298" y="20" text-anchor="middle" font-size="8" font-weight="700" letter-spacing="0.6" fill="currentColor" class={stage >= 3 ? AMBER : MUTED} font-family="monospace">{T.offset}</text>

    {#each [0, 1, 2, 3, 4, 5, 6, 7] as index}
      <rect
        x={52 + index * 40}
        y="30"
        width="36"
        height="42"
        rx="6"
        fill="currentColor"
        fill-opacity={result && ((index < 4) || stage >= 3) ? 0.05 : 0.02}
        stroke="currentColor"
        stroke-width={result && ((index < 4) || stage >= 3) ? 1.6 : 1}
        class={result && ((index < 4) || stage >= 3) ? AMBER : ''}
      />
      <text
        x={70 + index * 40}
        y="57"
        text-anchor="middle"
        font-size="15"
        font-weight="700"
        fill="currentColor"
        class={result && ((index < 4) || stage >= 3) ? AMBER : ''}
        font-family="monospace"
      >{bits[index] === '-' ? '·' : bits[index]}</text>
    {/each}

    <line x1="214" y1="28" x2="214" y2="76" stroke="currentColor" stroke-width="1" stroke-dasharray="3 3" opacity="0.3" />

    <text x="130" y="94" text-anchor="middle" font-size="8.5" fill="currentColor" class={result ? AMBER : MUTED} font-family="monospace">
      VPN = {vpnLabel}
    </text>
    <text x="298" y="94" text-anchor="middle" font-size="8.5" fill="currentColor" class={stage >= 3 ? AMBER : MUTED} font-family="monospace">
      offset = {offsetLabel}
    </text>
  </svg>

  <div class="mt-3 grid gap-3 lg:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] lg:items-start">
    <div>
      <p class="mono text-[0.625rem] uppercase tracking-[0.15em] text-stone-500 dark:text-stone-400 mb-1">{T.walk} · {T.physSub}</p>
      <div class="grid gap-2">
        {#each steps as item}
          <div class="rounded-lg border px-3 py-2 motion-safe:transition-colors {item.active ? (item.hot ? 'border-amber-600/60 bg-amber-500/5' : 'border-stone-300 dark:border-stone-700') : 'border-stone-200 dark:border-stone-800 opacity-45'}">
            <div class="flex flex-wrap items-baseline justify-between gap-2">
              <div class="flex items-baseline gap-2">
                <span class="mono flex h-5 w-5 items-center justify-center rounded-full border text-[0.5625rem] font-bold {item.active ? (item.hot ? 'border-amber-600 text-amber-700 dark:text-amber-300' : 'border-stone-400') : 'border-stone-300 dark:border-stone-700'}">{item.n}</span>
                <div>
                  <p class="mono text-[0.625rem] font-bold uppercase tracking-[0.12em] text-stone-700 dark:text-stone-300">{item.label}</p>
                  <p class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{item.sub}</p>
                </div>
              </div>
              {#if item.active && item.badge}
                <span class="mono rounded-md border px-1.5 py-0.5 text-[0.5625rem] font-bold {item.hot ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300' : 'border-stone-300 dark:border-stone-700 text-stone-500 dark:text-stone-400'}">{item.badge}</span>
              {/if}
            </div>
            <p class="mono mt-1 break-words text-[0.65625rem] leading-relaxed {item.active ? (item.hot ? 'text-amber-700 dark:text-amber-300' : 'text-stone-600 dark:text-stone-300') : 'text-stone-400 dark:text-stone-500'}">
              {item.active ? item.line : '…'}
            </p>
          </div>
        {/each}
      </div>

      <div class="mono mt-2 flex flex-wrap items-center gap-2 text-xs">
        <button
          type="button"
          on:click={nextStage}
          disabled={!result || stage >= 3}
          class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
        >{T.nextStage}</button>
        <button
          type="button"
          on:click={() => {
            if (result) stage = 3;
          }}
          disabled={!result || stage >= 3}
          class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
        >{T.showAll}</button>
        <button
          type="button"
          on:click={reset}
          class="rounded-lg border border-stone-300 dark:border-stone-700 px-3 py-1.5 font-bold hover:border-stone-500 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
        >{T.reset}</button>
        <span class="ml-auto text-stone-400 dark:text-stone-500">{stage}/3</span>
      </div>
      <p class="mono mt-1 min-h-[14px] text-[0.625rem] text-stone-500 dark:text-stone-400" aria-live="polite">
        {result ? (result.physical === null ? T.fault : `${T.physical}: ${hex2(result.physical)}`) : T.idle}
      </p>
    </div>

    <div class="grid gap-3">
      <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <p class="mono text-[0.625rem] uppercase tracking-[0.15em] font-bold text-stone-700 dark:text-stone-300">{T.tlb}</p>
          <div class="flex items-baseline gap-2">
            <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.tlbSize}</span>
            <button
              type="button"
              on:click={clearTlb}
              disabled={tlb.length === 0}
              class="mono rounded-md border border-stone-300 dark:border-stone-700 px-1.5 py-0.5 text-[0.5625rem] hover:border-stone-500 disabled:opacity-30 motion-safe:transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-amber-600"
            >{T.tlbClear}</button>
          </div>
        </div>
        {#if tlb.length === 0}
          <p class="mono mt-2 text-[0.625rem] text-stone-500 dark:text-stone-400">{T.tlbEmpty}</p>
        {:else}
          <table class="mt-1 w-full mono text-[0.625rem] tabular-nums">
            <thead>
              <tr class="text-left text-[0.5rem] uppercase tracking-widest text-stone-400 dark:text-stone-500">
                <th class="py-1 pr-2 font-medium">VPN</th>
                <th class="py-1 pr-2 font-medium">PFN</th>
                <th class="py-1 text-right font-medium">V</th>
              </tr>
            </thead>
            <tbody>
              {#each tlb as entry}
                <tr class={result && stage >= 1 && entry.vpn === result.vpn ? 'bg-amber-50 dark:bg-amber-400/10 text-amber-700 dark:text-amber-300 font-bold' : 'text-stone-600 dark:text-stone-300'}>
                  <td class="py-0.5 pr-2">0x{hex1(entry.vpn)}</td>
                  <td class="py-0.5 pr-2">{entry.pfn}</td>
                  <td class="py-0.5 text-right text-[0.5rem] font-normal opacity-70">
                    {result && stage >= 1 && entry.vpn === result.vpn && !result.tlbHit ? T.tlbLoaded : T.valid}
                  </td>
                </tr>
              {/each}
            </tbody>
          </table>
        {/if}
      </div>

      <div class="rounded-lg border border-stone-200 dark:border-stone-800 p-3">
        <div class="flex flex-wrap items-baseline justify-between gap-2">
          <p class="mono text-[0.625rem] uppercase tracking-[0.15em] font-bold text-stone-700 dark:text-stone-300">{T.pageTable}</p>
          <span class="mono text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.pageTableSub}</span>
        </div>
        <div class="mt-2 grid grid-cols-2 gap-1 sm:grid-cols-4">
          {#each PAGE_TABLE as pfn, vpn}
            <div class="mono rounded-md border px-1.5 py-1 text-[0.5625rem] leading-tight {result && stage >= 2 && !result.tlbHit && result.vpn === vpn ? 'border-amber-600 text-amber-700 dark:border-amber-400 dark:text-amber-300 font-bold' : pfn === null ? 'border-dashed border-stone-200 dark:border-stone-800 text-stone-400 dark:text-stone-500' : 'border-stone-200 dark:border-stone-800 text-stone-600 dark:text-stone-300'}">
              <span class="opacity-60">VPN {hex1(vpn)}</span>
              <span class="opacity-40">→</span>
              <span>{pfn === null ? '—' : pfn}</span>
            </div>
          {/each}
        </div>
        <p class="mono mt-1.5 text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.pageHint}</p>
      </div>
    </div>
  </div>

  <p class="mt-2 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note1}</p>
  <p class="mt-1 text-[0.6875rem] leading-relaxed text-stone-500 dark:text-stone-400">{T.note2}</p>
  <p class="mono mt-1 text-[0.5625rem] text-stone-400 dark:text-stone-500">{T.note3}</p>
  <p class="sr-only" aria-live="polite">{result ? `${tlbLine}. ${pageLine}. ${physLine}` : ''}</p>
</div>
