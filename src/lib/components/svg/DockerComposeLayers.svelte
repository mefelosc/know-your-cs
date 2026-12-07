<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'docker · camadas + compose',
          meta: 'IMAGEM IMUTÁVEL · REDE · VOLUME',
          image: 'IMAGEM DOCKER',
          imageSub: 'camadas read-only',
          container: 'container',
          rw: 'Camada RW',
          rwSub: 'escrita do container · some ao remover',
          rwTag: 'RW',
          app: 'App',
          appSub: 'COPY . /app',
          deps: 'Dependências',
          depsSub: 'pip / npm install',
          runtime: 'Runtime',
          runtimeSub: 'python 3.12 · node 20',
          base: 'Base OS',
          baseSub: 'debian 12 · glibc',
          ro: 'RO',
          imageNote: 'imagem · read-only',
          note1: 'build: cada instrução do Dockerfile gera uma camada read-only.',
          note2: 'run: o container ganha uma camada RW por cima da imagem.',
          note3: 'copy-on-write: alterar um arquivo copia o original para a RW.',
          cowTitle: 'COPY-ON-WRITE',
          cowLine1: 'editar /etc/nginx/nginx.conf',
          cowLine2: '→ a cópia sobe para a camada RW;',
          cowLine3: '→ a camada da imagem continua intacta.',
          compose: 'DOCKER COMPOSE',
          composeSub: 'um arquivo, vários serviços',
          file: 'docker-compose.yml',
          net: 'REDE BRIDGE PRIVADA',
          netSub: 'backend',
          host: 'host :8080 → web:80',
          webSub: 'nginx · :80',
          apiSub: 'node · :3000',
          dbSub: 'postgres · :5432',
          volume: 'VOLUME',
          volumeName: 'dados',
          volumeSub: 'persistente',
          netNote: 'db não publica porta; só a rede interna.',
          foot1: 'web e api se acham pelo nome do serviço (DNS interno do Compose).',
          foot2: 'volume dados sobrevive ao compose down; a imagem não guarda escrita.',
          foot3: 'um compose = serviços + rede + volumes declarados no mesmo arquivo.',
          aria: 'Diagrama em duas metades. À esquerda, o container tem uma camada RW gravável em âmbar sobre quatro camadas read-only da imagem: App, Dependências, Runtime e Base OS. À direita, um docker-compose.yml declara web, api e db na rede bridge privada backend, com o volume dados persistente em âmbar ligado ao db.'
        }
      : {
          title: 'docker · layers + compose',
          meta: 'IMMUTABLE IMAGE · NETWORK · VOLUME',
          image: 'DOCKER IMAGE',
          imageSub: 'read-only layers',
          container: 'container',
          rw: 'RW layer',
          rwSub: 'container writes · gone when removed',
          rwTag: 'RW',
          app: 'App',
          appSub: 'COPY . /app',
          deps: 'Dependencies',
          depsSub: 'pip / npm install',
          runtime: 'Runtime',
          runtimeSub: 'python 3.12 · node 20',
          base: 'Base OS',
          baseSub: 'debian 12 · glibc',
          ro: 'RO',
          imageNote: 'image · read-only',
          note1: 'build: each Dockerfile instruction creates a read-only layer.',
          note2: 'run: the container gets a RW layer on top of the image.',
          note3: 'copy-on-write: changing a file copies the original up to the RW layer.',
          cowTitle: 'COPY-ON-WRITE',
          cowLine1: 'edit /etc/nginx/nginx.conf',
          cowLine2: '→ the copy moves up to the RW layer;',
          cowLine3: '→ the image layer stays intact.',
          compose: 'DOCKER COMPOSE',
          composeSub: 'one file, many services',
          file: 'docker-compose.yml',
          net: 'PRIVATE BRIDGE NETWORK',
          netSub: 'backend',
          host: 'host :8080 → web:80',
          webSub: 'nginx · :80',
          apiSub: 'node · :3000',
          dbSub: 'postgres · :5432',
          volume: 'VOLUME',
          volumeName: 'data',
          volumeSub: 'persistent',
          netNote: 'db publishes no port; internal network only.',
          foot1: 'web and api find each other by service name (Compose internal DNS).',
          foot2: 'data volume survives compose down; the image keeps no writes.',
          foot3: 'one compose = services + network + volumes declared in the same file.',
          aria: 'Two-part diagram. On the left, the container has an amber writable RW layer on top of four read-only image layers: App, Dependencies, Runtime and Base OS. On the right, a docker-compose.yml declares web, api and db on the private bridge network backend, with the persistent data volume in amber attached to db.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const LAYERS = [
    { y: 160, title: T.app, sub: T.appSub, hot: false },
    { y: 218, title: T.deps, sub: T.depsSub, hot: false },
    { y: 276, title: T.runtime, sub: T.runtimeSub, hot: false },
    { y: 334, title: T.base, sub: T.baseSub, hot: false }
  ];

  const YAML: { text: string; indent: number; hot?: boolean }[] = [
    { text: 'services:', indent: 0 },
    { text: 'web:', indent: 1 },
    { text: 'build: .', indent: 2 },
    { text: 'ports: ["8080:80"]', indent: 2 },
    { text: 'api:', indent: 1 },
    { text: 'image: api:1.4', indent: 2 },
    { text: 'db:', indent: 1 },
    { text: 'image: postgres:16', indent: 2 },
    { text: 'volumes: ["dados:/var/lib/postgresql/data"]', indent: 2, hot: true },
    { text: 'networks:', indent: 0 },
    { text: 'backend: { driver: bridge }', indent: 1 },
    { text: 'volumes:', indent: 0 },
    { text: 'dados: {}', indent: 1, hot: true }
  ];
