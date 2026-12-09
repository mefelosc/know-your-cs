# Metodologia v3 — “Reinventar para entender”

> **Status:** constituição técnica do projeto (Fase A-1). Vale para humanos e agentes.
> Toda mudança de conteúdo, ordem ou schema a partir daqui se mede contra este documento.
> Fonte original: proposta “know-your-cs v3 — zero caixa-preta”. Este texto é a versão
> operacional: as mesmas leis, com o nome do campo de dados e o teste que fiscaliza cada uma.

## 1. A tese

A história da computação é, em grande parte, a própria pilha de abstrações contada de baixo
para cima. Cada camada nasceu para domar a dor da camada de baixo: o Assembly porque escrever
binário era insuportável, o Fortran porque o Assembly não era portável, o C porque o Unix
precisava ser portado, o Python porque o C era lento de escrever, o Git porque mesclar patches
por e-mail não escalava.

Por isso **cronologia e escada bottom-up quase coincidem**, e esse é o alicerce do método: o
aluno **revive a sequência de invenções**. Ele sente a dor, tenta a gambiarra da época, vê a
invenção, abre o mecanismo, constrói uma versão de brinquedo e só então usa a ferramenta real.

O método tem duas regras de motivação que impedem a escada de virar castigo:

1. **Primeiro o mapa, depois o porão.** Um bloco-mapa (“Da tecla ao pixel”) percorre o prédio
   inteiro de cima a baixo uma vez, em 20 minutos, sem detalhe; depois o aluno desce e constrói,
   com um marcador fixo do andar em que está (`layer`).
2. **A primeira vitória não espera instalação.** O primeiro código da Jornada roda num
   simulador de CPU dentro do site, em binário e depois em Assembly. Instalar ambiente local só
   quando o aluno já sabe o que é arquivo, processo e compilador.

## 2. As 5 leis

Cada lei tem um campo de dados e uma verificação. Lei sem teste é intenção, não constituição.

| # | Lei | O que exige | Campo | Fiscalização |
|---|---|---|---|---|
| 1 | **Degrau** | Um bloco só usa conceitos de camadas abaixo dele ou já abertas. Exceção é declarada, não improvisada. | `layer` (0–7), `mathRole` | `layer` não-decrescente ao longo de `requires`; exceções no relatório de dívida |
| 2 | **Promissória** | Toda caixa-preta usada antes da hora é uma dívida declarada (“você está usando X; será aberto em Y”) e **toda promissória é paga** por um bloco posterior. | `data/caixas-pretas.json` (`openedIn` → `paidIn`) | id citado existe; pagamento nunca é ancestral da abertura; abertura antes do pagamento na ordem do currículo |
| 3 | **Predecessor** | Toda ferramenta entra junto com **o que existia antes e o que ela trocou**: a dor, a gambiarra, a invenção. Causa, não biografia. | `predecessor` (`before`/`pain`/`invention`) | campo presente nos blocos `ferramenta`/`mecanismo` (modo `--strict`) |
| 4 | **Reconstrução** | Todo bloco de `mecanismo` ou `ferramenta` tem um **“Reconstrua”**: versão de brinquedo de 20–200 linhas, testável no navegador. | `rebuild` (runtime + testes) | `runtime` do enum, testes com `expected`; ausência vira dívida |
| 5 | **Carimbo de validade** | Conteúdo dividido em **atemporal** (mecanismo, história, teoria) e **perecível** (“Em 2026”: ferramentas, práticas, IA). O perecível leva data. | `asOf` (`YYYY-MM`) | formato válido, idade ≤ 12 meses, nunca no futuro |

**Piso declarado.** Zero caixa-preta absoluto é impossível: o guia chega pelo navegador, por
HTTP sobre TLS, no primeiro bloco. O piso do projeto é a **física dos semicondutores** —
abaixo do transistor o guia não promete descer (`data/caixas-pretas.json › piso`). Tudo entre o
primeiro pixel e o transistor é promissória com prazo.

## 3. Os 8 movimentos (numerados de 0 a 8)

A previsibilidade do bloco deixa de vir de um sumário fixo de seções e passa a vir de um
**ciclo de ações**. O movimento 0 é automático; por isso “ciclo de 8” com numeração 0–8.

