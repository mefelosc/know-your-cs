<script lang="ts">
  export let locale: 'pt' | 'en' = 'pt';

  const T =
    locale === 'pt'
      ? {
          title: 'rag · recuperar antes de gerar',
          meta: 'GROUNDING · MENOS ALUCINAÇÃO',
          index: '1 · INDEXAÇÃO · OFFLINE, RODA UMA VEZ',
          docs: 'DOCUMENTOS',
          docs1: 'PDF · wiki · tickets',
          docs2: 'markdown · HTML',
          docs3: 'fonte da verdade',
          chunk: 'CHUNKING',
          chunk1: '500–1000 tokens',
          chunk2: 'overlap 10–20%',
          chunk3: 'unidade recuperável',
          embed: 'EMBEDDINGS',
          embed1: 'texto → vetor',
          embed2: 'modelo de embedding',
          embed3: '1536 dimensões',
          vector: 'VECTOR DB',
          vector1: 'índice HNSW / IVF',
          vector2: 'busca por vizinhos',
          vector3: 'top-K por similaridade',
          indexNote: 'indexar é caro e assíncrono; a consulta é barata e roda a cada pergunta.',
          queryPanel: '2 · CONSULTA · ONLINE, A CADA PERGUNTA',
          queryRight: 'top-K chunks',
          userQuery: 'QUERY DO USUÁRIO',
          userQuery1: '“como funciona o Raft?”',
          userQuery2: 'linguagem natural',
          queryEmbed: 'EMBEDDING',
          queryEmbed1: 'mesmo modelo',
          queryEmbed2: 'da indexação',
          vectorSearch: 'VECTOR DB',
          vectorSearch1: 'similaridade de cosseno',
          vectorSearch2: 'top-K = 20 candidatos',
          rerank: 'TOP-K + RERANK',
          rerank1: 'rerank cross-encoder',
          rerank2: 'corta para 4 chunks',
          chunksLabel: '4 chunks recuperados',
          prompt: 'PROMPT COM CONTEXTO',
          prompt1: 'pergunta + 4 chunks',
          prompt2: '“responda só com o contexto”',
          llm: 'LLM',
          llm1: 'gera token a token',
          llm2: 'temperatura baixa',
          llm3: 'não “lembra”: lê',
          answer: 'RESPOSTA FUNDAMENTADA',
          answer1: 'cita os trechos usados',
          answer2: 'auditável · menos alucinação',
          without: 'sem contexto, o modelo',
          without2: 'inventa com confiança.',
          note1: 'o contexto entra no prompt: o modelo não busca nada sozinho; o retrieval decide o que ele vê.',
          note2: 'rerank reordena por relevância real, não só por distância no vetor.',
          foot: 'âmbar: a resposta nasce dos trechos recuperados, não da memória do modelo.',
          aria: 'Fluxo RAG em dois painéis. Na indexação offline, documentos passam por chunking, viram embeddings e entram num vector DB com índice de vizinhos. Na consulta online, a pergunta do usuário é embeddada com o mesmo modelo, busca top-K no vector DB, passa por rerank e vira um prompt com quatro chunks; o LLM gera uma resposta fundamentada em âmbar, que cita as fontes e reduz alucinação'
        }
      : {
          title: 'rag · retrieve before generating',
          meta: 'GROUNDING · LESS HALLUCINATION',
          index: '1 · INDEXING · OFFLINE, RUNS ONCE',
          docs: 'DOCUMENTS',
          docs1: 'PDF · wiki · tickets',
          docs2: 'markdown · HTML',
          docs3: 'source of truth',
          chunk: 'CHUNKING',
          chunk1: '500–1000 tokens',
          chunk2: '10–20% overlap',
          chunk3: 'retrievable unit',
          embed: 'EMBEDDINGS',
          embed1: 'text → vector',
          embed2: 'embedding model',
          embed3: '1536 dimensions',
          vector: 'VECTOR DB',
          vector1: 'HNSW / IVF index',
          vector2: 'neighbor search',
          vector3: 'top-K by similarity',
          indexNote: 'indexing is expensive and async; a query is cheap and runs for every question.',
          queryPanel: '2 · QUERY · ONLINE, ON EVERY QUESTION',
          queryRight: 'top-K chunks',
          userQuery: 'USER QUERY',
          userQuery1: '“how does Raft work?”',
          userQuery2: 'natural language',
          queryEmbed: 'EMBEDDING',
          queryEmbed1: 'same model',
          queryEmbed2: 'as indexing',
          vectorSearch: 'VECTOR DB',
          vectorSearch1: 'cosine similarity',
          vectorSearch2: 'top-K = 20 candidates',
          rerank: 'TOP-K + RERANK',
          rerank1: 'cross-encoder rerank',
          rerank2: 'cuts down to 4 chunks',
          chunksLabel: '4 retrieved chunks',
          prompt: 'PROMPT WITH CONTEXT',
          prompt1: 'question + 4 chunks',
          prompt2: '“answer only from the context”',
          llm: 'LLM',
          llm1: 'generates token by token',
          llm2: 'low temperature',
          llm3: 'does not “remember”: it reads',
          answer: 'GROUNDED ANSWER',
          answer1: 'cites the excerpts used',
          answer2: 'auditable · less hallucination',
          without: 'without context, the model',
          without2: 'makes things up confidently.',
          note1: 'context goes into the prompt: the model retrieves nothing by itself; retrieval decides what it sees.',
          note2: 'rerank reorders by true relevance, not just vector distance.',
          foot: 'amber: the answer comes from the retrieved excerpts, not from the model memory.',
          aria: 'RAG flow in two panels. In offline indexing, documents go through chunking, become embeddings and enter a vector DB with a neighbor index. In the online query, the user question is embedded with the same model, searches top-K in the vector DB, goes through rerank and becomes a prompt with four chunks; the LLM generates a grounded answer in amber that cites its sources and reduces hallucination'
        };

  const AMBER = 'text-amber-600 dark:text-amber-400';
  const MUTED = 'text-stone-500 dark:text-stone-400';
