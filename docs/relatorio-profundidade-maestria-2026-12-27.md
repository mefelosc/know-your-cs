# Relatório — Rodada de Profundidade, Prática Real e Maestria (2026-12-27)

> Execução completa das 5 ondas definidas em `docs/plano-profundidade-maestria-2026-12-27.md`, incluindo todas as correções técnicas e de usabilidade levantadas pela auditoria independente do Claude Opus 5.5.

---

## Resumo dos números (antes × depois)

| Frente | Antes desta rodada | Depois desta rodada |
|---|---|---|
| Profundidade média dos 393 blocos | Campos finais rasos (~230 palavras na Etapa 2 em `c9`, `c11`, `c14`, `mobile`, `embarcados-iot`) | **112 blocos aprofundados** na Etapa 2; média de **2.327 palavras (PT)** e **2.234 palavras (EN)** por bloco, mínimo **1.513 (PT) / 1.433 (EN)** |
| Tabelas comparativas e de decisão | 0 | **375 / 393 blocos** (PT e EN) com tabela responsiva dentro do verbete |
| Camada recolhida *"Quer ir mais fundo?"* | 0 | **248 / 393 blocos** (PT e EN), sem aumentar o tempo estimado de leitura padrão |
| Guia *"Como dominar na prática"* | 0 | **393 / 393 blocos** (PT e EN): aplicação real, treino em 3 níveis e critério verificável de domínio |
| Exercícios práticos na linguagem certa | 318 em JS, 7 CPU-sim, 1 regex, 0 SQL, 0 Python | **29 rebuilds em Python real (Pyodide)** + **7 rebuilds em SQL real offline** + **283 JS** + **7 CPU-sim** + **1 regex** (**327 rebuilds totais**) |
| Projetos principais guiados por campo | Lista de 3 ideias soltas de 2 linhas | **32 projetos completos guiados** (1 por campo, PT/EN): **160 marcos**, **172 critérios testáveis com checklist salvo**, armadilhas e extensões |
| Simuladores interativos próprios | 41 (10 campos sem nenhum) | **51 simuladores interativos** (10 novos, zerando os campos que não tinham visual próprio) |
| Diagramas SVG próprios | 75 | **81 diagramas SVG** (6 novos nos campos sem diagrama) |
| Entrada para quem já programa | Apenas começar do zero ou ligar Navegação livre no escuro | **`/diagnostico`** com 15 perguntas técnicas reais em 5 pilares, botão *"Não sei"* e mapa de lacunas com pulo direto de 1 clique |
| Proteção de dados e contra decoreba | Sem `storage.persist()`, gabarito visível de cara ao errar quiz, revisão sem filtro de chute | `navigator.storage.persist()` silencioso, lembrete sutil de backup em `⚙`, gabarito recolhido quando erra o quiz e botão *"Chutei · revisar em 2d"* na revisão espaçada |

---

## O que foi entregue em cada onda

### Onda 1A — Base de leitura, proteção contra decoreba e correções da auditoria Opus 5.5 (`41cb72e0`)
- Novos blocos editoriais nativos (`table` e `deepDive`) em `ArticleBody.svelte` e quadro `MasteryCard.svelte` ("Como dominar na prática") em `src/routes/bloco/[id]/+page.svelte`.
- Correções de confiabilidade levantadas pelo Claude Opus 5.5:
  - `src/lib/storagePersist.ts`: pede persistência silenciosa ao navegador (mitiga perda de dados após 7 dias no Safari/iOS) e mostra um ponto discreto no menu `⚙` quando o aluno tem ≥ 5 blocos concluídos e está há ≥ 7 dias sem exportar backup.
  - Removida chamada duplicada de `markBlockDone()` ao concluir um bloco.
  - `QuizPlayer.svelte`: ao errar o quiz do bloco, as alternativas certas não acendem em verde na hora e, na revisão do erro, a resposta correta fica atrás de um botão opcional *"Ver resposta correta (só para conferência)"*, evitando decoreba mecânica.
  - `review.ts` + `/revisao`: ao acertar uma revisão espaçada, o aluno pode marcar *"✓ Firme"* ou *"↺ Chutei (+2d)"* para agendar revisão curta quando acertou sem certeza.
  - Correções factuais e de explicação apontadas pelo Opus 5.5: eliminadas as 26 explicações de quiz começando com *"Quase!/Errou?"* (13 PT + 13 EN, agora travadas no linter), corrigidas datas de Paxos (2001) e Raft (2014) e `verifyCommand` em `system-design`, adicionada regra da Figura 8 e código real de eleição em `consenso-raft`, corrigida contradição `ra` vs. pilha x86 e mnemônicos reais (`LW/SW/JAL`) em `assembly-riscv`, adicionada nota de pseudopolinomialidade em `dp-greedy` e corrigida equivariância à permutação em `atencao-transformer`.