| # | Movimento | O que o aluno faz | Formato | Campo v3 |
|---|---|---|---|---|
| 0 | **Caderno de Promissórias** | vê o que vai usar, o que vai abrir e o que continua fechado, com link | `BlackBoxLedger` na barra lateral | `blackBoxesOpened` / `blackBoxesPaid` |
| 1 | **A dor** | encara um problema concreto e **tenta antes de ler** (falha produtiva, Kapur) | desafio de 2–5 min | `predecessor.pain` |
| 2 | **Como era antes** | conhece a gambiarra da época e por que ela não escalava | texto curto + imagem de época | `predecessor.before` |
| 3 | **A invenção** | quem, quando e **sob quais restrições** (causa, não biografia) | texto + timeline | `predecessor.invention`, `era` |
| 4 | **Por dentro** | abre o mecanismo; link fixo **“↓ desça um nível”** para o bloco da camada de baixo | SVG / playground de rastreio | `layer` + `requires` |
| 5 | **Reconstrua** | constrói o brinquedo, com testes rodando no navegador | playground com testes | `rebuild` |
| 6 | **Use o de verdade + Em 2026** | usa a ferramenta real, compara com o brinquedo e vê o estado atual | texto `asOf` + armadilhas | `asOf` |
| 7 | **Laboratório com IA** | dica + prompts copiáveis, com contexto montado a partir do progresso salvo + checklist de verificação | componente `AiLab` | `aiLab` |
| 8 | **Prove** | prever, rastrear, explicar e quiz | `QuizPlayer` + Feynman | `quiz`, auto-checagem |

**Contrato com a IA por parte da Jornada** (muda o papel, não a ferramenta):

| Partes | Papel da IA | Regra |
|---|---|---|
| 0–2 (máquina, linguagens, C) | tutora socrática | explica, pergunta e gera exercício; **não escreve a solução** |
| 3–4 (algoritmos, sistemas) | revisora | você escreve primeiro; ela critica, acha borda e propõe teste |
| 5–6 (engenharia, especializações) | colega e agente | pode gerar código; você especifica, testa, lê o diff e responde pelo resultado |

O prompt do laboratório é montado **no cliente**, a partir do progresso em `kyc-progress-v2`:
“Já estudei: {blocos}. Não use conceito fora dessa lista sem avisar.” É a lei do degrau
aplicada à IA, sem backend.

## 4. Os 5 tipos de bloco

Cada tipo usa os 8 movimentos com peso diferente — a régua é própria, a sequência não muda.

| `kind` | O que é | Régua |
|---|---|---|
| `ideia` | conceito, modelo, convenção (bits, ACID, tipos) | movimento 5 pode ser no papel; prova é explicar (Feynman) |
| `mecanismo` | engrenagem que existe por dentro (transistor, parser, B-tree) | movimento 5 obrigatório: reconstruir |
| `ferramenta` | artefato de uso (Git, Docker, GCC) | movimento 3 obrigatório (predecessor) + reconstrução do núcleo |
| `teoria` | resultado formal (Turing, P vs NP, informação) | movimento 5 vira “prove o teorema pequeno” |
| `projeto` | entrega com escopo e demo | movimentos 1–2 curtos; 5 é o próprio projeto; 8 inclui demo |

## 5. As 7 Partes (0–6) e o mapa de campos

Ordem de leitura: **Parte 0 → 6**, sem atalho. A matemática é trilho paralelo, chamado no
momento do uso (`mathRole`), nunca pré-requisito em bloco.

