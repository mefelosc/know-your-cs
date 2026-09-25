# Brief do rascunho de bloco do C0 (vale para os 17 blocos)

Leia antes: `memory.md` (premissa + lista nova + matriz de fontes),
`bot/kyc-editor/notes/c0-pesquisa-{bottomup,livros,trilhas}.md` (conforme o bloco),
`docs/didatica-do-bloco.md` (régua) e o bloco de referência `o-que-e-computacao`
em `data/articles.pt.json`. Copie FORMAS de `pesquisa-eficaz` nos mesmos arquivos
(comprimento de array, chaves de cada tipo, quiz com 8 multiple + 1 ordering + 1 match).

## Regras inegociáveis

- PT completo primeiro, depois EN traduzido (nunca copiado). Mesma estrutura,
  mesmos qids na mesma ordem, mesmo `correctIndex` pt/en por questão.
- Sem travessão em prosa nova. Exceções que MANTÊM o travessão: títulos
  `Etapa N — ...` / `Step N — ...`, `Campo N — X`, intervalos com en-dash.
- Prosa cita campo por número ("Campo 2"), nunca por nome de trilha.
- Zero código real no C0. Pseudocódigo e `code` só com linguagem `bash`/texto
  de bancada ou pseudocódigo em `text`. Python só como ponte citada ao C2.
- NUNCA inventar URL, nome, data, paper ou ID. Toda URL do rascunho precisa ter
  sido ABERTA por você (HTTP 200, UA de navegador) com data anotada no `.meta.json`.
  O dono verifica oEmbed/Commons-API depois; você não entrega URL chutada.
- Sem retratos: `figures` só tem nome, links e texto (sem nenhum campo de imagem).
  Imagens inline: só objetos/diagramas, sem pessoas identificáveis.

## Artigo (array JSON, ordem fixa)

1. `lede` (`text`): 2 a 3 frases, exemplo concreto antes do abstrato.
2. Seis etapas. Cada etapa = `heading` (`Etapa N — {nome}: {subtítulo livre}`)
   + 2 a 4 `paragraph` (`text`, com links `[Rótulo](https://pt.wikipedia.org/...)`).
   Nomes fixos PT: `A história primeiro`, `Por dentro`, `Na prática`,
   `Onde isto se encaixa e para que serve`, `Armadilhas clássicas`,
   `Exemplo guiado`. EN: `Step N — ...`, nomes `History first`, `How it works`,
   `In practice`, `Where this fits and what it is for`, `Classic traps`,
   `Guided example`, links `en.wikipedia.org`. Mínimo de 4 links wiki nas etapas em PT.
3. `image` (chaves `src, alt, caption, credit, creditUrl`): 2+ no artigo, cada uma
   logo após o 1º parágrafo de uma etapa. Reescrita: reaproveite VERBATIM as imagens
   boas do bloco atual; troque só com candidata melhor (Commons PD/CC0, página do
   arquivo aberta, `src` thumbnail real que você abriu). Bloco novo: 2 imagens PD/CC0.
4. `code` opcional onde a etapa pedir (chaves `code, language, type`).
5. `timeline` (`title, items[4]` com `year, title, text`): cronológica, média de
   60+ chars por `text` (mire 80 a 120).
6. `keyTerms` (`title, items[5]` com `term, text`): cada `term` precisa aparecer
   LITERAL (case-insensitive) no texto das etapas ANTES do glossário. Termo com
   sigla/parêntese/grafia alternativa FALHA: renomeie o termo para a grafia do corpo.
7. `figures` (`title, items[3+]` com `name, years, role, text`): cada `name` com
   página wiki EXISTENTE no idioma (abra para confirmar; URL com parêntese vai
   percent-encodeda no meta). Sem campo de imagem.
8. `video` (`title, type, youtubeId`): embed = página `watch?v=` ABERTA por você
   (título + autor conferem com o esperado, anotados no meta). PT: BR bem produzido
   (UNIVESP/USP, Curso em Vídeo, Bóson, Manual do Mundo, Ciência Todo Dia).
   EN: CS50, MIT OCW, 3B1B, freeCodeCamp. Filmagem de época pode repetir ID.
9. `callout` (`title, text`): o takeaway de estudo em 1 a 2 frases.
10. O embed NÃO pode repetir nenhuma URL da lista `videos` do bloco (aprofunde-se),
    e nenhuma URL de vídeo/leitura pode repetir a de outro bloco do atlas
    (confira com grep em `data/videos.*.json` + `articles.*.json` antes de entregar).

## Quiz (array JSON, 10 questões: 3 Fundamentos → 4 Aplicação → 3 Armadilhas)

- 8 `multiple` (chaves `id, question, options[4], correctIndex, explanation`),
  1 `ordering` + 1 `match` (copie as chaves exatas de `pesquisa-eficaz` em
  `data/quiz-v2.pt.json`). `explanation` sempre preenchida.
- Distratores plausíveis da mesma categoria. Régua do tell: em PT **e** EN,
  `len(correta)/média(len(erradas)) <= 1.15`; sem espalhamento delator
  (`max/min` das 4 opções sem diferença gritante; engorde as curtas).
- `correctIndex`: igual em pt/en por questão; distribua 2-2-2-2 nos 8 multiples.
- Reescrita: MANTENHA os qids existentes. Bloco novo: prefixo de 2 a 3 letras
  inédito no atlas (confira com grep em `data/quiz-v2.*.json`).

## Meta (`.meta.json`)

`videosPt[]`, `videosEn[]` (`title, url watch, meta, desc` explicando por que vale
o tempo; playlist/canal fora do `watch` PRECISA trazer `thumb` copiado VERBATIM
da entrada atual, senão o teste de integridade reprova), `cover` (`src, alt{pt,en}, caption{pt,en}` + demais chaves copiadas de
entrada existente em `data/covers.json`; capa 16:9, `src` único no atlas),
`requires` (`requires[≤3 ids ANTERIORES na ordem nova]`, `buildsOn{pt,en}` em
1 frase, `depth`), e `verificacao` (tabela URL → status → data → título/autor visto).

## Autochecagem obrigatória antes de entregar

1. `ls` nos 5 arquivos de entrega (status "completed" sem arquivo = re-disparar).
2. Rodar `tools/lint_articles_v3.check_topic` nos dois arrays de artigo
   (importe a função; keyTerms literais e figuras com wiki pegam aqui).
3. Calcular o tell de TODAS as multiples pt+en (nenhuma ≥ 1.15).
4. Grep de dedup das URLs contra `data/videos.*.json` e `articles.*.json`.
5. Zero travessões em prosa nova (grep `—` fora de headings `Etapa/Step`).

Entrega em: `bot/kyc-editor/notes/c0-<id>.article.pt.json`,
`c0-<id>.article.en.json`, `c0-<id>.quiz.pt.json`, `c0-<id>.quiz.en.json`,
`c0-<id>.meta.json`. NUNCA commitar. Resposta final: 10 linhas + `ls` dos 5 arquivos.
