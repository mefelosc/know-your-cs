# Plano Consolidado — Rodada de Profundidade, Prática Real e Maestria (2026-12-27)

> Decisões aprovadas pelo dono + achados técnicos validados da revisão independente do Claude Opus 5.5 (Antigravity).
> Ordem geral: completar todas as 5 ondas abaixo **antes** da publicação final no Cloudflare Pages e dos 32 vídeos bilíngues (Etapa 3).

## Padrão editorial escolhido

- **Ritmo padrão por bloco:** *Direto e completo (15 a 25 min)* — gancho histórico objetivo, mecanismo explicado por dentro com conta/rastreio passo a passo, tabela comparativa ou de decisão onde ajuda, código/prática real, quadro curto **"Como dominar na prática"** e seção extra recolhida **"Quer ir mais fundo?"** nos blocos principais.

## Onda 1 — Base de interface, correções críticas do Opus 5.5 e aprofundamento dos campos rasos

### 1A — Estrutura no código e confiabilidade
1. **Novos blocos didáticos (schema aditivo, PT + EN):**
   - `table` em `ContentBlock` (`headers`, `rows`, `title?`, `caption?`) renderizado com rolagem responsiva e `richtext` inline em `ArticleBody.svelte`.
   - `deepDive` em `ContentBlock` (`title`, `summary?`, `paragraphs`, `code?`) renderizado como `<details>` recolhido **"Quer ir mais fundo?"** nos blocos principais.
   - `mastery` em `data/v3-meta.json` (`inProduction`, `drills` em 3 níveis, `masteryCheck`, PT/EN), renderizado em `MasteryCard.svelte` ("Como dominar este tema na prática") no fechamento do bloco e no passo de Prática do Modo Foco.
2. **Achados críticos da auditoria Opus 5.5 incorporados:**
   - **Proteção contra perda de `localStorage` no Safari/iOS:** chamada silenciosa a `navigator.storage.persist()` em `src/lib/storagePersist.ts` + lembrete discreto de backup JSON após 7+ dias (quando ≥ 5 blocos concluídos) + cobertura total de novas chaves em `BACKUP_KEYS` (`src/lib/backup.ts`).
   - **Remover chamada dupla de `markBlockDone`** em `src/routes/bloco/[id]/+page.svelte`.
   - **Quiz anti-decoreba na revisão após erro (`QuizPlayer.svelte`):** quando o aluno não fecha 100%, nas questões erradas a revisão mostra a resposta marcada, a explicação do mecanismo e um botão opcional *"Revelar resposta correta"* em vez de entregar a letra pronta logo antes de refazer o mesmo quiz.
   - **Revisão espaçada resistente a chute (`/revisao` + `review.ts`):** quando o aluno acerta uma questão única na revisão, escolhe entre *"Sabia com segurança"* (avança o intervalo normal) e *"Acertei na dúvida"* (agenda retorno curto em +2 dias em vez de dobrar o intervalo).
   - **Correção imediata de bugs factuais e de quiz capturados pelo Opus 5.5:** 13 PT + 8 EN explicações com `"Quase! / Errou?"` e 6 referências obsoletas a `"seção de Uso"` (com nova trava permanente em `tools/lint_content_quality.py`), `system-design` (Paxos 2001, Raft 2014, `verifyCommand` corrigido), `consenso-raft` (regra da Figura 8, `cr-q4`, código Etapa 3), `assembly-riscv` (contradição `ra` vs pilha x86, `as-q6`/`as-q8`, mnemônicos reais `lw`/`sw`/`jal`), `dp-greedy` (`dp-q6`/`dp-q7`, Bellman 1953/1957), `atencao-transformer` (equivariância por permutação + distratores fortes) e `c-ponteiros-memoria` (alerta explícito de array decay no `sizeof`).

