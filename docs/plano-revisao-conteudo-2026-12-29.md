# Plano — Revisão de conteúdo e recomendações (2026-12-29)

> **Escopo:** auditoria dos 393 blocos em ordem de estudo (Partes 0–6, campos 0–31)
> cobrindo conteúdo, leituras, vídeos, livros, cursos e projetos, seguida de
> correções pontuais nas fontes do currículo.
> **Regra:** mudanças aplicadas só nas fontes (`data/videos.{pt,en}.json` e
> esqueleto de leituras em `data/curriculum.{pt,en}.json`), regenerando tudo com
> `tools/apply_fields_order.py`. PT/EN sempre com paridade de contagens.

## 1. Linha de base auditada (2026-12-29)

| Dimensão | Resultado |
|---|---|
| Blocos | 393/393 com título, `why`, 6 etapas, quiz (10q), `mastery` e `aiEra` |
| Conteúdo | Média 1.535 palavras PT/bloco (mín. 952, máx. 3.093); 393 `overview`, 375 tabelas, 248 `deepDive`, 819 blocos de código, 82 SVGs, 53 interativos |
| Recursos por bloco | 914 vídeos, 869 leituras, 538 livros — **todos os 393 blocos têm ≥1 vídeo, ≥1 leitura e ≥1 livro**; paridade PT/EN de contagens: 0 divergências |
| Mídia/links | `tools/audit_media.py`: 8.074 URLs · 4.921 ok · **0 mortos** · 0 capas faltando · 85 avisos (403/timeout anti-bot) · 3.068 limitados (429/WHO) |
| Livros por campo | `static/dados/field-books.json`: 32/32 campos, refs válidas (`blockId` existentes), 11 URLs de livros HTTP 200 |
| Projetos | `guided-projects.json`: 32/32 campos PT+EN (5 marcos, 5 testes, 3 armadilhas, 2 stretch); `FIELD_PROJECTS`: 32/32 × 3 sugestões PT/EN; testes verdes |
| Linters | `lint_content_quality`, `lint_articles_v3`, `lint_didatica`, `lint_ladder`, `lint_requires`: todos verdes |

## 2. Lacunas encontradas (e priorizadas)

1. **8 blocos com apenas 1 vídeo recomendado** (`reducoes-chomsky`,
   `requisitos-e-especificacao`, `replicacao-consistencia`,
   `capstone-distribuido`, `aprendizado-por-reforco`,
   `programacao-paralela-cpu`, `design-de-interacao`, `usabilidade-testes`).
   Dois deles tinham vídeo de abertura/apresentação de disciplina
   (`requisitos-e-especificacao` e `usabilidade-testes` PT) pouco focado no tema.
2. **8 blocos com apenas 1 leitura recomendada** (`como-estudar`, `bits-bytes`,
   `logica-e-quantificadores`, `prob-estatistica`, `big-o`, `algebra-linear`,
   `calculo-otimizacao`, `recursao`).
3. **9 campos sem curso aberto explícito** nas leituras: `bancada`,
   `controle-versao`, `c6`, `c16`, `embarcados-iot`, `c18`, `primeira-geracao`,
   `c9` e `c-e-unix` (os demais já tinham OCW/CS50/OSSU/MDN Learn/PortSwigger
   Academy/Missing Semester etc.).
4. **1 leitura EN fora do tema:** `replicacao-consistencia` (EN) listava
   *6. Monitoring Distributed Systems* do SRE Book com descrição que falava de
   quóruns — não é o tema do bloco. PT já tinha a referência correta
   (PostgreSQL Logical Replication).

Julgados **suficientes sem mudança**: profundidade dos verbetes (incluindo o
Campo 15, propositalmente mais conciso por ser fechamento), acervo de livros
por bloco/campo, projetos guiados/sugeridos, quizzes e `aiEra`.

## 3. Mudanças a aplicar

### 3.1 Leituras adicionais nos 8 blocos com 1 leitura (PT + EN)
- `como-estudar`: Repetição espaçada (Wikipédia PT / Spaced repetition EN)
- `bits-bytes`: Unidades de informação (Wikipédia PT/EN)
- `logica-e-quantificadores`: Lógica de primeira ordem (Wikipédia PT / First-order logic EN)
- `prob-estatistica`: MIT 18.05 — Introduction to Probability and Statistics (OCW)
- `big-o`: MIT 6.046J — Design and Analysis of Algorithms (OCW)
- `algebra-linear`: MIT 18.06SC — Linear Algebra (OCW)
- `calculo-otimizacao`: MIT 18.01SC — Single Variable Calculus (OCW)
- `recursao`: Runestone Academy — capítulo aberto de Recursão

### 3.2 Vídeos nos 8 blocos com 1 vídeo (PT + EN, oEmbed verificado)
- `reducoes-chomsky`: PT aula 10 (Redutibilidade, Adestrador de máquinas) + EN MIT OCW 9. Reducibility
- `requisitos-e-especificacao`: PT substitui “Apresentação” por UNIVESP Aula 05 (Tipos de requisitos) + Aula 06 (Processo); EN + Requirements Engineering lecture 1 (Birgit Penzenstadler)
- `replicacao-consistencia`: PT UNIVESP Aula 13 (Consistência e Replicação); EN Kleppmann 5.1 Replication
- `capstone-distribuido`: PT Renato Augusto (System Design do zero ao milhão); EN freeCodeCamp System Design Concepts Course
- `aprendizado-por-reforco`: PT UNIVESP Aprendizado por Reforço; EN Stanford CS234 Lecture 1
- `programacao-paralela-cpu`: PT UNIVESP Computação Paralela e Distribuída; EN NHR@FAU Basic OpenMP
- `design-de-interacao`: PT UNIVESP Regras de design; EN IxDF Interaction Design Basics
- `usabilidade-testes`: PT substitui “Apresentação” por UNIVESP Teste de usabilidade + Alura teste remoto; EN + Google UX Usability Testing Tips and Examples

### 3.3 Cursos abertos adicionados (PT + EN, URLs verificadas)
- `terminal-e-shell` (bancada): MIT Missing Semester — Lecture 1: The Shell
- `git-essencial` (controle-versao): MIT Missing Semester — Lecture 5: Version Control (Git)
- `modelos-osi` (c6): Stanford CS144 — Introduction to Computer Networking
- `programacao-paralela-cpu` (c18): Stanford CS149 — Parallel Computing
- `kubernetes-basico` (c16): Linux Foundation LFS158 — Introduction to Kubernetes
- `microcontrolador` (embarcados-iot): Embedded Systems: Shape the World (UT Austin, livro-curso aberto)
- `compilador-vs-interpretador` (primeira-geracao): Stanford CS143 — Compilers
- `clean-code` (c9): MIT 6.031 — Software Construction
- `unix-e-o-c` (c-e-unix): CS50x — Introduction to Computer Science (Harvard)

### 3.4 Correção de leitura fora do tema
- EN `replicacao-consistencia`: substituir *6. Monitoring Distributed Systems* por
  *PostgreSQL Docs — Logical Replication* (mesma referência viva do PT).

## 4. Validação após aplicar
- `python3 tools/apply_fields_order.py` (idempotente; dedup de URL por bloco).
- `lint_content_quality.py`, `lint_articles_v3.py`, `lint_didatica.py`,
  `lint_ladder.py`, `lint_requires.py`.
- `npm run check && npm test -- --run && npm run build`.
- Rechecagem HTTP 200 das novas URLs e oEmbed dos novos vídeos.
