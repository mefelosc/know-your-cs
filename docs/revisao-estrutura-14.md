# Revisão de estrutura, ordem e cobertura (13–14/09/2026)

> Encomenda do dono: *"revise os blocos… o campo 0 pré-requisitos abstrai muita
> coisa e pula assuntos… me apresente uma forma melhor… revise a ordem e o que
> entra no campo pré-requisitos, não só o C0 mas todos os outros… tem campos que
> nem precisavam existir e outros que não existem"* — com autorização para
> mudanças estruturais grandes, criar e remover blocos, estética estilo catálogo
> e relatório final.

## 1. Decisões tomadas (clarify de 14/09)

| Pergunta | Resposta do dono |
|---|---|
| Sub-blocos | **Trilhas dentro do campo** (agrupamento visível, sem quebrar cadeado/lei) |
| O que pode mexer sozinho | **Pode editar tudo** (gates verdes, 1 bloco = 1 commit) |
| O que o Campo 0 deve conter | **Setup + história + nivelamento** |
| Régua de completude | **OSSU + roadmap.sh + ACM CS2023 combinadas** |

## 2. Régua tripla (verificada na fonte, não de memória)

**OSSU** (`cs.ossu.dev`): currículo "segundo os requisitos de um bacharelado em
CC, menos educação geral", alinhado ao CS2013; organizado em **Intro CS → Core CS
(≈ 3 primeiros anos) → Advanced CS (≈ último ano, eletivas) → Final Project**.
Nosso C0 faz o papel de *Intro CS*; C1–C12 o *Core*; C13–C15 o *Advanced*.

**roadmap.sh — Computer Science** (PDF oficial baixado em 14/09): estruturas de
dados (array, lista, pilha, fila, árvore, hash), notação assintótica, travessias,
algoritmos de grafo (Dijkstra, Bellman-Ford, A*, Kruskal, Prim, Ford-Fulkerson,
Huffman), **endianness**, **padrões de projeto** (GoF e arquiteturais),
caracteres (Unicode/ASCII, bitwise), **UML**, redes (OSI, TCP/IP, DNS, HTTP, TLS,
sockets), **matemática básica** (probabilidade, combinatória), bancos (SQL/NoSQL,
normalização, ER, ACID/BASE, CAP/PACELC, índices, sharding), segurança (hash,
chave pública, OWASP Top 10), **como o computador funciona** (CPU, registradores,
RAM, cache), algoritmos comuns e de busca em texto (KMP, Boyer-Moore, Rabin-Karp,
sufixos), classes de complexidade (P, NP, NP-completo…), **system design**
(escala, balanceamento, cache/CDN/proxy, long/short polling, WebSocket, SSE),
processos/threads, concorrência, escalonamento, interrupções, API design e
**caches LRU/LFU/MFU**.

**ACM CS2023** (`csed.acm.org`, 17 knowledge areas): AL, AR, AI, DM, FPL, **GIT**,
**HCI**, MSF, NC, OS, PDC, SEC, SEP, SDF, SE, **SPD**, SF.

## 3. Auditoria campo a campo (ACM × nosso mapa)

| Área ACM | Onde está hoje | Veredicto |
|---|---|---|
| AL — Algorithmic Foundations | C3 Algoritmos (12), C10 Teoria (10) | coberto |
| AR — Architecture and Organization | C4 Sistemas digitais (25) + C4b Arquitetura (18) | coberto (43 blocos, maior área do mapa) |
| AI — Artificial Intelligence | C13 IA (45) | coberto |
| DM — Data Management | C7 Bancos (11) | coberto |
| FPL — Foundations of Programming Languages | C8 Linguagens (18) | coberto |
| **GIT — Graphics and Interactive Techniques** | — | **ausente** |
| HCI — Human-Computer Interaction | C14 `hci-ux` (1 bloco) | **parcial** |
| MSF — Mathematical and Statistical Foundations | C1 Matemática (9) | **parcial** (sem a base "do zero") |
| NC — Networking and Communication | C6 Redes (10) | coberto |
| OS — Operating Systems | C5 SO (27) | coberto |
| PDC — Parallel and Distributed Computing | C11 Distribuídos (19) + C5 concorrência + C4b SIMD | coberto |
| SEC — Security | C12 Segurança (13) | coberto |
| SEP — Society, Ethics, Profession | C15 Fluência (`etica-tecnologia`) | **parcial** |
| SDF — Software Development Fundamentals | C2 Programação (10) | coberto |
| SE — Software Engineering | C9 Engenharia (13) | coberto |
| **SPD — Specialized Platform Development** | C14 Aplicadas (web) | **parcial** (só web: sem mobile/embarcados/jogos) |
| SF — Systems Fundamentals | C4/C4b (bits, memória, I/O) | **parcial** (falta "como o computador liga" de baixo nível) |

Do lado do **roadmap.sh**, faltam blocos pequenos que valem entrar: endianness e
layout de memória como tópico próprio, caches LRU/LFU (hoje só `caching-estrategias`),
operações bitwise na prática, views/stored procedures em SQL, PACELC ao lado de CAP
e busca em texto (KMP/Boyer-Moore) dentro de `algoritmos-strings`.

## 4. Lacunas priorizadas e blocos propostos

**P0 — buraco didático declarado pelo dono**

1. **Matemática do zero** (trilha nova dentro do C1): `matematica-numeros-operacoes`,
   `matematica-fracoes-porcentagem`, `matematica-algebra-basica`,
   `matematica-funcoes-graficos`, `matematica-notacao-simbolos`.
   Por que: hoje o C1 começa em conjuntos/teoria dos números e **pula** aritmética,
   frações, álgebra e leitura de notação — exatamente o "abstrai e pula assuntos".
