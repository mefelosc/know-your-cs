# Plano — Caminho Essencial, Margem Viva, Costura Bottom-Up e Prática Verificável (2026-12-29)

> **Status:** Concluído em 2026-12-30 (Fases 0–3 completas nos 32 campos e 393 blocos; inclui lembrete discreto do livro-base ao concluir um campo, sem trava técnica de software) — aguardando revisão/commit do dono. Ver [`docs/relatorio-caminho-essencial-margem-viva-costura-2026-12-30.md`](./relatorio-caminho-essencial-margem-viva-costura-2026-12-30.md).
> **Princípio editorial:** **Abundância na estante, escassez na mesa.** Na tela do aluno existe **uma opção principal (o Essencial)** e **uma única segunda opção (“Aprofundar mais”)**, com fio condutor explícito de como cada campo alimenta o próximo.
> **Base:** respostas do grill e reflexões de 2026-12-29 + análise do PDF (`~/Downloads/blank.pdf`) + pesquisa de inspirações (`docs/pesquisa-inspiracoes-projetos-2026-12-29.md`).
> **Regra:** nada é commitado sem pedido expresso; todas as mudanças de conteúdo passam por fontes + `apply_fields_order.py` + linters + `check` + `test` + `build`.

---

## 1. Decisões fechadas (consolidadas v2)

| # | Frente / decisão | Posição fechada |
|---|---|---|
| 1 | Aposta central | **Reduzir sobrecarga e paralisia de escolha**: mesa de estudo limpa, acervo completo intacto a um clique. |
| 2 | O que entra | **P1** (Essencial como padrão + gaveta única “Aprofundar mais” + livros-base por campo + espelho aberto opcional), **P2** (Margem Viva em 32 blocos flagship), **P3** (prática verificável nos 66 blocos sem rebuild), **P4** (7 recursos do PDF só em lacunas reais) e **P5** (costura bottom-up explícita entre campos e blocos). |
| 3 | Modo Essencial (mudança v1 → v2) | Passa a ser o **padrão (`default = 'essential'`)**, persistido em `kyc-path-mode` (`'essential' | 'full'`), incluído em `BACKUP_KEYS` e `STRING_BACKUP_KEYS` (`src/lib/backup.ts`). Alternável para “Modo completo” em `⚙` (ou link discreto dentro da gaveta), sem poluir a primeira dobra. |
| 4 | UX do bloco (`/bloco/[id]`) | Mesa limpa com o essencial visível direto (verbete Etapas 1–6 + 1 vídeo curado já embutido na Etapa 3 + 1 prática essencial + 1 leitura online de 1 página + espelho aberto opcional + quiz 100%) e **um único botão/gaveta secundário “Aprofundar mais (+N textos e recursos)”**, recolhido por padrão, reunindo `deepDive`, demais vídeos/leituras, referência ao livro do campo, flashcards, `MasteryCard`, `MathJustInTime`, notas, Tutor completo, projeto guiado e `BlackBoxLedger`. Nada é removido do acervo. |
| 5 | Livros por campo (`/campo/[id]`) | **Nunca por bloco** (a leitura do bloco é sempre um recurso web de 1 página). Cada campo tem **1 livro-base** — ou **2–3 em campos largos** (ex.: `c1`, `c6`, `c9`, `c11`, `c13`, `c16`) — mapeado por capítulos aos blocos e destacado em `/campo/[id]`. Os demais livros de `static/dados/field-books.json` (hoje 337 entradas, 4–23 por campo sem hierarquia) ficam recolhidos em **“Outros livros para aprofundar (+N)”**. Acompanhamento pessoal opcional (“Em leitura / Lido”) em `localStorage`, **sem cadeado técnico de software** que impeça abrir o próximo campo (preservando Regra 8 / D2-A: quiz 100% continua sendo a única porteira técnica — *nota de confirmação aberta com o dono*). |
| 6 | Margem Viva (P2) | **32 blocos flagship (1 por campo)**: manter os 3 atuais + selecionar 29. Taxonomia `leak` / `trap` / `why` / `intuition` / `skip`, exibida por um **ícone visível de “Dica à margem”** junto à etapa relacionada (*“Dica editorial — não substitui o aprofundamento”*). **Não substitui nem funde o `deepDive`.** |
| 7 | Avaliação (quiz + espelho aberto) | Quiz de 10 questões (**100%**) segue como **único portão obrigatório**. Evoluir a auto-checagem existente (`explainPrompt` + `AiTutorCard`) para **espelho aberto opcional** (sem nota, sem XP, sem travar nada): *“Explique sem consultar…”* + botão **“Ver resposta-modelo”** (3–4 frases + 3 critérios de autoavaliação) ou levar ao Tutor IA Socrático. Piloto primeiro nos 6 campos do piloto antes de escalar. |
| 8 | Costura bottom-up entre campos (P5 — novo) | Conectar explicitamente de onde cada campo/bloco vem e onde ele se aplica nos campos seguintes, trazendo à superfície o que já existe (`data/requires.json`: 65 pares cruzados entre campos; `data/caixas-pretas.json`: 36 promissórias, 19 entre campos; `unlockAfter` em `src/lib/fields.ts`) + novo sidecar editorial `data/field-bridges.json` (32 campos × PT/EN). |
| 9 | Trechos exatos de vídeo | **“Deixa como está”** — sem exigir timestamps/recortes em massa neste ciclo; mantém capítulos de livro onde já existem. |
| 10 | Recursos do PDF (P4) | Avaliar os 7 candidatos (UBL, SadServers, Exercism, SQLZoo, Project Euler, Kaggle, Microsoft Generative AI for Beginners) e incluir **somente em blocos/campos com lacuna real**, sem página/catálogo novo. |
| 11 | Prática verificável (P3) | Auditar os **66 blocos sem `rebuild`** e criar novos `rebuild`s executáveis onde o tema justificar; blocos históricos, filosóficos ou de carreira ficam justificadamente sem rebuild. |
| 12 | Regras invioláveis | Know Your CS / KYCS mantido (subtítulo “Atlas da Computação”); SvelteKit estático + PWA, `localStorage`, sem backend/login/ads/ranks, paridade PT/EN rígida, quiz 100% como único portão técnico, nada commitado sem pedido. |
| 13 | Extras da Etapa 3 | **Fora deste ciclo** (ver Seção 11 — Backlog). |
| 14 | Ritmo | Plano → **piloto em 6 campos** (cadeia bottom-up real) → checkpoint para aprovação do dono → rollout → QA final. |

