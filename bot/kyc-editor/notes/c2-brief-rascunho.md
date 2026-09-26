# Brief do rascunho de bloco do C2 (Campo 2, Programação em Python)

## Como usar este brief

Leia, nesta ordem: (1) este arquivo inteiro; (2) `c2-plano.md` (desenho adotado,
§1–§2) e `docs/didatica-do-bloco.md` (a régua de didática); (3) `memory.md`
(seções "Campo 0" e "Campo 1": as decisões das reformas anteriores);
(4) as pesquisas `bot/kyc-editor/notes/c2-pesquisa-*.md`, pelos recortes que o
índice "Fontes por bloco" aponta para o SEU bloco; (5) blocos de FORMA FINAL em
`data/articles.pt.json` + `data/quiz-v2.pt.json`: `pensamento-computacional` e
`primeiro-repositorio` (C0), `big-o` e `recorrencias-divide-conquer` (C1), e os
blocos atuais do C2 (`python-basico`, `estruturas-essenciais`, `pacotes-ambientes`
…) para a herança; (6) `c2-inventory.json` (herança de capa/vídeos/qids/imagens),
**`c2-videos.json`** (SEU bloco: 2 vídeos pt + 2 en + embeds), **`c2-leituras.json`**
(leituras e livros do SEU bloco, pt/en) e `c2-pool-imagens.json` (candidatas do
Commons para os blocos novos).

## Regras inegociáveis

- PT completo primeiro; EN traduzido (nunca copiado). Mesma estrutura de
  blocos, mesmos qids na mesma ordem, mesmo `correctIndex` pt/en por questão.
- Sem travessão em prosa nova. Exceções: headings `Etapa N — ...` /
  `Step N — ...` e o rótulo `Campo N — X` / `Field N — X`.
- Ao citar outro campo, use o NÚMERO EXIBIDO na Jornada (posição, não o id
  interno): c0→**Campo 0**, c1→**Campo 1**, c2→**Campo 2**, c14→**Campo 3
  (Aplicadas)**, c3→**Campo 4 (Algoritmos)**, c4→**Campo 5 (Sistemas
  digitais)**, c4b→**Campo 6 (Arquitetura e organização)**, c5→**Campo 7
  (Sistemas Operacionais)**, c6→**Campo 8 (Redes)**, c7→**Campo 9 (Bancos de
  Dados)**, c8→**Campo 10 (Linguagens)**, c9→**Campo 11 (Engenharia)**,
  c10→**Campo 12 (Teoria)**, c11→**Campo 13 (Distribuídos)**, c12→**Campo 14
  (Segurança)**, c13→**Campo 15 (IA)**, c15→**Campo 16 (Fluência)**.
- **Código é Python de verdade.** Este é o primeiro campo com código: blocos
  `{"type": "code", "language": "python", "code": "..."}` rodáveis, anotados com
  comentários `#`. Nada de pseudocódigo; sem frameworks, datascience, async; a
  biblioteca padrão só a que o escopo do bloco define (`c2-pesquisa-ordem.md`
  §7, pergunta 4).
- Matemática ocasional em notação Unicode (O(n²), ≤, ∈, 10⁶); sem LaTeX e sem
  `$...$`.
- NUNCA inventar URL, nome, data, paper ou ID. Toda URL nova é ABERTA por você
  (HTTP 200, UA de navegador) e datada no `.meta.json`.
- Sem retratos de gente. `figures` = nome + links + texto (ZERO `src`). Imagens
  inline: diagramas/objetos do Commons, domínio público/CC0, `thumburl`
  VERBATIM devolvida pela API (`iiurlwidth=960`; nunca montar na mão), +
  `credit` + `creditUrl`; pausa ≥ 4s entre chamadas; 429 é por IP (espere 30 a
  60s e refaça).
- Rotas de estudo (CS50P, MIT 6.100L/6.0001, Think Python, Py4E, Missing
  Semester) podem ser CITADAS no texto com URL verificada; nunca viram dever de
  casa.

## Herança de mídia (o índice diz o caso do seu bloco)

- **MANTIDO** (`pa`, `es`, `oo`, `tm`, `dbg`, `td`): o bloco atual É a fonte.
  Reaproveite capa (`src`, `credit`, `creditUrl` verbatim; `alt`/`caption`
  podem ser reescritos) e imagens boas; os vídeos seguem o veredito FICA/SAI dos
  bancos, já resolvido em `c2-videos.json`.
