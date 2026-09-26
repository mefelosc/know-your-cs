# Brief do rascunho de bloco do C1 (Campo 1, Matemática)

## Como usar este brief

Leia, nesta ordem: (1) este arquivo inteiro; (2) `memory.md`, seção "Campo 1";
(3) `docs/didatica-do-bloco.md` (a régua de didática do projeto);
(4) as pesquisas `bot/kyc-editor/notes/c1-pesquisa-*.md`, pelos recortes que o
índice "Fontes por bloco" (fim deste arquivo) aponta para o SEU bloco;
(5) os blocos de FORMA FINAL do C0 em `data/articles.pt.json` +
`data/quiz-v2.pt.json`: `proposicoes-e-conectivos`, `por-que-computar` e
`numeros-e-operacoes`; (6) `bot/kyc-editor/notes/c1-inventory.json` para a
herança de mídia dos blocos atuais do C1 (capas, vídeos e qids por bloco).

## Regras inegociáveis

- PT completo primeiro; EN traduzido (nunca copiado). Mesma estrutura de
  blocos, mesmos qids na mesma ordem, mesmo `correctIndex` pt/en por questão.
- Sem travessão em prosa nova. Exceções: headings `Etapa N — ...` /
  `Step N — ...` e o rótulo `Campo N — X`.
- Prosa cita campo por número ("Campo 1", "Campo 13"), nunca por nome de trilha.
- Zero código real (Python começa no Campo 2). Matemática em notação Unicode
  (10⁶, √2, Σ, ∈, ≤, ≡); sem LaTeX e sem `$...$` (o site não renderiza).
  Bloco `code` só se indispensável, com `"language": "text"`.
- Exemplo numérico concreto ANTES da definição abstrata em toda etapa que
  permitir.
- NUNCA inventar URL, nome, data, paper ou ID. Toda URL nova é ABERTA por você
  (HTTP 200, UA de navegador) e datada no `.meta.json`.
- Sem retratos de gente. `figures` = nome + links + texto. Imagens inline:
  diagramas e objetos, Commons PD/CC0, `thumburl` VERBATIM da API (`iiurlwidth`
  da tabela de larguras), + `credit` + `creditUrl`; pace >= 4s entre chamadas
  da API do Commons (429 é por IP: espere 30 a 60s e refaça).
- Rotas de estudo (TYSCS, OSSU, Khan, MIT) podem ser CITADAS no texto com URL
  verificada; nunca viram dever de casa.

## Herança de mídia (por status do bloco; o índice diz o caso do seu)

- MANTIDO: o bloco atual É a fonte. Reaproveite capa (`src`, `credit`,
  `creditUrl` verbatim; `alt`/`caption` podem ser reescritos), imagens boas e
  vídeos vivos; troque item fraco por candidata do banco de mídia.
- RENOMEADO: mesma regra, herdando do bloco ANTIGO (id no índice).
- NOVO: capa nova (Commons PD/CC0 verificada por você) e 2+ imagens inline
  novas ou dos doadores indicados (evite o MESMO `src` em dois blocos irmãos).

## Artigo (array JSON, ordem fixa)

1. `lede` (`text`): 2 a 3 frases, exemplo concreto antes do abstrato.
2. Seis etapas, nesta ordem, cada uma = `heading` + 2 a 4 `paragraph`:
   `Etapa 1 — A história primeiro: ...`, `Etapa 2 — Por dentro: ...`,
   `Etapa 3 — Na prática: ...`,
   `Etapa 4 — Onde isto se encaixa e para que serve: ...`,
   `Etapa 5 — Armadilhas clássicas: ...`, `Etapa 6 — Exemplo guiado: ...`.
   EN: `Step N — History first / How it works / In practice / Where this fits
   and what it is for / Classic traps / Guided example`.
   Links wiki no formato `[Rótulo](https://pt.wikipedia.org/...)` (EN:
   `en.wikipedia.org`), mínimo de 4 links nas etapas PT.
3. `image` ×2+ (`src, alt, caption, credit, creditUrl`), cada uma logo após o
   1º parágrafo de uma etapa, em etapas distintas.
4. `timeline` (`title`, `items` com 4 `{year, title, text}`): marcos
   VERIFICÁVEIS (âncoras no índice), 80 a 120 chars no `text`.