---

## 2. Escopo

### Entra
1. **P1 — Mesa limpa (Essencial por padrão), gaveta única “Aprofundar mais”, livros-base por campo e espelho aberto opcional.**
2. **P2 — Margem Viva ampliada:** 32 blocos flagship (1 por campo), taxonomia ampliada e ícone visível de “Dica à margem”, separada do `deepDive`.
3. **P5 — Costura bottom-up explícita:** trazer à superfície conexões de entrada, aplicação futura, promissórias (`caixas-pretas.json`) e handoff de conclusão entre campos e blocos.
4. **P3 — Prática verificável:** triagem dos 66 blocos sem `rebuild` + novos rebuilds/testes onde o mecanismo justificar.
5. **P4 — Avaliação pontual:** os 7 recursos candidatos do PDF, adicionados só onde houver lacuna real.

### Fica fora (explicitamente)
- Renomear o projeto ou a marca (KYCS permanece).
- Trava técnica de software obrigando compra/leitura de livro externo para abrir o próximo campo (salvo ordem expressa do dono em contrário).
- Tornar pergunta aberta obrigatória, dar nota/XP a ela ou criar uma segunda porteira além do quiz 100%.
- Exportar plano/prompt de tutor com progresso, metadados de acesso/checagem, “Minha Estante”, biblioteca de Clássicos, provas universitárias, conceito do dia, mapa exportável, plano por ritmo.
- Curadoria em massa de timestamps/trechos exatos de vídeo.
- Página/catálogo novo de cursos ou recursos.
- Alterar quiz 100%, FIRe, XP/streak, cadeado sequencial, modo de leitura (`focus`/`continuous`), Quiz Option D, backend/contas/ads.
- Abrir o repositório ou commitar.

---

## 3. P1 — Mesa Limpa, Gaveta “Aprofundar mais”, Livros-Base por Campo e Espelho Aberto