- **RENOMEADO** (`regex` ← `regex-ferramentas`): herda capa/imagens e os qids
  `rx-*`; o escopo encolhe (o kit de terminal sai; destino Campo 7).
- **NOVO** (`cf`, `st`, `fn`, `arq`, `itg`, `prj`): capa e imagens novas do
  `c2-pool-imagens.json` (pode completar com busca própria, Commons, mesmas
  regras). `cf`, `st`, `fn` também podem herdar imagens do `python-basico`
  (doador) sem repetir o MESMO `src` em dois blocos irmãos.
- **`python-basico`** encolhe e mantém a capa; distribui as imagens antigas
  entre `py`/`cf`/`st`/`fn` quando fizer sentido (o doador tem 4).

## Artigo (array JSON, ordem fixa)

1. `lede` (`text`): 2 a 3 frases, exemplo concreto antes do abstrato (aqui o
   exemplo é um comportamento de programa ou uma saída).
2. Seis etapas, nesta ordem, cada uma = `heading` + 2 a 4 `paragraph`:
   `Etapa 1 — A história primeiro: ...`, `Etapa 2 — Por dentro: ...`,
   `Etapa 3 — Na prática: ...`,
   `Etapa 4 — Onde isto se encaixa e para que serve: ...`,
   `Etapa 5 — Armadilhas clássicas: ...`, `Etapa 6 — Exemplo guiado: ...`.
   EN: `Step N — History first / How it works / In practice / Where this fits
   and what it is for / Classic traps / Guided example`.
   Links wiki no formato `[Rótulo](https://pt.wikipedia.org/...)` (EN:
   `en.wikipedia.org`), mínimo de 4 links nas etapas PT.
   - **Etapa 3** tem ≥1 bloco `code` Python anotado (o passo a passo rodável).
   - **Etapa 6** guia um programa pequeno de ponta a ponta, com a saída na mão
     e o gabarito comentado.
   - **Etapa 4** aponta os blocos vizinhos (do campo) e os consumidores
     externos pelo número exibido (ex.: o Campo 4 de Algoritmos cobra escolher
     estrutura; o Campo 9 de Bancos cobra ler arquivo…).
3. `image` ×2+ (`src, alt, caption, credit, creditUrl`), cada uma logo após o
   1º parágrafo de uma etapa, em etapas distintas.
4. `timeline` (`title`, `items` com 4 `{year, title, text}`), marcos
   VERIFICÁVEIS; use `c2-pesquisa-historia.md` §3 quando o bloco tiver linha
   pronta; para os blocos novos, pesquise com fonte aberta. `text` de 80 a 120
   chars.
5. `keyTerms` (`title`, `items` com 5 `{term, text}`): cada `term` aparece
   LITERAL no texto das etapas antes do glossário.
6. `figures` (`title`, `items` 3+ `{name, years, role, text}`): pessoa, obra ou
   objeto com página wiki existente (a que você abrir). Sem `src`.
7. `video` (`title`, `type`, `youtubeId`): 1 embed por idioma, exatamente o do
   `c2-videos.json` do seu bloco; página `watch?v=` aberta (título e autor via
   oEmbed). O embed NÃO repete nenhuma URL da lista `videos` do bloco nem de
   outro bloco do atlas.
8. `callout "Mão na massa"` (`title`, `text`): o contrato de prática do bloco:
   enunciado de 1 frase + 3 casos de teste (entrada → saída esperada) + uma
   dica apontando a doc. O gabarito comentado vive na Etapa 6.
9. `callout "Para levar"` (`title`, `text`): takeaway de estudo em 1 a 2 frases.
10. `list` pode entrar dentro das etapas.

## Quiz (array JSON, 10 questões)

- Ordem = 3 Fundamentos → 4 Aplicação → 3 Armadilhas (as "Partes" são derivadas
  da posição pelo app; não existe campo `quizSection` nos dados).
- 8 `multiple` + 1 `ordering` + 1 `match`, com a forma EXATA do C1: `ordering`
  com `items` na ordem correta, `options: ["a","b","c","d"]`, `correctIndex: 0`;
  `match` com `pairs` de 4 `{id: "p1"..., left, right}`, `options`,
  `correctIndex: 0`.
