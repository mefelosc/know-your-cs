<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'padrões de cache · cache-aside vs write-through',
          aside: 'CACHE-ASIDE · LEITURA',
          asideHint: 'hit: cache · miss: DB',
          app: 'APP',
          cache: 'CACHE',
          db: 'DB',
          step1: '1 GET user:42',
          miss: 'MISS',
          step2: '2 SELECT id=42',
          row: 'row',
          step3: '3 SET key · TTL 60s',
          cached: 'key em cache ✓',
          asideNote1: 'hit evita o DB; miss paga a ida e volta.',
          asideNote2: 'o app orquestra cache e DB — o cache não fala sozinho.',
          through: 'WRITE-THROUGH · ESCRITA',
          sync: 'síncrono',
          stepW1: '1 SET user:42',
          cacheSub: 'grava e repassa',
          stepW2: '2 grava (sync)',
          commit: 'commit ok',
          ack: 'ACK só após o DB confirmar',
          throughNote1: 'toda escrita paga a latência do DB; cache e DB sempre iguais.',
          throughNote2: 'vantagem: leitura quente e coerente; custo: escrita mais lenta.',
          warn: 'ARMADILHA · THUNDERING HERD',
          warnSub: 'TTL expira para todos ao mesmo tempo',
          req: 'req',
          expired: 'key expirou',
          selects: 'N× SELECT',
          overload: 'sobrecarga',
          peak: 'pico',
          load: 'carga no DB',
          time: 'tempo →',
          mitigate: 'MITIGAR',
          fix1: '• lock / single-flight',
          fix2: '• jitter no TTL',
          fix3: '• stale-while-revalidate',
          fix4: '• limite no DB'
        }
      : {
          title: 'cache patterns · cache-aside vs write-through',
          aside: 'CACHE-ASIDE · READ',
          asideHint: 'hit: cache · miss: DB',
          app: 'APP',
          cache: 'CACHE',
          db: 'DB',
          step1: '1 GET user:42',
          miss: 'MISS',
          step2: '2 SELECT id=42',
          row: 'row',
          step3: '3 SET key · TTL 60s',
          cached: 'key cached ✓',
          asideNote1: 'a hit avoids the DB; a miss pays the round trip.',
          asideNote2: 'the app orchestrates cache and DB — the cache does not act alone.',
          through: 'WRITE-THROUGH · WRITE',
          sync: 'synchronous',
          stepW1: '1 SET user:42',
          cacheSub: 'writes and forwards',
          stepW2: '2 write (sync)',
          commit: 'commit ok',
          ack: 'ACK only after the DB confirms',
          throughNote1: 'every write pays DB latency; cache and DB stay equal.',
          throughNote2: 'pro: warm, coherent reads; cost: slower writes.',
          warn: 'PITFALL · THUNDERING HERD',
          warnSub: 'TTL expires for everyone at once',
          req: 'req',
          expired: 'key expired',
          selects: 'N× SELECT',
          overload: 'overload',
          peak: 'spike',
          load: 'DB load',
          time: 'time →',
          mitigate: 'MITIGATE',
          fix1: '• lock / single-flight',
          fix2: '• TTL jitter',
          fix3: '• stale-while-revalidate',
          fix4: '• DB rate limit'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const CLIENTS = [
    { y: 444, label: '1' },
    { y: 472, label: '2' },
    { y: 500, label: '3' },
    { y: 528, label: '4' },
    { y: 556, label: '5' }
  ];

  const BARS = [
    { x: 468, h: 10, hot: false },
    { x: 490, h: 12, hot: false },
    { x: 512, h: 16, hot: false },
    { x: 534, h: 22, hot: false },
    { x: 556, h: 62, hot: true },
    { x: 578, h: 36, hot: false },
    { x: 600, h: 20, hot: false }
  ];
</script>

<svg
  viewBox="0 0 940 620"
  class="w-full h-auto"
  role="img"
  aria-label={locale === 'pt'
    ? 'Dois painéis comparam padrões de cache: à esquerda, cache-aside lê o cache, sofre MISS, busca no banco e repopula o cache; à direita, write-through grava no cache e no banco de forma síncrona antes de confirmar. Embaixo, o aviso de thundering herd mostra cinco requisições simultâneas após o TTL expirar, gerando um pico de SELECTs no banco'
    : 'Two panels compare cache patterns: on the left, cache-aside reads the cache, misses, fetches from the database and repopulates the cache; on the right, write-through writes to cache and database synchronously before acknowledging. Below, the thundering herd warning shows five simultaneous requests after the TTL expires, causing a spike of SELECTs on the database'}
>
  <title>{T.title}</title>
  <defs>
    <marker id="cache-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="cache-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class="text-amber-600 dark:text-amber-400" />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="916" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">TTL · THUNDERING HERD</text>

  <!-- painel cache-aside -->
  <rect x="16" y="48" width="448" height="330" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="72" font-size="8.5" letter-spacing="1" font-weight="700" fill="currentColor" font-family="monospace">{T.aside}</text>
  <text x="448" y="72" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.asideHint}</text>

  <rect x="56" y="88" width="90" height="32" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="101" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.app}</text>
  <rect x="214" y="88" width="100" height="32" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="264" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.cache}</text>
  <rect x="372" y="88" width="80" height="32" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="412" y="108" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.db}</text>

  <line x1="101" y1="120" x2="101" y2="330" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="264" y1="120" x2="264" y2="330" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />
  <line x1="412" y1="120" x2="412" y2="330" stroke="currentColor" stroke-width="1" stroke-dasharray="4 4" opacity="0.3" />

  <text x="108" y="140" font-size="7.5" font-weight="700" fill="currentColor" font-family="monospace">{T.step1}</text>
  <line x1="101" y1="148" x2="256" y2="148" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#cache-arrow)" />

  <line x1="264" y1="176" x2="109" y2="176" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.7" marker-end="url(#cache-arrow)" />
  <text x="186" y="168" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.miss}</text>

  <text x="108" y="202" font-size="7.5" font-weight="700" fill="currentColor" font-family="monospace">{T.step2}</text>
  <line x1="101" y1="210" x2="404" y2="210" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#cache-arrow)" />

  <line x1="412" y1="238" x2="109" y2="238" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.55" marker-end="url(#cache-arrow)" />
  <text x="300" y="230" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.row}</text>

  <text x="108" y="264" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.step3}</text>
  <line x1="101" y1="272" x2="256" y2="272" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#cache-amber)" />

  <rect x="214" y="288" width="100" height="22" rx="6" fill="currentColor" class={AMBER} opacity="0.08" />
  <rect x="214" y="288" width="100" height="22" rx="6" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="3 2" class={AMBER} />
  <text x="264" y="303" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cached}</text>

  <text x="32" y="344" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.asideNote1}</text>
  <text x="32" y="360" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.asideNote2}</text>

  <!-- painel write-through -->
  <rect x="480" y="48" width="444" height="330" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="496" y="72" font-size="8.5" letter-spacing="1" font-weight="700" fill="currentColor" font-family="monospace">{T.through}</text>
  <text x="908" y="72" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.sync}</text>

  <rect x="600" y="88" width="120" height="34" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="660" y="109" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.app}</text>

  <text x="668" y="140" font-size="7.5" font-weight="700" fill="currentColor" font-family="monospace">{T.stepW1}</text>
  <line x1="660" y1="122" x2="660" y2="154" stroke="currentColor" stroke-width="1.2" opacity="0.7" marker-end="url(#cache-arrow)" />

  <rect x="580" y="158" width="160" height="38" rx="6" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.4" />
  <text x="660" y="175" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cache}</text>
  <text x="660" y="189" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.cacheSub}</text>

  <text x="668" y="214" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.stepW2}</text>
  <line x1="660" y1="196" x2="660" y2="228" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#cache-amber)" />

  <rect x="600" y="232" width="120" height="36" rx="6" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1" />
  <text x="660" y="249" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.db}</text>
  <text x="660" y="262" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.commit}</text>

  <polyline points="724,250 800,250 800,105 726,105" fill="none" stroke="currentColor" stroke-width="1.1" stroke-dasharray="4 3" opacity="0.5" marker-end="url(#cache-arrow)" />

  <text x="660" y="296" text-anchor="middle" font-size="8" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.ack}</text>
  <text x="496" y="318" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.throughNote1}</text>
  <text x="496" y="334" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.throughNote2}</text>

  <!-- armadilha -->
  <rect x="16" y="398" width="908" height="200" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="36" y="424" font-size="9" letter-spacing="1.2" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.warn}</text>
  <text x="904" y="424" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.warnSub}</text>

  {#each CLIENTS as client}
    <rect x="36" y={client.y} width="60" height="22" rx="4" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="0.9" stroke-opacity="0.4" />
    <text x="66" y={client.y + 14} text-anchor="middle" font-size="7" fill="currentColor" opacity="0.6" font-family="monospace">{T.req} {client.label}</text>
    <line x1="100" y1={client.y + 11} x2="146" y2="500" stroke="currentColor" stroke-width="0.9" opacity="0.5" marker-end="url(#cache-arrow)" />
  {/each}

  <rect x="150" y="472" width="110" height="56" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" />
  <text x="205" y="494" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.cache}</text>
  <text x="205" y="510" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.expired}</text>

  <line x1="264" y1="500" x2="326" y2="500" stroke="currentColor" stroke-width="1.3" class={AMBER} marker-end="url(#cache-amber)" />
  <text x="268" y="492" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.selects}</text>

  <rect x="330" y="472" width="80" height="56" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" />
  <text x="370" y="495" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.db}</text>
  <text x="370" y="511" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.overload}</text>

  <line x1="460" y1="560" x2="640" y2="560" stroke="currentColor" stroke-width="1" opacity="0.4" />
  {#each BARS as bar}
    <rect
      x={bar.x}
      y={560 - bar.h}
      width="16"
      height={bar.h}
      rx="2"
      fill="currentColor"
      class={bar.hot ? AMBER : undefined}
      opacity={bar.hot ? 0.25 : 0.12}
    />
    <rect
      x={bar.x}
      y={560 - bar.h}
      width="16"
      height={bar.h}
      rx="2"
      fill="none"
      stroke="currentColor"
      stroke-width={bar.hot ? 1.3 : 0.8}
      class={bar.hot ? AMBER : undefined}
      opacity={bar.hot ? 0.9 : 0.35}
    />
  {/each}
  <text x="556" y="486" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.peak}</text>
  <text x="550" y="580" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.load}</text>
  <text x="640" y="580" text-anchor="end" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.time}</text>

  <text x="680" y="454" font-size="7.5" letter-spacing="1.2" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.mitigate}</text>
  <text x="680" y="480" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.fix1}</text>
  <text x="680" y="502" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.fix2}</text>
  <text x="680" y="524" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.fix3}</text>
  <text x="680" y="546" font-size="8.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.fix4}</text>
</svg>
