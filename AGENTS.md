# AGENTS.md — know-your-cs

> Memória do projeto. Leia este arquivo antes de qualquer tarefa.
> Repo local e privado. PT-BR é o idioma padrão (código, commits e conteúdo).

## Visão

Atlas da computação no espírito OSSU
([cs.ossu.dev](https://cs.ossu.dev/)): o usuário conhece a área inteira na
ordem certa — do alicerce (história, hardware, bits) aos sistemas
distribuídos — em 3 níveis — **Intro** (o alicerce), **Core**
(obrigatório) e **Avançado** (eletivas por interesse). Ordem bottom-up, sem
atalho: a sequência é sugestão forte, não prisão.

## Stack e arquitetura

- SvelteKit + Svelte 5 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`), `adapter-static`.
- **Sem backend**: progresso só em `localStorage` (`kyc-progress-v2`, `kyc-lang`, `kyc-theme`).
- Tema claro/escuro via classe (`.dark` + `@custom-variant` em `src/app.css`), com script
  anti-flash em `src/app.html`. Visual minimalista monocromático; verde/vermelho SÓ no
  feedback de quiz (acerto/erro).
- Testes: Vitest. Tipos: `svelte-check` deve ficar em **0 erros**. Build: `vite build` estático.

## Regras de conclusão (sem cadeado — não reintroduzir sem pedir)

- `PASS_SCORE = 100` (`src/lib/progress.ts`). Conclusão plena = quiz 100% **E** todos os
  recursos marcados como vistos. **Desbloqueio parcial (template 2026-09-10)**:
  3+ tentativas (`PARTIAL_ATTEMPTS`) com 80%+ (`PARTIAL_SCORE`) + tudo visto =
  concluído marcado como **parcial** (◐; `isBlockPartial`, `passed_partial`);
  destrava o próximo, sem o carimbo de "dominado". Tentativas viajam em
  `kyc-progress-v2` como prop `tries` (runtime; formalizar em `types.ts` pós-handoff).
- **Cadeado em dependências (Fase 0B, 2026-12-07)**: campo abre com 100% dos campos
  listados em `unlockAfter` (`isFieldOpen`; C1 corre em paralelo desde o início, C2
  depende de C0; cada campo do núcleo depende do anterior — C3→C2, C4→C3, C4b→C4,
  C5→C4b, C6→C5, C7→C6, C8→C7, C10→C8, C9→C10, C11→C9, C12→C11; as eletivas C14,
  C16, C13, C18, C17 e C15 abrem todas juntas ao fechar C12) e bloco
  abre com 100% do anterior do campo (`isBlockOpen`, tudo em `src/lib/fields.ts` com
  tela de bloqueio e volta). Dentro do bloco, ritual sem bloqueio
  (quiz libera após marcar vistos; parcial conta como concluído para a porta).
- **Reorganização macro bottom-up (Fase 1, 2026-12-07)**: a ordem dos campos virou
  a escada CS de verdade — Teoria (C10) antes de Engenharia (C11), Web como eletiva
  (C14, depois de Segurança), Cloud/Infra em campo próprio (C16, saiu de Distribuídos)
  e GPU/CUDA em campo próprio (C18, saiu de IA). Movimentos: toolchain/ELF
  (`linker-loader-elf`, `build-make-cmake`, `debug-gdb-valgrind`, `perfilamento-otimizacao`)
  de Linguagens para Arquitetura; `garbage-collection` de SO para Linguagens;
  `automatos` de Linguagens para Teoria. `requires` corrigido junto (6 arestas absurdas
  da auditoria + P4/P7: `linker-loader-elf`←assembly-riscv/syscall-abi,
  `interpretadores-ast`/`compiladores`←sintaxe-gramaticas, `docker-compose`←virtualizacao-containers).
- Ordem sugerida (nunca bloqueio): Intro → Core → Avançado; matemática pode
  correr em paralelo. Níveis em `LEVELS` (`src/lib/curriculum.ts`).
- Progresso = `% de tópicos concluídos`, global e por nível. Sem ranks
  (removidos: `ranks.ts`, `RankBadge`).
- Quiz abre após marcar os recursos como vistos (ritual de estudo, não cadeado).
- Ao navegar entre tópicos, a página volta sempre para a aba Estudar (nunca cai no quiz).

## Conteúdo bilíngue (contratos rígidos)

- `data/curriculum.{pt,en}.json` é GERADO — nunca edite à mão (20 campos
  estáveis: c0, c1, c2, c3, c4, c4b, c5, c6, c7, c8, c10, c9, c11, c12,
  c14, c16, c13, c18, c17, c15). Fontes + script:
  `data/articles.*.json`, `data/quiz-v2.*.json`, `data/videos.*.json`,
  `data/covers.json` (capas 16:9, mesmos `src` pt/en, `alt/caption` por idioma),
  `tools/apply_curriculum.py` (idempotente; re-execução não muda nada).
- **Links wiki nos verbetes**: sintaxe `[Rótulo](https://…)` nos textos (`richtext.ts`, com
  escape anti-XSS e parênteses balanceados); pt → `pt.wikipedia.org`, en → `en.wikipedia.org`,
  sem artigo → busca Google. Toda URL verificada (HTTP 200/API) antes de commitar.
- **Paridade pt/en**: mesmos `topic.id`, mesmos `quiz[].id` na mesma ordem, mesmas contagens
  (o checklist de vistos usa índice). Textos traduzidos, não copiados.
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
- Rotas: `/` (home + chamada da Jornada — o card “breve história” leva ao bloco 1,
  `/bloco/historia-da-computacao`), `/campos` (holofote dos 20 campos com cadeado),
  `/campo/[id]`, `/bloco/[id]` (pré-renderizadas; `prerender = true` no layout).
  Rotas antigas viram redirects estáticos (meta refresh + `location.replace` + link,
  `adapter-static` não faz 301 de servidor): `/capitulos` → `/campos`,
  `/semestre/:id` → `/campo/:id`, `/topic/:id` → `/bloco/:id` (este último pós-handoff).
  Rotas mortas removidas em 2026-09-09 (opção B do dono: só Jornada): `/curriculo`, `/area/[id]`, `/quiz/[level]`.
- Camada de campos: `src/lib/fields.ts` (20 campos C0–C18 + C4b, 253 blocos; funções puras
  cobertas por `fields.test.ts`, trilho via `fieldOrder`/`blockNeighbors`); palavra rotativa em
  `Typewriter.svelte` (respeita `prefers-reduced-motion`).
- Termos: produto = **Jornada** (Journey); divisão = **campo** ("Campo N — X", C0–C18 + C4b);
  unidade = **Bloco** (Block, não Aula/Etapa/Tópico); Quiz (não Prova); quiz 3 partes =
  Fundamentos → Aplicação → Armadilhas. "Roadmap"/"fase" não aparecem na UI. PT-BR e EN via `src/lib/i18n.ts` (paridade rígida).
- Commits convencionais em PT-BR (`feat:`, `fix:` …), remote privado
  `github.com/mefelosc/know-your-cs` (desde 2026-09-07).
- Reatividade (Svelte 5): NUNCA chame no template função que lê estado escondido
  do componente (ex: `disabled={!canCheck()}` não atualiza — Verificar travava);
  use `$:` com referências diretas + lógica pura testada em `src/lib/*`.
  Vale para `title`/`aria-label`/`{@const}` e playgrounds. Bug real 2026-09-05.

## Fila de entregas (ordem sugerida)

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

- Sem backend/auth por email agora; sem ranks; sem diagnóstico; cadeado SÓ em
  dependências explícitas (`unlockAfter` + bloco anterior, regra 2026-12-07; parcial destrava);
  cor só didática (âmbar no `why`, caixa O Problema e selo ◐ Parcial) + feedback de quiz;
  sem URL não verificada; sem editar `curriculum.*.json` à mão; sem 301 de servidor (static: meta refresh).

## Auditoria de mídia (2026-09-05, script `/tmp/opencode/media_audit.py`)

- 62 covers + 218 imgs/embeds + 190 retratos + ~180 vídeos YT + 434 questões: tudo vivo (auditoria 2026-09-05 cobria os 47; P0 2026-09-06 manteve HTTP 200 em tudo novo).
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

- Hierarquia: Jornada (produto/landing) › Campo (20, C0–C18 + C4b) › Bloco (253 unidades).
- Página do bloco (`/bloco/[id]`): barra 3px fixa + breadcrumb `know-your-cs / {campo} /
  bloco N/M` + capa 16:9 + H1 + `why` 1.25rem âmbar + chips (✓ concluída · quiz % ·
  vistos N/M · ✦/◐) + abas [Estudar | Quiz] + coluna ~75ch (tipografia 1.05rem/1.7)
  + sidebar sticky (Ficha do Bloco: Campo, Bloco N/M, Recursos, Questões; Nesta página
  com scrollspy) + Aprofundar em cards (thumbnail, título, fonte, why, toggle visto,
  grid 2 col) + Auto-checagem 🪞 (3 botões, +5 XP, 1 clique) + CTA único [Fazer o Quiz →]
  + Anterior/Próximo (próximo trancado: opacity + 🔒, sem link). "Como ler" só no 1º
  bloco; demais viram `?` na manchete. Fim de campo → popup 1× (`celebrateOnce`).
- Metodologia: hook antes de conteúdo; narrativa com conflito/fracasso; progressive
  disclosure (H3 puláveis pelo TOC); retrieval practice (🪞 + quiz do porquê);
  spaced repetition (+3d); mastery gate 100% com parcial 80%/3 tries; todo recurso
  com justificativa ou não entra.
- Pendências pós-handoff (outra sessão commitar os 15 arquivos primeiro):
  `/topic/:id` → stub redirect; formalizar `tries` em `types.ts`; schema pleno
  problem/answer/concept/terms/practice/resources por bloco via curadoria progressiva
  (1 bloco = 1 commit), mantendo `ContentBlock` como storage.

## Gamificação, revisão e playgrounds (spec §1–4)

- Stores: `kyc-progress-v2` (vistos/quiz/tentativas `tries`), `kyc-gamification-v1`
  (XP/streak/badges), `kyc-review-v1` (revisões), `kyc-celebrated-v1` (campos celebrados).
  `resetProgress` zera os três primeiros. Migração silenciosa sempre: prefixo F→C
  (`celebrated`, buildsOn), `topicsCompletedAt` → `blocksCompletedAt` (fallback legado),
  tipos→blocos nos dados via `tools/apply_curriculum.py`. Nomes das chaves NUNCA mudam.
- XP via `applyActivity` (`gamification.ts`, pura): visto 1× (+5), quiz 1ª vez (+50) /
  repetição (+10), selfcheck 1× (+5), revisão certa (+2), bônus diário (+10), streak-7
  (+25 na transição 6→7). Antifraude: `viewsAwarded`, `selfcheckAwarded`.
- Níveis `LEVELS_XP` (1 Calouro → 10 Turing 🏆); badges em `BADGES` + `earnedBadges`
  (derivados; todos os tópicos com badge existem desde 2026-09-05).
- Revisão espaçada (`review.ts`): concluiu → +3d; ok dobra, erro volta a 3;
  `pickReviewQuestions` determinístico por dia (máx 3, tópicos distintos).
- Quiz `kind`: multiple (default) | ordering (`items` = ordem correta; embaralha com
  seed do qid) | match (`pairs` com id) | visual (`image` Commons) | editing (`code`).
  Gabarito 14–40% conta multiple/visual/editing; ordering/match sem correctIndex.
- Blocos: `svg` (registry `svgRegistry.ts`, exceção Commons aprovada), `interactive`
  (registry `playgrounds/`, `PlaygroundHost`), `overview` (mapa mental, P2).
  Fallback gracioso p/ id desconhecido. 1 playground = 1 commit.
- QuizPlayer emite `finish {score, correct, total, errors}`; caller calcula
  attempts/firstTime via stores.