### 3.1 Princípio e preferência (`kyc-path-mode`)
O padrão de quem chega ao atlas passa a ser a **mesa limpa**: ver o essencial de imediato, sem escolher entre 2–4 vídeos, 2–4 leituras, `deepDive`, flashcards, notas, tutor e livros ao mesmo tempo.
- Nova preferência: `kyc-path-mode` (`'essential' | 'full'`), **`default = 'essential'`**.
- Módulo puro `src/lib/pathMode.ts` (seguindo exatamente o padrão de `src/lib/readingMode.ts`), com `parsePathMode`, testes em `pathMode.test.ts` e registro em `BACKUP_KEYS` e `STRING_BACKUP_KEYS` em `src/lib/backup.ts` (mais teste de round-trip em `backup.test.ts`).
- Troca para `'full'` (“Modo completo”) fica em `⚙` e num link discreto no rodapé da gaveta “Aprofundar mais” — **sem** colocar dois modos concorrendo na primeira dobra.
- Ortogonal ao `readingMode` (`focus` | `continuous`): ambos funcionam nos dois modos de caminho.

### 3.2 Anatomia da tela do bloco (`/bloco/[id]`)

Estado factual do acervo (verificado em `data/curriculum.pt.json`):
- **393/393** blocos já têm vídeo inline embutido na Etapa 3 (0 blocos sem vídeo inline);
- **393/393** blocos têm 2–4 leituras (média 2,25) e 2–4 vídeos em `ResourceCards` (média 2,35);
- **248/393** blocos têm bloco `deepDive` inline.

**No modo Essencial (padrão):**
1. **Abertura** — mapa `overview`, promessa (`why`) + linha compacta de costura bottom-up (ver P5, Seção 5.3).
2. **Etapas 1–6 do verbete** — texto completo com **1 vídeo curado** já embutido na Etapa 3 (deduplicado por URL contra `ResourceCards`) e ícone de **Dica à margem** nos 32 blocos flagship (P2).
   - `deepDive` **não** aparece competindo com o texto principal: `ArticleBody.svelte` recebe uma prop `pathMode` (`'essential' | 'full'`). Em `'essential'`, os blocos `deepDive` são coletados e renderizados dentro da gaveta única **“Aprofundar mais”** (preservando a etapa de origem no rótulo e **mantendo separação total da Margem Viva**). Em `'full'`, continuam inline como hoje.
3. **1 prática essencial** — escolhida por prioridade pura em `src/lib/minimumPath.ts`:
   `rebuild` (quando não for lab JS opcional das Partes 0–1) → `interactive` → projeto/experimento do bloco → `explainPrompt`.
4. **1 leitura online recomendada** — recurso web de uma página (artigo, tutorial ou doc — nunca livro), vindo de `readingUrl` em `data/minimum-path.json`. `ResourceCards.svelte` exibe somente essa leitura principal na mesa (em modo `'essential'`), sem duplicar o vídeo da Etapa 3.
5. **Espelho aberto opcional** — evolução enxuta de `AiTutorCard.svelte` usando o `explainPrompt` existente:
   - Prompt curto *“Explique sem consultar…”* (sem nota, sem XP, sem bloquear nada);
   - Botão **“Ver resposta-modelo”** (3–4 frases + 3 critérios objetivos de autoavaliação: citei o mecanismo? dei exemplo? apontei o limite?), ou botão para levar o rascunho ao Tutor IA Socrático;
   - Dados opcionais de `modelAnswer` em `data/minimum-path.json` (PT/EN), piloto primeiro nos 6 campos antes de escalar para os demais blocos.
6. **CTA único do Quiz 100%** — inalterado (única porteira técnica). FIRe segue em `/revisao`.
7. **Botão/gaveta única “Aprofundar mais (+N textos e recursos)”** — um único `<details>` visualmente secundário (nunca no mesmo peso de “Continuar” ou “Fazer quiz”), contendo tudo que não disputou atenção na mesa:
   - textos `deepDive` (“Quer ir mais fundo?”) do bloco, preservando título/etapa/código;
   - demais vídeos e leituras (`ResourceCards` com o restante, sem repetir o vídeo da Etapa 3 nem a leitura principal);
   - referência ao livro-base do campo e capítulos ligados a este bloco (link para `/campo/[id]`);
   - `MasteryCard` (“Como dominar na prática”), `FlashcardDeck`, `MathJustInTime`, anotações pessoais (`PersonalNotesPanel`), checklist anti-alucinação completo do `AiTutorCard`, projeto guiado do campo (`FieldProjectGuide`) e detalhe de `BlackBoxLedger` (promissórias abertas/quitadas).
   - **Unificação de linguagem:** dentro do modo Essencial não existe um segundo botão “Quer ir mais fundo?” solto no meio do verbete; o aluno vê **um único “Aprofundar mais (+N)”** e sabe que nada foi omitido.

