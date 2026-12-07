<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'associatividade da cache',
          addr: 'endereço de 32 bits',
          tag: 'TAG · 20 bits',
          index: 'INDEX · 6 bits',
          offset: 'OFFSET · 6 bits',
          direct: 'DIRECT-MAPPED · 1 via por set',
          directSub: 'o índice escolhe a única linha possível',
          directRow: 'set 0x2a · via 0 · tag 0x1a3 · V=1 · dado',
          addressTag: 'tag do endereço',
          storedTag: 'tag da via',
          hit: 'HIT ✓',
          miss: 'MISS ✗',
          directNote: 'uma comparação por acesso; dois endereços com o mesmo índice se expulsam.',
          directNote2: 'se a tag diferir, a via é sobrescrita na hora.',
          twoWay: '2-WAY SET-ASSOCIATIVE · 2 vias por set',
          twoWaySub: 'tag do endereço = 0x1a3 · LRU',
          way0: 'via 0 · tag 0x1a3',
          way1: 'via 1 · tag 0x0f1',
          mru: 'MRU',
          lru: 'LRU',
          twoWayNote: 'duas comparações em paralelo: basta uma via casar para o HIT.',
          twoWayNote2: 'se as duas errarem, a via LRU (âmbar) é substituída.',
          benefit: 'menos conflito de índice.',
          lineNote: '1 set = 1 linha',
          hitCost: 'HIT: 1 ciclo',
          missCost: 'MISS: vai à RAM',
          lruPicks: 'LRU escolhe a vítima',
          setLegend: 'set 0x2a · 2 vias · LRU = least recently used',
          note: 'mais vias = menos expulsões por conflito; o comparador de tag é quem decide HIT ou MISS.'
        }
      : {
          title: 'cache associativity',
          addr: '32-bit address',
          tag: 'TAG · 20 bits',
          index: 'INDEX · 6 bits',
          offset: 'OFFSET · 6 bits',
          direct: 'DIRECT-MAPPED · 1 way per set',
          directSub: 'the index picks the only possible line',
          directRow: 'set 0x2a · way 0 · tag 0x1a3 · V=1 · data',
          addressTag: 'address tag',
          storedTag: 'line tag',
          hit: 'HIT ✓',
          miss: 'MISS ✗',
          directNote: 'one comparison per access; two addresses with the same index evict each other.',
          directNote2: 'if the tag differs, the line is overwritten right away.',
          twoWay: '2-WAY SET-ASSOCIATIVE · 2 ways per set',
          twoWaySub: 'address tag = 0x1a3 · LRU',
          way0: 'way 0 · tag 0x1a3',
          way1: 'way 1 · tag 0x0f1',
          mru: 'MRU',
          lru: 'LRU',
          twoWayNote: 'two comparisons in parallel: one matching way is enough for a HIT.',
          twoWayNote2: 'if both miss, the LRU way (amber) is replaced.',
          benefit: 'fewer index conflicts.',
          lineNote: '1 set = 1 line',
          hitCost: 'HIT: 1 cycle',
          missCost: 'MISS: goes to RAM',
          lruPicks: 'LRU picks the victim',
          setLegend: 'set 0x2a · 2 ways · LRU = least recently used',
          note: 'more ways = fewer conflict evictions; the tag comparator decides HIT or MISS.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
</script>

<svg
  viewBox="0 0 760 660"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Endereço dividido em tag, índice e offset, comparando cache direct-mapped de uma via com cache associativa de duas vias e LRU; o comparador de tag em âmbar produz HIT ou MISS'
    : 'Address split into tag, index, and offset, comparing a one-way direct-mapped cache with a two-way set-associative LRU cache; the amber tag comparator produces HIT or MISS'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="cas-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="cas-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="736" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.addr}</text>

  <!-- decomposição do endereço -->
  <rect x="40" y="52" width="380" height="38" rx="7" fill="currentColor" opacity="0.05" />
  <rect x="40" y="52" width="380" height="38" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="230" y="76" text-anchor="middle" font-size="10" fill="currentColor" font-family="monospace">{T.tag}</text>

  <rect x="420" y="52" width="160" height="38" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="500" y="76" text-anchor="middle" font-size="10" fill="currentColor" font-family="monospace">{T.index}</text>

  <rect x="580" y="52" width="140" height="38" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" />
  <text x="650" y="76" text-anchor="middle" font-size="10" fill="currentColor" font-family="monospace">{T.offset}</text>

  <text x="230" y="106" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">31 … 12</text>
  <text x="500" y="106" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">11 … 6</text>
  <text x="650" y="106" text-anchor="middle" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">5 … 0</text>

  <!-- painel direct-mapped -->
  <rect x="24" y="126" width="712" height="238" rx="12" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.5" />
  <text x="44" y="152" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.direct.toUpperCase()}</text>
  <text x="716" y="152" text-anchor="end" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.directSub}</text>

  <rect x="44" y="166" width="330" height="40" rx="7" fill="none" stroke="currentColor" stroke-width="1.6" />
  <text x="58" y="191" font-size="10" fill="currentColor" opacity="0.85" font-family="monospace">{T.directRow}</text>

  <!-- tag guardada desce até o comparador -->
  <line x1="234" y1="206" x2="234" y2="246" stroke="currentColor" stroke-width="1.4" opacity="0.5" marker-end="url(#cas-arrow)" />
  <text x="244" y="232" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.storedTag} 0x1a3</text>

  <rect x="44" y="250" width="150" height="40" rx="7" fill="none" stroke="currentColor" stroke-width="1.4" />
  <text x="58" y="266" font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{T.addressTag}</text>
  <text x="58" y="281" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">0x1a3</text>

  <line x1="194" y1="270" x2="212" y2="270" stroke="currentColor" stroke-width="1.6" marker-end="url(#cas-arrow)" />

  <rect x="214" y="250" width="54" height="40" rx="7" fill="none" stroke="currentColor" stroke-width="2" class={AMBER} />
  <text x="241" y="276" text-anchor="middle" font-size="14" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">=</text>

  <line x1="268" y1="270" x2="290" y2="270" stroke="currentColor" stroke-width="2" class={AMBER} marker-end="url(#cas-amber)" />
  <text x="298" y="275" font-size="11" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.hit}</text>

  <text x="44" y="318" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.directNote}</text>
  <text x="44" y="334" font-size="8.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.directNote2}</text>

  <text x="430" y="266" font-size="8.5" fill="currentColor" opacity="0.45" font-family="monospace">tag ≠ 0x1a3</text>
  <text x="430" y="282" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">→ {T.miss}</text>
  <text x="430" y="300" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.lineNote}</text>

  <!-- painel 2-way -->
  <rect x="24" y="384" width="712" height="238" rx="12" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.5" />
  <text x="44" y="410" font-size="9" letter-spacing="1.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.twoWay.toUpperCase()}</text>
  <text x="716" y="410" text-anchor="end" font-size="8.5" fill="currentColor" class={AMBER} font-family="monospace">{T.twoWaySub}</text>

  <rect x="44" y="424" width="320" height="34" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
  <text x="56" y="446" font-size="10" fill="currentColor" opacity="0.85" font-family="monospace">{T.way0}</text>
  <text x="296" y="446" text-anchor="end" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">V=1</text>
  <text x="352" y="446" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.mru}</text>

  <rect x="44" y="466" width="320" height="34" rx="7" fill="none" stroke="currentColor" stroke-width="1.5" opacity="0.55" />
  <text x="56" y="488" font-size="10" fill="currentColor" opacity="0.85" font-family="monospace">{T.way1}</text>
  <text x="296" y="488" text-anchor="end" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">V=1</text>
  <text x="352" y="488" text-anchor="end" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.lru}</text>

  <line x1="364" y1="441" x2="376" y2="441" stroke="currentColor" stroke-width="1.4" marker-end="url(#cas-arrow)" />
  <line x1="364" y1="483" x2="376" y2="483" stroke="currentColor" stroke-width="1.4" marker-end="url(#cas-arrow)" />

  <rect x="378" y="424" width="48" height="34" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="402" y="447" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">=</text>
  <rect x="378" y="466" width="48" height="34" rx="7" fill="none" stroke="currentColor" stroke-width="1.8" class={AMBER} />
  <text x="402" y="489" text-anchor="middle" font-size="13" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">=</text>

  <text x="438" y="447" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.hit}</text>
  <text x="438" y="489" font-size="9.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.miss}</text>

  <line x1="530" y1="404" x2="530" y2="520" stroke="currentColor" stroke-width="1" opacity="0.15" stroke-dasharray="3 5" />

  <text x="552" y="440" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.hitCost}</text>
  <text x="552" y="456" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.missCost}</text>
  <text x="552" y="480" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.lruPicks}</text>
  <text x="552" y="496" font-size="8.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.benefit}</text>

  <text x="44" y="540" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.twoWayNote}</text>
  <text x="44" y="556" font-size="9" fill="currentColor" opacity="0.6" font-family="monospace">{T.twoWayNote2}</text>
  <text x="44" y="580" font-size="8.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.setLegend}</text>

  <text x="380" y="644" text-anchor="middle" font-size="9" fill="currentColor" opacity="0.55" font-family="monospace">{T.note}</text>
</svg>
