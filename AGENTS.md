# AGENTS.md — know-your-cs

> Memória do projeto. Leia este arquivo antes de qualquer tarefa.
> Repo local e privado. PT-BR é o idioma padrão (código, commits e conteúdo).

## Visão

Currículo de Ciência da Computação no espírito OSSU
([cs.ossu.dev](https://cs.ossu.dev/)): o usuário sai da dúvida sobre a própria
capacidade e “compila” conhecimento do básico (história, hardware, bits) aos
sistemas distribuídos, em 3 níveis — **Intro** (experimente), **Core**
(obrigatório) e **Avançado** (eletivas por interesse). Sem cadeado: ordem é
sugestão, não prisão.

## Stack e arquitetura

- SvelteKit + Svelte 5 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`), `adapter-static`.
- **Sem backend**: progresso só em `localStorage` (`kyc-progress-v2`, `kyc-lang`, `kyc-theme`).
- Tema claro/escuro via classe (`.dark` + `@custom-variant` em `src/app.css`), com script
  anti-flash em `src/app.html`. Visual minimalista monocromático; verde/vermelho SÓ no
  feedback de quiz (acerto/erro).
- Testes: Vitest. Tipos: `svelte-check` deve ficar em **0 erros**. Build: `vite build` estático.

## Regras de conclusão (sem cadeado — não reintroduzir sem pedir)

- `PASS_SCORE = 100` (`src/lib/progress.ts`). Quiz exige 100%, sem exceção.
- Tópico concluído = quiz 100% **E** todos os recursos marcados como vistos.
- **Cadeado em sequência (decisão 2026-09-06)**: fase N abre com 100% da anterior
  (`isSemesterOpen`) e aula abre com 100% da anterior da fase (`isTopicOpen`, tudo em
  `src/lib/semesters.ts` com tela de bloqueio e volta). Dentro da aula, ritual sem bloqueio.
- Ordem sugerida (nunca bloqueio): Intro → Core → Avançado; matemática pode
  correr em paralelo. Níveis em `LEVELS` (`src/lib/curriculum.ts`).
- Progresso = `% de tópicos concluídos`, global e por nível. Sem ranks
  (removidos: `ranks.ts`, `RankBadge`).
- Quiz abre após marcar os recursos como vistos (ritual de estudo, não cadeado).
- Ao navegar entre tópicos, a página volta sempre para a aba Estudar (nunca cai no quiz).

## Conteúdo bilíngue (contratos rígidos)

- `data/curriculum.{pt,en}.json` é GERADO — nunca edite à mão. Fontes + script:
  `data/articles.*.json`, `data/quiz-v2.*.json`, `data/videos.*.json`,
  `data/covers.json` (capas 21:9, mesmos `src` pt/en, `alt/caption` por idioma),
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
- **Lições são verbetes wiki** (modelo: `historia-da-computacao`): estrutura fixa
  `lede → História → timeline → Contexto (onde se encaixa) → Uso (para que serve)
  → lista de exemplos → keyTerms (Conceitos-chave) → video → callout de estudo`.
  Blocos (`ContentBlock` em `src/lib/types.ts`): `lede, heading, paragraph, list,
  image, video, callout, code` + `timeline {items: {year,title,text}[]}` +
  `keyTerms {items: {term,definition}[]}` +
  `figures {items: {name,years?,role,text,src?,alt?,credit?,creditUrl?}[]}` (atores:
  pessoas + empresas, retratos verificados no Commons). Página do tópico tem capa
  (`topic.cover`, 21:9, só Commons verificado) + ficha lateral +
  índice “Nesta página” (`src/lib/article.ts`: `slugify`, `extractToc`) e seção
  “Aprofunde-se” em cards grandes por tipo (`ResourceCards.svelte`).
- **Vídeos por tópico**: explicador moderno por idioma (PT BR / EN) + filmagem de
  época quando existir (mesmo ID pt/en, ex: ENIAC 1946 via Hagley). PT evita canais
  amadores: prefira Manual do Mundo, Ciência Todo Dia, UNIVESP, Curso em Vídeo, Bóson.
- **Prova da etapa** (`QuizPlayer.svelte`, estilo freeCodeCamp): provas de 10 questões
  em 3 partes (`quizSection`: Conceitos → Aplicação → Pegadinhas),
  cronômetro `mm:ss` e tela de certificação com **revisão questão por questão**
  (sua resposta vs. correta + explicação). 100% segue obrigatório.
- **Barra de qualidade dos quizzes**: 4 opções únicas, distratores plausíveis da mesma
  categoria (números vizinhos, conceitos adjacentes, confusões reais), gabarito distribuído
  (teste trava 14–40% por letra), `explanation` sempre preenchida. Posição do gabarito é
  a MESMA em pt/en (shuffle com seed do `qid`, salt compartilhado; teste trava
  mesmos `quiz[].id` na mesma ordem + mesmo `correctIndex`). Termos de
  `keyTerms` com 2+ letras (`P` sozinho quebra o teste).

## Padrões de código

- Lógica de conclusão: funções puras em `src/lib/*`, sempre com teste em `*.test.ts`.
- Componentes pequenos em `src/lib/components/` (QuizPlayer, ArticleBody, ResourceCards, ProgressBar).
- Rotas: `/` (home + chamada do Roadmap — o card “breve história” leva à aula 1, `/topic/historia-da-computacao`), `/capitulos` (índice das 16 fases com cadeado),
  `/curriculo` (mapa completo, legado navegável), `/area/[id]`,
  `/topic/[id]`, `/quiz/[level]` (pré-renderizadas; `prerender = true` no layout).
- Camada de fases Grok: `src/lib/semesters.ts` (16 fases F0–F15, 160 tópicos,
  10/fase, funções puras + `semesters.test.ts`, trilho via `phaseOrder`/
  `phaseNeighbors`); palavra rotativa em
  `Typewriter.svelte` (respeita `prefers-reduced-motion`).
- Termos: **Roadmap**; trilho chamado de **fase** ("Fase N — X", F0–F15 Grok);
  Tópico (não Etapa), Quiz (não Prova), Seções/Dicas. PT-BR e EN via `src/lib/i18n.ts`.
- Commits convencionais em PT-BR (`feat:`, `fix:` …), remote privado
  `github.com/mefelosc/know-your-cs` (desde 2026-09-07).
- Reatividade (Svelte 5): NUNCA chame no template função que lê estado escondido
  do componente (ex: `disabled={!canCheck()}` não atualiza — Verificar travava);
  use `$:` com referências diretas + lógica pura testada em `src/lib/*`.
  Vale para `title`/`aria-label`/`{@const}` e playgrounds. Bug real 2026-09-05.

## Roadmap (ordem sugerida)

1. **Expansão das fases (62 → 160 tópicos, 10/fase, 2026-09-06)** — pedido do dono
   ("fases vazias"): +98 tópicos em 16 commits de fase (1 fase = 1 commit verde),
   ordem de aprendizado redesenhada por fase (setup cedo, top-down em redes,
   Nand2Tetris I na F4, DDIA/6.824 na F11, OSSU/roadmap.sh como guia).
   Pacote por tópico ×2 idiomas: capa Commons (API + HTTP 200), verbete 12–13
   blocos (lede, história, timeline 4, contexto, uso, lista, keyTerms 5, code,
   callout — sem embeds nesta leva), 1 vídeo oficial + 2 leituras (wiki + oficial,
   tudo HTTP 200, dedup por idioma), 1 livro canônico (sem URL), quiz 6
   (5 multiple com rotação de gabarito gi%4 + 1 ordering) — expandido para 10 em 2026-09-06 (+3 multiple/+1 match ou +2 multiple/+1 ordering, gabarito 25/25/25/25). P1 do brief junto:
   `ingles-tecnico`, `engenharia-dados`, `hci-ux`, `consenso-raft`,
   `sockets-pratica`. Dívida de curadoria (anotada p/ depois): embeds YouTube
   por tópico, `figures` nos verbetes novos, polish EN (timeline/keyTerms que
   ficaram verbatim PT). Quiz padrão: 10 questões (era 7q pós-Fase B).
   Humanify 2026-09-07: verbetes+quizzes com tom humano (só texto livre; headings,
   datas, termos, gabaritos, opções, código e URLs congelados, validador em
   `/tmp/opencode/humanify/validate_h.py`) + 3 gabaritos corrigidos (`so-q6`,
   `dm-q6`, `gadv-q6`).
2. **Expansão do currículo (28 → 62 tópicos, 2026-09-05/06)** — cobertura além do plano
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
   Infra do brief junto: requires/buildsOn + 16 fases F0–F15 + depth/selos +
   dedup com falha no build + tone profissional (Manual fora) + fila revisar-pré-req.
   P1 entregue na expansão 62→160 (2026-09-06): `ingles-tecnico`, `engenharia-dados`,
   `hci-ux`, `consenso-raft`, `sockets-pratica` (antes: seções-degrau).
   Referência pronta: `historia-da-computacao` (18 blocos, capa, `figures`, 2 vídeos,
   6 questões pt/en (10 desde 2026-09-06).
3. Perfis locais com código simples (multiusuário no mesmo navegador, sem backend).
4. Backend (Supabase) com contas anônimas por código — SÓ quando abrir ao público.
5. Abertura do repo (templates, CoC, CI).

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

- Sem backend/auth por email agora; sem ranks; sem diagnóstico; cadeado SÓ em sequência
  (capítulo e aula, regra 2026-09-06); sem cor fora do feedback de quiz; sem URL não verificada; sem editar `curriculum.*.json` à mão.

## Auditoria de mídia (2026-09-05, script `/tmp/opencode/media_audit.py`)

- 62 covers + 218 imgs/embeds + 190 retratos + ~180 vídeos YT + 434 questões: tudo vivo (auditoria 2026-09-05 cobria os 47; P0 2026-09-06 manteve HTTP 200 em tudo novo).
- Regra anti-repetição (2026-09-06, pedido do dono): ZERO retratos de gente (decisão do dono): `figures` só com nome + links +
  texto (5 homônimos errados provaram o risco: McCarthy/Brewer hóquei, juiz
  Sedgewick, boxeador Levin, Floyd-2026); imagens só de objetos/diagramas, capas
  100% únicas, bloco `image` que seja retrato repetido é removido (3ª+ ocorrência).
  Exibição: imagem sempre inteira (`object-contain`, sem corte), tamanho contido
  (capa 21:9 com blur de fundo, inline máx 560px) e clique abre modal
  (`Lightbox.svelte` global no layout, Esc/fundo fecha). `keyTerms` tem modo
  teste (esconder respostas + contador) — recordação ativa em vez de glossário.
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

## Gamificação, revisão e playgrounds (spec §1–4)

- Stores: `kyc-progress-v2` (vistos/quiz), `kyc-gamification-v1` (XP/streak/badges),
  `kyc-review-v1` (revisões). `resetProgress` zera os três. Migração tolerante sempre.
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