**No modo Completo (`'full'`):**
- Preserva a visualização atual com `deepDive` inline, `ResourceCards` completo e cartões/painéis expandidos na seção de prática.

### 3.3 Livros-base por campo (`/campo/[id]`)
Estado factual de `static/dados/field-books.json`: **337 entradas** distribuídas nos 32 campos (**4 a 23 livros por campo**, sem hierarquia entre livro-base e complemento).

Novo modelo editorial:
- **Bloco:** nunca exige livro; a leitura recomendada no bloco é sempre uma página web.
- **Campo — Livros-base em destaque:** em `/campo/[id]`, cartão limpo **“Livro-base deste campo”** (1 livro na maioria dos campos; **2–3 em campos largos** como `c1`, `c6`, `c9`, `c11`, `c13`, `c16`), mostrando autor, por que ele é a espinha dorsal, quais capítulos mapeiam para quais blocos (respeitando `unlock.ts`) e acompanhamento pessoal opcional (“Em leitura / Lido”, salvo em `localStorage`, sem backend).
- **Outros livros para aprofundar (+N):** os demais livros de `field-books.json` ficam recolhidos logo abaixo em `<details>` — nada é apagado.
- **Nota de regra (confirmar com o dono antes da Fase 1):** o livro-base é tratado como **leitura essencial recomendada e destacada**, mas **não** vira trava técnica de software que bloqueie o próximo campo (para manter a regra de que o quiz 100% é a única porteira técnica e não forçar compra/acesso a livro externo). Se o dono quiser, pode-se exibir um lembrete discreto ao fechar o campo (*“Antes de seguir, vale conferir o livro-base do campo”*).
- **Par essencial complementar (`data/field-essentials.json`):** além do(s) livro(s)-base, traz 1 curso/aula online principal já verificado do próprio campo e horas estimadas derivadas de `tempos.json` (leitura + quiz; prática e revisão à parte).

### 3.4 Contratos de dados e arquivos previstos
- `data/minimum-path.json` (novo): por bloco × idioma: `readingUrl` principal (obrigatório), `videoUrl` opcional de override (fallback caso algum bloco futuro fique sem vídeo inline), `modelAnswer` opcional (`{ summary, criteria: [string, string, string] }` para o espelho aberto). Validação: todo URL existe no próprio bloco.
- `data/field-essentials.json` (novo): por campo (32 × PT/EN): `coreBooks` (1–3 entradas referenciando títulos exatos de `static/dados/field-books.json` + nota de papel), `courseTitle`, `courseUrl`, `hoursLabel`.
- `src/lib/pathMode.ts` (novo) + `src/lib/pathMode.test.ts`: store `kyc-path-mode`, default `'essential'`, `parsePathMode`.
- `src/lib/backup.ts` + `src/lib/backup.test.ts`: incluir `'kyc-path-mode'` em `BACKUP_KEYS` e `STRING_BACKUP_KEYS` (e eventual chave de marcação pessoal de livro-base se aprovada na Fase 0).
- `src/lib/minimumPath.ts` (novo) + `src/lib/minimumPath.test.ts`: resolução do modo essencial, deduplicação vídeo inline × `ResourceCards`, prioridade de prática, contagem real `(+N)` da gaveta “Aprofundar mais” e validação de referências.
- `src/lib/components/ArticleBody.svelte`: prop `pathMode` para omitir `deepDive` inline em `'essential'` (enviando-o para a gaveta única) e preservar inline em `'full'`.
- `src/lib/components/ResourceCards.svelte`: modo para exibir somente a leitura principal na mesa ou somente os demais itens (sem duplicar o vídeo embutido na Etapa 3).
- `src/lib/components/AiTutorCard.svelte`: bloco recolhível **“Ver resposta-modelo”** opcional com 3 critérios de autoavaliação, mantendo `explainPrompt` e Tutor IA Socrático.
- `src/routes/bloco/[id]/+page.svelte`: anatomia Essencial vs. Completo, gaveta única **“Aprofundar mais (+N)”**, remoção de textos concorrentes.
- `src/routes/campo/[id]/+page.svelte`: cartão **“Livro-base deste campo”** + `<details>` **“Outros livros para aprofundar (+N)”** + horas/aula essencial.
- `src/lib/i18n.ts`: novas chaves PT/EN (paridade validada em `i18n.test.ts`).

---

## 4. P2 — Margem Viva ampliada (32 blocos flagship, 1 por campo)