5. `keyTerms` (`title`, `items` com 5 `{term, text}`): cada `term` aparece
   LITERAL no texto das etapas antes do glossário.
6. `figures` (`title`, `items` 3+ `{name, years, role, text}`): pessoa ou
   objeto com página wiki existente (a que você abrir).
7. `video` (`title`, `type`, `youtubeId`): 1 embed por idioma, página
   `watch?v=` ABERTA (título e autor conferidos via oEmbed).
8. `callout` (`title`, `text`): takeaway de estudo em 1 a 2 frases.
9. `list` pode entrar dentro das etapas. O embed NÃO repete nenhuma URL da
   lista `videos` do bloco nem de nenhum outro bloco do atlas (grep).

## Quiz (array JSON, 10 questões)

- Ordem = 3 Fundamentos → 4 Aplicação → 3 Armadilhas (a "Parte 1/2/3" é
  derivada da posição pelo app; não existe campo `quizSection` nos dados).
- 8 `multiple` + 1 `ordering` + 1 `match`, com a forma EXATA de
  `proposicoes-e-conectivos`: `ordering` com `items` na ordem correta,
  `options: ["a","b","c","d"]`, `correctIndex: 0`; `match` com `pairs` de 4
  `{id: "p1"..., left, right}`, `options`, `correctIndex: 0`.
- Distratores plausíveis da MESMA categoria (número vizinho, definição
  confundida, sinal trocado, inverso); a correta não pode se destacar por
  comprimento: em PT E EN, `len(correta)/média(len(erradas)) <= 1.15`.
- `explanation` sempre preenchida; `correctIndex` igual em pt/en por questão,
  distribuído 2-2-2-2 nos 8 multiple.
- qids: coluna do índice. Bloco MANTIDO mantém os 10 qids atuais (mesmos ids,
  conteúdo reescrito). Renomeado/novo: prefixo novo da coluna (`<p>-q1` a
  `<p>-q10`).

## Meta (`.meta.json`) — chaves exatas

- `videosPt`, `videosEn`: 2 itens `{title, url, meta, desc}` (`title`/`url`
  verbatim do oEmbed; `desc` = por que vale o tempo; prefira 1 aula pontual +
  1 série/curso quando o banco oferecer). Playlist/canal fora do `watch?v=`
  PRECISA de `thumb` copiado VERBATIM da entrada atual do atlas.
- `cover`: `{src, alt{pt,en}, caption{pt,en}, credit, creditUrl}`.
- `requires` (lista), `buildsOn{pt,en}` (1 frase), `depth`: valores do índice.
- `verificacao`: lista `{titulo, autor, url, status, data}` para toda URL
  aberta (mídia nova, oEmbed, wikis do artigo, Commons), incluindo as
  candidatas rejeitadas com o motivo.

## Autochecagem obrigatória (rodar e mostrar no relatório)

1. `ls -la` dos 5 arquivos de entrega.
2. `tools/lint_articles_v3.check_topic` nos dois artigos (importe a função).
3. Tell de todas as múltiplas pt+en (nenhuma >= 1.15).
4. Dedup: grep dos IDs/URLs novas contra `data/videos.*.json`,
   `data/articles.*.json` e `data/quiz-v2.*.json` (prefixo de qid também).
5. Zero travessões fora de headings (grep `—`).

Entrega em `bot/kyc-editor/notes/`: `c1-<id>.article.pt.json`,
`c1-<id>.article.en.json`, `c1-<id>.quiz.pt.json`, `c1-<id>.quiz.en.json`,
`c1-<id>.meta.json`. NUNCA commitar. Resposta final: resumo curto + `ls`.

## Fontes por bloco (índice)

Legenda: Ordem = `c1-pesquisa-ordem.md` (§8.2 desenho/escopo, §9 âncoras,
§8.3 arestas); Livros = `c1-pesquisa-livros.md` (D = lista por bloco,
F = URLs); Trilhas = `c1-pesquisa-trilhas.md`; Mídia = `c1-pesquisa-midia-
{pt,en}.md` (temas 1..18); inv = `c1-inventory.json`.

