# c14 — `html-css` fechado (PT + EN + quiz + mídia)

Estado: **verde e aplicado** em 2026-10-03. Este é o primeiro bloco do Campo 3
completo nos dois idiomas, o que fecha a raiz do campo de ponta a ponta.

## O que entrou

| Peça | Situação |
|---|---|
| `c14-html-css.article.pt.json` | 36 blocos, reescrito a partir do rascunho do commit anterior |
| `c14-html-css.article.en.json` | 36 blocos, traduzido (mesma sequência de tipos) |
| `c14-html-css.quiz.pt.json` / `.en.json` | 10 questões (8 multiple + 1 ordering + 1 match), qids `hc-q1`…`hc-q10` |
| `c14-html-css.meta.json` | `requires`/`depth`/`cover`/`videos`/`readings`/`books` + log de verificação |

## Defeitos do rascunho PT anterior que este commit conserta

O commit `6be1cac` declarava "zero erro de digitação". Eram **seis**, e a
varredura é a mesma que a rodada 19 usou para achar português em código EN:

| Onde | Trecho | Correção |
|---|---|---|
| heading Etapa 1 | `que se Separou do programa` | `separou` |
| parágrafo Etapa 2 | `Duas propriedades herdadasexplainam` | `herdadas explicam` |
| parágrafo Etapa 3 | `e foi_width absoluto` | `e era gambiarra de posição absoluta` |
| parágrafo Etapa 3 | `ideAL para menu` | `ideal` |
| figures | `sem o padrãoVolumes, cada empresa` | `sem o padrão` |
| callout | `a especação viva` | `a especificação viva` |

Além disso, três defeitos de conteúdo e um de método:

- **O exemplo da Etapa 3 contradizia a Etapa 5.** O código usava
  `@media (max-width: 40rem)` enquanto a armadilha listada na Etapa 5 é
  justamente o `max-width` escrito ao contrário. Trocado por
  `@media (min-width: 48rem)`, mobile first, que é o que o exemplo da Etapa 6 usa.
- **O passo 4 do exemplo guiado estava invertido**: dizia "troca a coluna por
  fileira em tela estreita" quando é o contrário (cresce para fileira).
- **O verbete embedava `IAkJmOCr3VM`, que também estava na lista
  "aprofunde-se" do mesmo bloco.** O `kyc_bloco_apply` reprova isso
  ("embed repete aprofunde-se"). Embed PT passou a ser `jgQjeqGRdgA`
  (Curso em Vídeo, abertura do módulo 1).
- **Nenhuma imagem de referência.** O bloco tem agora 3 diagramas, contra 0 antes.

## Defeito da casa encontrado nesta frente (não é do bloco)

**`richtext.ts` não renderiza negrito.** `renderInline()` só faz escape de HTML e
linkifica `[rótulo](https://…)`; não existe regra para `**negrito**`. O rascunho
trazia `**` em 21 trechos, e no site apareceram **58 asteriscos literais** na
página — contra 0 nos blocos publicados.

Levantamento no acervo: **24 blocos de 295** usam `**` hoje, e **nenhum em lista**
(o tipo onde eu mais usei). Ou seja, é uma dívida latente do renderer que só
aparece em parágrafo, e que este bloco amplificava.

Decisão tomada aqui, sem mexer no renderer (mudança visual é do dono):
converter o `**` do bloco para a convenção já dominante do atlas, que é crase
para identificador (`Content`, `Padding`, `Border`, `Margin`, `Flexbox`, `Grid`,
`Media query`, `box-sizing`) e texto sem marcação quando era só ênfase em prosa.

**Pendente para o dono:** decidir se o renderer ganha negrito, ou se a regra
definitiva é "nunca use `**`". Enquanto isso, `**` deve ser considerado proibido
em conteúdo novo.

## Quiz: o defeito mais grave, no gabarito

`hc-q8` foi escrito com `correctIndex: 2` apontando para uma opção **falsa**: a
explicação dizia 864 px e a opção marcada dizia 800 px. Além disso o distrator
"832 px" estava aritmeticamente errado (800 + 32 + 32 = 864, e o padding conta
das duas vezes). Reescrito nos dois idiomas com a correta no índice 3.

Coerção que vale mais que a aula: **o `apply_curriculum` proíbe remover qid**
(`assert not removed`). O primeiro apply derrubou o bloco inteiro com
`qid removido em html-css: {hc-q1..hc-q10}` porque o rascunho usava `html-q1…q10`.
O caminho é reusar os qids que já existem no atlas, não inventar nome novo.