### 4.1 Estado atual (referência)
- Piloto em **3 blocos**: `da-tecla-ao-pixel`, `ordenacao-algoritmos`, `so-processos` (`src/lib/marginalia.ts`).
- Tipos atuais: `skip` (“O que adiar”), `intuition` (“Intuição oculta”), `trap` (“Onde o caldo entorna”).
- Renderizada em `<details id="margem-viva">` no fechamento; estado `kyc-marginalia-v1`.

### 4.2 Mudanças
- **Cobertura:** 32 blocos flagship (1 por campo) = manter os 3 atuais + selecionar 29 (preferir bloco de abertura/tronco de cada campo; lista fechada na Fase 0). PT + EN.
- **Taxonomia:** adicionar os tipos do PDF mantendo os atuais:
  `leak` = “Onde a abstração vaza”, `trap` = “Armadilha clássica”, `why` = “Por que ainda importa hoje”, `intuition` = “Atalho mental / intuição”, `skip` = “O que adiar” (legado dos 3 blocos).
- **Formato:** 3 notas por bloco (2–4 linhas cada, `title` e `body` específicos — proibido texto genérico), `stepIndex` em `0..6`, `brutalTruth` mantido. `formalPillar`/`experiment` (mandato duplo) ficam obrigatórios apenas nos 3 blocos originais e opcionais nos 29 novos para não inflar conteúdo artificial.
- **UI — dica visível e separada do `deepDive`:**
  - **Ícone visível de “Dica à margem”** (ex.: `§`/`💡`) junto à etapa relacionada (no trilho e/ou cabeçalho da etapa), com `aria-label`/tooltip: *“Dica editorial — não substitui o aprofundamento”*.
  - Ao clicar: abre/foca a nota correspondente (inline no mobile, sem coluna lateral apertada; sincronizada com `stepIndex`).
  - O `deepDive` (“Quer ir mais fundo?”, movido para a gaveta no modo Essencial) **não é alterado, fundido nem substituído** pela Margem Viva; teste garante que os dois coexistem de forma independente.
- **Dados:** extrair o conteúdo para `data/marginalia.json`, carregado por `src/lib/marginalia.ts`; validação de tipos, `stepIndex` e paridade PT/EN em `marginalia.test.ts`. Chave `kyc-marginalia-v1` **não muda**.

---

## 5. P5 — Costura Bottom-Up: Como cada campo se aplica no outro

### 5.1 Diagnóstico factual do repositório
O atlas **já tem** boa parte do grafo construído nos dados — ele apenas está escondido da tela de estudo:
- `FIELDS` (`src/lib/fields.ts`) já é um DAG real de 32 campos via `unlockAfter` (ex.: `c-e-unix` → `bancada` → `c2` → `c3` → `c5` → `c6`/`c7`/`embarcados-iot` → `c11` → `c16`);
- `data/requires.json` já traz `buildsOn` nos 393 blocos e **65 pares de dependência cruzada entre campos diferentes**;
- `data/caixas-pretas.json` já registra **36 promissórias** (coisas usadas antes e abertas depois), sendo **19 atravessando campos diferentes**;
- **Onde o elo some hoje:** em `/bloco/[id]`, tudo isso fica enterrado em um `<details>` no rodapé da prática (*“Contexto do bloco: base, próximo e dívidas”*); em `/campo/[id]`, não aparece nenhuma faixa de conexão; e ao concluir um campo (`showFieldDone`), o modal exibe texto genérico (`phase_done_d`).

### 5.2 Novo sidecar `data/field-bridges.json` e módulo puro `src/lib/fieldBridges.ts`
Arquivo `data/field-bridges.json` (32 campos × PT/EN):
- `fromPrev`: 1–2 frases concretas nomeando **exatamente o que o aluno traz** dos campos em `unlockAfter` (proibido texto vago como “você vai usar a base anterior”).
- `appliesTo`: 2–3 conexões verificáveis `{ fieldId, how }`, explicando **onde o mecanismo deste campo vira peça em campos futuros** (ex.: em `c-e-unix` → `c5`: ponteiros, `fork`/`pipe` e memória manual viram processos, syscalls e paginação; `c3`: structs e alocação explícita viram árvores, heaps e grafos; `c12`: overflow e UB viram vulnerabilidades de memória).
- `handoffToNext`: 1–2 frases para o momento de conclusão do campo, ligando o que acabou de ser fechado ao próximo campo destravado.

