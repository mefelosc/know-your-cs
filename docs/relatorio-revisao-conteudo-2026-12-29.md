# Relatório — Revisão de conteúdo e recomendações (2026-12-29)

> Execução do plano `docs/plano-revisao-conteudo-2026-12-29.md`. Alterações aplicadas
> nas fontes e regeneradas com `tools/apply_fields_order.py` (idempotente).

## 1. O que foi verificado

- **393 blocos em ordem de estudo** (Partes 0–6, campos 0–31): presença e paridade
  PT/EN de conteúdo, quiz (10q), mastery, `aiEra`, `books`, `readings`, `videos`.
- **Recursos:** 914 vídeos, 869 leituras e 538 livros antes da revisão; todos os
  blocos tinham ao menos 1 de cada. `field-books.json` 32/32 com refs válidas;
  `guided-projects.json` 32/32 bilíngues (5 marcos, 5 testes, 3 armadilhas, 2
  stretch); `FIELD_PROJECTS` 32/32 × 3 sugestões PT/EN; projetos considerados
  suficientes.
- **Existência de links/mídia:** `tools/audit_media.py` antes: 8.074 URLs,
  0 mortos. Depois: 8.106 URLs, 5.478 ok, **0 mortos**, 85 avisos (403/timeout
  anti-bot) e 2.543 limitados (429/WHO) — sem novos links quebrados.
- **Linters e testes:** todos verdes antes e depois.

## 2. Mudanças aplicadas

### 2.1 Leituras adicionadas em 8 blocos que tinham apenas 1 (PT + EN)

| Campo / bloco | Leitura PT | Leitura EN |
|---|---|---|
| aprender-a-aprender / `como-estudar` | Repetição espaçada (Wikipédia) | Spaced repetition (Wikipedia) |
| logica-e-informacao / `bits-bytes` | Unidades de informação (Wikipédia) | Units of information (Wikipedia) |
| c1 / `logica-e-quantificadores` | Lógica de primeira ordem (Wikipédia) | First-order logic (Wikipedia) |
| c1 / `prob-estatistica` | MIT 18.05 (OCW) | MIT 18.05 (OCW) |
| c1 / `big-o` | MIT 6.046J (OCW) | MIT 6.046J (OCW) |
| c1 / `algebra-linear` | MIT 18.06SC (OCW) | MIT 18.06SC (OCW) |
| c1 / `calculo-otimizacao` | MIT 18.01SC (OCW) | MIT 18.01SC (OCW) |
| c3 / `recursao` | Runestone — Recursão | Runestone — Recursion |

### 2.2 Cursos abertos adicionados em 9 campos que não tinham curso explícito (PT + EN)

| Campo | Bloco | Curso adicionado |
|---|---|---|
| bancada | `terminal-e-shell` | MIT Missing Semester — Lecture 1: The Shell |
| controle-versao | `git-essencial` | MIT Missing Semester — Lecture 5: Version Control (Git) |
| c6 (redes) | `modelos-osi` | Stanford CS144 — Introduction to Computer Networking |
| c18 (GPU/paralelo) | `programacao-paralela-cpu` | Stanford CS149 — Parallel Computing |
| c16 (virtualização/cloud) | `kubernetes-basico` | Linux Foundation LFS158 — Introduction to Kubernetes |
| embarcados-iot | `microcontrolador` | Embedded Systems: Shape the World (UT Austin) |
| primeira-geracao | `compilador-vs-interpretador` | Stanford CS143 — Compilers |
| c9 (eng. software) | `clean-code` | MIT 6.031 — Software Construction |
| c-e-unix | `unix-e-o-c` | CS50x — Introduction to Computer Science (Harvard) |

### 2.3 Vídeos nos 8 blocos que tinham apenas 1 recomendação (PT + EN, oEmbed verificado)

| Bloco | PT | EN |
|---|---|---|
| `reducoes-chomsky` | + Teoria da Computação — aula 10 (Redutibilidade) | + MIT OCW 9. Reducibility |
| `requisitos-e-especificacao` | “Apresentação” substituída por UNIVESP Aula 05 (Tipos) + Aula 06 (Processo) | + Requirements Engineering lecture 1 (Birgit Penzenstadler) |
| `replicacao-consistencia` | + UNIVESP Aula 13 (Consistência e Replicação) | + Kleppmann 5.1 Replication |
| `capstone-distribuido` | + Renato Augusto (System Design do zero ao milhão) | + freeCodeCamp System Design Concepts Course |
| `aprendizado-por-reforco` | + Hemerson Pistori (Aprendizagem por reforço e Q-Learning) | + Stanford CS234 Lecture 1 |
| `programacao-paralela-cpu` | + UNIVESP Computação Paralela e Distribuída | + NHR@FAU Basic OpenMP |
| `design-de-interacao` | + UNIVESP Regras de design | + IxDF Interaction Design Basics |
| `usabilidade-testes` | “Apresentação” substituída por UNIVESP Teste de usabilidade + Alura teste remoto | + Google UX Usability Testing Tips and Examples |

> Resultado líquido: **914 → 922 vídeos** e **869 → 886 leituras** por idioma;
> 538 livros mantidos; total **2.321 → 2.346 recursos** (FAQ atualizado em PT/EN).
> O vídeo PT `5TIxUEqWc2A` foi trocado por `zQUFxZsZODY` para não duplicar um
> embed já presente no verbete.

### 2.4 Correção de recomendação fora do tema

- **EN `replicacao-consistencia`:** removida a leitura *6. Monitoring Distributed
  Systems* (SRE Book) e colocada *PostgreSQL Docs — Logical Replication*, alinhada
  ao tema de replicação/consistência (mesma referência já usada no PT).

## 3. Validação final

- `python3 tools/apply_fields_order.py` — 32 campos/393 blocos, idempotente.
- `lint_content_quality.py`, `lint_articles_v3.py`, `lint_didatica.py`,
  `lint_ladder.py`, `lint_requires.py` — todos OK (0 falhas).
- `npm run check` — 0 erros / 0 avisos.
- `npm test -- --run` — 46 arquivos, **440/440** testes.
- `npm run build` — build estático concluído.
- `tools/audit_media.py` pós-mudança — **0 mortos** em 8.106 URLs.
- Novas URLs: HTTP 200; novos vídeos: oEmbed OK (título/autor conferem).

## 4. Decisões e pendências

- Conteúdo dos verbetes (profundidade, quizzes, mastery, `aiEra`) foi julgado
  suficiente; nenhum texto longo foi reescrito.
- Livros por bloco/campo e projetos (guiados + sugestões) estavam completos e
  não foram alterados.
- Nada foi commitado (aguardando pedido do dono).
