# c14 — estado do bloco `html-css` (PT pronto)

## O que está pronto

`scratch/htmlcss_pt.json` (32 blocos de conteúdo, ~4,6 mil palavras PT).

- 6 degraus na ordem da casa, com subtítulo
- timeline: 4 itens, ordem cronológica, média de 140 chars
- keyTerms: 5, todos com ocorrência literal antes do glossário
- figures: 3, todas com página em `pt.wikipedia.org` verificada por HTTP 200
- 7 links wiki PT (o piso é 4)
- 2 exemplos de código: o par flexbox/grid/media e a página completa
- 0 travessão de IA em prosa, 0 mojibake, 0 erro de digitação
- `lint_articles_v3` só reprova por paridade (falta o EN, como esperado)

## Fatos verificados contra fonte

| fato | fonte |
|---|---|
| primeira página no CERN em 1991, Tim Berners-Lee | Wikipédia PT |
| Håkon Wium Lie nasceu 26 jul 1965 em Halden | CV oficial no w3.org |
| CSS proposto em 1994 no CERN | CV oficial no w3.org |
| **CSS1 = Recomendação W3C em dezembro de 1996** | w3.org/Style/CSS20/history.html |
| guerra de navegadores forçou o padrão | Wikipédia PT (Netscape) + w3.org |

Uma figura que eu tinha escrito foi **descartada na verificação**: Bert Bos
(co-criador do CSS) não tem página em `pt.wikipedia.org` (404), e a regra da casa é
pt → `pt.wikipedia.org`. Troquei pelo Netscape Navigator, que também rende uma
história melhor: a guerra dos navegadores é o que explica por que o CSS virou
norma em vez de ficar como mais um dialeto.

## Decisões de conteúdo

- **HTTP aparece como degrau dentro do bloco**, não como pré-requisito formal
  (`redes-http` é do campo de Redes, posição 8; o c14 é o 3, viola P4).
- **A regra mobile-first entra na Etapa 6**, não só na lista de armadilhas, porque
  é a prática que o exemplo usa.
- **O box-sizing e o colapso de margem** entram na Etapa 2 como as duas
  propriedades que explicam quase toda surpresa de leiaute. É o conteúdo que o
  bloco de hoje não tem e que trava quem está aprendendo.

## O que falta para fechar este bloco

1. Quiz 10q pt/en (`html-q1`…`html-q10`), tell ≤ 1.15 nos dois idiomas
2. Verificação do verbo em PT nowl (Erro 200) e no EN
3. Capa 16:9 do Commons, única contra `data/covers.json`
4. `meta.json` com `requires`/`depth`/`why`/`explainPrompt`/`buildsOn`
5. Aplicar, estrutura, FAQ, gates, commit

## Sobre o ritmo

Escrever um verbete bilíngue completo (PT + EN + quiz 10q + mídia) leva mais do
que cabe num turno. A ordem que funciona é: **um bloco por vez, até o fim
(incluindo quiz e mídia), commit verde, e só então o próximo**. Porque o
protocolo do projeto é `1 bloco = 1 commit`, e um rascunho pela metade não é
entregável.