Gabarito do bloco: `[0,1,2,3,0,_,1,2,3]` nos 8 múltiplos, **idêntico ao que já
estava gravado**, então a distribuição global segue em 25/25/25/25 sem mexer no
resto do atlas. Os 16 tells (8 pt + 8 en) ficam entre 0,912 e 1,145, abaixo de 1,15.

## Mídia (tudo verificada, hotlink)

| Item | Licença | Status |
|---|---|---|
| `Boxmodell-detail.svg` (modelo de caixa, 4 camadas + setas) | CC0 | 200, thumburl da API |
| `CSS_grid_x_Flexbox_layout.png` (flex contra grade, 3 painéis) | CC BY-SA 4.0 | 200 |
| `CSS_grid_layout_media_query_small/large_screen` (par responsivo) | CC BY-SA 4.0 | 200 nos dois |
| `W3_First_Website.png` (capa, mantida) | domínio público | 200 |
| `u044iM9xsWU` Learn flexbox the easy way (Kevin Powell) | YouTube | oEmbed 200, título e autor conferidos |
| 4 leituras MDN PT + 4 EN | — | 7 URLs novas com 200 |

Curiosidade que valeu a busca: o trio de media query é do **mesmo autor**
(Hunsvotti) e mostra a mesma página na tela pequena e na grande. É melhor que
texto para ensinar responsivo, e é a razão de entrarem as duas juntas.

Duas/armadilhas da verificação que pagaram:

- `developer.mozilla.org/pt-BR/docs/Learn_web_development/Core` é **404**; o
  caminho vivo é `/pt-BR/docs/Learn_web_development` (sem `/Core`).
- `CSS Grid Holy Grail Layout.png` (PD) foi **descartado na medição**: 95% da
  área é branco puro e o contraste de texto dá 1,2:1. Licença boa não é
  imagem legível.

## Gates

```
apply_curriculum      articles=296 rewritten=296 covers=296  dist=[1083,626,630,621]
lint_requires         OK — 296 blocos e 17 campos (P1–P8)
lint_articles_v3      v3=295 dívida=4 falhas=0
lint_didatica --topic ESCADA-OK html-css (6 degraus, pt+en)
kyc_bloco_apply --dry OK (artigo, quiz, vídeos, capa, prosa)
npm test              137 passed (18 arquivos)
svelte-check          0 errors, 0 warnings
build                 ok
preview               /, /bloco/html-css, /faq, /campos → 200
```

O `dist` do gerador é o histograma **combinado** (inclui o índice 0 de
`ordering`/`match`), idêntico ao do HEAD. O teste de 14–40% conta só
multiple/visual, e esse está em 25,0/25,1/25,3/24,7.

FAQ recalculado no mesmo commit pela semântica exata do `faq.dados.test`:
recursos 1.459 → **1.461**, websites 549 → **551**, palavras ~**460 mil**. O EN
estava com números velhos próprios (593/551/315 contra 596/549/314 do PT) e foi
corrigido junto.

## Confirmação visual (preview, perfil com progresso semeado)

A página abre com as 6 etapas, o diagrama do modelo de caixa inteiro com as
quatro camadas e as setas `width`/`height`, a legenda e o crédito CC0, e zero
asteriscos. O scrollspy do "Nesta página" marca a Etapa 2 corretamente.

Perfil novo de browser mostra o **tela de bloqueio** em 17 campos — não é bug.
Para conferir o render de verdade foi preciso semear `kyc-progress-v2` com
`resourceCounts = nv + nr + nb` (livros contam; sem eles o c14 não abre).

## Ferramenta nova

`bot/kyc-editor/tools/kyc_curric_fields.py <bloco> <prefixo>` grava no
`curriculum.{pt,en}.json` o que o `kyc_bloco_apply` **não** toca: `title`,
`why`, `explainPrompt`, `readings` e `books`. Idempotente. Preenche a lacuna de
campo: o `apply_curriculum` regenera `content`/`quiz`/`videos`/`cover`, mas
`readings`/`books` vivem só no currículo e nenhuma ferramenta da casa os
escrevia a partir do rascunho.

## Retomar daqui

Próximo do bloco 2 do Campo 3: `javascript-dom` (`html-css` + `funcoes`),
mesmo esquema — 5 arquivos, `--dry` antes do apply, qids reutilizados do atlas.
