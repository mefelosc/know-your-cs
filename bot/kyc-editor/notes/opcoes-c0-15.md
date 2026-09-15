# Opções de currículo para o Campo 0 (refatoração completa) — 15/09

> Pedido: refatorar o C0 inteiro — ordem, aulas novas ("sinto que está devendo") e separação
> em **categorias de pré-requisito** (ex.: História da Computação → Introdução à Ciência da
> Computação → Matemática). Três opções abaixo; você escolhe (ou mistura).

**Estado de partida:** C0 com **16 blocos**, todos com quiz de 10 questões e mídia verificada:
`historia-da-computacao`, `babbage-ada-motores`, `von-neumann-modelo`, `transistor-moore`,
`era-mainframe-pc`, `unix-c-historia`, `internet-web-origens`, `como-estudar`,
`instalacao-ambiente`, `terminal-git`, `internet-como-funciona`, `numeros-codigos`,
`logica-discreta`, `ingles-tecnico`, `pesquisa-eficaz`, `comunidade-oss`.

**O que não entra nesta rodada:** outros campos; remoção de blocos existentes (nenhum sai sem
você mandar); qualquer URL/id não verificado (Commons PD + oEmbed + HTTP 200 são lei).

---

## Opção A — "Rampa enxuta" · 5 blocos novos · 21 no total · ~1 noite

Ideal se o objetivo é **chegar rápido ao Campo 1**: cobre o essencial sem inflar.

| # | Categoria (trilha) | Blocos |
|---|---|---|
| 1 | **História da computação** | 7 existentes (ábaco → internet) |
| 2 | **Introdução à Ciência da Computação** | ★`o-que-e-computacao` · ★`o-que-e-um-programa` · `numeros-codigos` · `internet-como-funciona` |
| 3 | **Método e oficina** | `como-estudar` · `instalacao-ambiente` · `terminal-git` · `ingles-tecnico` · `pesquisa-eficaz` · `comunidade-oss` |
| 4 | **Nivelamento matemático** | ★`numeros-e-operacoes` · ★`algebra-basica` · ★`funcoes-e-graficos` · `logica-discreta` |

**Blocos novos (5):** o que é computar (definição, algoritmo, máquina abstrata); o que é um
programa (do texto ao processo); números e operações; álgebra básica; funções e gráficos.

---

## Opção B — "Rampa completa" · 10–11 novos · 26–27 no total · 2–3 noites ⭐ recomendada

Responde ao "está devendo": cada categoria fica **completa** e o campo vira um guia de
pré-requisitos de verdade.

| # | Categoria (trilha) | Blocos |
|---|---|---|
| 1 | **História da computação** | 7 existentes |
| 2 | **Introdução à Ciência da Computação** | ★`o-que-e-computacao` · ★`anatomia-do-computador` · ★`o-que-e-um-programa` · ★`limites-da-computacao` · `numeros-codigos` · `internet-como-funciona` |
| 3 | **Método, oficina e língua** | 6 existentes (`como-estudar` → `comunidade-oss`) |
| 4 | **Nivelamento matemático** | ★`numeros-e-operacoes` · ★`fracoes-porcentagem` · ★`potencias-raizes` · ★`algebra-basica` · ★`funcoes-e-graficos` · ★`notacao-matematica` |
| 5 | **Lógica e prova** | ★`proposicoes-e-conectivos` · `logica-discreta` |

**Blocos novos (10–11):**
- *Intro CC*: o que é computar (algoritmo, máquina abstrata, o que é "computável" sem entrar em
  Turing formal); anatomia do computador (CPU, memória, I/O, periféricos: o mapa físico);
  o que é um programa (código-fonte → compilação/interpretação → processo, sem rigor de C8);
  limites da computação (existe problema que nenhuma máquina resolve: o teaser honesto).
- *Matemática*: números e operações; frações, decimais e porcentagem; potências, raízes e
  notação científica; álgebra (expressões, equações, manipulação); funções e gráficos; leitura
  de notação (somatórios, índices, conjuntos, "para todo/existe").
- *Lógica*: proposições e conectivos (a base que `logica-discreta` hoje assume e pula).

---

## Opção C — "Rampa mão na massa" · 8 novos · 24 no total · ~2 noites

Mesma espinha (história → intro CC → oficina → nivelamento), mas termina com uma categoria de
**prática desde o dia 1**: o aluno sai do C0 com algo **rodando e versionado**.

| # | Categoria (trilha) | Blocos |
|---|---|---|
| 1 | **História da computação** | 7 existentes |
| 2 | **Introdução à Ciência da Computação** | ★`o-que-e-computacao` · ★`o-que-e-um-programa` · `numeros-codigos` · `internet-como-funciona` |
| 3 | **Método e oficina** | 6 existentes |
| 4 | **Prática desde o dia 1** | ★`primeiro-programa` · ★`primeiro-erro` · ★`primeiro-repositorio` |
| 5 | **Nivelamento matemático e lógico** | ★`numeros-e-operacoes` · ★`algebra-basica` · ★`notacao-matematica` · `logica-discreta` |

**Blocos novos (8):** os de A (5) + primeiro programa guiado, depurar o primeiro erro, primeiro
repositório (usar o git do bloco anterior).

---

## Opção D — sob medida

Você pode combinar: ex. **B com a categoria de prática do C**, ou **B sem a categoria de
lógica**, ou A com matemática completa. Basta dizer o que entra e o que sai.

---

## Como eu executo a escolhida (madrugada)

1. **Commit 1 (rápido):** nova ordem + categorias (trilhas) do C0 em `fields.ts`/`trilhas.ts`,
   com os 16 blocos existentes já reposicionados e testado.
2. **Depois, 1 bloco novo = 1 commit verde**, na ordem do currículo: cada bloco entra com
   **verbete completo pt/en** (lede → história → timeline 4 → contexto → uso → exemplos →
   termos-chave → vídeo → callout), **quiz de 10 questões** parelho (gabarito 25/25/25/25,
   distratores do mesmo tamanho), **capa** Commons domínio público verificada na API,
   **vídeos** PT e EN provados por oEmbed, **2 leituras** com HTTP 200 e **1 livro** canônico.
3. **Gates em cada commit:** `npm test` · `svelte-check` · `build` · `lint_requires` ·
   `lint_articles_v3` · preview renderizando.
4. **Se a noite não cobrir todos os blocos**, entrego os primeiros N e deixo o resto na fila,
   com o relatório dizendo exatamente onde parou (nada de "não consegui continuar").
5. **Relatório de manhã:** o que entrou, o que mudou de lugar, o que ficou na fila e os
   números (blocos, questões, mídia verificada).

## Perguntas para escolher

1. **Qual opção?** (A enxuta · B completa ⭐ · C mão na massa · D sob medida)
2. **A história abre o campo?** (mantenho; se preferir, oficina/nivelamento vêm antes)
3. **Algum bloco novo para cortar ou acrescentar?** (`mulheres-na-computacao`,
   `geometria-trigonometria`, `leitura-ativa`, `mapa-da-jornada` ficaram fora das três opções —
   posso incluir em qualquer uma)