Módulo `src/lib/fieldBridges.ts` (+ `fieldBridges.test.ts`):
- Cruza `data/field-bridges.json` + `FIELDS` (`unlockAfter` e dependentes diretos) + `data/caixas-pretas.json` (promissórias abertas ou quitadas neste campo) + `data/requires.json` (blocos externos que usam/alimentam este campo).
- **Travas de integridade (testadas):** 32/32 campos PT+EN; todo `fieldId` citado existe em `FIELDS`; direção bottom-up coerente (só aponta para campos posteriores na trilha ou `c1` paralelo, sem ciclo nem link para campo inexistente).

### 5.3 Onde aparece na UI (limpo, sem poluir a mesa)
1. **`/campo/[id]` — faixa compacta “Fio condutor do campo”** (logo abaixo do cabeçalho/espinha, antes do passo atual):
   - Duas linhas enxutas: `← O que você traz` (`fromPrev`) e `→ Onde você vai aplicar` (chips curtos com `how`, respeitando `unlock.ts`: campos futuros ainda travados aparecem como mapa sem quebrar o cadeado).
   - Selo discreto de **caixas-pretas** abertas/quitadas neste campo quando houver.
2. **`/bloco/[id]` — 1 linha discreta na abertura (sob `why`):**
   - `← Vem de [bloco/campo] · → Prepara para [bloco/campo]`, derivada de `requires.json` (`buildsOn` / dependentes) e `fieldOrder`.
   - Badge mínimo quando o bloco abre ou quita uma caixa-preta (detalhe completo do `BlackBoxLedger` continua na gaveta “Aprofundar mais”).
3. **Conclusão de campo (`showFieldDone` em `/bloco/[id]` + banner de conclusão em `/campo/[id]`):**
   - Substitui o texto genérico (`phase_done_d`) por `handoffToNext`, deixando claro por que o próximo campo é a continuação natural do que acabou de ser dominado.
4. **Prévia em `/campos` (`FieldPreviewModal`, leve/bônus):**
   - 1 linha compacta `"Base: X · Alimenta: Y"` derivada de `FIELDS` e `fieldBridges.ts`, sem aumentar a altura do modal.

---

## 6. P3 — Prática verificável nos 66 blocos sem `rebuild`

### 6.1 Triagem obrigatória
Auditar os **66 blocos sem `rebuild`** (17 campos: `aprender-a-aprender` 5, `contar-e-calcular` 3, `logica-e-informacao` 6, `c1` 4, `mapa-do-predio` 9, `programa-armazenado` 2, `controle-versao` 1, `c3` 1, `c8` 9, `c6` 2, `c7` 1, `c12` 5, `c9` 6, `c14` 1, `c11` 2, `c13` 2, `c15` 7) e classificá-los:
- **Candidato a rebuild**: há mecanismo, experimento, cálculo ou simulação verificável próprio do tema.
- **Não candidato**: bloco histórico, filosófico, de carreira/ética/portfólio ou de leitura pura — registrar justificativa explícita (não forçar código artificial).

### 6.2 Execução
- Para os candidatos, adicionar `rebuild` em `data/v3-meta.json` usando os motores existentes (`jsRunner`, `pyodide`, `sqlRunner`, `cpuSimRunner`, `regexRunner`), respeitando o contrato auditado:
  - `starterCode`/`starterCodeEn` carrega sem crash e **falha** no estado inicial (nada de solução vazada);
  - testes PT/EN (`tests`/`testsEn`), `solutionCheckEn` quando aplicável;
  - dificuldade coerente com o bloco; zero dependência externa.
- Após cada lote: validar execução/sintaxe, `lint_*`, `npm run check`, `npm test -- --run`, `npm run build`.
- Meta: 66/66 auditados com decisão registrada (rebuild novo ou justificativa “não se aplica”).

---

## 7. P4 — Recursos candidatos do PDF

Candidatos: **UBL** (Universidade Brasileira Livre), **SadServers**, **Exercism**, **SQLZoo**, **Project Euler**, **Kaggle**, **Microsoft Generative AI for Beginners**.

Procedimento:
1. Verificar cada recurso (URL viva, conteúdo, idioma, licença/grátis — HTTP 200/oEmbed; zero URL inventada).
2. Mapear lacunas reais nos blocos/campos atuais (SQL, Linux/infra, fluência em linguagem, matemática/programação, dados/IA, referência PT-BR).
3. Incluir **apenas** como `readings`/`videos` existentes (via fontes + `apply_fields_order.py`) onde houver ganho claro — no máximo 1 recurso por bloco, mantendo contagem e ordem PT/EN.
4. Sem página/catálogo novo. Registrar no relatório: cada candidato → incluído em quais blocos ou “não incluído” + motivo.