### Onda 1B — Aprofundamento em escala nos 393 blocos (`156e20d0`)
- Aprofundados **112 blocos** que tinham explicação curta na Etapa 2 — cobrindo integralmente os campos mais rasos (`c9` Engenharia, `c11` Distribuídos, `c3` Algoritmos, `c14` Web, `mobile`, `embarcados-iot`, `c10` Teoria e `computacao-quantica`) e mais 23 blocos pontuais.
- Adicionadas **375 tabelas comparativas/de decisão**, **248 caixas recolhidas *"Quer ir mais fundo?"*** e **393 guias de maestria** bilíngues (PT-BR e EN-US), todos preservando URLs verificadas e termos do glossário.

### Onda 2 — Prática real na linguagem certa (`4b933df2`)
- **Motor SQL 100% offline (`src/lib/runtimes/sqlRunner.ts`):** roda no navegador sem baixar banco pesado nem depender de servidor, suportando `CREATE TABLE`, `CREATE [UNIQUE] INDEX`, `INSERT`, `UPDATE`, `DELETE`, `BEGIN/COMMIT/ROLLBACK`, `SELECT [DISTINCT]`, `INNER/LEFT JOIN`, `WHERE`, `GROUP BY`, `HAVING`, funções de agregação (`COUNT/SUM/AVG/MIN/MAX/ROUND`), `ORDER BY`, `LIMIT` e `EXPLAIN QUERY PLAN` (`SCAN` vs. `SEARCH USING INDEX`).
- **7 exercícios SQL reais** migrados/criados no Campo 19 (`c7` Bancos de dados): `modelagem`, `normalizacao`, `sql-basico`, `sql-avancado`, `indices-otimizacao`, `transacoes-acid` e `consultas-em-sql`. Todos validados em PT e EN contra o motor real.
- **29 exercícios em Python real (`pyodide`)** migrados/criados em `c2` (14/14 blocos de Python), `c3` (9 blocos de algoritmos, incluindo novo exercício em `dp-greedy`) e `c13` (6 blocos de IA/ML). Todos executados em Python 3 real para comprovar que o código inicial falha e a solução de referência passa 100%.
- `RebuildHost.svelte` ganhou aviso transparente sobre o primeiro carregamento do Python (~12 MB com opção de rodar localmente via `python3`) e cola rápida de SQL offline.

### Onda 3 — 32 projetos principais guiados (`b29816f8`)
- Criado `src/lib/dados/guided-projects.json` com **32 projetos completos bilíngues** (um fechando cada campo): objetivo, tempo estimado, ferramentas, 5 marcos na ordem certa, 5 a 6 testes objetivos que provam que o projeto funciona de verdade, 3 armadilhas comuns e 2 extensões de portfólio.
- Checklist de testes salvo localmente (`src/lib/projectChecks.ts`, chave `kyc-project-checks-v1`, incluída no backup JSON e no reset).
- Componente `FieldProjectGuide.svelte` exibido no último bloco de cada campo e também acessível recolhido na página `/campo/[id]`, mantendo as ideias rápidas logo abaixo.

