# Fechamento da escada didática — as duas linhas do tempo restantes + auditoria dos 274 migrados

Repo: `/home/felos/projects/foss/know-your-cs` · base: `cf8a907` (c11, c13 e c15 na escada, 274 blocos)
Nenhum arquivo de `data/`, `src/` ou `static/` foi tocado. Só `bot/kyc-editor/notes/`.

---

## Parte 1 — as duas linhas do tempo que faltavam

Escrito em `bot/kyc-editor/notes/fecho-timeline.json`, no formato
`{topic: {lang: {type, title, items}}}`, pronto para inserir.

**Schema dos itens:** `{year, title, text}` — o canônico do acervo, não o `{date, text}` do
brief. Todos os 1.284 itens de timeline dos 287 blocos usam `year`/`title`/`text`, o
renderer lê `item.year` e o `lint_articles_v3` ordena por `year`; um item com `date`
quebraria a checagem cronológica e sairia sem título na tela. O `title` do bloco segue o
padrão por idioma (`Linha do tempo` / `Timeline`), como nos outros 285.

Eram os **únicos 2 dos 287 blocos** sem `timeline` (confirmado por varredura nos dois
`data/articles.*.json`). Onde inserir: **imediatamente antes do `keyTerms`**, o que
preserva a ordem canônica do fecho (timeline → keyTerms → figures → video → callout):

| bloco | idioma | índice de inserção | vira |
|---|---|---|---|
| `introducao-ao-git` (c0) | pt / en | 26 (antes do `keyTerms`) | 30 → 31 blocos |
| `git-no-dia-a-dia` (c0) | pt / en | 27 (antes do `keyTerms`) | 31 → 32 blocos |

### Os quatro marcos escolhidos

**`introducao-ao-git`** (o modelo mental e o ciclo diário): a história da ferramenta
aplicada à ideia de "foto do projeto".

| ano | marco | a decisão que o marco explica |
|---|---|---|
| 1972 | SCCS | guardar diferenças em vez de cópias inteiras: histórico deixa de custar o disco todo |
| 1990 | CVS | repositório central + ciclo de atualizar/editar/registrar o conjunto |
| 2000 | Subversion | commit atômico e número de revisão único do repositório: a foto vira confiável |
| 2005 | Git | o índice entre a árvore de trabalho e o histórico: escolher arquivo por arquivo o que entra |

**`git-no-dia-a-dia`** (branch, merge, conflito, remoto): a história da costura entre
linhas de trabalho.

| ano | marco | a decisão que o marco explica |
|---|---|---|
| 2000 | Subversion | ramo barato no servidor, mas merge ainda manual (anotar revisões na mão) |
| 2005 | Git | merge gravado no grafo com dois pais: o repositório sabe o que já foi integrado |
| 2019 | git 2.23 | `git checkout` parte em `git switch` + `git restore`, um trabalho cada |
| 2020 | GitHub | `main` no lugar de `master` como padrão de repositório novo; o git ganha config para o nome |

### Por que esses e não outros

- **Cada marco evita repetir a prosa.** A prosa de `introducao-ao-git` já descreve as
  três áreas e o hash; a de `git-no-dia-a-dia` já diz que nos anos 1990 a branch copiava
  a pasta e que o git fez da branch um ponteiro. Os marcos entram só onde acrescentam a
  **data e a consequência** (diferenças vs. cópias; atomicidade; origem do índice;
  contabilidade manual do merge; origem dos comandos `switch`/`restore`; renomeação do
  padrão).
- **GitHub 2008 ficou de fora de propósito**: já está nas `figures` dos dois blocos
  ("Fez do pull request uma unidade de conversa revisável") e nas timelines de
  `historia-do-git` (2008) e `git-avancado` (2008). Repetir seria eco, não história.
