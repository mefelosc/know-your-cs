<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'rest · ciclo de uma requisição http',
          meta: 'HTTP/1.1 · JSON · REST',
          client: 'CLIENTE',
          clientSub: 'browser / app',
          request: 'REQUEST',
          response: 'RESPONSE',
          created: '201 Created',
          location: 'Location: /orders/42',
          server: 'SERVIDOR / API',
          serverSub: 'stateless · escala horizontal',
          auth: '2 · AUTENTICAÇÃO',
          authSub: 'Bearer token → user 42',
          authBad: 'sem token → 401',
          validate: '3 · VALIDAÇÃO',
          validateSub: 'schema · regras de negócio',
          validateBad: 'inválido → 422',
          handler: '4 · HANDLER · POST /orders',
          handlerSub: 'cria pedido 42',
          handlerLocation: 'Location: /orders/42',
          db: '5 · BANCO · COMMIT',
          dbSub: 'INSERT orders + itens',
          dbSub2: 'BEGIN … COMMIT',
          dbSub3: 'commit antes do 201',
          stepReq: '1 · POST /orders',
          stepReqSub: 'headers + JSON body',
          stepResp: '6 · 201 Created',
          stepRespSub: 'Location + JSON',
          idemTitle: 'IDEMPOTÊNCIA · REPETIR A MESMA REQUISIÇÃO',
          idemMeta: 'método × efeito',
          colMethod: 'MÉTODO',
          colRepeat: 'REPETIR?',
          colEffect: 'EFEITO',
          colWatch: 'CUIDADO',
          yes: 'sim',
          no: 'não',
          getEffect: 'lê sem alterar estado',
          getWatch: 'pode repetir à vontade',
          putEffect: 'substitui o recurso inteiro',
          putWatch: 'corpo idêntico = mesmo resultado',
          deleteEffect: 'apagar de novo = já apagado',
          deleteWatch: '204 nas duas vezes',
          postEffect: 'cada envio cria outro pedido',
          postWatch: 'Idempotency-Key + registro',
          idemNote: 'GET/PUT/DELETE em âmbar: repetir não muda o resultado final. POST precisa da chave de idempotência.',
          aria: 'Ciclo de uma requisição REST entre cliente e servidor: o cliente envia POST /orders com headers e corpo JSON; o servidor autentica, valida, executa o handler, grava no banco com commit e responde 201 Created com Location e JSON. Embaixo, uma tabela mostra GET, PUT e DELETE como idempotentes em âmbar, enquanto POST não é idempotente e precisa de uma Idempotency-Key.'
        }
      : {
          title: 'rest · http request cycle',
          meta: 'HTTP/1.1 · JSON · REST',
          client: 'CLIENT',
          clientSub: 'browser / app',
          request: 'REQUEST',
          response: 'RESPONSE',
          created: '201 Created',
          location: 'Location: /orders/42',
          server: 'SERVER / API',
          serverSub: 'stateless · horizontal scale',
          auth: '2 · AUTHENTICATION',
          authSub: 'Bearer token → user 42',
          authBad: 'no token → 401',
          validate: '3 · VALIDATION',
          validateSub: 'schema · business rules',
          validateBad: 'invalid → 422',
          handler: '4 · HANDLER · POST /orders',
          handlerSub: 'creates order 42',
          handlerLocation: 'Location: /orders/42',
          db: '5 · DATABASE · COMMIT',
          dbSub: 'INSERT orders + items',
          dbSub2: 'BEGIN … COMMIT',
          dbSub3: 'commit before 201',
          stepReq: '1 · POST /orders',
          stepReqSub: 'headers + JSON body',
          stepResp: '6 · 201 Created',
          stepRespSub: 'Location + JSON',
          idemTitle: 'IDEMPOTENCY · REPEAT THE SAME REQUEST',
          idemMeta: 'method × effect',
          colMethod: 'METHOD',
          colRepeat: 'REPEAT?',
          colEffect: 'EFFECT',
          colWatch: 'WATCH OUT',
          yes: 'yes',
          no: 'no',
          getEffect: 'reads without changing state',
          getWatch: 'safe to repeat freely',
          putEffect: 'replaces the whole resource',
          putWatch: 'same body = same result',
          deleteEffect: 'delete again = already gone',
          deleteWatch: '204 both times',
          postEffect: 'every send creates another order',
          postWatch: 'Idempotency-Key + record',
          idemNote: 'GET/PUT/DELETE in amber: repeating does not change the final result. POST needs an idempotency key.',
          aria: 'REST request cycle between client and server: the client sends POST /orders with headers and a JSON body; the server authenticates, validates, runs the handler, writes to the database with a commit, and replies 201 Created with Location and JSON. Below, a table shows GET, PUT and DELETE as idempotent in amber, while POST is not idempotent and needs an Idempotency-Key.'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';

  const IDEMPOTENT = [
    { method: 'GET', effect: T.getEffect, watch: T.getWatch },
    { method: 'PUT', effect: T.putEffect, watch: T.putWatch },
    { method: 'DELETE', effect: T.deleteEffect, watch: T.deleteWatch }
  ];
</script>

<svg
  viewBox="0 0 900 650"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="rest-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="rest-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="30" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="30" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- painel do cliente -->
  <rect x="24" y="52" width="248" height="384" rx="10" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.85" />
  <text x="38" y="72" font-size="9.5" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.client}</text>
  <text x="38" y="86" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.clientSub}</text>

  <rect x="38" y="98" width="220" height="152" rx="8" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" opacity="0.9" />
  <text x="50" y="114" font-size="8" font-weight="700" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.request}</text>
  <text x="50" y="135" font-size="11" font-weight="700" fill="currentColor" font-family="monospace">POST /orders</text>
  <text x="246" y="135" text-anchor="end" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">HTTP/1.1</text>
  <text x="50" y="152" font-size="7.2" fill="currentColor" opacity="0.7" font-family="monospace">Authorization: Bearer …</text>
  <text x="50" y="164" font-size="7.2" fill="currentColor" opacity="0.7" font-family="monospace">Content-Type: application/json</text>
  <text x="50" y="176" font-size="7.2" fill="currentColor" opacity="0.7" font-family="monospace">Idempotency-Key: 7d1a…</text>

  <rect x="50" y="184" width="196" height="54" rx="6" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.5" />
  <text x="58" y="197" font-size="7" fill="currentColor" opacity="0.75" font-family="monospace">{'{'}</text>
  <text x="58" y="209" font-size="7" fill="currentColor" opacity="0.75" font-family="monospace">"item": "teclado",</text>
  <text x="58" y="221" font-size="7" fill="currentColor" opacity="0.75" font-family="monospace">"qty": 1</text>
  <text x="58" y="233" font-size="7" fill="currentColor" opacity="0.75" font-family="monospace">{'}'}</text>

  <rect x="38" y="262" width="220" height="154" rx="8" fill="currentColor" fill-opacity="0.02" stroke="currentColor" stroke-width="1.1" opacity="0.9" />
  <text x="50" y="278" font-size="8" font-weight="700" letter-spacing="1" fill="currentColor" opacity="0.55" font-family="monospace">{T.response}</text>
  <text x="50" y="299" font-size="11" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.created}</text>
  <text x="50" y="315" font-size="7.4" fill="currentColor" opacity="0.7" font-family="monospace">{T.location}</text>

  <rect x="50" y="323" width="196" height="54" rx="6" fill="currentColor" class={AMBER} fill-opacity="0.04" stroke="currentColor" stroke-width="0.8" stroke-dasharray="3 3" opacity="0.55" />
  <text x="58" y="336" font-size="7" fill="currentColor" opacity="0.8" font-family="monospace">{'{'}</text>
  <text x="58" y="348" font-size="7" fill="currentColor" opacity="0.8" font-family="monospace">"id": 42,</text>
  <text x="58" y="360" font-size="7" fill="currentColor" opacity="0.8" font-family="monospace">"status": "created"</text>
  <text x="58" y="372" font-size="7" fill="currentColor" opacity="0.8" font-family="monospace">{'}'}</text>
  <text x="50" y="394" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">Content-Type: application/json</text>
  <text x="50" y="406" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">ETag: "v1"</text>

  <!-- requisição -->
  <text x="412" y="158" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.stepReq}</text>
  <text x="412" y="171" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.stepReqSub}</text>
  <line x1="274" y1="182" x2="552" y2="182" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#rest-amber)" />

  <!-- painel do servidor -->
  <rect x="560" y="52" width="316" height="384" rx="10" fill="none" stroke="currentColor" stroke-width="1.4" opacity="0.85" />
  <text x="574" y="72" font-size="9.5" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.server}</text>
  <text x="574" y="86" font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{T.serverSub}</text>

  <rect x="574" y="96" width="288" height="58" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.8" />
  <text x="586" y="114" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.auth}</text>
  <text x="586" y="130" font-size="7.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.authSub}</text>
  <text x="850" y="146" text-anchor="end" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.authBad}</text>

  <rect x="574" y="170" width="288" height="58" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.8" />
  <text x="586" y="188" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.validate}</text>
  <text x="586" y="204" font-size="7.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.validateSub}</text>
  <text x="850" y="220" text-anchor="end" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.validateBad}</text>

  <rect x="574" y="244" width="288" height="60" rx="7" fill="currentColor" class={AMBER} fill-opacity="0.03" stroke="currentColor" stroke-width="1.2" opacity="0.9" />
  <text x="586" y="262" font-size="9" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.handler}</text>
  <text x="586" y="278" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.handlerSub}</text>
  <text x="586" y="294" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.handlerLocation}</text>

  <rect x="574" y="320" width="288" height="96" rx="7" fill="none" stroke="currentColor" stroke-width="1.1" opacity="0.8" />
  <ellipse cx="718" cy="320" rx="144" ry="7" fill="none" stroke="currentColor" stroke-width="1" opacity="0.35" />
  <text x="586" y="340" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.db}</text>
  <text x="586" y="356" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.dbSub}</text>
  <text x="586" y="372" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.dbSub2}</text>
  <text x="850" y="402" text-anchor="end" font-size="7" fill="currentColor" opacity="0.5" font-family="monospace">{T.dbSub3}</text>

  <line x1="718" y1="154" x2="718" y2="170" stroke="currentColor" stroke-width="1.2" opacity="0.6" marker-end="url(#rest-arrow)" />
  <line x1="718" y1="228" x2="718" y2="244" stroke="currentColor" stroke-width="1.2" opacity="0.6" marker-end="url(#rest-arrow)" />
  <line x1="718" y1="304" x2="718" y2="320" stroke="currentColor" stroke-width="1.2" opacity="0.6" marker-end="url(#rest-arrow)" />

  <!-- resposta -->
  <text x="412" y="354" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.stepResp}</text>
  <text x="412" y="367" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.55" font-family="monospace">{T.stepRespSub}</text>
  <line x1="552" y1="378" x2="272" y2="378" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#rest-amber)" />

  <!-- tabela de idempotência -->
  <rect x="24" y="454" width="852" height="180" rx="10" fill="none" stroke="currentColor" stroke-width="1.2" opacity="0.75" />
  <text x="40" y="477" font-size="9.5" font-weight="700" letter-spacing="1" fill="currentColor" font-family="monospace">{T.idemTitle}</text>
  <text x="860" y="477" text-anchor="end" font-size="8" fill="currentColor" opacity="0.45" font-family="monospace">{T.idemMeta}</text>

  <text x="40" y="500" font-size="7.5" font-weight="700" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.colMethod}</text>
  <text x="150" y="500" font-size="7.5" font-weight="700" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.colRepeat}</text>
  <text x="300" y="500" font-size="7.5" font-weight="700" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.colEffect}</text>
  <text x="640" y="500" font-size="7.5" font-weight="700" letter-spacing="1" fill="currentColor" opacity="0.5" font-family="monospace">{T.colWatch}</text>
  <line x1="40" y1="510" x2="860" y2="510" stroke="currentColor" stroke-width="1" opacity="0.15" />

  {#each IDEMPOTENT as row, i}
    <text x="40" y={532 + i * 24} font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{row.method}</text>
    <text x="150" y={532 + i * 24} font-size="9.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.yes}</text>
    <text x="300" y={532 + i * 24} font-size="8" fill="currentColor" opacity="0.7" font-family="monospace">{row.effect}</text>
    <text x="640" y={532 + i * 24} font-size="7.5" fill="currentColor" opacity="0.5" font-family="monospace">{row.watch}</text>
    <line x1="40" y1={542 + i * 24} x2="860" y2={542 + i * 24} stroke="currentColor" stroke-width="1" opacity="0.08" />
  {/each}

  <rect x="32" y="592" width="836" height="30" rx="7" fill="currentColor" class={AMBER} fill-opacity="0.05" stroke="currentColor" stroke-width="1" stroke-dasharray="4 3" />
  <text x="40" y="611" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">POST</text>
  <text x="150" y="611" font-size="9.5" font-weight="700" fill="currentColor" opacity="0.75" font-family="monospace">{T.no}</text>
  <text x="300" y="611" font-size="8" fill="currentColor" opacity="0.8" font-family="monospace">{T.postEffect}</text>
  <text x="640" y="611" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.postWatch}</text>

  <text x="40" y="630" font-size="8.5" fill="currentColor" class={MUTED} font-family="monospace">{T.idemNote}</text>
</svg>