| Parte | Campo | Conteúdo (dor → invenção) | “Reconstrua” principal | Blocos est. |
|---|---|---|---|---:|
| **0 · Antes da máquina** | Aprender a aprender | método, inglês técnico, **como a IA funciona**, contrato com a IA, verificação | modelo de bigramas no navegador | 7 |
| | Contar e calcular | posicional, ábaco, Euclides, al-Khwarizmi, Pascal/Leibniz, Jacquard, Babbage/Lovelace, Hollerith | executar algoritmo à mão; máquina de diferenças no simulador | 10 |
| | Lógica e informação | Boole, Shannon 1937, Morse → Baudot → ASCII → Unicode, bits de texto/imagem/som | codificar e decodificar uma imagem em bits | 9 |
| | Mapa | **“Da tecla ao pixel”**: o prédio inteiro, de cima a baixo, com as promissórias listadas | — | 1 |
| **1 · Construir a máquina** | Da eletricidade ao chip | circuito, relé, válvula, transistor, CMOS, CI, Moore | simulador de relés e portas | 8 |
| | Lógica digital | portas, somador, ULA, flip-flop, memória, clock, máquina de estados | ULA e RAM no simulador (Nand2Tetris 1–3) | 14 |
| | O computador de programa armazenado | von Neumann, ENIAC → EDSAC, busca-decodifica-executa | CPU Hack; **1º programa da Jornada em binário** | 8 |
| **2 · Falar com a máquina** | Assembly e o montador | por que mnemônicos (Wilkes 1949), RISC-V, pilha, chamadas, interrupções | **escrever um montador** | 10 |
| | A 1ª geração e a árvore genealógica | A-0 de Hopper, Fortran, COBOL, Lisp, Algol; compilador vs interpretador | calculadora → máquina de pilha | 7 |
| | C e Unix | por que o C nasceu (portar o Unix), ponteiros, memória, structs, `malloc`; arquivos, processos, pipes | `cat`/`wc` em C no navegador | 12 |
| | A bancada | **agora sim:** TTY → terminal → shell, `PATH`, editor (`ed` → `vi` → IDE → LSP → editor com agente), `gcc`, `make`, `gdb`, ELF | mini-shell em C | 9 |
| | Do C ao Python | interpretador por dentro, bytecode, **CPython é um programa em C**, objetos dinâmicos, GC, `pip`/`venv` sem mágica | mini-interpretador de expressões | 14 |
| **3 · Pensar como cientista** | Algoritmos e estruturas | em C primeiro, depois em Python | hash table, heap e grafo do zero | 16 |
| | Teoria | autômatos, Turing 1936, computabilidade, P vs NP, informação | simulador de máquina de Turing | 10 |
| | Linguagens e compiladores | parsing, tipos, paradigmas, VM | compilador de linguagem pequena (*Crafting Interpreters*) | 14 |
| **4 · Por baixo de tudo** | Sistemas operacionais | lote → tempo compartilhado → Unix → Linux | `malloc`, escalonador e threads de brinquedo | 18 |
| | Controle de versão | `diff`/`patch` → RCS/CVS → SVN → BitKeeper → **Git 2005**, GitHub, open source | **mini-Git** (armazenamento endereçado por conteúdo) | 7 |
| | Redes | telégrafo → ARPANET → TCP/IP → DNS → HTTP → TLS | chat por socket e servidor HTTP de brinquedo | 13 |
| | Bancos de dados | arquivos → hierárquico → Codd 1970 → SQL → NoSQL → NewSQL | KV com log + B-tree de brinquedo | 13 |
| | Segurança e criptografia | César → Enigma → DES → Diffie-Hellman/RSA → TLS | RSA de brinquedo | 11 |
| **5 · Software com gente e em escala** | Engenharia de software | crise de 1968 → cascata → ágil → DevOps → **desenvolvimento com agentes** | projeto em equipe com IA como par | 13 |
| | Web | hipertexto → Berners-Lee 1989 → JS 1995 → AJAX → SPA → SSR | HTTP sobre socket → HTML à mão → mini-lib reativa → framework | 10 |
| | Distribuídos | relógios, replicação, consenso | Raft de brinquedo | 12 |
| | Virtualização e cloud | CP-40 1967 → chroot 1979 → jails → cgroups/namespaces → Docker 2013 → K8s → IaC | **container com `unshare` na mão** | 9 |
| **6 · Especializações + fechamento** | IA | perceptron 1958 → invernos → backprop → 2012 → transformer → LLMs → agentes | rede do zero, micrograd, mini-GPT (paga a promissória da Parte 0) | 16 |
| | GPU/paralelismo · Gráficos · Embarcados/IoT · Mobile · Quântica · HCI · Dados | três campos são lacuna real de um 0→100% (embarcados, mobile, quântica); os outros aproveitam C17/C18 | — | ~45 |
| | Fechamento | carreira, ética, comunicação, projeto final, futuro | projeto final | 8 |

Estimativa do autor: **~28 campos e ~380–420 blocos**, reaproveitando 60–70% do conteúdo atual
(remap, não reescrita). A soma das linhas acima passa de 28 porque a Parte 6 lista cada
especialização como campo próprio.

**Trilho de matemática just-in-time.** Cada bloco declara a matemática de que precisa
(`mathRole`: `complexidade`, `probabilidade`, `algebra-linear`, `grafos`…). Big-O antes de
Algoritmos, aritmética modular antes de Cripto, probabilidade antes de IA, álgebra linear antes
de Gráficos. O trilho fica aberto em paralelo, mas o aluno é **chamado** a ele no uso.