- **Datas conferidas na fonte** (não inventadas): SCCS em 1972 por Marc Rochkind, no
  Bell Labs; RCS 1982 por Walter Tichy; CVS com Brian Berliner (1990); Subversion criada
  pela CollabNet em 2000 (commit atômico é a vantagem-chave da versão); git 2.23 em
  agosto de 2019 introduz `git switch`/`git restore`; em 1º de outubro de 2020 o GitHub
  passa a criar repositórios com `main` (git 2.28, julho/2020, adiciona `init.defaultBranch`).

### Verificação das timelines (montagem em memória, sem escrever em `data/`)

`/tmp/fecho/valida_timelines.py` insere cada timeline no índice certo **em memória** e roda
`lint_articles_v3.check_topic` no bloco montado — a checagem que reprova o bloco inteiro:

```
introducao-ao-git  [pt] índice 26 | 4 marcos | média 272 chars | anos [1972,1990,2000,2005] | cronológico=True | check_topic OK
introducao-ao-git  [en] índice 26 | 4 marcos | média 266 chars | anos [1972,1990,2000,2005] | cronológico=True | check_topic OK
git-no-dia-a-dia   [pt] índice 27 | 4 marcos | média 267 chars | anos [2000,2005,2019,2020] | cronológico=True | check_topic OK
git-no-dia-a-dia   [en] índice 27 | 4 marcos | média 264 chars | anos [2000,2005,2019,2020] | cronológico=True | check_topic OK
tipos pt == en: True nos dois blocos
FALHAS: 0
```

- média dos textos bem acima dos 60 chars do lint (264–272);
- ordem cronológica em pt = en, mesmos quatro marcos e na mesma ordem;
- nada de travessão de IA (`—`); quotes tipográficas, como no resto do acervo;
- `keyTerms` continua ensinado antes do corte (a timeline entra depois de toda a prosa,
  então `steps_text()` do lint não muda);
- a sequência de tipos pt/en segue idêntica (regra 6 do V3).

---

## Parte 2 — auditoria mecânica dos 274 blocos migrados

Script: `/tmp/fecho/audit_fechamento.py` (saída bruta em `/tmp/fecho/auditoria.json`).

### Universo

16 campos migrados (`c0, c1, c2, c3, c4, c4b, c5, c6, c7, c8, c9, c10, c11, c13, c14, c15`)
= **274 blocos**; só **c12 (segurança, 13 blocos)** está fora da escada. Bate com o
`lint_didatica`: `escada=274 fora=13 total=287`.

### Lints

| comando | saída | resultado |
|---|---|---|
| `python3 tools/lint_didatica.py --strict` | `escada=274 fora=13 total=287`, 274 linhas `ESCADA-OK`, 0 `ESCADA-FALHA` | **exit 0** (verde) |
| `python3 tools/lint_articles_v3.py` (bônus) | `v3=287 dívida=0 falhas=0` | **exit 0** (verde) |

### Checagem por bloco × idioma (548 = 274 × 2)

| regra | passou | universo | % |
|---|---|---|---|
| primeiro bloco é `lede` | 548 | 548 | 100% |
| último bloco é `callout` | 548 | 548 | 100% |
| existe `keyTerms` | 548 | 548 | 100% |
| existe `figures` | 548 | 548 | 100% |
| existe `video` (embed inline) | 548 | 548 | 100% |
| ≥ 2 imagens (`image`, Commons) | 548 | 548 | 100% |
| ≥ 2 vídeos no bloco em `data/curriculum.pt.json` | 548 | 548 | 100% |
| ordem canônica do fecho (timeline → keyTerms → figures → video → callout) | 542 | 548 | 98,9% |
| paridade pt/en (tipos na mesma ordem, contagem de blocos, vídeos, quiz) | 274 tópicos | 274 | 100% |

Mínimos observados: **2 imagens** e **2 vídeos** no currículo — ninguém abaixo disso.

Distribuição (por idioma; 548 linhas):

- imagens por bloco: 2 → 442 · 3 → 56 · 4 → 32 · 5 → 16 · 7 → 2 (**total 1.274/2 = 637**);
- vídeos no currículo: 2 → 544 · 3 → 4 (**total 1.100/2 = 550**);
- quiz: 5.480/548 = **10 questões por bloco por idioma**.