---

## 8. Fases de execução

### Campos do piloto (cadeia bottom-up real em todas as Partes)
**6 campos:** `aprender-a-aprender` (P0), `logica-digital` (P1), `c-e-unix` (P2), `c5` (P4), `c11` (P5) e `c13` (P6).
Cobrem toda a escada do atlas, campos estreitos (1 livro-base) e largos (2–3 livros-base), promissórias reais e conexões diretas (`c-e-unix` → `c5` → `c11`, `c13`).

### Fase 0 — Contratos, triagem e validadores (sem UI grande ainda)
- Fechar schemas e testes puros de `minimum-path.json`, `field-essentials.json`, `field-bridges.json` e `marginalia.json`.
- Fechar a lista dos **32 blocos flagship** de Margem Viva (3 atuais + 29 novos) e a classificação dos **livros-base** dos 32 campos (1–3 cada a partir de `field-books.json`).
- Fazer a triagem inicial dos 66 blocos sem rebuild e a checagem de URL/escopo dos 7 recursos do PDF.
- Rascunhar validações/lints integrados a `tools/lint_content_quality.py` e testes Vitest.

### Fase 1 — Piloto nos 6 campos (**CHECKPOINT: parar para aprovação do dono**)
- **P1:** implementar `pathMode` (`default = 'essential'`, backup JSON), `minimumPath.ts`, mesa limpa + gaveta única “Aprofundar mais (+N)” em `/bloco/[id]`, `ArticleBody` com `pathMode`, `ResourceCards` filtrado/deduplicado, `modelAnswer` opcional em `AiTutorCard` (espelho aberto), e cartão “Livro-base deste campo” em `/campo/[id]` para os 6 campos do piloto.
- **P2:** extrair `data/marginalia.json`, nova taxonomia, ícone visível de dica (separado do `deepDive`); migrar os 3 blocos atuais + adicionar os flagship restantes do piloto.
- **P5:** `fieldBridges.ts` + `data/field-bridges.json` para os 6 campos + faixa “Fio condutor do campo” em `/campo/[id]` + linha de conexão na abertura de `/bloco/[id]` + `handoffToNext` na conclusão de campo.
- **P3:** implementar 2–3 rebuilds exemplares dentro do piloto.
- **P4:** incluir 1–2 adições verificadas no piloto se houver lacuna real.
- Validação: linters + `check` + `test` + `build` + screenshots desktop/mobile (claro/escuro) nos modos Essencial e Completo → **parar e mostrar ao dono**.

### Fase 2 — Rollout editorial (após OK do dono)
- **2A — P1:** preencher `minimum-path.json` (393/393 blocos PT/EN, incluindo leitura principal e `modelAnswer` nos blocos priorizados/todos conforme validação do piloto) e `field-essentials.json` (32/32 campos PT/EN, com livros-base).
- **2B — P2:** completar os 32/32 blocos flagship de Margem Viva (PT/EN, revisão anti-genérico).
- **2C — P5:** preencher `field-bridges.json` para os 32/32 campos PT/EN + revisar `FieldPreviewModal`.
- **2D — P3:** implementar rebuilds nos candidatos restantes dos 66 blocos, em lotes pequenos com harness de starter/testes.
- **2E — P4:** aplicar adições aprovadas nas lacunas reais com verificação HTTP 200.
- Ao final de cada lote: `apply_fields_order.py` (idempotência) + linters.

### Fase 3 — QA final e entrega
- Reauditar mídia (`python3 tools/audit_media.py`) — 0 mortos.
- Linters de conteúdo + `npm run check` (0 erros) + `npm test -- --run` (todos) + `npm run build`.
- QA visual em `2560×1330`, `1920×960`, `1366×680` e `390×844` (claro/escuro): modo Essencial (padrão) × Completo, gaveta “Aprofundar mais”, ícone de dica × `deepDive` intacto, faixa “Fio condutor do campo”, conclusão de campo e livro-base em `/campo/[id]`.
- Relatório final em `docs/relatorio-...`; **nenhum commit** sem pedido expresso.

---

## 9. Critérios de aceite (Definition of Done)

