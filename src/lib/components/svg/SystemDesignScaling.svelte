<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'system design · escala progressiva',
          legend: 'âmbar = ponto de escala ou gargalo',
          clients: 'Clientes',
          clientsSub: 'web · mobile · API',
          clientsSub2: 'milhões de req/s',
          cdn: 'DNS + CDN',
          cdnSub: 'estático perto do usuário',
          cdnSub2: 'cache de borda · TLS',
          cdnNote: 'escala horizontal',
          lb: 'Load Balancer',
          lbSub: 'health check · TLS',
          lbSub2: 'L4 / L7',
          lbWarn: 'ponto único?',
          api: 'APIs stateless',
          apiSub: 'sessão fora da memória',
          apiCell: 'API',
          cache: 'Cache · Redis',
          cacheSub: 'respostas quentes',
          cache1: 'cache-aside + TTL',
          cache2: 'hit alto, latência baixa',
          cacheWarn: 'não é a fonte da verdade',
          miss: 'miss',
          cacheTag: 'cache',
          sqlTag: 'SQL',
          db: 'PostgreSQL',
          dbSub: 'fonte da verdade',
          primary: 'Primary',
          primarySub: 'writes · gargalo',
          primarySub2: 'row lock · WAL',
          replica: 'Read Replica',
          replicaAsync: 'async',
          replication: 'replicação assíncrona · lag',
          replicasNote: 'réplicas escalam leitura',
          queue: 'Fila assíncrona',
          queueSub: 'SQS / Kafka',
          queue1: 'API responde 202',
          queue2: 'worker processa depois',
          queue3: 'retry + DLQ',
          queueNote: 'picos absorvidos',
          async: 'async',
          shard0: 'Shard 0',
          shard1: 'Shard 1',
          shardSub0: 'user_id par',
          shardSub1: 'user_id ímpar',
          shardKey: 'shard key',
          workers: 'Workers × N',
          workersSub: 'idempotentes · retry',
          bottlenecks: 'GARGALOS & ESCALA',
          b1: 'CDN: tira o estático do caminho crítico.',
          b1s: 'menos bytes chegam ao load balancer',
          b2: 'Stateless: sessão em memória quebra o scale-out.',
          b2s: 'token JWT ou Redis compartilhado',
          b3: 'DB: réplica escala leitura; shard escala escrita.',
          b3s: 'o primary continua sendo o gargalo de writes',
          foot: 'a fila desacopla picos: o usuário não espera o e-mail, o recibo ou a thumbnail.',
          aria: 'Arquitetura de referência em camadas. Clientes chegam ao DNS e CDN, que serve o estático na borda, depois ao load balancer com health check, que distribui para três APIs stateless. As APIs leem do cache Redis, que em caso de miss consulta o PostgreSQL; o primary concentra as escritas, tem duas read replicas com replicação assíncrona e pode ser dividido em shards por user_id. Escritas lentas vão para uma fila assíncrona SQS ou Kafka, consumida por workers idempotentes com retry e DLQ. Os pontos de escala e gargalos aparecem em âmbar: CDN, load balancer, cache, réplicas, fila e o primary como gargalo de escrita; o rodapé resume os três gargalos clássicos.'
        }
      : {
          title: 'system design · progressive scaling',
          legend: 'amber = scale point or bottleneck',
          clients: 'Clients',
          clientsSub: 'web · mobile · API',
          clientsSub2: 'millions of req/s',
          cdn: 'DNS + CDN',
          cdnSub: 'static near the user',
          cdnSub2: 'edge cache · TLS',
          cdnNote: 'horizontal scale',
          lb: 'Load Balancer',
          lbSub: 'health check · TLS',
          lbSub2: 'L4 / L7',
          lbWarn: 'single point?',
          api: 'Stateless APIs',
          apiSub: 'session outside memory',
          apiCell: 'API',
          cache: 'Cache · Redis',
          cacheSub: 'hot responses',
          cache1: 'cache-aside + TTL',
          cache2: 'high hit rate, low latency',
          cacheWarn: 'not the source of truth',
          miss: 'miss',
          cacheTag: 'cache',
          sqlTag: 'SQL',
          db: 'PostgreSQL',
          dbSub: 'source of truth',
          primary: 'Primary',
          primarySub: 'writes · bottleneck',
          primarySub2: 'row lock · WAL',
          replica: 'Read Replica',
          replicaAsync: 'async',
          replication: 'async replication · lag',
          replicasNote: 'replicas scale reads',
          queue: 'Async queue',
          queueSub: 'SQS / Kafka',
          queue1: 'API replies 202',
          queue2: 'worker processes later',
          queue3: 'retry + DLQ',
          queueNote: 'absorbs spikes',
          async: 'async',
          shard0: 'Shard 0',
          shard1: 'Shard 1',
          shardSub0: 'even user_id',
          shardSub1: 'odd user_id',
          shardKey: 'shard key',
          workers: 'Workers × N',
          workersSub: 'idempotent · retry',
          bottlenecks: 'BOTTLENECKS & SCALE',
          b1: 'CDN: takes static traffic off the critical path.',
          b1s: 'fewer bytes reach the load balancer',
          b2: 'Stateless: in-memory sessions break scale-out.',
          b2s: 'JWT token or shared Redis',
          b3: 'DB: replicas scale reads; shards scale writes.',
          b3s: 'the primary remains the write bottleneck',
          foot: 'the queue decouples spikes: the user does not wait for the email, the receipt, or the thumbnail.',
          aria: 'Layered reference architecture. Clients reach DNS and CDN, which serves static content at the edge, then a load balancer with health checks, which spreads traffic across three stateless APIs. The APIs read from the Redis cache, which falls back to PostgreSQL on a miss; the primary takes the writes, has two read replicas with asynchronous replication, and can be split into shards by user_id. Slow writes go to an asynchronous SQS or Kafka queue, consumed by idempotent workers with retry and DLQ. Scale points and bottlenecks appear in amber: CDN, load balancer, cache, replicas, queue, and the primary as the write bottleneck; the footer summarizes the three classic bottlenecks.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
  const BADGES = [
    { n: 1, x: 316, y: 82 },
    { n: 2, x: 504, y: 82 },
    { n: 3, x: 866, y: 78 },
    { n: 4, x: 204, y: 228 },
    { n: 5, x: 620, y: 228 },
    { n: 6, x: 864, y: 228 }
  ];
</script>

<svg
  viewBox="0 0 900 570"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="sds-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="sds-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="7" fill="currentColor" class={AMBER} font-family="monospace">{T.legend}</text>

  <!-- clientes → CDN → LB → APIs -->
  <rect x="20" y="76" width="118" height="64" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="32" y="98" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.clients}</text>
  <text x="32" y="114" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.clientsSub}</text>
  <text x="32" y="128" font-size="6.5" fill="currentColor" opacity="0.4" font-family="monospace">{T.clientsSub2}</text>

  <line x1="138" y1="108" x2="172" y2="108" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#sds-arrow)" />

  <rect x="176" y="68" width="156" height="80" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.5" />
  <text x="188" y="90" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cdn}</text>
  <text x="188" y="104" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.cdnSub}</text>
  <text x="188" y="118" font-size="6.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.cdnSub2}</text>
  <text x="188" y="136" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.cdnNote}</text>

  <line x1="332" y1="108" x2="366" y2="108" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#sds-arrow)" />

  <rect x="368" y="68" width="150" height="80" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="1.4" stroke-dasharray="5 3" />
  <text x="380" y="90" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.lb}</text>
  <text x="380" y="104" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.lbSub}</text>
  <text x="380" y="118" font-size="6.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.lbSub2}</text>
  <text x="380" y="136" font-size="6.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">⚠ {T.lbWarn}</text>

  <line x1="518" y1="108" x2="550" y2="108" stroke="currentColor" stroke-width="1.5" opacity="0.55" marker-end="url(#sds-arrow)" />

  <rect x="552" y="64" width="328" height="84" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="566" y="84" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.api}</text>
  <text x="566" y="98" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.apiSub}</text>
  {#each [0, 1, 2] as cell}
    {@const cx = 566 + cell * 94}
    <rect x={cx} y="106" width="88" height="32" rx="4" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1" stroke-opacity="0.4" />
    <text x={cx + 44} y="126" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" opacity="0.75" font-family="monospace">{T.apiCell} {cell + 1}</text>
  {/each}

  <!-- leques para cache, banco e fila -->
  <path d="M 716 148 L 716 176 L 120 176 L 120 212" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#sds-arrow)" />
  <path d="M 716 176 L 440 176 L 440 212" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#sds-arrow)" />
  <path d="M 716 176 L 770 176 L 770 212" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.5" marker-end="url(#sds-arrow)" />
  <text x="128" y="201" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.cacheTag}</text>
  <text x="448" y="201" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.sqlTag}</text>
  <text x="778" y="201" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.async}</text>

  <!-- cache -->
  <rect x="20" y="214" width="200" height="104" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.5" />
  <text x="34" y="236" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.cache}</text>
  <text x="34" y="250" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.cacheSub}</text>
  <text x="34" y="272" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{T.cache1}</text>
  <text x="34" y="286" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{T.cache2}</text>
  <text x="34" y="306" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.cacheWarn}</text>

  <line x1="220" y1="270" x2="244" y2="270" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" opacity="0.6" marker-end="url(#sds-arrow)" />
  <text x="232" y="263" text-anchor="middle" font-size="6" fill="currentColor" opacity="0.55" font-family="monospace">{T.miss}</text>

  <!-- banco -->
  <rect x="246" y="214" width="388" height="150" rx="8" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.2" stroke-opacity="0.5" />
  <text x="260" y="236" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.db}</text>
  <text x="260" y="250" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.dbSub}</text>

  <rect x="260" y="262" width="170" height="54" rx="5" fill="currentColor" class={AMBER} fill-opacity="0.1" stroke="currentColor" stroke-width="1.5" stroke-dasharray="5 3" />
  <text x="272" y="280" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.primary}</text>
  <text x="272" y="294" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.primarySub}</text>
  <text x="272" y="307" font-size="6" fill="currentColor" opacity="0.5" font-family="monospace">{T.primarySub2}</text>

  <line x1="432" y1="289" x2="452" y2="289" stroke="currentColor" stroke-width="1.2" class={AMBER} marker-end="url(#sds-amber)" />

  <rect x="456" y="262" width="164" height="24" rx="4" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.2" />
  <text x="466" y="278" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.replica} 1</text>
  <text x="610" y="278" text-anchor="end" font-size="6" fill="currentColor" opacity="0.5" font-family="monospace">{T.replicaAsync}</text>

  <rect x="456" y="292" width="164" height="24" rx="4" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.2" />
  <text x="466" y="308" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.replica} 2</text>
  <text x="610" y="308" text-anchor="end" font-size="6" fill="currentColor" opacity="0.5" font-family="monospace">{T.replicaAsync}</text>

  <text x="456" y="330" font-size="6.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.replication}</text>
  <text x="456" y="346" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.replicasNote}</text>

  <!-- fila -->
  <rect x="660" y="214" width="220" height="150" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.5" />
  <text x="674" y="236" font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.queue}</text>
  <text x="674" y="250" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.queueSub}</text>
  <text x="674" y="272" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{T.queue1}</text>
  <text x="674" y="286" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{T.queue2}</text>
  <text x="674" y="300" font-size="7" fill="currentColor" opacity="0.65" font-family="monospace">{T.queue3}</text>
  <text x="674" y="322" font-size="6.5" fill="currentColor" class={AMBER} font-family="monospace">{T.queueNote}</text>

  <line x1="770" y1="364" x2="770" y2="396" stroke="currentColor" stroke-width="1.3" opacity="0.55" marker-end="url(#sds-arrow)" />

  <!-- shards -->
  <path d="M 440 364 L 440 382 L 340 382 L 340 396" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" marker-end="url(#sds-arrow)" />
  <path d="M 440 382 L 540 382 L 540 396" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.45" marker-end="url(#sds-arrow)" />
  <text x="540" y="376" text-anchor="middle" font-size="6" fill="currentColor" opacity="0.4" font-family="monospace">{T.shardKey}</text>

  <rect x="246" y="398" width="188" height="52" rx="6" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45" />
  <text x="258" y="418" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.shard0}</text>
  <text x="258" y="432" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.shardSub0}</text>

  <rect x="446" y="398" width="188" height="52" rx="6" fill="currentColor" opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.45" />
  <text x="458" y="418" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.shard1}</text>
  <text x="458" y="432" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.shardSub1}</text>

  <!-- workers -->
  <rect x="660" y="398" width="220" height="52" rx="6" fill="currentColor" class={AMBER} fill-opacity="0.07" stroke="currentColor" stroke-width="1.3" />
  <text x="674" y="418" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.workers}</text>
  <text x="674" y="432" font-size="6.5" fill="currentColor" class={MUTED} font-family="monospace">{T.workersSub}</text>

  <!-- rodapé de gargalos -->
  <rect x="20" y="466" width="860" height="86" rx="8" fill="currentColor" opacity="0.02" stroke="currentColor" stroke-width="1" stroke-opacity="0.2" />
  <text x="34" y="488" font-size="8" letter-spacing="1" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.bottlenecks}</text>

  <text x="34" y="508" font-size="7.5" fill="currentColor" font-family="monospace">{T.b1}</text>
  <text x="34" y="522" font-size="6.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.b1s}</text>

  <text x="320" y="508" font-size="7.5" fill="currentColor" font-family="monospace">{T.b2}</text>
  <text x="320" y="522" font-size="6.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.b2s}</text>

  <text x="606" y="508" font-size="7.5" fill="currentColor" font-family="monospace">{T.b3}</text>
  <text x="606" y="522" font-size="6.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.b3s}</text>

  <line x1="34" y1="532" x2="866" y2="532" stroke="currentColor" stroke-width="0.7" opacity="0.12" />
  <text x="34" y="546" font-size="7" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>

  {#each BADGES as badge}
    <circle cx={badge.x} cy={badge.y} r="7.5" fill="currentColor" class={AMBER} fill-opacity="0.15" stroke="currentColor" stroke-width="1.2" />
    <text x={badge.x} y={badge.y + 3} text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{badge.n}</text>
  {/each}
</svg>