2. **Computação gráfica** (área GIT inteira): `graficos-rasterizacao`,
   `graficos-pipeline-3d`, `ray-tracing`, `shaders-webgl`, `animacao-interpolacao`.
   Por que: única área ACM sem nenhum bloco no mapa.

**P1 — cobertura parcial**

3. **HCI de verdade**: `usabilidade-testes`, `acessibilidade-wcag`, `design-sistemas`.
4. **Plataformas (SPD)**: `mobile-intro`, `embarcados-microcontroladores`, `jogos-intro`.
5. **Sistemas fundamentals**: `como-o-computador-liga` (do botão ao primeiro processo
   em baixo nível), `io-dispositivos`.

**P2 — afinamento**

6. PDC aplicado: `programacao-paralela-padroes` (OpenMP/MPI/thread pools).
7. SEP: `impacto-social-computacao`, `direito-e-dados`.
8. Do roadmap.sh: `endianness-e-layout`, `caches-lru-lfu`, `bitwise-pratica`,
   `sql-views-procedures`, `pacelc` (dentro de `consistencia-cap`).

## 5. Campos: o que sobra, o que falta

- **Nenhum campo atual é inútil** — todos têm dono claro no mapa ACM. O que existe é
  granularidade herdada de decisões antigas:
  - **C4 + C4b (43 blocos)** são a mesma área ACM (AR + SF) dividida em dois por
    didática. Proposta: manter os dois, mas renomear mentalmente para
    "eletrônica/representação" (C4) e "máquina/desempenho" (C4b) — os nomes atuais
    já dizem isso; nada a mudar agora.
  - **C14 "Aplicadas"** é hoje só web (SPD parcial). Proposta: renomear para
    **"Aplicações e plataformas"** e receber os blocos de P1 (mobile, jogos).
  - **C15 "Fluência"** mistura carreira + ética + projeto final (SEP + fechamento).
    Proposta: manter como campo de fechamento (papel `final` na lei) e tratar os
    blocos de ética como a parte SEP.
- **Campo novo proposto**: **"Gráficos e interação"** (GIT + HCI) — 5 a 8 blocos,
  entrando como campo de eletiva avançada (posição depois de C14, antes de C15).
  Só entra quando os blocos existirem: campo vazio não entra.

## 6. Ordem

A ordem atual respeita a lei P1–P8 e a escada OSSU (rampa → núcleo → avançado).
Mudanças propostas, todas condicionadas a bloco existente:

| # | Mudança | Motivo |
|---|---|---|
| 1 | C0 em trilhas **História → Método/oficina → Fundamentos** | "setup + história + nivelamento"; hoje é fila única de 16 assuntos |
| 2 | C1 ganha a trilha **Do zero** na frente | nivelamento antes do vocabulário formal |
| 3 | C14 vira **"Aplicações e plataformas"** com os blocos SPD | deixa de ser só web |
| 4 | Campo novo **Gráficos e interação** no fim das eletivas | fecha a lacuna GIT/HCI sem quebrar a escada |
| 5 | `numeros-codigos` (C0) fica onde está, como ponte para C4 | lei P4: é a raiz prática do C4 |

## 7. Trilhas implementadas nesta rodada (17 campos, 273 blocos)

Arquivo `src/lib/trilhas.ts` (dados + funções puras, testado em `trilhas.test.ts`):
cada campo foi agrupado em 3 a 8 trilhas **na ordem plana** (a lei P1–P8, o cadeado
e o progresso continuam governados por `FIELDS[].blockIds`). Exemplos:

- **C0**: O mapa da máquina (7) · Método e oficina (3) · Fundamentos de entrada (6)
- **C5 (SO)**: Kernel/processos (3) · Memória virtual (10) · I/O e arquivos (8) ·
  Concorrência (5) · Containers (1)
- **C13 (IA)**: mapa (3) · panorama (4) · LLMs/MLOps (4) · ML clássico (6) ·
  GPU (9) · NLP (9) · LLM em produção (6) · capstones (4)

Estética: página do campo virou **catálogo com uma fileira por trilha** (componente
`TrilhaRail.svelte`): progresso por trilha, marcador "sua vez"/Continue, arrasto com
inércia, setas, teclado, fade nas bordas e entrada escalonada (`.rail-in`), tudo
respeitando `prefers-reduced-motion`. O bloco passou a mostrar a trilha na manchete e
na Ficha.

## 8. O que já foi corrigido nesta rodada

- **Sputnik/ARPANET** (`historia-da-computacao`, Etapa 6): imagem e texto agora
  contam a mesma história (Sputnik 1957 → ARPA 1958 → ARPANET 1969), commit `2f9b6ae`.
- **7 imagens repetidas no site** → 5 removidas do bloco onde eram redundantes
  (cartão de Hollerith, Margaret Hamilton, UML de classes, porta XOR, mapa lógico da
  ARPANET) e 1 trocada por imagem nova verificada (`distribuidos` ganhou a central
  telefônica manual, PD). Exceção declarada: o **diagrama de CDN** fica nos dois
  blocos porque o texto de `caching-estrategias` o cita ("o diagrama abaixo").

## 9. Próximos passos (ordem de execução)

1. Criar os blocos do P0 (Matemática do zero; Gráficos) — 1 bloco = 1 commit verde,
   com mídia verificada (Commons PD/CC0 + oEmbed).
2. Auditar os **recomendados** bloco a bloco (vídeo PT/EN, 2 leituras, 1 livro, cada
   um com `desc` = porquê) começando pelo C0.
3. Varredura de amarração de imagem (legenda ↔ parágrafo) nos blocos que ainda não
   passaram por revisão.
4. `C14` renomear e receber SPD quando os blocos existirem.