### 1. fracoes-razoes-porcentagem — RENOMEADO (antigo: `fracoes-porcentagem`)
Escopo: fração, decimal e porcentagem como escritas do mesmo número; razão,
taxa, proporção; regra de três; variação percentual; arredondamento.
Fontes: Ordem §8.2-1 e §9; Livros D1 (FME vol. 1 cap. III + vol. 11);
Mídia Tema 1. meta: requires `[]` (raiz) · depth 1 · qids NOVOS `frp`.
Herança: capa e mídia do bloco antigo (inv).

### 2. potencias-raizes-logaritmos — RENOMEADO (antigo: `potencias-raizes`)
Escopo: potência e leis; raiz; notação científica; logaritmo como contagem de
multiplicações e suas leis; escala logarítmica.
Fontes: Ordem §8.2-2 e §9; Livros D2; Mídia Tema 2.
meta: requires `["fracoes-razoes-porcentagem"]` · depth 1 · qids NOVOS `prl`.
Herança: capa e mídia do bloco antigo.

### 3. algebra-basica — MANTIDO
Escopo: incógnita, expressão, termo; balança da igualdade; isolamento;
desigualdades; sistemas pequenos; substituição em fórmulas.
Fontes: Ordem §8.2-3 e §9; Livros D3; Mídia Tema 3.
meta: requires `["potencias-raizes-logaritmos"]` · depth 1 ·
qids ATUAIS `alg-q1..q10`.

### 4. funcoes-e-graficos — MANTIDO
Escopo: função como máquina; domínio e imagem; composição e inversa; plano
cartesiano; famílias (linear, quadrática, exponencial, logarítmica,
periódica); escala linear × logarítmica (dívida do bloco atual).
Fontes: Ordem §8.2-4 e §9; Livros D4; Mídia Tema 5.
meta: requires `["algebra-basica"]` · depth 2 · qids ATUAIS `frg-q1..q10`.

### 5. somas-e-series — NOVO (doadores: `notacao-matematica`, `recorrencias-series`)
Escopo: Σ e Π, índices e limites; linearidade; PA e PG; série geométrica
finita e infinita; harmônica; estimativa de somas.
Fontes: Ordem §8.2-5 e §9; Livros D13 (parte de somas); Mídia Temas 4 e 18.
meta: requires `["algebra-basica","funcoes-e-graficos"]` · depth 2 ·
qids NOVOS `ses`. Herança: mídia dos doadores (sem repetir `src` em irmãos).

### 6. logica-e-quantificadores — RENOMEADO (antigo: `logica-discreta`)
Escopo: revisão de conectivos; predicado; ∀/∃ e negação; equivalência
lógica; inferência válida; quadro hipótese/tese; ponte com condição e
invariante no código.
Fontes: Ordem §8.2-6 e §9; Livros D7; Mídia Tema 7.
meta: requires `["proposicoes-e-conectivos"]` · depth 1 · qids NOVOS `lq`.
Herança: capa e mídia do bloco antigo.

### 7. provas-e-contraexemplos — NOVO
Escopo: o que é prova; direta, contrapositiva, contradição, casos;
contraexemplo e desprova; existência e unicidade; igualdade de conjuntos;
panorama de prova assistida por computador.
Fontes: Ordem §8.2-7 e §9; Livros D8 e F; Mídia Tema 8.
meta: requires `["logica-e-quantificadores"]` · depth 2 · qids NOVOS `pce`.

### 8. conjuntos-relacoes-funcoes — RENOMEADO (antigo: `conjuntos-funcoes`)
Escopo: conjunto, pertinência e operações; produto cartesiano; relação e
propriedades; equivalência e ordem; função formal; cardinalidade finita.
Fontes: Ordem §8.2-8 e §9; Livros D9; Mídia Tema 6.
meta: requires `["logica-e-quantificadores","funcoes-e-graficos"]` · depth 2 ·
qids NOVOS `crf`. Herança: capa e mídia do bloco antigo.

### 9. inducao-e-recursao — NOVO (doador: `combinatoria-inducao`)
Escopo: indução fraca e forte; boa ordenação; definição recursiva e indução
estrutural; ímpares, Fibonacci, Hanói, corretude de laço.
Fontes: Ordem §8.2-9 e §9; Livros D10; Mídia Tema 9.
meta: requires `["provas-e-contraexemplos","conjuntos-relacoes-funcoes"]` ·
depth 2 · qids NOVOS `inr`. Herança: mídia do doador (sem repetir `src`).