- No C2 a questão cobra CÓDIGO: prever saída, apontar o erro, escolher o
  trecho, completar a expressão. Trechos inline com crase (`` `x = [1, 2]` ``).
- Distratores plausíveis da MESMA categoria; a correta não se destaca: em PT E
  EN, `len(correta)/média(len(erradas)) <= 1.15`. `explanation` sempre
  preenchida; `correctIndex` igual em pt/en, distribuído 2-2-2-2 nos múltiplos.
- qids: `py/cf/st/fn/es/arq/dbg/pa/td/oo/tm/itg/rx/prj` (`-q1` a `-q10`).
  Bloco MANTIDO mantém os 10 qids atuais (mesmos ids, conteúdo reescrito);
  renomeado/novo usa o prefixo novo.

## Meta (`.meta.json`) — chaves exatas

- `videosPt`, `videosEn`: os 2 itens do `c2-videos.json` do seu bloco
  (`{title, url, meta, desc}` prontos; confira verbatim). Playlist/canal fora do
  `watch?v=` PRECISA de `thumb`.
- `cover`: `{src, alt{pt,en}, caption{pt,en}, credit, creditUrl}`.
- `requires` (lista), `buildsOn{pt,en}` (1 frase), `depth`: valores do índice.
- `verificacao`: lista `{titulo, autor, url, status, data}` para toda URL aberta
  (mídia nova, oEmbed, wikis do artigo, Commons), incluindo rejeitadas e motivo.

## Autochecagem obrigatória (rodar e mostrar no relatório)

1. `ls -la` dos 5 arquivos de entrega.
2. `tools/lint_articles_v3.check_topic` nos dois artigos (importe a função).
3. Tell de todas as múltiplas pt+en (nenhuma ≥ 1.15).
4. Dedup: grep dos IDs/URLs novas contra `data/videos.*.json`,
   `data/articles.*.json` e `data/quiz-v2.*.json` (prefixo de qid também).
5. Zero travessões fora de headings (grep `—`).
6. Todo bloco `code` Python passa em `ast.parse` (exceto os marcados como
   propositalmente quebrados no texto).

Entrega em `bot/kyc-editor/notes/`: `c2-<id>.article.pt.json`,
`c2-<id>.article.en.json`, `c2-<id>.quiz.pt.json`, `c2-<id>.quiz.en.json`,
`c2-<id>.meta.json`. NUNCA commitar. Resposta final: resumo curto + `ls`.

## Fontes por bloco (índice)

Legenda: Escopo = `c2-pesquisa-ordem.md` (§8.1 movimentos, §8.2 o bloco);
Mídia = `c2-videos.json` (chave do bloco) + bancos `c2-pesquisa-midia-{pt,en}.md`;
Leituras = `c2-leituras.json` (de `c2-pesquisa-livros.md`); Imagens =
`c2-pool-imagens.json` (novos) ou `c2-inventory.json` (mantidos); História =
`c2-pesquisa-historia.md` §3.

**Movimento 1 — A língua (1–4).**

1. `python-basico` — "Python essencial". Escopo: REPL e arquivo `.py`; `print` e
   `input`; variável como etiqueta; tipos primitivos; operadores e precedência;
   f-string; comentário; indentação; nomes; o primeiro traceback lido (sem
   `try`) e o ciclo escrever/rodar/corrigir. Depth 1, raiz. qid `py` (mantém os
   atuais). Herança: mantém capa; distribui imagens.
2. `controle-de-fluxo` — "Decisão e repetição". Booleano e comparação; `if/elif/else`;
   `match`; `while` com condição de parada; `for`/`range`; `break`/`continue`;
   acumulador e contador. requires `python-basico`, depth 1, qid `cf` (novo).
3. `strings-e-texto` — "Strings e texto". String como sequência; índice e fatia;
   imutabilidade; métodos (`split/join/strip/replace/find/lower/upper/startswith`);
   f-string; percorrer; `len`; acento e `\n`. requires `controle-de-fluxo`,
   depth 1, qid `st` (novo).
4. `funcoes` — "Funções". `def`; parâmetro/argumento/retorno; `None` implícito;
   docstring; escopo; valor padrão e nomeado; **quadro da chamada** (diagrama);
   decompor; contrato. requires `controle-de-fluxo` + `strings-e-texto`,
   depth 2, qid `fn` (novo).

**Movimento 2 — Os dados e o que pode dar errado (5–9).**