### 1B — Aprofundamento em massa do conteúdo (PT + EN)
- **Prioridade 1 (campos rasos — elevar Etapa 2 para ≥ 380–450 palavras + tabelas comparativas + `mastery` + `deepDive`):** `c9` (18), `c11` (14), `c3` (20), `c14` (12), `mobile` (7), `embarcados-iot` (8), `c10` (12), `computacao-quantica` (6).
- **Prioridade 2 (cobertura integral nos demais 24 campos):** `mastery` em **393/393 blocos**, tabelas comparativas nos blocos de decisão/contraste e `deepDive` nos blocos principais de cada um dos 32 campos.

## Onda 2 — Prática na linguagem certa (Python real, SQL real e C/Assembly honestos)

- **Motor SQL determinístico local (0 KB de CDN, 100% offline):** expandir `src/lib/runtimes/sqlRunner.ts` (suportando `CREATE TABLE`, `INSERT`, `UPDATE`, `DELETE`, `SELECT`, `DISTINCT`, `WHERE`, `INNER/LEFT JOIN`, `GROUP BY`, `HAVING`, `COUNT/SUM/AVG/MIN/MAX`, `ORDER BY`, `LIMIT`, `CREATE INDEX`, `EXPLAIN QUERY PLAN`, `BEGIN/COMMIT/ROLLBACK`) com testes Vitest.
- **Pyodide com UX clara no `RebuildHost.svelte`:** aviso de download único (~12 MB) sob demanda + fallback offline + botão local `python3`.
- **Migração bilíngue de rebuilds em `data/v3-meta.json`:**
  - `c7` (Bancos de Dados, 12 blocos) → `runtime: "sql"` reais;
  - `c2` (Python, 14 blocos) + blocos centrais de `c3` (Algoritmos) e `c13` (IA/ML) → `runtime: "pyodide"` reais validados com `python3`;
  - `c-e-unix` e `assembly-montador` → código C real (`c-wasm` com testes `assert` + comando `gcc -fsanitize=address`) e `cpu-sim` onde aplicável.

## Onda 3 — 32 projetos reais guiados (1 por campo)

- Evoluir `src/lib/projetos.ts` + persistência em `src/lib/projectChecks.ts` (`kyc-project-checks-v1`) + componente `FieldProjectGuide.svelte` (no último bloco de cada campo e em `/campo/[id]`):
  - 32 projetos principais guiados (PT + EN) com problema real, 4–6 passos em ordem sem spoiler, 5–6 critérios/casos de teste marcáveis, armadilhas clássicas e extensões para ir além (mantendo 2 práticas rápidas recolhidas).

## Onda 4 — 10 novos simuladores interativos e 12 novos diagramas SVGs

- 10 novos playgrounds bilíngues nos campos que hoje têm 0 simuladores (`c-ponteiros-memoria`, `registradores-pilha-chamadas`, `indices-otimizacao`, `system-design`, `api-rest`, `containers-producao`, `graficos-pipeline-3d`, `energia-e-consumo`, `offline-e-sincronizacao`, `portas-quanticas`).
- 12 novos diagramas SVGs limpos (`InlineSvg.svelte`) para os blocos de alto tráfego sem visual próprio.

## Onda 5 — Entrada com diagnóstico rápido de lacunas (`/diagnostico`) e verificação final

- Lógica pura `src/lib/diagnostic.ts` (`kyc-diagnostic-v1`) + rota `/diagnostico` (20 questões técnicas em 5 pilares, mapa honesto de lacunas por pilar, atalho de 1 clique para ligar Navegação livre e ir direto ao primeiro campo com lacuna sem alterar `%` de conclusão).
- Link discreto na home (`/`) para profissionais ("Já programo e quero mapear minhas lacunas →") e resumo integrado em `/progresso`.
- Verificação completa: `svelte-check`, Vitest, `npm run build`, todos os linters + execução real de código/SQL/Python + idempotência MD5 + screenshots em Desktop Claro/Escuro e Mobile.