### 10. contagem-e-combinatoria — NOVO (doador: `combinatoria-inducao`)
Escopo: princípios de produto e soma; permutação e combinação; binomiais e
Pascal; casa dos pombos; inclusão-exclusão; contagem dupla; contar caminhos
e strings.
Fontes: Ordem §8.2-10 e §9; Livros D12; Mídia Tema 10.
meta: requires `["conjuntos-relacoes-funcoes"]` · depth 2 · qids NOVOS `cbn`.
Herança: mídia do doador (sem repetir `src`).

### 11. teoria-numeros — MANTIDO
Escopo: divisibilidade e resto; MDC e Euclides; primos, crivo e TFA;
aritmética modular; inverso; Euler e Fermat; RSA como chegada.
Fontes: Ordem §8.2-11 e §9; Livros D11; Mídia Tema 11.
meta: requires `["inducao-e-recursao","contagem-e-combinatoria"]` · depth 2 ·
qids ATUAIS `tn-q1..q10`.

### 12. grafos-intro — MANTIDO
Escopo: vértice, aresta, grau; caminho e ciclo; conectividade; árvore, DAG e
ordenação topológica; representação; coloração; passeio de Euler.
Fontes: Ordem §8.2-12 e §9; Livros D14; Mídia Tema 17.
meta: requires `["conjuntos-relacoes-funcoes","inducao-e-recursao"]` ·
depth 2 · qids ATUAIS `gi-q1..q10`.

### 13. prob-estatistica — MANTIDO (absorve estatística descritiva)
Escopo: descritiva (tendência central, dispersão, percentis, histograma,
correlação != causa, amostragem e vieses) + probabilidade (espaço amostral,
condicional, independência, Bayes, variável aleatória, esperança por
indicadores, variância, lei dos grandes números).
Fontes: Ordem §8.2-13 e §9; Livros D15 e D16; Mídia Temas 12 e 13.
meta: requires `["contagem-e-combinatoria","somas-e-series"]` · depth 2 ·
qids ATUAIS `pr-q1..q10`.

### 14. algebra-linear — MANTIDO
Escopo: vetor e combinação; matriz como transformação; produto; sistema e
eliminação; determinante; autovalor e autovetor; ortogonalidade, projeção e
SVD (ideia).
Fontes: Ordem §8.2-14 e §9; Livros D17; Mídia Tema 14.
meta: requires `["algebra-basica","funcoes-e-graficos"]` · depth 2 ·
qids ATUAIS `al-q1..q10`.

### 15. calculo-otimizacao — MANTIDO
Escopo: taxa de variação e limite; derivada e regras; parcial, gradiente e
cadeia; máximo e mínimo, convexidade; descida de gradiente e passo; integral
como área (noção).
Fontes: Ordem §8.2-15 e §9; Livros D18; Mídia Temas 15 e 16.
meta: requires `["algebra-linear","funcoes-e-graficos"]` · depth 2 ·
qids ATUAIS `calc-q1..q10`.

### 16. big-o — MANTIDO
Escopo: crescimento de função; pior caso; O, Ω e Θ com quantificadores;
classes comuns; somar e multiplicar custo; medir × estimar.
Fontes: Ordem §8.2-16 e §9; Livros D19; Mídia Tema 18.
meta: requires `["somas-e-series","logica-e-quantificadores","funcoes-e-graficos"]` ·
depth 2 · qids ATUAIS `bo-q1..q10`.

### 17. recorrencias-divide-conquer — NOVO (doador: `recorrencias-series`)
Escopo: custo T(n); expansão e substituição; árvore de recursão; teorema
mestre; busca binária, merge sort e Hanói; recursão × iteração.
Fontes: Ordem §8.2-17 e §9; Livros D13 (parte de recorrências); Mídia Temas
18 e 9. meta: requires `["inducao-e-recursao","big-o"]` · depth 2 ·
qids NOVOS `rdc`. Herança: mídia do doador (sem repetir `src`).