</script>

<svg
  viewBox="0 0 900 620"
  class="w-full h-auto"
  role="img"
  aria-label={T.aria}
>
  <title>{T.title}</title>
  <defs>
    <marker id="rag-arrow" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" />
    </marker>
    <marker id="rag-amber" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="5" markerHeight="5" orient="auto-start-reverse">
      <path d="M 0 1 L 9 5 L 0 9 z" fill="currentColor" class={AMBER} />
    </marker>
  </defs>

  <text x="24" y="28" font-size="10" letter-spacing="2" fill="currentColor" opacity="0.55" font-family="monospace">{T.title.toUpperCase()}</text>
  <text x="876" y="28" text-anchor="end" font-size="9" fill="currentColor" opacity="0.4" font-family="monospace">{T.meta}</text>

  <!-- indexação -->
  <rect x="16" y="46" width="868" height="200" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="68" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.index}</text>

  <rect x="36" y="96" width="180" height="112" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="126" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.docs}</text>
  <text x="126" y="140" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.docs1}</text>
  <text x="126" y="156" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.docs2}</text>
  <text x="126" y="172" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.docs3}</text>

  <rect x="248" y="96" width="170" height="112" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="333" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.chunk}</text>
  <text x="333" y="140" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.chunk1}</text>
  <text x="333" y="156" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.chunk2}</text>
  <text x="333" y="172" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.chunk3}</text>

  <rect x="450" y="96" width="180" height="112" rx="9" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="540" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.embed}</text>
  <text x="540" y="140" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.embed1}</text>
  <text x="540" y="156" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.embed2}</text>
  <text x="540" y="172" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.embed3}</text>

  <rect x="662" y="96" width="200" height="112" rx="9" fill="currentColor" fill-opacity="0.05" stroke="currentColor" stroke-width="1.3" stroke-opacity="0.65" />
  <text x="762" y="122" text-anchor="middle" font-size="9.5" font-weight="700" fill="currentColor" font-family="monospace">{T.vector}</text>
  <text x="762" y="140" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.vector1}</text>
  <text x="762" y="156" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.vector2}</text>
  <text x="762" y="172" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.vector3}</text>

  {#each [[216, 248], [418, 450], [630, 662]] as gap}
    <line x1={gap[0]} y1="152" x2={gap[1]} y2="152" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#rag-arrow)" />
  {/each}

  <text x="32" y="230" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.indexNote}</text>

  <!-- consulta -->
  <rect x="16" y="266" width="868" height="300" rx="12" fill="currentColor" fill-opacity="0.015" stroke="currentColor" stroke-width="1" stroke-opacity="0.25" />
  <text x="32" y="288" font-size="8.5" letter-spacing="0.8" font-weight="700" fill="currentColor" font-family="monospace">{T.queryPanel}</text>
  <text x="868" y="288" text-anchor="end" font-size="8" fill="currentColor" class={AMBER} font-family="monospace">{T.queryRight}</text>

  <rect x="36" y="312" width="160" height="72" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="116" y="336" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.userQuery}</text>
  <text x="116" y="353" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.userQuery1}</text>
  <text x="116" y="368" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.userQuery2}</text>

  <rect x="228" y="312" width="150" height="72" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="303" y="336" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.queryEmbed}</text>
  <text x="303" y="353" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.queryEmbed1}</text>
  <text x="303" y="368" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.queryEmbed2}</text>

  <rect x="410" y="312" width="150" height="72" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="485" y="336" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.vectorSearch}</text>
  <text x="485" y="353" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.vectorSearch1}</text>
  <text x="485" y="368" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.vectorSearch2}</text>

  <rect x="592" y="312" width="170" height="72" rx="8" fill="currentColor" fill-opacity="0.04" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.55" />
  <text x="677" y="336" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.rerank}</text>
  <text x="677" y="353" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.rerank1}</text>
  <text x="677" y="368" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.rerank2}</text>

  <line x1="196" y1="348" x2="228" y2="348" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#rag-arrow)" />
  <line x1="378" y1="348" x2="410" y2="348" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#rag-arrow)" />
  <line x1="560" y1="348" x2="592" y2="348" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#rag-arrow)" />

  <path d="M 677 384 V 408 H 136 V 432" fill="none" stroke="currentColor" stroke-width="1.5" class={AMBER} marker-end="url(#rag-amber)" />
  <text x="410" y="402" text-anchor="middle" font-size="7.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.chunksLabel}</text>

  <rect x="36" y="432" width="200" height="84" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="136" y="456" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" font-family="monospace">{T.prompt}</text>
  <text x="136" y="474" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.prompt1}</text>
  <text x="136" y="490" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.65" font-family="monospace">{T.prompt2}</text>

  <rect x="268" y="432" width="180" height="84" rx="8" fill="currentColor" fill-opacity="0.03" stroke="currentColor" stroke-width="1.1" stroke-opacity="0.5" />
  <text x="358" y="456" text-anchor="middle" font-size="9" font-weight="700" fill="currentColor" font-family="monospace">{T.llm}</text>
  <text x="358" y="474" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.llm1}</text>
  <text x="358" y="490" text-anchor="middle" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.llm2}</text>
  <text x="358" y="504" text-anchor="middle" font-size="7" fill="currentColor" opacity="0.45" font-family="monospace">{T.llm3}</text>

  <rect x="480" y="432" width="260" height="84" rx="8" fill="currentColor" class={AMBER} fill-opacity="0.08" stroke="currentColor" stroke-width="1.5" />
  <text x="610" y="456" text-anchor="middle" font-size="8.5" font-weight="700" fill="currentColor" class={AMBER} font-family="monospace">{T.answer}</text>
  <text x="610" y="474" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.75" font-family="monospace">{T.answer1}</text>
  <text x="610" y="490" text-anchor="middle" font-size="7.5" fill="currentColor" opacity="0.6" font-family="monospace">{T.answer2}</text>

  <text x="770" y="462" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.without}</text>
  <text x="770" y="478" font-size="7.5" fill="currentColor" class={MUTED} font-family="monospace">{T.without2}</text>

  <line x1="236" y1="468" x2="268" y2="468" stroke="currentColor" stroke-width="1.3" opacity="0.5" marker-end="url(#rag-arrow)" />
  <line x1="448" y1="468" x2="480" y2="468" stroke="currentColor" stroke-width="1.6" class={AMBER} marker-end="url(#rag-amber)" />

  <text x="32" y="540" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note1}</text>
  <text x="32" y="554" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.note2}</text>

  <text x="32" y="594" font-size="8" fill="currentColor" class={MUTED} font-family="monospace">{T.foot}</text>
</svg>