</script>

<svg
  viewBox="0 0 900 590"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="dc-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="dc-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="30" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="30" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <line x1="480" y1="46" x2="480" y2="578" stroke="currentColor" stroke-width="1" opacity="0.12" />

  <!-- lado esquerdo: camadas -->
  <text x="24" y="66" font-size="9.5" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.image}</text>
  <text x="24" y="82" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.imageSub}</text>
  <text x="360" y="94" text-anchor="end" font-size="7" letter-spacing="0.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.container}</text>

  <rect x="40" y="100" width="320" height="52" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.6" stroke-dasharray="5 4" />
  <text x="54" y="122" font-size="10.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.rw}</text>
  <text x="54" y="138" font-size="8" fill="currentColor" opacity="0.55" font-family="monospace">{T.rwSub}</text>
  <text x="344" y="122" text-anchor="end" font-size="7" font-weight="700" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.rwTag}</text>

  <line x1="40" y1="156" x2="360" y2="156" stroke="currentColor" stroke-width="1" stroke-dasharray="3 4" opacity="0.25" />

  {#each LAYERS as layer}
    <rect x="40" y={layer.y} width="320" height="50" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.8" />
    <text x="54" y={layer.y + 20} font-size="10.5" font-weight="700" fill="currentColor" font-family="monospace">{layer.title}</text>
    <text x="54" y={layer.y + 36} font-size="8" fill="currentColor" opacity="0.5" font-family="monospace">{layer.sub}</text>
    <text x="344" y={layer.y + 20} text-anchor="end" font-size="7" letter-spacing="1" fill="currentColor" opacity="0.45" font-family="monospace">{T.ro}</text>
  {/each}

  <text x="360" y="398" text-anchor="end" font-size="7" letter-spacing="0.5" fill="currentColor" opacity="0.45" font-family="monospace">{T.imageNote}</text>

  <text x="40" y="420" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="40" y="436" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>
  <text x="40" y="452" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.note3}</text>

  <rect x="40" y="468" width="320" height="94" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.04" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" opacity="0.9" />
  <text x="54" y="488" font-size="8.5" font-weight="700" letter-spacing="1" fill="currentColor" class={AMBER} font-family="monospace">{T.cowTitle}</text>
  <text x="54" y="506" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{T.cowLine1}</text>
  <text x="54" y="522" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{T.cowLine2}</text>
  <text x="54" y="538" font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{T.cowLine3}</text>

  <!-- lado direito: compose -->
  <text x="520" y="66" font-size="9.5" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.compose}</text>
  <text x="520" y="82" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.composeSub}</text>
  <text x="876" y="82" text-anchor="end" font-size="8" fill="currentColor" opacity="0.4" font-family="monospace">{T.file}</text>

  <rect x="520" y="94" width="356" height="200" rx="8" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" opacity="0.75" />
  {#each YAML as line, i}
    <text
      x={534 + line.indent * 8}
      y={112 + i * 13.5}
      font-size="8.3"
      fill="currentColor"
      class={line.hot ? AMBER : ''}
      opacity={line.hot ? 1 : 0.72}
      font-family="monospace"
    >{line.text}</text>
  {/each}

  <!-- rede e volume -->
  <rect x="520" y="310" width="356" height="194" rx="8" fill="none" stroke="currentColor" stroke-width="1.2" stroke-dasharray="5 4" opacity="0.75" />
  <text x="534" y="330" font-size="8.5" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.net} · {T.netSub}</text>
  <text x="534" y="350" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.host}</text>

  <rect x="534" y="360" width="100" height="52" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="584" y="382" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">web</text>
  <text x="584" y="396" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.webSub}</text>

  <rect x="650" y="360" width="100" height="52" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="700" y="382" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">api</text>
  <text x="700" y="396" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.apiSub}</text>

  <rect x="766" y="360" width="96" height="52" rx="7" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" />
  <text x="814" y="382" text-anchor="middle" font-size="10" font-weight="700" fill="currentColor" font-family="monospace">db</text>
  <text x="814" y="396" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.dbSub}</text>

  <line x1="634" y1="386" x2="650" y2="386" stroke="currentColor" stroke-width="1.4" opacity="0.6" marker-end="url(#dc-arrow)" />
  <line x1="750" y1="386" x2="766" y2="386" stroke="currentColor" stroke-width="1.4" opacity="0.6" marker-end="url(#dc-arrow)" />

  <rect x="766" y="440" width="96" height="46" rx="7" fill="currentColor" class={AMBER} fill-opacity="0.06" stroke="currentColor" stroke-width="1.3" stroke-dasharray="4 3" />
  <text x="814" y="457" text-anchor="middle" font-size="7.5" font-weight="700" letter-spacing="0.8" fill="currentColor" class={AMBER} font-family="monospace">{T.volume}</text>
  <text x="814" y="471" text-anchor="middle" font-size="7.5" fill="currentColor" class={AMBER} font-family="monospace">{T.volumeName} · {T.volumeSub}</text>
  <line x1="814" y1="412" x2="814" y2="440" stroke="currentColor" stroke-width="1.2" stroke-dasharray="4 3" class={AMBER} marker-end="url(#dc-amber)" />

  <text x="534" y="496" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.netNote}</text>

  <text x="520" y="526" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot1}</text>
  <text x="520" y="542" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot2}</text>
  <text x="520" y="558" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.foot3}</text>
</svg>