### Onda 4 — 10 novos simuladores interativos e 6 diagramas SVG (`6bc16ca2`)
- **10 novos simuladores bilíngues** cobrindo todos os campos que tinham zero simulador:
  1. `AssemblyStackLab` (`registradores-pilha-chamadas` — pilha de chamadas e registradores)
  2. `StackMachineCalc` (`calculadora-maquina-de-pilha` — máquina de pilha passo a passo)
  3. `UnixPipeLab` (`terminal-e-shell` — encadeamento de pipes Unix)
  4. `HttpCacheLab` (`api-rest` — `Cache-Control`, `ETag` e `304 Not Modified`)
  5. `LoadBalancerLab` (`containers-producao` — Round-Robin, Least-Conn e failover)
  6. `EmbeddedDutyLab` (`energia-e-consumo` — ciclo ativo/sleep e autonomia de bateria)
  7. `OfflineSyncLab` (`offline-e-sincronizacao` — fila offline, reconexão e conflito)
  8. `QubitGateLab` (`portas-quanticas` — portas X, H, Z, CNOT e estado de Bell)
  9. `CapacityPlannerLab` (`system-design` — estimativa de QPS, banda, RAM e réplicas)
  10. `OhmPowerLab` (`eletricidade-e-circuito` — Lei de Ohm, potência e queda em resistor)
- **6 novos diagramas SVG bilíngues:** `EmbeddedDutyCycle`, `MobileLifecycleSync`, `QuantumBellCircuit`, `CompilerAssemblerStages`, `ObservabilityThreePillars` e `EventBusPubSub`.

### Onda 5 — Diagnóstico rápido de lacunas e verificação final
- Nova rota estática **`/diagnostico`** (`src/lib/diagnostic.ts` + `src/routes/diagnostico/+page.svelte`): 15 perguntas técnicas reais distribuídas pelos 5 grandes pilares da Ciência da Computação, com botão *"Não sei / prefiro não chutar"*, resultado persistido em `kyc-diagnostic-v1` (incluído em backup e reset) e recomendação ordenada de campos com 1 clique para abrir em Navegação livre — sem falsificar o `%` real de domínio.
- Integrado de forma limpa na Home (`/`), em `/progresso` (tela inicial e aba *Lacunas e trilhas*) e no menu `⚙`.

---

## Verificação final executada

- `npm run check` (`svelte-check`): **0 erros, 0 avisos**.
- `npm test -- --run` (Vitest): **42/42 arquivos, 421/421 testes passando** (incluindo `sqlRunner`, `diagnostic`, `storagePersist`, `projectChecks`, `projetos` e paridade PT/EN).
- `python3 tools/lint_content_quality.py`: **0 erros**.
- `python3 tools/lint_ladder.py --strict`: **0 violações**.
- `python3 tools/lint_requires.py --ladder`: **OK**.
- `python3 tools/lint_didatica.py --strict`: **OK**.
- `python3 tools/lint_articles_v3.py`: **`v3=393 dívida=0 falhas=0`**.
- `python3 bot/kyc-editor/tools/kyc_svg_check.py`: **81/81 SVGs e 51/51 playgrounds registrados, acessíveis e em uso**.
- Idempotência 2× de `tools/apply_fields_order.py`: **`PASS`** (MD5 idêntico em `data/curriculum.{pt,en}.json`).
- `npm run build`: build estático completo em `build/` sem erros, gerando `build/diagnostico.html`.
- Conferência visual no navegador real (Desktop claro, Desktop escuro e Mobile 390×844, 0 erros de console): `/`, `/diagnostico` (abertura + relatório de lacunas), `/bloco/system-design` (tabela + *Quer ir mais fundo?* + *Como dominar na prática*), `/bloco/sql-basico` (motor SQL offline rodando ao vivo) e `/campo/c6` (projeto guiado no mobile).