O vínculo vive em **`mathJustInTime`**: a lista de blocos de `c1` que o bloco chama de fato
(`["big-o"]` numa aula de ordenação, `["prob-estatistica"]` numa de compressão). Ele **não** é
`requires` — nunca tranca o bloco, e por isso não entra na lei do degrau. O lado inverso
(“onde você usa esta matemática”) é **derivado** do catálogo por `src/lib/mathjit.ts`, sem lista
paralela: a página do bloco mostra “Matemática usada aqui” fora de `c1` e “Onde você usa esta
matemática” dentro dele, com o estado de cada elo pela régua da porta (✓ pleno · ◐ parcial ·
○ aberto · 🔒 trancado). O lint exige que todo id citado exista **e** more em `c1`.

### 5.1 Andares do prédio (`layer`)

`layer` é o andar, não a dificuldade: um bloco de SO mora no 5 mesmo sendo mais fácil que um
bloco de compiladores no 3. A lei do degrau exige `layer(pai) ≤ layer(filho)` em `requires`.

| `layer` | Andar | Exemplos |
|---:|---|---|
| 0 | física | transistor, válvula, sinal |
| 1 | lógica | Boole, portas, bits, representação |
| 2 | circuito | somador, ULA, latch, registrador, memória |
| 3 | máquina | ISA, CPU, código de máquina, boot |
| 4 | linguagem | Assembly, pilha de chamadas, C, linker, interpretador |
| 5 | sistema | SO, processo, arquivo, algoritmo, compilador, teoria |
| 6 | serviço | rede, banco, versionamento, container, engenharia |
| 7 | aplicação | web, segurança, distribuídos, IA, GPU, carreira |

### 5.2 Mapa de transição dos 20 campos atuais

Enquanto a Fase C não remapeia o currículo, o sidecar declara em que parte/andar cada bloco
atual já está. **Os ids de campo e de bloco não mudam** nesta fase.

| Campo atual | Parte (seed) | `layer` do seed | Observação |
|---|---:|---:|---|
| c0 Pré-requisitos | 0 | 5–7 | mapa no 7; ferramentas (terminal, Git) no 5–6 |
| c1 Matemática | 0 | 3 | trilho paralelo; todo bloco declara `mathRole` |
| c2 Programação (Python) | 2 | 4–5 | “C com rodinhas”: entra depois de C |
| c4 Sistemas digitais | 1 | 0–3 | física → CPU |
| c4b Arquitetura, Assembly e C | 1–2 | 3–4 | microarquitetura no 1; Assembly/C na Parte 2 |
| c3 Algoritmos | 3 | 5 | em C primeiro (Fase C) |
| c10 Teoria | 3 | 5 | antes de Linguagens |
| c8 Linguagens e compiladores | 3 | 5 | herda a teoria |
| c5 Sistemas operacionais | 4 | 3–6 | boot no 3; arquivos e containers no 6 |
| c6 Redes | 4 | 6–7 | HTTP/TLS no 7 |
| c7 Bancos de dados | 4 | 6 | |
| c12 Segurança | 4 | 7 | fecha a Parte 4 |
| c9 Engenharia | 5 | 6–7 | |
| c11 Distribuídos | 5 | 7 | |
| c14 Web | 5 | 7 | sobe para o núcleo na v3 |
| c16 Cloud e infra | 5 | 7 | |
| c13 IA | 6 | 7 | paga a promissória do modelo de bigramas |
| c18 GPU/paralelismo | 6 | 7 | |
| c17 Gráficos | 6 | 7 | |
| c15 Fluência e ética | 6 | 7 | fechamento |

## 6. Contrato de retrocompatibilidade

Nada do que existe hoje quebra. O schema é **aditivo** e a migração é **por bloco**.

- **Progresso intacto.** As chaves `kyc-progress-v2`, `kyc-gamification-v1`, `kyc-review-v1`,
  `kyc-celebrated-v1`, `kyc-lang` e `kyc-theme` **nunca mudam de nome**. Ids de bloco são
  estáveis; ids de campo novos ganham mapa de migração silenciosa, como já foi feito com F→C.
- **Campos v3 são todos opcionais.** `layer`, `part`, `kind`, `era`, `asOf`, `mathRole`,
  `mathJustInTime`, `blackBoxesOpened`, `blackBoxesPaid`, `predecessor`, `rebuild`, `aiLab`
  podem faltar em um
  bloco; ausência significa “ainda não migrado”, nunca “inválido”. Um bloco sem nenhum campo v3
  renderiza exatamente como hoje.
