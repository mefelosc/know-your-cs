<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'tradução de endereço: tlb + page table',
          virtual: 'endereço virtual',
          vpn: 'VPN · bits 31–12',
          offset: 'OFFSET · 11–0',
          tlb: 'TLB · 48 entradas',
          tlbRow: 'VPN 0x2a3 → PFN 0x1c4 · V=1',
          hit: 'HIT · 1 ciclo',
          miss: 'MISS ↓',
          walk: 'PAGE TABLE · 3 NÍVEIS NA RAM',
          walkSub: 'cada nível = 1 acesso à RAM',
          l1: 'nível 1',
          l1Sub: 'VPN1 → PTE',
          l2: 'nível 2',
          l2Sub: 'VPN0 → PTE',
          l3: 'nível 3',
          l3Sub: 'PPN → PTE',
          pte: 'PTE',
          pteSub: 'PFN 0x1c4',
          pfn: 'PFN encontrado',
          walkNote: '3 acessos à RAM + 1 à TLB; por isso o HIT da TLB importa.',
          physical: 'endereço físico',
          formula: 'físico = (PFN << 12) | offset = 0x1c40a8',
          note: 'o offset não muda na tradução; só a parte alta (VPN → PFN) é substituída.'
        }
      : {
          title: 'address translation: tlb + page table',
          virtual: 'virtual address',
          vpn: 'VPN · bits 31–12',
          offset: 'OFFSET · 11–0',
          tlb: 'TLB · 48 entries',
          tlbRow: 'VPN 0x2a3 → PFN 0x1c4 · V=1',
          hit: 'HIT · 1 cycle',
          miss: 'MISS ↓',
          walk: 'PAGE TABLE · 3 LEVELS IN RAM',
          walkSub: 'each level = 1 RAM access',
          l1: 'level 1',
          l1Sub: 'VPN1 → PTE',
          l2: 'level 2',
          l2Sub: 'VPN0 → PTE',
          l3: 'level 3',
          l3Sub: 'PPN → PTE',
          pte: 'PTE',
          pteSub: 'PFN 0x1c4',
          pfn: 'PFN found',
          walkNote: '3 RAM accesses + 1 TLB access; that is why a TLB HIT matters.',
          physical: 'physical address',
          formula: 'physical = (PFN << 12) | offset = 0x1c40a8',
          note: 'the offset never changes; only the high part (VPN → PFN) is replaced.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';

  const LEVELS = [
    { x: 60, title: T.l1, sub: T.l1Sub },
    { x: 240, title: T.l2, sub: T.l2Sub },
    { x: 420, title: T.l3, sub: T.l3Sub },
    { x: 600, title: T.pte, sub: T.pteSub }
  ];
</script>

<svg
  viewBox="0 0 820 520"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Tradução de endereço virtual em VPN e offset: um HIT na TLB segue o caminho curto em âmbar até o endereço físico, enquanto um MISS percorre três níveis da page table na RAM até encontrar o PFN'
    : 'Virtual address translation split into VPN and offset: a TLB HIT takes the short amber path straight to the physical address, while a MISS walks three page-table levels in RAM until it finds the PFN'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="ptt-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="ptt-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="796" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.virtual}</text>

  <!-- endereço virtual -->
  <rect x="40" y="56" width="520" height="38" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="40" y="56" width="520" height="38" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="300" y="80" text-anchor="middle" font-size="10" fill="currentColor" font-family="monospace">{T.vpn}</text>

  <rect x="560" y="56" width="200" height="38" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="660" y="80" text-anchor="middle" font-size="10" fill="currentColor" font-family="monospace">{T.offset}</text>

  <line x1="220" y1="94" x2="220" y2="122" stroke="currentColor" stroke-width="1.6" marker-end="url(#ptt-arrow)" />

  <!-- TLB -->
  <rect x="60" y="126" width="300" height="78" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="74" y="146" font-size="9" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.tlb.toUpperCase()}</text>
  <rect x="74" y="154" width="272" height="38" rx="6" fill="currentColor" class={AMBER} opacity="0.1" />
  <rect x="74" y="154" width="272" height="38" rx="6" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="88" y="178" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.tlbRow}</text>

  <!-- caminho HIT -->
  <line x1="360" y1="173" x2="594" y2="173" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#ptt-amber)" />
  <text x="420" y="164" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.hit}</text>

  <!-- endereço físico -->
  <rect x="600" y="126" width="160" height="78" rx="9" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="614" y="146" font-size="8" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.physical.toUpperCase()}</text>
  <text x="614" y="164" font-size="9" fill="currentColor" opacity="0.7" font-family="monospace">PFN 0x1c4</text>
  <text x="614" y="180" font-size="9" fill="currentColor" opacity="0.7" font-family="monospace">off 0x0a8</text>
  <text x="614" y="196" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">0x1c40a8</text>
  <line x1="660" y1="94" x2="660" y2="122" stroke="currentColor" stroke-width="1.6" marker-end="url(#ptt-arrow)" />

  <!-- caminho MISS -->
  <line x1="210" y1="204" x2="210" y2="246" stroke="currentColor" stroke-width="1.8" class={AMBER} marker-end="url(#ptt-amber)" />
  <text x="220" y="230" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.miss}</text>

  <!-- page table -->
  <rect x="40" y="252" width="740" height="180" rx="10" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.55" />
  <text x="60" y="276" font-size="9" letter-spacing="1.2" fill="currentColor" opacity="0.55" font-family="monospace">{T.walk.toUpperCase()}</text>
  <text x="760" y="276" text-anchor="end" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.walkSub}</text>

  {#each LEVELS as level, i}
    <rect x={level.x} y="294" width="150" height="58" rx="8" fill="none" stroke="currentColor" stroke-width="1.5" />
    <text x={level.x + 14} y="316" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">{level.title}</text>
    <text x={level.x + 14} y="334" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{level.sub}</text>
    {#if i < 3}
      <line x1={level.x + 150} y1="323" x2={level.x + 176} y2="323" stroke="currentColor" stroke-width="1.5" opacity="0.6" marker-end="url(#ptt-arrow)" />
    {/if}
  {/each}

  <line x1="675" y1="352" x2="675" y2="372" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#ptt-amber)" />
  <rect x="600" y="374" width="150" height="28" rx="6" fill="none" stroke="currentColor" stroke-width="1.4" class={AMBER} stroke-dasharray="4 3" />
  <text x="675" y="393" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.pfn}</text>

  <text x="60" y="418" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.walkNote}</text>

  <text x="410" y="470" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.formula}</text>
  <text x="410" y="498" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