- [ ] **P1 (mesa limpa):** `kyc-path-mode` tem default `'essential'`, persiste no `localStorage` e no backup JSON, alterna para `'full'` em `⚙`/gaveta e funciona em `focus` e `continuous` sem alterar quiz 100%, FIRe, XP ou cadeado.
- [ ] **P1 (gaveta única):** no modo Essencial, `/bloco/[id]` exibe apenas verbete + 1 vídeo (Etapa 3) + 1 prática + 1 leitura online + espelho aberto opcional + quiz, e reúne `deepDive`, demais recursos e painéis dentro de **um único** “Aprofundar mais (+N)”. Nada é removido do currículo.
- [ ] **P1 (livros-base):** `field-essentials.json` cobre 32/32 campos PT/EN com 1 livro-base (2–3 nos campos largos), capítulos mapeados aos blocos, demais livros recolhidos em “Outros livros para aprofundar (+N)” e zero trava técnica obrigando livro externo.
- [ ] **P1 (espelho aberto):** `AiTutorCard` oferece resposta-modelo opcional + 3 critérios sem nota, sem XP e sem bloquear quiz; quiz 100% segue única porteira técnica.
- [ ] **P1 (`minimum-path.json`):** 393/393 blocos PT/EN com `readingUrl` principal e vídeo resolvido sem duplicação; todas as URLs existem no bloco.
- [ ] **P2:** Margem Viva em 32/32 campos (1 flagship cada), tipos `leak`/`trap`/`why`/`intuition`/`skip`, 3 notas PT/EN por bloco; ícone de dica visível e acessível; `deepDive` separado e intacto; `kyc-marginalia-v1` preservado.
- [ ] **P5:** `field-bridges.json` cobre 32/32 campos PT/EN com `fromPrev`, `appliesTo` (2–3 conexões verificáveis) e `handoffToNext`; testes travam direção bottom-up e referências válidas; faixa visível em `/campo/[id]`, linha de conexão na abertura de `/bloco/[id]` e handoff real na conclusão de campo (`showFieldDone` e banner).
- [ ] **P3:** 66/66 blocos sem rebuild auditados; novos rebuilds falham no starter e passam nos testes; não candidatos justificados.
- [ ] **P4:** 7/7 candidatos avaliados com decisão registrada; adições só em lacunas reais, PT/EN em paridade e HTTP 200.
- [ ] Pipeline verde (linters + `check` + `test` + `build` + `audit_media` 0 mortos) + QA visual aprovado em desktop/mobile claro/escuro.
- [ ] Nenhum commit sem pedido; relatório final gerado.

---

## 10. Riscos e mitigação

| Risco | Mitigação |
|---|---|
| `default = 'essential'` esconder algo útil demais | Nada sai do app: contagem explícita no botão `Aprofundar mais (+N)` + opção “Modo completo” persistida em `⚙`; validação visual no piloto dos 6 campos. |
| Dois “aprofundar” concorrendo na mesma tela | No modo Essencial, `ArticleBody` redireciona `deepDive` para dentro da gaveta única; um único rótulo de expansão no bloco. |
| `field-bridges.json` virar texto vago/genérico | Regra editorial exigindo citar o mecanismo/bloco concreto; validação no piloto comparando com `requires.json` e `caixas-pretas.json`. |
| Link de campo futuro em `appliesTo` quebrar o cadeado | Toda renderização de link respeita `unlock.ts` (mostra chip informativo travado quando ainda não abriu). |
| Margem Viva gerar “IA slop” ou se misturar ao `deepDive` | Notas de 2–4 linhas, taxonomia fixa, 32 blocos apenas, teste garante coexistência independente com `deepDive`. |
| Novos rebuilds quebrarem contrato de starter | Rodar harness (starter falha, solução passa), `lint_content_quality` e testes por lote pequeno. |
| Escopo inflar para catálogo/estante | Itens extras mantidos explicitamente fora (Seção 11); P4 restrito a lacunas reais. |

---

## 11. Backlog explicitamente deixado para depois
Ideias da pesquisa de inspirações (`docs/pesquisa-inspiracoes-projetos-2026-12-29.md`):
- exportar plano/prompt de tutor com progresso;
- metadados de acesso/checagem/tempo nos recursos;
- “Minha Estante” filtrável;
- biblioteca de Clássicos (papers/posts/talks);
- provas universitárias adaptadas;
- conceito do dia;
- mapa visual compartilhável;
- plano por ritmo (semanal/semestral);
- renomear marca (revisitar só antes de abrir o repo).