- **`curriculum.{pt,en}.json` continua gerado.** A fonte nova é o sidecar
  `data/v3-meta.json` (language-neutral: a mesma entrada entra nos dois idiomas) mais
  `data/caixas-pretas.json` (livro-razão). O texto continua em `articles.*.json`.
- **Pipeline idempotente.** `tools/apply_curriculum.py` apaga e reescreve todo campo v3 a partir
  do sidecar; `tools/split_curriculum.py` leva o recorte estrutural para o índice leve e o
  metadado completo para o topo do payload do bloco. Rodar duas vezes gera diff zero; remover
  uma entrada do sidecar limpa o currículo sozinho.
- **Payload do bloco.** `static/dados/t/<id>.json` passa a aceitar `v3` no topo (completo) e
  `v3` dentro de cada idioma (recorte). `TopicBundle`/`TopicPayload`/`Block`/`SlimBlock` já
  declaram os campos.
- **Nada de porta dos fundos.** Nenhum consumidor pode *exigir* campo v3 antes da Fase E; a UI
  usa fallback (`layer` ausente = sem ficha de promissórias, sem mapa de andar).

## 7. Fiscalização: `tools/lint_ladder.py`

Uso:

```bash
python3 tools/lint_ladder.py                  # invariantes de transição (sai 1 se violar)
python3 tools/lint_ladder.py --report <arq>   # + relatório de dívida v3 em markdown
python3 tools/lint_ladder.py --strict         # régua da Fase E (100% coberto)
```

**Modo padrão (o que já precisa passar hoje):** `caixas-pretas.json` bem formado (piso, ids
únicos, termo/descrição pt+en, `openedIn` ≠ `paidIn`); bloco citado existe, salvo `planned`;
pagamento nunca é pré-requisito da abertura (o grafo topológico sempre admite abrir antes de
pagar) e a abertura vem antes do pagamento na ordem do currículo; `v3-meta.json` com ids
existentes e chaves conhecidas; `layer` 0–7, `part` 0–6, `kind` no enum, `era` com 4 dígitos,
`asOf` `YYYY-MM` com ≤ 12 meses; paridade pt/en em `predecessor`, `rebuild` e `aiLab` (mesma
quantidade de `pitfalls`); `requires` acíclico; `layer` não-decrescente ao longo de `requires`
nas arestas já migradas.

**Modo `--strict` (Fase E):** 100% dos blocos em `v3-meta.json` com `layer`, `part` e `kind`;
todo `mecanismo`/`ferramenta` com `rebuild`; toda `ferramenta` com `asOf` válido; `aiLab` em
todo bloco; nenhuma promissória `planned`.

**Relatório (`--report`):** cobertura v3 por campo (blocos, layer, kind, era, asOf, predecessor,
rebuild, aiLab), dívida por lei, tabela de promissórias com status, distribuição de `kind`, e o
diagnóstico medido do conteúdo atual (parágrafos, interativos, menções a IA). É o número que
precisa cair a cada commit.

## 8. Estado e fases

| Fase | Escopo | Status |
|---|---|---|
| **A-1** | constituição, schema aditivo, livro-razão, sidecar, lint e relatório de dívida | entregue |
| A | migração dos agentes/SOUL + AGENTS.md para v3 | pendente |
| B | Partes 0–2 (~95 blocos), runtimes no navegador, componentes `BlackBoxLedger`/`LayerMap`/`AiLab`/`Rebuild` | pendente |
| C | remapear Partes 3–5 (algoritmos, SO, redes, bancos, engenharia) | pendente |
| D | especializações e campos novos (embarcados, mobile, quântica) + mini-GPT | pendente |
| E | avaliação: quiz 6–8 + rastreio + reconstrução aprovada como portão | pendente |

Os 107 blocos com metadado v3 nesta fase são **semente**: prova que o schema, o pipeline e o
lint funcionam de ponta a ponta. Os outros 143 continuam válidos sem nenhum campo v3.

## 9. Anti-metas

- **Não** é reescrever 250 blocos de uma vez: 1 bloco = 1 commit verde.
- **Não** é semear `layer`/`kind`/`era` em massa por chute: metadado errado é pior que ausente.
- **Não** é cadeado novo: o portão continua quiz 100% + vistos (parcial 80%/3 tentativas).
- **Não** é backend: prompt do `AiLab` é montado no cliente a partir do `localStorage`.
- **Não** é conteúdo inline pesado: runtime só carrega no bloco que precisa dele.
- **Não** é ordem nova no JSON sem lei: `fields.ts` + `requires` + livro-razão são a fonte;
  a Fase A unifica os três antes de mexer em conteúdo.