### Por campo (blocos · imagens · vídeos · questões, somando pt+en)

| campo | blocos | imagens | vídeos | questões |
|---|---|---|---|---|
| c0 | 31 | 200 | 124 | 620 |
| c1 | 9 | 78 | 36 | 180 |
| c2 | 9 | 56 | 38 | 180 |
| c3 | 12 | 50 | 48 | 240 |
| c4 | 25 | 104 | 100 | 500 |
| c4b | 18 | 72 | 72 | 360 |
| c5 | 27 | 114 | 108 | 540 |
| c6 | 10 | 40 | 40 | 200 |
| c7 | 11 | 50 | 44 | 220 |
| c8 | 18 | 76 | 72 | 360 |
| c9 | 13 | 56 | 52 | 260 |
| c10 | 10 | 42 | 40 | 200 |
| c11 | 19 | 82 | 76 | 380 |
| c13 | 45 | 186 | 182 | 900 |
| c14 | 7 | 28 | 28 | 140 |
| c15 | 10 | 40 | 40 | 200 |
| **total** | **274** | **1.274** | **1.100** | **5.480** |

### Exceções (6 linhas = 3 blocos)

**1) Exceção esperada, resolvida pela Parte 1** — `introducao-ao-git` e
`git-no-dia-a-dia` (pt e en): o fecho é `keyTerms → figures → video → callout`, **falta o
`timeline`**. São exatamente os dois blocos das timelines escritas acima. Aplicando a
Parte 1, caem para 548/548 na coluna da ordem canônica (0 exceções nesses dois).

**2) Exceção real, fora do escopo da Parte 1** — `paradigmas` (c8), **pt e en**:

```
ordem do fecho = [timeline, keyTerms, figures, video, video, callout]
                         divergência: dois blocos `video` consecutivos
```

Os índices 29 e 30 do verbete são dois embeds inline, nos dois idiomas:

- pt: `jmwzuLAUgOE` ("Programação Funcional", Dev Dá Certo!) + `wilTcKjG3CI`
  ("As 10 Linguagens mais populares do mercado", CeV Responde #054)
- en: `LnX3B9oaKzw` ("Functional Programming & Haskell", Computerphile) +
  `9uW6B9LPntY` ("A brief history of programming", Fireship)

A régua do fecho prevê **um** `video`; e o segundo embed de pt (um responde-a-perguntas
sobre linguagens populares) não é explicador do bloco, ao contrário do segundo de en
(um vídeo de história, que combina com o `timeline`). Não colide com o teste
`article embeds never repeat in aprofund-se lists` (nenhum dos dois repete a lista
`videos` do currículo) e não quebra lint nenhum, então é **desvio cosmético**: o dono
decide se remove o embed extra de pt, remove dos dois ou aceita dois embeds como padrão
novo. Fica registrado aqui, não corrigido (limite da tarefa: só escrever em `notes/`).

### Notas de método

- Tudo foi medido **no dado real** (`data/articles.{pt,en}.json` + `data/curriculum.pt.json`),
  não em listas de lote antigas.
- A auditoria roda em cima do estado atual; depois de aplicar as duas timelines, os
  únicos itens que mudam são os 4 casos do item 1 acima (de 6 para 2 linhas de exceção)
  e `introducao-ao-git`/`git-no-dia-a-dia` ganham `timeline` no fecho.

### Pendências que sobraram (nomeadas, para o dono)

1. Aplicar `fecho-timeline.json` nos dois blocos (índices 26 e 27, antes do `keyTerms`)
   e recolocar `introducao-ao-git`/`git-no-dia-a-dia` na contagem verde do
   `lint_articles_v3` (já validado em memória, sem falhas).
2. Decidir o destino do `video` duplicado de `paradigmas` (c8).
3. c12 (13 blocos de segurança) continua fora da escada: é o próximo lote.
