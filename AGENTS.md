# AGENTS.md — know-your-cs

> Memória do projeto. Leia este arquivo antes de qualquer tarefa.
> Repo local e privado. PT-BR é o idioma padrão (código, commits e conteúdo).

## Visão

Atlas da computação no espírito OSSU
([cs.ossu.dev](https://cs.ossu.dev/)): o usuário conhece a área inteira na
ordem certa — do alicerce (história, hardware, bits) aos sistemas
distribuídos — em **32 campos**, **393 blocos** e **3.930 questões**,
organizados em **Partes 0–6** (`part` em `src/lib/fields.ts`): Parte 0 é a
rampa pré-código (`aprender-a-aprender`, `contar-e-calcular`,
`logica-e-informacao`, `c1`, `mapa-do-predio`; bloco 1 da Jornada:
`/bloco/por-que-computar`), Parte 1 sobe ao chip, Parte 2 à primeira
geração (Assembly/C/bancada/Python), Parte 3 a algoritmos e teoria,
Parte 4 a sistemas, Parte 5 a engenharia/web/distribuídos/cloud e
Parte 6 fecha o atlas (IA, GPU, gráficos, embarcados, mobile, quântico,
fechamento). Ordem bottom-up, sem atalho: **um passo por vez** — o mapa
inteiro fica visível, mas só o próximo campo/bloco abre (2026-12-13, pedido
do dono; regra em `src/lib/unlock.ts`, com a matemática `c1` em paralelo).

## Stack e arquitetura

- SvelteKit + Svelte 5 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`), `adapter-static`.
- **Sem backend**: progresso só em `localStorage` (`kyc-progress-v2`, `kyc-lang`, `kyc-theme`).
- Tema claro/escuro via classe (`.dark` + `@custom-variant` em `src/app.css`), com script
  anti-flash em `src/app.html`. Visual minimalista monocromático; verde/vermelho SÓ no
  feedback de quiz (acerto/erro).
- **Desenho editorial restaurado (2026-12-10, pedido do dono)**: a base visual é a
  anterior aos pilotos Gemini (`a4a9ff3`/`85b1a00`) — pedra quente, serifada
  Instrument Serif nas manchetes, Plus Jakarta Sans no corpo, IBM Plex Mono nos
  rótulos (pedido do dono, 2026-12-26 — antes: Fraunces + Inter), verbete
  contínuo com abas [Estudar | Cartões | Quiz]. Desses
  pilotos ficam as camadas de conteúdo/funcional, reestilizadas nessa paleta:
  backup JSON (`backup.ts`), Margem Viva (`marginalia.ts` + `MarginaliaPanel`,
  sincronizada com as etapas do verbete), lentes + Mapa Vivo (`mapLenses.ts` +
  `LiveFieldMap`, preservados no repo mas **fora da view principal** de
  `/campos` desde 2026-12-13), prompt de IA em
  uma linha copiável (`AiLab` enxuto — `aiLab.ts` e `LayerMap` removidos
  em 2026-12-10 a pedido do dono; localização do bloco mora na retranca
  e nas abas),
  "Rodar no seu PC" do `RebuildHost` e o som tátil (`scrolly.ts`, só alimenta
  o Mapa Vivo). Os tokens `--f-*` desses componentes são mapeados para a
  paleta anterior no fim de `src/app.css` (compatibilidade, não um segundo
  design system). **Sem** scrollytelling obrigatório na home (`ScrollyHome`)
  nem palco canvas no bloco (`BlockScrollyStage`) — removidos.
- **Header enxuto (2026-12-13)**: logo + % (só quando há progresso) + busca +
  Campos + FAQ + ⚙. Tema, idioma, XP e streak moram dentro do menu ⚙; a barra
  de progresso do header saiu (o % basta).
- **Home vitrine pública (2026-12-26, pedido do dono)**: estética de atlas de
  museu × catálogo Netflix — hero editorial centralizado em cor única (sem foto
  genérica, sem caixa lateral, sem contagem intimidadora) com 1 CTA principal +
  faixa de 3 perguntas puramente tipográficas sem spoiler → fita horizontal
  infinita dos 32 campos em pôster limpo 16:10 (`FieldShowcase`) com modal de
  prévia clicável (`FieldPreviewModal`, capas locais `/covers/fields/*`) →
  1 seção única "O Atlas" (sem tutorial gigante de 3 passos nem duplicação).
- **`/progresso` ("Meu progresso", 2026-12-27)**: caderno pessoal editorial
  visível apenas após concluir ≥1 bloco (link no badge de progresso da top bar
  e no menu ⚙; lógica pura em `src/lib/progressView.ts`). Hero pessoal único
  com anel SVG de domínio global, ritmo de 7 dias/XP, próximo passo e revisão
  condicional → 3 abas limpas (**Visão geral**: corte vertical das 8 camadas
  + território das 7 Partes em barras segmentadas + recentes; **Lacunas e
  trilhas**: radar de lacunas + **Trilhas por objetivo** `src/lib/goalTracks.ts`
  respeitando o cadeado sequencial; **Conquistas**: campos masterizados com
  certificados e medalhas).
- **Visão de Dev exclusiva (`/dev` + `src/lib/devMode.ts`, 2026-12-27)**:
  ativa automaticamente apenas em `vite dev` (`import.meta.env.DEV`) ou via
  chave opcional `VITE_KYC_DEV_KEY` em `.env.local` (gitignored); no build
  público de produção é eliminada em compile-time (`/dev` renderiza 404
  genérico e o chip `DEV` não existe no header). Oferece Atlas Explorer dos
  32 campos e 393 blocos (`src/lib/devExplorer.ts`) em árvore por campo ou
  tabela plana, filtros por Parte/Campo/Camada/Tipo/slug, bypass local de
  cadeado (`devBypass` em `sessionStorage`) e simulação de progresso.
- **PWA / modo offline (2026-12-26/27)**: `static/manifest.webmanifest` +
  `src/service-worker.ts` (desligado em `vite dev`, rede primeiro em navegação
  HTML, cache progressivo de `/dados/t/<bloco>.json` e `/covers/*`, excluindo
  `/videos/` e requisições `Range`, mantendo 100% `adapter-static`).
- **Revisão integral e revisão profunda multi-frente (2026-12-27)**:
  registradas em `docs/plano-melhoria-integral-2026-12-27.md`,
  `docs/relatorio-melhoria-integral-2026-12-27.md`,
  `docs/plano-revisao-profunda-2026-12-27.md` e
  `docs/relatorio-revisao-profunda-2026-12-27.md`. Além de zerar boilerplate,
  placeholders e vazamentos da primeira rodada, a revisão profunda auditou os
  393 blocos e 3.930 questões em 16 shards com execução real de código/rebuilds:
  zerou 20 críticos e 124 altos (incl. 6 rebuilds quânticos vazados, novo
  rebuild JS em `nuvem-multi-regiao`, 323/323 `solutionCheckEn`, gabaritos
  monopolizados em `camada-fisica-enlace`/`containers-producao`), zerou 12
  Wikipédias 404 + 3 links Markdown não fechados + 15 `en.wikipedia` no PT +
  43 meta-notas de embed + 1 embed EN em hindi (**3.194/3.194** Wikipédia e
  **2.589/2.589** YouTube verificados HTTP 200 ao vivo), reordenou 4 campos
  (`assembly-montador`, `bancada`, `c13`, `mobile`; `instalacao-ambiente` em
  `layer: 4`), adicionou 4 novas travas permanentes em
  `tools/lint_content_quality.py`, corrigiu 22 defeitos de UI/UX/SVGs/playgrounds
  verificados em screenshots Desktop/Mobile Claro/Escuro (`use:portal` em
  `SearchPalette`/`FieldPreviewModal`, contraste dark, header mobile de 1 linha,
  base clara em diagramas transparentes dark, fachada click-to-play YouTube,
  6 SVGs + 2 playgrounds bilíngues), e atualizou as 32 fontes HyperFrames com
  18 `.woff2` locais (`0e/0w`) re-renderizando os 20 trailers com voz sincronizada.
- **`/campos` = Jornada em trilha conectada (2026-12-27, pedido do dono)**:
  spotlight horizontal do passo atual (capa do campo + 1 CTA) → 1 frase única
  explicando a abertura sequencial + bússola horizontal das 7 Partes (00–06,
  focada por padrão na Parte atual com opção de ver todas) → **trilho vertical
  conectado** (`✓` sólido → nó âmbar atual → linha tracejada nos próximos,
  `∞` em Matemática sempre aberta) preservando a tagline real de cada campo
  (sem texto repetitivo "Abre após Campo N" nos cards; ordem monotônica 0→31 e
  Parte 0→6). Campos abertos entram direto em `/campo/[id]`; paradas futuras
  abrem prévia no `FieldPreviewModal` sem quebrar o cadeado. **Livros por
  campo** seguem em `static/dados/field-books.json`, recolhidos em `/campo/[id]`.
- **`/campo/[id]` = trilha (2026-12-13)**: cabeçalho compacto (Campo N · posição,
  título, tagline, progresso e **espinha** de blocos em barrinhas), cartão único
  do **passo atual** com CTA, "N concluídos" e "N travados" recolhidos em
  `<details>`, capa e livros também recolhidos. Só o passo atual é clicável;
  campo travado visitado por URL mostra tela de cadeado (guard client-side
  após a hidratação, HTML pré-renderizado intacto).
- **Metodologia pedagógica e curadoria anti-genérico — Etapa 2 (2026-12-27,
  decisões D1–D13 aprovadas pelo dono)**: registradas em
  `docs/auditoria-pedagogica-2026-12-27.md` e
  `docs/relatorio-etapa2-2026-12-27.md`.
  - **Quiz (D1-A, D2-A):** quiz **sempre aberto** (sem portão de links externos);
    conclusão do bloco = **100% no quiz** (`PASS_SCORE = 100`). Vídeos e
    leituras seguem como aprofundamento curado opcional (`+5 XP`). Em novas
    tentativas (`attempt >= 1`), `prepareAttemptQuestions` embaralha ordem das
    questões e alternativas A–D; `quizAutoAdvance` fica OFF por padrão (toggle
    em `⚙`).
  - **Modo Foco coeso em 9 passos (D5-A, D6-A):** Abertura (com mapa `overview`
    renderizado nos 393 blocos) → Etapas 1–6 (absorvendo `timeline`/`figures` na
    Etapa 1, `video` na Etapa 3, `AiEraPanel` na Etapa 4 e `callout` na Etapa 6)
    → Prática e fechamento (`FlashcardDeck` persistido em `kyc-flashcards-v1`,
    `MathJustInTime`, `RebuildHost` persistido em `kyc-rebuilds-v1` com cola JS
    e dica após ≥ 2 erros — recolhido como lab opcional nas Partes 0–1,
    `AiTutorCard` com `explainPrompt` + prompt de Tutor IA Socrático dos 393
    `aiLab` + 3 pitfalls anti-alucinação, `PersonalNotesPanel` em `kyc-notes-v1`
    nos 393 blocos, `ResourceCards` opcional e `Projetos`) → Quiz.
  - **Revisão espaçada com FIRe (D7-A):** `review.ts` aplica crédito implícito
    (`applyImplicitReview`) sobre `requires`, prioriza questões erradas
    (`missedQids`), agenda +5d de 1ª / +2d após erro, consolida após 4 revisões
    limpas (`>= 60d`, teto 120d) e oferece lote `3 / 5 / 10` em `/revisao`.
  - **Onboarding e playgrounds (D8-A):** 4 blocos de apoio do Campo 0
    (`ON_DEMAND_BLOCK_IDS`: `ingles-tecnico`, `como-uma-ia-funciona`,
    `contrato-com-ia`, `pesquisa-eficaz`) abertos sob demanda desde o dia 1
    ("Caixa de ferramentas", sem bloquear Campo 1 após os 3 blocos essenciais) +
    2 novos playgrounds pré-código (`PunchCardLoom` em `por-que-computar` e
    `AbacusEstimator` em `numeros-e-operacoes`).
  - **Curadoria e prose anti-genérico (D11–D13):** 0 blocos 100%-Wikipédia,
    0 links comerciais (`loja.sbm.org.br`), `paralelismo-simd`/`benchmark-e-perfil`/
    `compressao-intro` corrigidos, 3 embeds PT no EN e 8 maratonas `"Full Course"`
    trocados, vazamentos PT em recursos EN zerados, 4 travas novas em
    `tools/lint_content_quality.py`, 13 blocos da rampa aprofundados (incl.
    `.git/objects` em `git-essencial` e alinhamento de `como-estudar`), 0 despejos
    de link, 0 slugs crus, 0 fechos robóticos e 59 explicações de quiz densificadas.
  - **Soft-deploy Cloudflare Pages:** `static/_headers` + modo briefing editorial
    em `FieldTrailer.svelte` quando `import.meta.env.PROD && !VITE_KYC_VIDEO_BASE`
    (zero 404 de MP4 até a Etapa 3 com trailers bilíngues no YouTube).
- **Rodada de Profundidade, Prática Real e Maestria — 5 ondas + auditoria Opus 5.5
  (2026-12-27):** registrada em `docs/plano-profundidade-maestria-2026-12-27.md`
  e `docs/relatorio-profundidade-maestria-2026-12-27.md`:
  - **Profundidade e maestria (Ondas 1A–1B):** 112 blocos aprofundados na Etapa 2
    (média **2.327 palavras PT / 2.234 EN**, mín. 1.513/1.433), **375 tabelas
    comparativas** (`type: 'table'`), **248 camadas recolhidas** *"Quer ir mais
    fundo?"* (`type: 'deepDive'`, fora do tempo padrão) e **393/393 guias
    `mastery`** (`MasteryCard.svelte`). Incorporadas todas as correções da
    auditoria independente do Claude Opus 5.5 (`storagePersist.ts` + lembrete
    sutil de backup em `⚙`, quiz anti-decoreba com gabarito recolhido ao errar,
    botão *"↺ Chutei (+2d)"* em `/revisao`, 26 explicações `"Quase!/Errou?"`
    eliminadas e travadas no linter, correções em `system-design`,
    `consenso-raft`, `assembly-riscv`, `dp-greedy` e `atencao-transformer`).
  - **Prática real na linguagem certa (Onda 2):** motor SQL 100% offline
    (`src/lib/runtimes/sqlRunner.ts`, `CREATE/INSERT/UPDATE/DELETE/JOIN/GROUP BY/
    EXPLAIN QUERY PLAN`) + **7 rebuilds SQL reais** em `c7` + **29 rebuilds
    Python reais (`pyodide`)** em `c2`/`c3`/`c13` (327 rebuilds totais).
  - **32 projetos principais guiados (Onda 3):** `src/lib/dados/guided-projects.json`
    + `FieldProjectGuide.svelte` + checklist persistido (`kyc-project-checks-v1`,
    160 marcos, 172 critérios testáveis), no último bloco e em `/campo/[id]`.
  - **Visuais (Onda 4):** +10 simuladores interativos (**51 totais**, zerando
    campos sem simulador) e +6 SVGs (**81 totais**), todos verificados por
    `kyc_svg_check.py`.
  - **Diagnóstico de lacunas (Onda 5):** rota `/diagnostico` (`src/lib/diagnostic.ts`,
    `kyc-diagnostic-v1`), 15 questões reais em 5 pilares com *"Não sei"* e pulo
    direto em Navegação livre sem alterar `%` real; integrado em `/`, `/progresso`
    e `⚙`.
- **Série documental dos 32 campos — v3 rejeitada, v4 planejada para o desktop (2026-12-28):**
  a v3 (`docs/plano-serie-documental-v3-brian-64-videos.md`, **Microsoft Neural
  `en-US-BrianMultilingualNeural`**, `data/video-scripts-v2.json`,
  `data/footage-v2.json`, `src/lib/fieldVideos.ts`) foi rejeitada pelo dono em
  2026-12-28 (roteiros parecidos com aberturas datadas, clipe de IA reciclado no
  final de 31/32 vídeos, diagrama único repetido e pronúncia fraca em PT-BR) e
  fica apenas como histórico/fallback até a substituição. A v4 (32 roteiros
  únicos, 10+ motores gráficos de Cena 3, filmagens exclusivas sem IA fora de
  `c13`/`c18` e voz **Google Gemini TTS `Alnilam`**) está planejada para
  execução integral no desktop em
  `docs/plano-serie-documental-v4-google-tts-64-videos.md` e
  `docs/handoff-desktop-v4-videos.md`, já com `tools/video_serie/lint_scripts_v4.py`
  e `tools/video_serie/gen_audio_v4.mjs` prontos (0/32 roteiros, 0/64 áudios e
  cota da API intacta). Mídia pesada segue fora do git em `~/Videos/kyc-aula/`
  (espelhada em `static/videos/campos/` só para `vite dev` e removida de
  `build/` sem `VITE_KYC_VIDEO_BASE`).
- Testes: Vitest. Tipos: `svelte-check` deve ficar em **0 erros**. Build: `vite build` estático.

## Regras de conclusão e acesso (atualizadas em 2026-12-27, D2-A / D4 / D8-A)

- `PASS_SCORE = 100` (`src/lib/progress.ts`). Conclusão = **quiz 100%** (o quiz
  está sempre aberto; vídeos e leituras externos são aprofundamento curado
  opcional com checkboxes + `+5 XP`, nunca porteira). **Sem parcial**: errou →
  revise e refaça o quiz inteiro (ordem de questões e alternativas embaralhadas
  na retry). `tries` legado é ignorado na carga (`migrateProgress`).
- **Cadeado sequencial padrão + Navegação livre opcional em `⚙` + prateleiras sob demanda:**
  `src/lib/unlock.ts` é a porta única, pura e testada (`unlock.test.ts`): por
  padrão o campo abre quando os blocos obrigatórios de `unlockAfter` fecham 100%
  e o bloco abre quando o anterior obrigatório fechou. Quem já programa pode
  ligar **"Navegação livre"** (`src/lib/freeNav.ts`, `kyc-free-nav`) no menu `⚙`
  para abrir todos os 32 campos e 393 blocos sem alterar o `%` real de domínio.
  **Exceções sob demanda desde o dia 1:** `ON_DEMAND_FIELD_IDS` (`c1` Matemática,
  17 blocos) e `ON_DEMAND_BLOCK_IDS` (Caixa de Ferramentas do Campo 0: 4 guias de
  apoio). `nextOpenBlock()` percorre primeiro os blocos obrigatórios da trilha
  principal e só cai nas prateleiras sob demanda ao fim. Partes 0–6 e Campos 0–31
  são estritamente monotônicos (`fields.test.ts` + `tools/lint_requires.py --ladder`).
- Bloco travado visitado por URL direta (com Navegação livre OFF) mostra tela de
  cadeado (guard client-side depois da hidratação — o HTML pré-renderizado
  continua sendo o verbete, por SEO/estático).
- Ordem = Partes 0 → 6, com `c1` (matemática) em paralelo desde o início.
  Nível `intro`/`core`/`avancado` é selo do campo em `LEVELS`
  (`src/lib/curriculum.ts`), não a ordem do atlas.
- Progresso = `% de tópicos concluídos`, global e por nível. Sem ranks
  (removidos: `ranks.ts`, `RankBadge`).
- Ao navegar entre tópicos, a página volta sempre para a aba Estudar (nunca cai no quiz).

## Conteúdo bilíngue (contratos rígidos)

- `data/curriculum.{pt,en}.json` é GERADO — nunca edite campos gerados à mão
  (**32 campos, 393 blocos, 3.930 questões** por idioma). Fontes + fluxo v3:
  `data/articles.*.json` (verbete), `data/quiz-v2.*.json` (quiz),
  `data/videos.*.json` (aprofundar), `data/covers.json` (capas 16:9, mesmos
  `src` pt/en, `alt/caption` por idioma), `data/v3-meta.json` (metadados v3:
  `layer`/`part`/`kind`/`rebuild`/`aiLab`/`aiEra`/livro-razão),
  `data/caixas-pretas.json` (36 promissórias quitadas) e
  `data/requires.json` (pré-requisitos).
  `tools/apply_fields_order.py` é o orquestrador (ordem de `FIELDS` +
  `tools/apply_curriculum.py` + `split_curriculum.py`; idempotente — rodar 2×
  dá `md5sum` igual). `readings`/`books` moram no esqueleto do currículo e são
  preservados pelo apply; `qid` é único no currículo inteiro e a contagem de
  recursos (`videos`/`readings`/`books`) é simétrica pt/en em todo bloco
  (travas em `src/lib/curriculum.test.ts`, Fase E).
- **Links wiki nos verbetes**: sintaxe `[Rótulo](https://…)` nos textos (`richtext.ts`, com
  escape anti-XSS e parênteses balanceados); pt → `pt.wikipedia.org`, en → `en.wikipedia.org`,
  sem artigo → busca Google. Toda URL verificada (HTTP 200/API) antes de commitar.
- **Paridade pt/en**: mesmos `topic.id`, mesmos `quiz[].id` na mesma ordem, mesmas contagens
  (o checklist de vistos usa índice). Textos traduzidos, não copiados.
  `qid` é único no currículo inteiro (3.930/3.930 pt e en) e
  `(videos.length, readings.length, books.length)` é idêntico entre idiomas em
  todo bloco — quebrar qualquer um dos dois quebra o índice de vistos.
- **Camada “IA hoje” (393/393 — 100%, 2026-12-26)**: `aiEra` em `data/v3-meta.json`
  (PT/EN, 2–4 frases específicas do bloco, sem travessão) vira painel no fim do
  verbete (`AiEraPanel`), datado por `asOf`; é leitura de 2026, **não** uma
  sétima etapa da escada. Travada em `src/lib/curriculum.test.ts` (junto com
  enunciados de quiz 100% únicos PT/EN, zero caractere de controle,
  `starterCodeEn`/`testsEn` bilíngues nos blocos localizados e zero slug PT
  cru em `buildsOn.en`), além de `tools/lint_content_quality.py` (Campo N ×
  `fields.ts`, higiene de `quiz-v2`, tautologias) e validação de `# saida:` em
  `kyc_code_exec.py`. Revisão completa + aplicação integral de P0–P3
  registrada em `docs/relatorio-revisao-atlas-2026-12-26.md` e
  `docs/revisao-conteudo-2026-12.md`.
- **Auditoria de cobertura (2026-12):** `docs/auditoria-cobertura-2026-12.md`
  (matriz OSSU/roadmap.sh/CS2023; lacunas candidatas HCI, RL, paralelismo CPU
  e requisitos; amostragem de profundidade; decisões antes da v1.0).
- **Vídeos DIFEREM por idioma**: PT = conteúdo brasileiro bem produzido (Manual do Mundo,
  Ciência Todo Dia, UNIVESP/USP, Curso em Vídeo, Bóson, Matemática Rio, Código Fonte TV,
  Live de Python, Otávio Miranda, Gabriel Pato, IA Expert, TecMundo); EN = inglês (CS50,
  MIT OCW, 3B1B, freeCodeCamp, Corey Schafer…).
  Filmagem de época (ex: ENIAC 1946) pode ser o mesmo ID pt/en.
  PT: prefira aula UNIVESP correspondente sempre que existir (diretriz permanente).
  Embeds das lições seguem o idioma (`articles.pt.json` ≠ `articles.en.json`).
- **NUNCA invente URL/ID**: todo vídeo do YouTube é verificado via oEmbed (título + autor
  conferem); imagens só do Wikimedia Commons, domínio público, com crédito + `creditUrl`.
  Use a `thumburl` devolvida pela Commons API (`iiurlwidth`), nunca chute a largura:
  `800px` passou a dar HTTP 400 em arquivos antigos (só larguras da tabela valem).
  Precedentes: um “ID famoso” de sorting estava deletado e foi trocado pelo hub
  Sound of Sorting; ENIAC + Hollerith `800px` quebraram e viraram `960px` via API.
- **Blocos são verbetes wiki** (modelo: `historia-da-computacao`): a escada didática fixa é **História primeiro → Por dentro → Na prática → Onde isto se encaixa → Armadilhas clássicas → Exemplo guiado**.
  **O texto de cada bloco tem seis etapas; `keyTerms` é o glossário em grade depois delas.**
  (+ Auto-checagem 🪞 antes do quiz). O verbete é uma construção em seis etapas; o glossário vem depois.
  A prática é concreta (`code`, `interactive` ou `explain`); o aprofundamento usa
  `videos`, `readings` e `books` com `desc` explicando por que o recurso vale o
  tempo. `timeline` tem quatro itens e `figures` traz só nome, links e texto —
  ZERO retratos. Página do bloco tem capa 16:9, ficha lateral, índice “Nesta
  página” (`src/lib/article.ts`) e cards “Aprofunde-se” (`ResourceCards.svelte`).
  `ContentBlock` inclui `keyTerms`, `links`, `svg`, `interactive` e `overview`.
- **Vídeos por tópico**: explicador moderno por idioma (PT BR / EN) + filmagem de
  época quando existir (mesmo ID pt/en, ex: ENIAC 1946 via Hagley). PT evita canais
  amadores: prefira Manual do Mundo, Ciência Todo Dia, UNIVESP, Curso em Vídeo, Bóson.
- **Quiz do bloco** (`QuizPlayer.svelte`, estilo freeCodeCamp): provas de 10 questões
  em 3 partes (`quizSection`: Fundamentos → Aplicação → Armadilhas),
  cronômetro `mm:ss` e tela de certificação com **revisão questão por questão**
  (sua resposta vs. correta + explicação). 100% segue obrigatório.
- **Barra de qualidade dos quizzes**: 4 opções únicas, distratores plausíveis da mesma
  categoria (números vizinhos, conceitos adjacentes, confusões reais), gabarito distribuído
  (teste trava 14–40% por letra), `explanation` sempre preenchida. Posição do gabarito é
  a MESMA em pt/en (shuffle com seed do `qid`, salt compartilhado; teste trava
  mesmos `quiz[].id` na mesma ordem + mesmo `correctIndex`).

## Padrões de código

- Lógica de conclusão: funções puras em `src/lib/*`, sempre com teste em `*.test.ts`.
- Componentes pequenos em `src/lib/components/` (QuizPlayer, ArticleBody, ResourceCards, ProgressBar).
- Rotas: `/` (home **explicativa** + CTA do próximo passo — o bloco 1 é
  `/bloco/por-que-computar`), `/campos` (estrada dos 32 campos com cadeado
  sequencial), `/faq`,
  `/campo/[id]`, `/bloco/[id]` (pré-renderizadas; `prerender = true` no layout).
  Blocos-âncora da Parte 0/1: `por-que-computar` (abre a Jornada) e
  `da-tecla-ao-pixel` (a tecla vira pixel em 8 estações). Rotas antigas viram
  redirects estáticos (meta refresh + `location.replace` + link,
  `adapter-static` não faz 301 de servidor): `/capitulos` → `/campos`,
  `/semestre/:id` → `/campo/:id`, `/topic/:id` → `/bloco/:id`.
  Rotas mortas removidas em 2026-09-09 (opção B do dono: só Jornada): `/curriculo`, `/area/[id]`, `/quiz/[level]`.
- Camada de campos: `src/lib/fields.ts` (32 campos Partes 0–6, 393 blocos; funções puras
  cobertas por `fields.test.ts`, trilho via `fieldOrder`/`blockNeighbors`); a porta
  sequencial em `src/lib/unlock.ts` (`unlock.test.ts`).
- Termos: produto = **Jornada** (Journey); divisão = **campo** ("Campo N — X");
  unidade = **Bloco** (Block, não Aula/Etapa/Tópico); Quiz (não Prova); quiz 3 partes =
  Fundamentos → Aplicação → Armadilhas. "Roadmap"/"fase" não aparecem na UI. PT-BR e EN via `src/lib/i18n.ts` (paridade rígida).
- Commits convencionais em PT-BR (`feat:`, `fix:` …), remote privado
  `github.com/mefelosc/know-your-cs` (desde 2026-09-07).
- Reatividade (Svelte 5): NUNCA chame no template função que lê estado escondido
  do componente (ex: `disabled={!canCheck()}` não atualiza — Verificar travava);
  use `$:` com referências diretas + lógica pura testada em `src/lib/*`.
  Vale para `title`/`aria-label`/`{@const}` e playgrounds. Bug real 2026-09-05.

## Fila de entregas (ordem sugerida)

0. **v3 fechada + Fase E (2026-12-09)**: 32 campos, 380 blocos (388 com os panoramas do Formato X), 3.880 questões,
   Partes 0–6, 36 caixas-pretas quitadas (`data/caixas-pretas.json`,
   0 planejadas). Réguas finais verdes: `tools/lint_ladder.py --strict`
   (380/380, 0 violações), `tools/lint_requires.py --ladder`,
   `tools/lint_didatica.py --strict`, `tools/lint_articles_v3.py`,
   `kyc_svg_check.py` (75/75 SVGs, 35/35 playgrounds), `kyc_dict_check.py --all`,
   `kyc_code_exec.py --all` + sonda Chromium headless. Itens 1–3 abaixo são o
   histórico que levou até aqui; o próximo da fila é a curadoria progressiva
   (1 bloco = 1 commit) e os itens 4–6.
1. **Reformulação didática dos Campos 0 e 1 (2026-09-25/26)** — premissa do dono:
   rampa bottom-up sem atalho, cada bloco um pré-requisito bem explicado, zero código
   real no início. C0 = 17 blocos pré-código (`62f6c14`); C1 = 17 blocos de matemática
   (mesma premissa). Artefatos: `bot/kyc-editor/notes/c0-*`/`c1-*` (pesquisas, briefs,
   runbook, rascunhos) e toolchain `kyc_c0_*`/`kyc_c1_*`. FAQ e testes com 290 blocos.
   Próximo da fila: C2 (Python) sob a mesma premissa.
2. **Expansão dos campos (62 → 160 → 273 blocos, 16 campos C0–C15, 2026-09-06/09)** — pedido do dono
   ("campos vazios"): +98 blocos em 16 commits (1 commit por campo, sempre verde),
   ordem de aprendizado redesenhada por campo (setup cedo, top-down em redes,
   Nand2Tetris I no C4, DDIA/6.824 no C11, OSSU/roadmap.sh como guia).
   Pacote por tópico ×2 idiomas: capa Commons (API + HTTP 200), verbete 12–13
   blocos (lede, história, timeline 4, contexto, uso, lista, keyTerms 5, code,
   callout — sem embeds nesta leva), 1 vídeo oficial + 2 leituras (wiki + oficial,
   tudo HTTP 200, dedup por idioma), 1 livro canônico (sem URL), quiz 6
   (5 multiple com rotação de gabarito gi%4 + 1 ordering) — expandido para 10 em 2026-09-06 (+3 multiple/+1 match ou +2 multiple/+1 ordering, gabarito 25/25/25/25). P1 do brief junto:
   `ingles-tecnico`, `engenharia-dados`, `hci-ux`, `consenso-raft`,
   `sockets-pratica`. Dívida de curadoria (anotada p/ depois): embeds YouTube
   por tópico, `figures` nos verbetes novos, polish EN (timeline/keyTerms que
   ficaram verbatim PT). Quiz padrão: 10 questões (era 7q).
   Humanify 2026-09-07: verbetes+quizzes com tom humano (só texto livre; headings,
   datas, termos, gabaritos, opções, código e URLs congelados, validador em
   `/tmp/opencode/humanify/validate_h.py`) + 3 gabaritos corrigidos (`so-q6`,
   `dm-q6`, `gadv-q6`).
3. **Expansão do currículo (28 → 62 tópicos, 2026-09-05/06)** — cobertura além do plano
   original; cada novo com pacote completo ×2 idiomas (capa, verbete ~18 blocos,
   embed + 1 vídeo em lista, leitura, livro, prova de 7 com ordering —
   padrão desde 2026-09-06 é 10q). Estado por área em 2026-09-06 (fila P0 do
   brief Grok 100% entregue, 1 tópico = 1 commit verde):
   - `comeco` (4), `fundamentos` (8: +`orientacao-objetos`, `tipos-memoria`),
     `matematica` (5), `dsa` (9: +`recursao`, `hash-dinamica`),
     `sistemas` (8: +`virtualizacao-containers`), `banco-dados` (4: +`indices-otimizacao`),
     `engenharia` (6: +`system-design`, `cicd-deploy`), `teoria` (5: +`criptografia-informacao`),
     `eletivas` (13: +`paradigmas`, `ml-classico`, `deep-learning`, `llms-pratica`,
     `entrevistas-tecnicas`, `etica-tecnologia`; `ia-ml` virou hub dos 3 filhos).
   Infra do brief junto: requires/buildsOn + os 16 campos de então (C0–C15) + depth/selos +
   dedup com falha no build + tone profissional (Manual fora) + fila revisar-pré-req.
   P1 entregue na expansão 62→160 (2026-09-06): `ingles-tecnico`, `engenharia-dados`,
   `hci-ux`, `consenso-raft`, `sockets-pratica` (antes: seções-degrau).
   Referência pronta: `historia-da-computacao` (18 blocos, capa, `figures`, 2 vídeos,
   6 questões pt/en (10 desde 2026-09-06).
4. Perfis locais com código simples (multiusuário no mesmo navegador, sem backend).
5. Backend (Supabase) com contas anônimas por código — SÓ quando abrir ao público.
6. Abertura do repo (templates, CoC, CI).

## Perfil do bot (kyc-editor)

- O professor-editor vive como perfil Hermes versionado NESTE repo:
  `bot/kyc-editor/` (SOUL.md, config.yaml, skills/bilingual-curriculum-content).
  Setup em outra máquina: `bot/kyc-editor/LEIA-ME.md` (3 passos). O caminho do
  repo varia por máquina — a SOUL manda usar o `terminal.cwd` da sessão.
  `.env`, chaves e `state.db` NUNCA vão para o git.

## Protocolo de execução autônoma (yolo / madrugada)

- **1 tópico = 1 commit**, mensagem PT-BR convencional. `git log` é o rastreador de
  progresso; retomar sempre do último commit verde.
- **Só commita verde**: `npm test` + `svelte-check` 0 erros + `npm run build` +
  HTTP 200 em toda mídia nova + preview renderizando. Se ficar vermelho, o commit
  descreve o que falta — nunca commita quebrado como “pronto”.
- **Nunca travar esperando o usuário**: sem ferramenta de pergunta em sessão
  autônoma; decisão pendente vira nota no log do commit e segue para o próximo item.
- Permissões yolo ficam em `.opencode/opencode.json` (allowlist do repo + `deny`
  em pergunta e `.env`). Mídia sempre hotlink (Commons/YouTube verificados) —
  **não** baixar binários para o git.

## Anti-metas (não fazer)

- Sem backend/auth por email agora; sem ranks; **cadeado sequencial é padrão**
  (com exceção das prateleiras sob demanda `c1` + Caixa de Ferramentas do Campo 0
  e da opção **Navegação livre** em `⚙`, que não altera o `%` real);
  cor só didática (âmbar no `why`, caixa O Problema e feedback de quiz — sem selo ◐ parcial desde 2026-12-25);
  sem URL não verificada; sem editar campos gerados de `curriculum.*.json` à mão
  (fontes em `articles`/`quiz-v2`/`videos`/`covers`/`v3-meta`/`requires` +
  `readings`/`books` do esqueleto; regenere com `tools/apply_fields_order.py`);
  sem 301 de servidor (static: meta refresh).

## Auditoria de mídia (2026-09-05; Fase E 2026-12-09, `/tmp/kyc-fase-e/media_audit.py`)

- Fase E varreu **380 blocos**: 5.517 URLs HTTP únicas + 2.502 vídeos YouTube
  (listados + embeds, pt/en). Resultado: **0 vídeos mortos** (oEmbed 2.502/2.502
  = 200) e **0 links mortos a substituir** — todo não-200 foi throttle 429 do
  Wikimedia (1002 URLs; rechecagem com extração de parênteses balanceados achou
  0 404 verdadeiros) ou bloqueio anti-bot com UA simples (Bell Labs 301,
  Britannica/Planalto 200 com UA de navegador). URLs `*.example` em
  `seguranca-de-ia` são payloads ilustrativos dentro de código, não links.
- Regra anti-repetição (2026-09-06, pedido do dono): ZERO retratos de gente (decisão do dono): `figures` só com nome + links +
  texto (5 homônimos errados provaram o risco: McCarthy/Brewer hóquei, juiz
  Sedgewick, boxeador Levin, Floyd-2026); imagens só de objetos/diagramas, capas
  100% únicas, bloco `image` que seja retrato repetido é removido (3ª+ ocorrência).
  Exibição: inline sempre inteira (`object-contain`, sem corte, máx 560px); **capa
  16:9 `object-cover`, max-height 280px, sem blur** (template 2026-09-10) + legenda
  12px muted; clique abre modal (`Lightbox.svelte` global no layout, Esc/fundo fecha).
  Termos-chave em grid (reintroduzidos 2026-09-10, reversão autorizada): sem flip-cards.
- `ERR 429` do Commons = rate limit transitório (amostra rechecada devolve 200).
- `people.eecs.berkeley.edu` recusa conexão DESTA rede (000 até com UA browser;
  DNS resolve) — quase certo bloqueio anti-datacenter, não link morto. Mantido;
  não trocar conteúdo bom por artefato de rede. Idem `algorithmics.lsi.upc.edu`.

## Ideias (backlog vivo — trazer sempre)

- Trilhas por objetivo (subconjuntos do mapa: "entrevista", "backend", "dados").
- PWA/offline: service worker cacheando tópicos (adapter-static permite).
- Playground por tópico pendente + `visual`/`editing` em mais quizzes.
- Fila de curadoria de verbetes (reescrita por tópico, 3 por rodada).
- `system-design` + `entrevistas-tecnicas`: ponte carreira que falta no mapa.

## Template Jornada›Campo›Bloco (2026-09-10, autorizado pelo dono)

- Hierarquia: Jornada (produto/landing) › Campo (32, Partes 0–6) › Bloco (393 unidades).
- Página do bloco (`/bloco/[id]`) = **modo leitura** (2026-12-13): barra 3px +
  **sem breadcrumb e sem abas** (o campo/bloco/trilha vive no kicker da
  abertura; o quiz é um estado, não uma aba) → o header global rola embora
  (`html.kyc-bloco .kyc-header` vira estático) e só o **trilho de etapas**
  gruda no topo, full-width, com o conteúdo centrado → abertura editorial
  (kicker Campo/Bloco/trilha, H1 serifado, promessa `why`, lede, linha de meta
  "≈ min · materiais · questões", CTA "Começar a ler") → capa-plate
  com legenda/crédito → **trilho sticky de etapas** (full-width, `top: 0`;
  o header global vira estático no modo aula; barra mostra "3/6 · título",
  dots, prev/next e menu com todas as etapas) → verbete em coluna única `max-w-[46rem]` (`ArticleBody` com
  `kyc-reader`: 1.0625rem/1.78, primeiro parágrafo de cada etapa maior, headings
  com número serifado âmbar e régua) → **Modo Foco em 9 passos** (D5-A, D6-A):
  Abertura (com mapa `overview` renderizado nos 393 blocos) → Etapas 1–6
  (absorvendo `timeline`/`figures` na Etapa 1, `video` na Etapa 3, `AiEraPanel`
  na Etapa 4 e `callout` na Etapa 6) → Prática e fechamento (`FlashcardDeck`
  persistido em `kyc-flashcards-v1`, `MathJustInTime`, `RebuildHost` persistido
  em `kyc-rebuilds-v1`, `AiTutorCard`, `PersonalNotesPanel` em `kyc-notes-v1`,
  `ResourceCards` opcional e `Projetos`) → Quiz.
  **Modo de leitura** (`src/lib/readingMode.ts`, `kyc-reading-mode`, no backup
  JSON): todo bloco abre em modo foco (`focus`), e a opção **Página inteira**
  (`continuous`) fica em Configurações ⚙.
  **Quiz sempre aberto (D1-A, D2-A):** tela do bloco com "← Voltar ao estudo",
  10 questões em 3 partes; só **100%** conclui (errou → refaz o quiz inteiro com
  ordem de questões e alternativas embaralhadas na retry). Recursos externos
  (`ResourceCards`) são aprofundamento opcional (`+5 XP`), nunca porteira.
  O próximo bloco obrigatório só abre com `isBlockDone`. Chaves legadas
  (`kyc-fundamentals-v1`, `kyc-nav-mode`, `tries`) seguem aceitas/ignoradas na
  carga por compatibilidade.
  Fim de campo → popup 1× (`celebrateOnce`).
- Metodologia: hook antes de conteúdo; narrativa com conflito/fracasso; progressive
  disclosure (H3 puláveis pelo TOC); retrieval practice (cartões + quiz do porquê);
  revisão espaçada com FIRe (`+5d` na 1ª / `+2d` após erro / crédito implícito);
  mastery gate 100% (sem parcial); todo recurso com justificativa ou não entra.
  **Projetos de campo** (`src/lib/projetos.ts`): sugestões no último bloco do
  campo em `kyc-projects-v1`, mais os **32 projetos principais guiados** em
  `src/lib/dados/guided-projects.json` (`FieldProjectGuide.svelte`, checklist em
  `kyc-project-checks-v1`).
  **Modo de leitura** em Ajustes ⚙ (`kyc-reading-mode`, `src/lib/readingMode.ts`):
  `focus` (padrão, uma etapa por vez) ou `continuous` (página inteira); vai para
  o backup. **Revisão espaçada (FIRe)** é funcional em `/revisao` (lotes de
  `3 / 5 / 10` questões vencidas, `+5d` na 1ª, `+2d` após erro ou *"↺ Chutei (+2d)"*,
  consolidação após 4 revisões limpas com teto 120d, +2 XP por acerto).
  **Diagnóstico**: `/diagnostico` (`src/lib/diagnostic.ts`, `kyc-diagnostic-v1`).
  **Certificados**: `/certificado/[campoId]` e `/certificado` (Jornada completa,
  print/save PDF). **Mídia**: `tools/audit_media.py` (oEmbed + HEAD/GET + capas
  locais; `--report` JSON). Plano de lançamento v1.0 (31/12/2026):
  `docs/plano-v1-2026-12-31.md`.
- Pendências pós-handoff (concluídas na v3): `/topic/:id` virou redirect para
  `/bloco/:id`; schema pleno
  problem/answer/concept/terms/practice/resources realizado via `v3-meta.json`
  (`layer`/`kind`/`part`/`rebuild`/`aiLab`) mantendo `ContentBlock` como storage.
  Resta a curadoria progressiva (1 bloco = 1 commit).

## Vídeos de aula (HyperFrames, 2026-12-13)

- Pipeline validado: roteiro em segmentos → voz (Zonos3-Mini/Thiago recomendado;
  VoxCPM2 e Chatterbox pt-BR alternativas; rodada 3) → `ffprobe` mede cada
  segmento → 1 cena HyperFrames por segmento (HTML/SVG/GSAP, 1920×1080/30) →
  `hyperframes check` → `hyperframes render` → `ffmpeg -crf 22` para entrega.
  Render local ~1 min para 1min55.
- Demo "Por que computar?" (1min55, 8 cenas): gancho do censo de 1890, Hollerith,
  a ideia (dado→representação→regra→resultado), as seis peças, quatro telas, IA
  como próximo token, a pilha do atlas e o fecho. Conteúdo saiu do verbete do
  bloco; imagem de 1890 em domínio público (Scientific American, Wikimedia);
  narração, trilha ambiente e SFX gerados localmente; SRT + transcript juntos.
- Fonte fora do git em `~/Videos/kyc-aula/source` (HTML + assets + `tts.py`);
  vídeo final em `~/Videos/kyc-aula/`. Binário de vídeo continua fora do repo.
- HyperFrames também aceita `<video>`/`<audio>` com overlays e trilhas — o mesmo
  contrato serve para misturar footage real com texto animado.
- **Trailers de campo (2026-12-15):** os 32 campos têm trailer próprio (~45s,
  5 cenas) no topo de `/campo/[id]` via `FieldTrailer.svelte` + catálogo gerado
  `src/lib/fieldVideos.ts` (src `/videos/campos/<id>.mp4`, legenda `.vtt`,
  duração, transcrição). Fonte HyperFrames por campo em
  `~/Videos/kyc-aula/campos/source/<id>/`; MP4/SRT/VTT em
  `~/Videos/kyc-aula/campos/out/` e cópia local em `static/videos/campos/`
  (gitignored — binário não entra no git). Voz Zonos3-Mini Thiago; narração e
  legendas em pt-BR; imagem é a capa do campo, creditada.
- Próximo lote: **1 intro por Parte (7)**, **20–30 explicadores de bloco**
  (30–60s) e narração EN; footage PD/CC verificado + `footage.json`.
- **Handoff para o desktop:** `docs/handoff-video-aulas.md` (objetivo, estado,
  comandos do Zonos3/Vulkan, contrato de áudio, footage e falso positivo do
  GitGuardian). Contexto completo em `docs/video-aulas.md` (rodada 3:
  Zonos3-Mini · Thiago × VoxCPM2 × Chatterbox pt-BR; Qwen3 descartado por
  sotaque pt-PT; pesquisa de footage e licenças; 1 trailer por campo no topo de
  `/campo/[id]`, link no primeiro bloco; explicadores só em blocos flagship).

## Gamificação, revisão e playgrounds (spec §1–4)

- Stores: `kyc-progress-v2` (vistos/quiz; `tries` legado é ignorado em `migrateProgress`),
  `kyc-gamification-v1` (XP/streak/badges), `kyc-review-v1` (revisões FIRe),
  `kyc-celebrated-v1` (campos celebrados), `kyc-free-nav`, `kyc-flashcards-v1`,
  `kyc-rebuilds-v1`, `kyc-notes-v1`, `kyc-project-checks-v1` e `kyc-diagnostic-v1`.
  `resetProgress` zera o progresso principal. Migração silenciosa sempre: prefixo F→C
  (`celebrated`, buildsOn), `topicsCompletedAt` → `blocksCompletedAt` (fallback legado),
  tipos→blocos nos dados via `tools/apply_curriculum.py`. Nomes das chaves NUNCA mudam.
- XP via `applyActivity` (`gamification.ts`, pura): visto 1× (+5), quiz 1ª vez (+50) /
  repetição (+10), selfcheck 1× (+5), revisão certa (+2), bônus diário (+10), streak-7
  (+25 na transição 6→7). Antifraude: `viewsAwarded`, `selfcheckAwarded`.
- Níveis `LEVELS_XP` (1 Calouro → 10 Turing 🏆); badges em `BADGES` + `earnedBadges`
  (derivados; todos os tópicos com badge existem desde 2026-09-05).
- Revisão espaçada FIRe (`review.ts`): concluiu → `+5d`; erro ou *"↺ Chutei (+2d)"* →
  `+2d`; crédito implícito (`applyImplicitReview`) em pré-requisitos (`requires`);
  consolida após 4 revisões limpas (`>= 60d`, teto 120d); lote `3 / 5 / 10` em `/revisao`
  priorizando `missedQids`.
- Quiz `kind`: multiple (default) | ordering (`items` = ordem correta; embaralha com
  seed do qid) | match (`pairs` com id) | visual (`image` Commons) | editing (`code`).
  Gabarito 14–40% conta multiple/visual/editing; ordering/match sem correctIndex.
- Blocos: `svg` (registry `svgRegistry.ts`, **81 SVGs**, exceção Commons aprovada),
  `interactive` (registry `playgrounds/`, `PlaygroundHost`), `overview` (mapa mental,
  renderizado nos 393 blocos). Fallback gracioso p/ id desconhecido. 1 playground = 1 commit.
- **Reconstrua (`RebuildHost.svelte`)**: **327 blocos** com `rebuild` em
  `data/v3-meta.json` (**283 `js`** via `jsRunner.ts`, **29 `pyodide`** via
  Python em WebAssembly, **7 `sql`** via `sqlRunner.ts` offline, **7 `cpu-sim`**
  via `cpuSimRunner.ts` e **1 `regex`** via `regexRunner.ts`), com suporte a
  `starterCodeEn`/`testsEn` e `solutionCheckEn` bilíngues. Contrato auditado:
  todo `starterCode` carrega sem erro de sintaxe/crash e **falha** no estado
  inicial (nada de solução vazada). **51 playgrounds interativos** registrados
  em `src/lib/components/playgrounds/playgroundRegistry.ts` (`kyc_svg_check.py`).
  `AiTutorCard.svelte` (prompt de Tutor IA Socrático + `explainPrompt` + 3 pitfalls)
  e `MathJustInTime.svelte` (matemática just-in-time) completam a prática guiada
  fora do quiz.
- QuizPlayer emite `finish {score, correct, total, errors}`; caller calcula
  attempts/firstTime via stores.