5. `estruturas-essenciais` — "Listas, dicionários e conjuntos". Formato e custo;
   métodos; fatia/cópia; ordenar com `key`; compreensão; **aliasing, cópia rasa
   e argumento mutável**; `Counter`/`defaultdict`; hashable. requires `funcoes`
   + `strings-e-texto` + `big-o`, depth 2, qid `es` (mantém).
6. `arquivos-e-io` — "Arquivos e E/S". Arquivo como linhas; `open` e `with`;
   modo e `encoding`; `pathlib`; `csv`; `json`; `stdin/stdout`; primeiro
   argumento de CLI; ler arquivo sujo e produzir resumo. requires
   `strings-e-texto` + `controle-de-fluxo`, depth 2, qid `arq` (novo).
7. `debug-erros` — "Erros e depuração". Anatomia do traceback (de baixo para
   cima); erro de cada família; `try/except/else/finally`; `raise`; exceção
   própria; `assert`; `print` e ponto de parada; método (reproduzir, isolar,
   inspecionar, corrigir, conferir). requires `arquivos-e-io` +
   `terminal-e-shell`, depth 2, qid `dbg` (mantém).
8. `pacotes-ambientes` — "Módulos e ambientes". `import`; módulo próprio e
   `__main__`; `sys.path`; `venv`; `pip`/PyPI; `pyproject.toml` e
   `requirements.txt`; versão presa; a stdlib como mapa (`dir`, `help`, docs);
   critério para dependência. requires `funcoes` + `python-basico`, depth 2,
   qid `pa` (mantém). É o gatilho do pytest.
9. `testes-design` — "Testes e design". `assert` como especificação; caso de
   borda; primeiro teste `pytest`; `unittest`/`doctest`; vermelho-verde-limpar;
   o que testar; coesão e acoplamento (a menor dose que muda decisão); teste
   como contrato. requires `debug-erros` + `pacotes-ambientes`, depth 2, qid
   `td` (mantém). SolID pleno fica no Campo 11.

**Movimento 3 — O modelo e as ferramentas (10–14).**

10. `orientacao-objetos` — "Objetos e classes". Classe como molde e contrato;
    `self`; estado e invariante; métodos especiais essenciais; `property`;
    composição antes de herança ("é-um ou tem-um"); herança e polimorfismo;
    `dataclass`; quando NÃO usar OO. requires `python-basico` + `funcoes`,
    depth 2, qid `oo` (mantém).
11. `tipos-memoria` — "Referências e memória". Identidade e igualdade (`is` ×
    `==`); mutável/imutável; cópia rasa/profunda; argumento é referência;
    refcount, ciclo e GC (`sys.getrefcount`, `gc`); `sys.getsizeof`; ganchos
    para Campo 5/6/7. requires `python-basico` + `orientacao-objetos`, depth 2,
    qid `tm` (mantém). Escopo é Python (C fica fora).
12. `iteradores-e-geradores` — "Iteradores e geradores". Iterável × iterador;
    protocolo `__iter__`/`__next__`; `StopIteration`; `yield`; pressa ×
    pregúcia; expressão geradora; `with` como context manager; decorador só de
    LEITURA (o `@` do pytest); `itertools` mínimo. requires `orientacao-objetos`
    + `estruturas-essenciais`, depth 2, qid `itg` (novo).
13. `regex` — "Expressões regulares". Molde e casamento; classes,
    quantificadores, âncoras, grupos; ganância/preguiça; `re.search/match/
    fullmatch/findall/finditer/sub/split`; compilar; validar e extrair; quando
    NÃO usar (HTML, JSON, CSV com aspas). requires `strings-e-texto` +
    `arquivos-e-io`, depth 2, qid `rx` (herda os 10; renomeado de
    `regex-ferramentas`). O kit de terminal sai (Campo 7).
14. `projeto-python` — "Projeto do campo" (capstone). CLI com `argparse`, lê
    arquivo, limpa com regex, guarda em estrutura, escreve resultado, tem
    `venv`/`pyproject`, testes `pytest` que passam (e um que falha antes de
    passar), README curto e commit no repositório do C0. requires
    `testes-design` + `arquivos-e-io` + `regex`, depth 2, qid `prj` (novo).

Capacidades de saída do campo e a bancada completa: `c2-pesquisa-trilhas.md`
§§4–5 (o contrato de prática de todo bloco está no `Mão na massa`).
