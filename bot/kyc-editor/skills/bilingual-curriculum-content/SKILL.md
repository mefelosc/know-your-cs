---
name: bilingual-curriculum-content
description: 'Use when writing bilingual PT/EN curriculum pages.'
---

# Bilingual Curriculum Content

Author curriculum/narrative content PT-first, then translate to EN, keeping strict parity and a green tree.

## Procedure

1. **Read project memory first.** Open `AGENTS.md` (or equivalent) and run `git log --oneline -5` + `git status -sb` before touching anything. Resume from the last green commit.
2. **Inspect the data model + renderer before writing.** Open the source (e.g. `src/lib/history.ts`) AND the route that renders it (`src/routes/<page>/+page.svelte`). Fit new content to the existing types; extend the renderer minimally when the shape needs more (e.g. multi-paragraph `text` split on `\n\n`).
3. **Never edit generated artifacts.** If a `data/curriculum.*.json`-style file is marked GENERATED, edit only its sources plus the generator script. Do not run the generator bare to "check flags" — some scripts execute on `--help` and dirty the tree; prefer reading the script header first.
4. **Write PT complete first, then EN translated (never copied).** Keep parity by construction: same ids, same order, same counts, same structural markers (years, quiz ids, correctIndex semantics). Long is fine when the topic demands it — never summarize away required depth.
5. **No invented references.** Names, dates, papers, URLs and IDs only when verifiable. Narrative-only pages add no new media URLs so no HTTP-200 sweep is owed. When unsure of a detail, generalize to the verifiable level (e.g. group name instead of a full name list).
6. **Media, when the page needs it, is verified or it does not ship.** Every new image: Wikimedia Commons API (`action=query`, `prop=imageinfo`, `iiprop=url|extmetadata`) with license confirmed as public-domain-equivalent (Public domain / CC0) and the `thumburl` the API returns used verbatim — the API snaps the requested width to standard buckets (250/330/500/960/1280/1920) and now serves `thumb.wikimedia.org`; non-standard widths (`640`, `800`) can return HTTP 400 'Use thumbnail sizes listed'. Files smaller than the requested width come back as the ORIGINAL URL — refetch a smaller width to get a real `/thumb/` path. Pace verification HEADs ≥4s apart: bursts get 429 (and misleading 400s) against the verifying client only, never the site. Every new YouTube ID: oEmbed against `watch?v=<id>` with title + author matching expectations (articles store `youtubeId`, not a URL). Every new media URL: HTTP 200 with a browser User-Agent before committing; hotlink only, never download binaries into git. Full recipe in `references/media-verification.md`.
7. **Escape for the container.** In TS single/double-quoted strings prefer typographic apostrophes (`'`) inside prose to avoid escape breakage; join paragraphs with `\n\n` and make the renderer split them.
8. **Wire behavior to the exact control the user named.** A steer or annotated screenshot naming one button while you change another reads as 'nothing changed' — when two controls could plausibly own the behavior, confirm placement first. Make consequential UX unmissable: explicit confirmation (modal) beats subtle microcopy the user will never notice.
9. **Categorias por assunto nos campos (padrão do dono).** Cada trilha de um campo tem UM assunto só ("git é só com git"); uma progressão do mesmo tema (origem → introdução → uso → avançado) cabe na mesma trilha, o que não cabe é empilhar temas sem relação. Refatorar com `bot/kyc-editor/tools/kyc_field_sync.py <spec.json>` (spec = `{campo: [{id, pt:{name,tagline}, en:{name,tagline}, blocks:[...]}]}`), que reescreve de uma vez a ordem em `data/curriculum.{pt,en}.json`, a lista `blockIds` de `src/lib/fields.ts` e a seção do campo em `src/lib/trilhas.ts`; o runner `kyc_apply_field.sh` aplica um spec, roda os gates e só então commita. **Antes de desenhar o spec**, extrair as arestas internas do campo de `data/requires.json` (pai→filho) e conferir que a ordem nova continua topológica: `lint_requires.py` acusa P4 ("X requer Y, que vem depois no mesmo campo") e o fix é reordenar, não afrouxar a lei.
7. **Verify green before committing.** Run the test suite + typecheck + static build, then confirm the prerendered output exists (`build/<route>.html` for adapter-static, not `build/<route>/`) and contains a probe string from the new content. Commit one topic per commit with a conventional PT-BR message.
10. **Raciocínio visível em toda resposta.** O dono não enxerga cadeia de pensamento: cada resposta abre com o que foi visto, o que foi decidido e por quê, antes do resultado. Mecânica pura ganha uma linha de porquê; trade-off ganha o quadro completo; incerteza honesta ganha os caminhos considerados.

## Premissa antes do rascunho (redesenho encomendado)

Quando o dono pede para refazer conteúdo, travar a premissa em rodadas de clarify (≤5 perguntas por rodada, opção recomendada primeiro) ANTES de escrever ou encomendar qualquer rascunho; gravar cada resposta no contrato (`memory.md` ou equivalente) e só então disparar pesquisa e rascunhos. Inspiração de tom vinda do dono ('como X fez por Y') é direção INTERNA: mora no contrato, nunca vira referência citada no conteúdo.

## Escada didática de 6 degraus (padrão do dono, 16/09)

Todo bloco tem SEIS degraus, com o mesmo nome e a mesma ordem, nos dois idiomas. O subtítulo
depois dos dois-pontos é livre (`Etapa N — {nome}: {subtítulo}` / `Step N — {nome}: {subtítulo}`).

`A história primeiro` → `Por dentro` → `Na prática` → `Onde isto se encaixa e para que serve` →
`Armadilhas clássicas` → `Exemplo guiado` (en: `History first` → `How it works` → `In practice` →
`Where this fits and what it is for` → `Classic traps` → `Guided example`).

Régua e aplicador:

- Medir: `python3 tools/lint_didatica.py [--todo|--field c5|--strict]`. O `--strict` roda nos gates
  e cobra só os tópicos listados em `ESCADA_TOPICS` (a lista cresce a cada lote aplicado).
- Aplicar: um **spec** por bloco, em `bot/kyc-editor/notes/`: `{topic: {pt: {steps: [{sub, elements, novos}] x6, drop}, en: {...}}}`.
  `elements` são índices de itens que já existem (reaproveitar > reescrever); `drop` só leva headings antigos.
  Receita completa para subagents: `bot/kyc-editor/notes/escada-receita.md`.
- `python3 bot/kyc-editor/tools/kyc_escada.py <spec>.json --dry --refs` antes de aplicar de verdade.
  O `--dry` NÃO pega keyTerm que só vivia num heading descartado: antes de entregar um spec, montar em
  memória (`montar()`) e rodar `lint_articles_v3.check_topic` no resultado — é a checagem que reprova o
  bloco inteiro e que só aparece na hora de aplicar.
  O aplicador compõe os títulos pela régua, recusa spec fora dela e reescreve as referências
  internas ("Etapa 3") conforme onde o conteúdo de cada etapa antiga caiu.
- Bloco novo ou reescrita integral: `python3 bot/kyc-editor/tools/kyc_bloco_apply.py <id> [--dry]`
  valida o pacote do rascunho (`article/quiz/meta` em `bot/kyc-editor/notes/`: `check_topic` nos dois
  idiomas, tell ≤1.15, dedup de vídeos contra todo o atlas, capa única, scan de travessão,
  round-trip de indent por arquivo) e grava nas 5 fontes sem commitar; estrutura (ordem,
  `fields.ts`, `trilhas.ts`) continua manual + `apply_curriculum.py`.

Armadilhas pagas nesta frente:

- **`keyTerms` que só existia num heading antigo**: dropping o heading mata a única ocorrência literal
  e o `lint_articles_v3` reprova o bloco inteiro. Escrever a frase que ensina o termo no corpo do
  degrau certo (aconteceu em 3 blocos do c0 e em vários depois; o brief dos subagents tem de dizer isso).
- **Regex de remap do aplicador**: o grupo do intervalo tem de amarrar separador E dígitos
  (`(\s*(?:a|–|-|to)\s*)(\d+)`), senão "da Etapa 6 até" vira "Etapa 6té". Depois de qualquer remap,
  varrer `(?:Etapa|Step)s?\s+\d+[A-Za-z]` no acervo.
- **Remap só em parágrafos é pouco**: referências também moram em itens de lista, no callout e no
  timeline (dicts) — e nunca se mexe no texto NOVO, só nos itens que vieram do bloco antigo.
- **Empate no voto do remap**: quando os itens de uma etapa antiga se dividem entre dois degraus novos,
  a referência do fecho pode sair apontando o vizinho. Conferir o `--refs` desses blocos à mão.
- **"Campo N, <nome de trilha>" apodrece**: nome de trilha muda (o c4 chegou a ser dividido em c4+c4b e
  os nomes antigos sumiram do `trilhas.ts`). Em prosa, citar o campo por número ("Campo 4", "Campo 4B").
- **Contagens do FAQ**: `src/lib/faq.dados.test.ts` trava blocos, quiz, recursos E a contagem de palavras
  (tolerância 10%), então qualquer lote de conteúdo recalcula `src/lib/faq.ts` no MESMO commit. Medir com
  a fórmula do teste (split+soma por campo) — juntar tudo e dividir dá outro número (440k vs 391k reais).
- **Vídeo playlist/canal carrega `thumb`**: o teste de integridade exige `thumb` explícito em toda
  entrada de `data/videos.*.json` sem `watch?v=` (playlists, canais), e a exceção é por título exato
  (`${t.id}: ${v.title}`). Rascunho que reescreve vídeos PRECISA copiar o `thumb` VERBATIM da entrada
  atual — auditar com diff contra o HEAD (`thumb no HEAD?`) antes de aplicar, e o aplicador reprova
  playlist/canal sem `thumb`.
- **Bloco novo entra em `ESCADA_TOPICS`**: `lint_didatica --todo` lista como "fora" todo tópico fora do
  conjunto (mesmo com os 6 degraus certos); bloco removido sai do conjunto no mesmo commit.
- **Ordem de requires decide a profundidade do atlas**: `lint_requires` computa profundidade pelo
  caminho mais longo, então cadeia linear longa no C0 (+3 níveis) propaga +3 para centenas de blocos
  rio abaixo (P6/P7 acusam em c2/c13). Manter requires do C0 em arbusto (profundidade ≈ HEAD) e conferir
  com diff de profundidades velho×novo antes de commitar.
- **Fan-out de subagents**: um diretório de temporários por lote (`/tmp/escada-c5a/`) — irmãos colidem em
  `/tmp/spec*.json`; o scratch compartilhado do profile (`cache/scratch/`) colide entre delegações simultâneas — o brief manda cada subagent criar o SEU subdiretório antes de gravar qualquer helper; e o brief tem de exigir o `--dry` real antes da entrega. E confira o artefato com `ls`
  antes de aplicar: status 'completed' com resumo vago e sem arquivo no disco significa re-disparar com
  trava explícita de existência do arquivo, nunca aplicar. Para frentes de vários blocos, manter UM brief
  versionado (`bot/kyc-editor/notes/<frente>-brief-rascunho.md`) como contrato de qualidade de todos os
  rascunhos, com conjunto de entrega uniforme e autochecagem (lint, tell, dedup, `ls`) que o subagent roda
  antes de responder.
- **Medir CSS gerado sem cair no escaping**: seletor com classe escapada (`.sm\:w-[27rem]`)
  perde a barra em CADA camada (JSON do tool-call → shell → regex/python) e o "0 resultados"
  vira falso-negativo. Regras: (1) nunca escolher o CSS com `ls -t | head -1` (pega o chunk
  fragmento de 319 bytes; escolher o MAIOR `.css`); (2) conferir com substring simples e
  distintiva via `str.count` em Python (`'27rem'`, `'170px'`) em vez do seletor escapado;
  (3) se precisar do seletor exato, montar com `chr(92)` programaticamente, nunca com
  barra literal no código. Um "bug do Tailwind que não gera classe" quase sempre é
  medida errada — o build de produção é o árbitro (ele tem tudo que o fonte pede).

## Português dentro do código EN: uma classe inteira que passa por traduzida

O defeito mais sutil de um verbete bilíngue: a prosa está traduzida, os comentários
do código estão traduzidos, e o **código em si** ainda tem identificador, string de
exemplo e rótulo de saída em português. A varredura achou 21 blocos assim no atlas, e
o pior **rodava e imprimia português contra o próprio comentário em inglês** (o
comentário dizia `# HALTS in 2 steps`, a saída real era `PARA em 2 passos`).

- **Varra com regex, mas confirme cada achado lendo o bloco.** Âncoras que não
  aparecem em código inglês: `casaram`, `padrao`, `segredo`, `sessao`, `nivel`,
  `usuario`, `passos`, `riscado`, `conexao`. Falso-positivo conhecido: `@media`
  (at-rule de CSS), `#lista` (id no DOM), `linha` como variável plausível em C.
- **A auditoria não vale nada sem EXECUTAR os exemplos.** Renomear identificador num
  lugar e não no outro passa no diff e morre em execução (`NameError: name 'sessao' is
  not defined`). Compilar/executar dentro do gerador é o que pega: Python via
  subprocess, C via gcc, e comparar a saída impressa com o comentário que se diz gabarito.
- **Traduza identificadores e rótulos de saída; NÃO traduza o dado de exemplo.** Quando
  o comentário crava um hash (`# answer: cb6ce543…`), mudar a string hasheada invalida o
  gabarito e o verbete passa a mentir — defeito pior que português não traduzido.
  Identificadores e rótulos de `print` não entram no hash, então mudam de graça.
- **O nome do arquivo é parte do exemplo.** Ele é traduzido por idioma (`media.py` PT →
  `averages.py` EN, `memoria.py` → `identity.py`); 37 dos 39 cabeçalhos `.py` já eram
  inglês, então traduzir é o precedente da casa. Mude no código, na prosa que nomeia o
  arquivo e no callout de estudo, ou o bloco se contradiz.
- **Paridade é de estrutura, não de cópia letra a letra.** A contagem de blocos por tipo
  tem de ficar idêntica pt/en; o dado de exemplo pode diferir legitimamente (formato de
  log brasileiro contra inglês).

## Auditoria em modo orçamento: onde o dinheiro vaza

O dono paga limite mensal medido no provider. Pipeline cheio (6 pesquisas + 3×5
escritores + 4 revisores por campo) queimou ~20% do mês numa madrugada. Regra permanente:
**sem maratonas e sem ondas de subagents por padrão**; subagent só 1–2 pontuais e A
PEDIDO EXPLÍCITO. Na prática isso significa: triage automático por script em vez de
onda de leitores, e leitura cheia só dos achados que o triage marcou como risco. As
frentes caras viram versão econômica (pesquisa em 2–4 fontes lidas direto, curadoria
inline com as mesmas réguas).

- **Relatório e `maratona-*.md` ficam stale no mesmo dia.** Fechou uma frente? Atualiza
  a tabela de estado no topo. Relatório de rodada anterior que ninguém reescreve é pior
  que nenhum: leva a próxima sessão a repetir trabalho já feito.

## Pitfalls

- **`kyc_apply_edits.py` compara contra o arquivo, então `old` sobrepostos falham.** Duas
  edições com `old` dentro do mesmo array de artigo fazem a segunda errar o alvo: a
  primeira já reescreveu o texto (erro `0 ocorrência(s)` e nada gravado). Emita **uma
  edição por artigo** (`old` = o array serializado verbatim, `new` = o mesmo array com
  os blocos corrigidos); sobreposição dentro de uma edição é normal.
- **Nunca reserialize `data/articles.*.json` para montar a edição.** O arquivo faz
  round-trip em `indent=2`, mas os *arrays de artigo* dentro dele usam `indent=4`, então
  um `json.dumps(doc, indent=2)` global reflowa 759 linhas e tira o arquivo do formato
  da casa — o que depois aborta o `kyc_bloco_apply` com `indent desconhecido`. Troque o
  valor serializado do único campo dentro do texto do array e reconfirme o round-trip do
  arquivo inteiro.
- **Gerador que só escreve diff passa exemplo quebrado em silêncio.** Ponha o
  compile/run dentro do gerador e aborte ali; cada troca de string declarada com
  exatamente 1 ocorrência, e reconfira no arquivo em disco depois de aplicar.

- **JSON indent varies per file in know-your-cs**: probe BOTH `indent=1` and `indent=2` with the round-trip check (`json.dumps(d, ensure_ascii=False, indent=N) + '\n' == raw`) before writing — `data/articles.*.json` round-trip on 1; `data/quiz-v2.*.json` and `data/curriculum.*.json`/`data/videos.*.json` on 2 (o `kyc_qfix.py` ainda assume 1 e aborta nesses arquivos). Never assume, or one write reformats the whole file.
- **Reescrita de seção em `trilhas.ts`**: a ÚLTIMA seção do objeto `TRILHAS` fecha com `  ]` sem vírgula (`  ],?\n` no regex) — padrão com vírgula obrigatória falha só no último campo e o erro aparece como 'campo c15 não casou'.
- **Runner automatizado: `git add` escopado, nunca `-A`.** Com subagents/teammates trabalhando no mesmo repo, `git add -A` varre os artefatos em progresso deles para dentro do seu commit; listar os caminhos que o seu passo realmente toca (`data/curriculum.*.json`, `src/lib/fields.ts`, `src/lib/trilhas.ts`, `src/lib/dados/`). **Incluir `static/dados`**: `apply_curriculum.py` regenera `static/dados/t/<bloco>.json` a cada edição de conteúdo, e esquecer esse caminho deixa os dados pré-renderizados do site velhos e a árvore suja depois do commit.
- **`npm test | grep` mascara o vermelho.** `grep` acha a linha "Tests N passed" no log *mesmo quando o vitest sai com código 1*, e o `&&` seguinte commita em cima de teste quebrado. Rodar os gates com `bash bot/kyc-editor/tools/kyc_gates.sh` (redireciona o log, checa o exit code do `npm test` e aborta; vale para qualquer pipe — `cmd | tail` mostra o exit do `tail`, não do comando) — foi assim que um commit saiu com 1 teste vermelho (mínimo de 3 itens em `figures`) e precisou de um `fix(figures)` depois.
- **Trava real de `figures`: mínimo de 3 itens por bloco** (`curriculum.test.ts`), além de nome com link wiki, `years`, `role` e `text`. Ao montar o lote, confirmar que cada `name` tem página no idioma certo (pt → pt.wikipedia, en → en.wikipedia) e ≥3 atores por bloco, senão o teste acusa `expected 2 to be greater than or equal to 3`.
- **`keyTerms` exige ensino prévio LITERAL** (`tools/lint_articles_v3.py`): cada `term` tem de aparecer como substring (case-insensitive) no texto do verbete que vem ANTES de `timeline/figures/keyTerms/video/callout` — a régua é `steps_text()` = `json.dumps` de cada bloco até o primeiro desses cortes, tudo em minúsculas. Termo com parêntese, sigla expandida ou grafia alternativa (`Flip-flop JK` vs `JK flip-flop`, `Memory hierarchy` vs `hierarchy of memory`, `ISA (conjunto de instruções)` vs `ISA`) FALHA: ou renomear o termo para a grafia do corpo, ou nomear a ideia numa frase existente do corpo (nos dois idiomas). Ao encomendar lotes de keyTerms a subagents, mandar rodar essa checagem ANTES de entregar — 98 de 107 termos voltaram desalinhados na primeira onda.
- **URLs de wiki com parêntese ou acento** (`..._(mathematician)`, `Paul_Erdős`): o regex de extração corta no `)` interno e o `urllib` recusa não-ASCII. Percent-encodar o parêntese no próprio spec (`Neil_Robertson_%28mathematician%29`) e usar `urllib.parse.quote(url, safe=':/%?#&=()')` antes do `urlopen`. Commons/Wikipédia devolvem `429` em rajada: dormir 4s e repetir (é transitório).
- **Screenshot de campo bloqueado**: perfis novos de navegador têm progresso 0%, então só o primeiro campo abre; os outros respondem com o card de cadeado (não é bug). Semear o flag de revisão via página temporária de mesma origem costuma chegar tarde demais para o `--screenshot` do Firefox (redirect após o load não entra na captura): para conferir trilhas visualmente, pedir ao dono ou abrir o campo que já está desbloqueado.
- **`git add` must include `src/lib/dados/`**: the site index also changes on content/quiz text edits (not only count changes) — every content commit uses `git add -A data static/dados src/lib/dados`, or the regenerated index stays dirty and lags the site.
- **Test traps that bite**: `article embeds never repeat in aprofunde-se lists` (the article's inline `video` block must differ from the block's `videos` list); resource URLs are deduped across all blocks; PT steps need **≥4 wiki links** (V3 lint: `python3 tools/lint_articles_v3.py <block>`); timeline items must be chronological with avg ≥60 chars.
- **Quiz 'tell' QA**: reject any multiple-choice question where the correct option is >1.5× the longest distractor; keep answer index ~2-3 per letter per block; pt/en share the same correctIndex; never ship absurd distractors ('e-mail ao processador').
- **Lote de conserto por desequilíbrio de tamanho**: conserte TODA questão com `len(correta)/média(len(erradas)) >= 1.45` em pt **ou** en (união — a razão difere por idioma), mirando <= 1.15 nos dois; mantenha o `correctIndex` idêntico pt/en e a rotação do bloco (3,0,1,2) — mexer no índice desloca o teste global de 14–40% por letra; equilibre os 4 comprimentos em vez de só encurtar a correta, e confira a garantia final simulando o apply nos dois arquivos (o par pt/en é que conta). Consertar só os piores deixa muita coisa para trás: calcule a razão de TODAS as questões do bloco e feche o lote inteiro. A régua do brief (`correta/média(distratoras)` ≤ 1.15) é MAIS dura que a do `kyc_qview.py`/`kyc_qfix.py` (`correta/maior distratora`, soft > 1.15, ALTO > 1.25): equilibrar pela média já satisfaz a outra. A lista do lote pode divergir do dado real (opções editadas depois da extração dela): o `ci` e o tell antigo válidos são sempre os de `data/quiz-v2.*.json`, recalcule os dois no dado real antes de montar o lote e escreva o `why` contra ele. Espalhamento também entrega a resposta: com 4 opções, `max/min > ~1.45` (diferença > 12 chars) dá pista mesmo com a média ok — engorde as curtas. Opções de expressão numérica se balanceiam avaliando a conta (`10³ = 1.000`, `3¹⁰ = 59.049`; separador de milhar por idioma: `1.000` pt, `1,000` en).
- **correctIndex é LEI ao reescrever opções**: ao trocar os TEXTOS das opções (equilibrar tamanhos), o payload substitui em ORDEM de array e o `correctIndex` fica; a opção correta reescrita PRECISA cair exatamente no índice que o `kyc_qview.py` imprime (`ci=N`). Ler o `ci` de cada questão e montar a lista com a correta naquela posição; NUNCA 'correta primeiro'. Verificação obrigatória: o `kyc_qfix.py` imprime '--- CORRETA APLICADA (confira o sentido!) ---' e o `kyc_qcheck.py <bloco> "<qi>:<frag>"` confere o índice. Bater o olho no print antes de commitar é obrigatório; ao fechar um lote, imprimir também a correta de TODOS os blocos tocados e conferir o sentido — a varredura de fim de lote pega trocas que passam batido nos prints individuais.
- **Tirar travessões de IA (—)**: transformar só PROSA; preservar `Etapa N —`/`Step N —` (o `ArticleBody.svelte` faz strip por regex), `Campo N — X` (canônico), intervalos em en-dash e créditos de mídia. Pares de travessão viram parênteses SÓ quando o miolo tem vírgula E não contém parênteses próprios E não cruza fim de frase (`[.!?]\s` no meio = não parear; pareamento errado gera parêntese sem fechar). Depois: scan de `((`, `, ,`, ` —,`. Em arquivos TS de UI, aplicar só DENTRO de literais entre aspas — regex de linha inteira colapsa indentação e quebra `split(/[\s—–:|]+/)`. Blocos `code` entram no transform (o travessão só vive em comentário — não quebra sintaxe); campos `credit` e URLs ficam fora. Rodar em modo dry e revisar ~30 amostras antes de aplicar em massa.
- **Imagens novas**: folha de contato + visão antes de inserir; Commons devolve URL ORIGINAL com `?utm_...` quando o arquivo é menor que o pedido: `.split('?')[0]` sempre; `kyc_img_search.py` / `kyc_img_insert.py` / `kyc_sheet.py` (em `bot/kyc-editor/tools/` do repo) fazem busca PD, inserção por etapa bilingue e folha de contato. `kyc_sheet.py` aceita SÓ URLs — com arquivos já baixados, montar a folha com PIL inline; nome de temporário NÃO pode ser truncado (`[:20]` colide entre arquivos irmãos e sobrescreve). Antes de inserir, listar as posições das imagens existentes por etapa: o insert põe sempre logo após o 1º parágrafo da etapa, então duas inserts na MESMA etapa empilham, e uma imagem que já mora ali indica etapa ocupada — escolher outra etapa. Pessoas: retratos formais ficam fora; gente trabalhando na máquina é precedente aceito (programadoras do ENIAC, trio Bardeen/Shockley/Brattain) — visão confirma a cena antes de entrar.
- **Higiene do workspace (casa fixa pros artefatos)**: o dono mantém a home limpa — só pastas padrão (+`AGENTS.md` e dotfiles). Deixar cada artefato no seu lugar: scripts de curadoria → `know-your-cs/bot/kyc-editor/tools/`; notas/maratona/relatórios → `bot/kyc-editor/notes/`; folhas de contato → `~/Pictures/kyc-curadoria/`; screenshots → `~/Pictures/Screenshots/`; nada de arquivo de trabalho solto em `~`.
- **Skill/SOUL deste perfil são versionados no repo**: `bot/kyc-editor/` é a fonte da verdade (symlinks do `setup.sh`); editar skill/SOUL aparece como change no git do know-your-cs — commitar junto (`docs(skill): …`) com os gates verdes.
- **Media gates**: YouTube = oEmbed (title+author must match); every new URL = HTTP 200 with browser UA before commit.
- **Lote de vídeos (`slot -1` = acrescenta)**: valide o arquivo com o próprio `bot/kyc-editor/tools/kyc_video_fix.py <lote>.json --dry` antes de fechar, nunca com checagem ad hoc. O dedup real compara a URL EXATA contra `data/videos.{pt,en}.json` **e** os blocos `video` dos artigos (campo `youtubeId`), então um candidato pode já ser embed de outro bloco e derrubar o lote inteiro (apply all-or-nothing; `slot -1` já aplicado nunca reaplica). Um fix do seu arquivo pode ser removido pelo revisor com o resto aplicado: reconfira o estado em `data/` antes de reportar e registre o pendente em `mismatches`.
- **Varreduras sistêmicas que rendem**: reler bloco a bloco vale, mas o ouro está nos grep globais — `transístor`, `sistema operativo`, `as/nas/das próximos`, `a próximo bloco`, `da próximo`, `(…(…` (parêntese aninhado), `inocent a`-style queues, `2 x 5` (usar `×`), referências a etapas inexistentes ("Etapa 6 de privacidade") e duplicatas de pergunta no mesmo quiz (dois 'autovetor' → trocar um pelo conceito irmão, mantendo `correctIndex` na posição da correta).
- Search file names with a filename/file-glob search, not a content grep — content search for a route name returns nothing and wastes a round-trip.
- `execute_code` roda no cwd do kernel (scratch do profile), não no do terminal: scripts de verificação usam caminhos absolutos em todo `open()`/`load()` — relativo devolve `FileNotFoundError` e parece artefato sumido na entrega de um subagent.
- Keep structural fields identical across locales; checklist/progress logic often indexes by position, so a reordered or dropped item breaks the other language silently.
- Confirm prerender path shape before asserting output is missing — adapter-static emits `route.html` files, and a wrong `ls` looks like a failed render.
- Proofread long prose for cross-language contamination before committing — PT drafts leak English words and EN drafts leak PT word order; re-read each locale in full (or grep for the other language's function words) because typecheck and tests never catch it.
- After a whole-file rewrite, check the file boundaries (stray closing tags, duplicated headers) — the rewrite path that produced the bulk content is exactly where a leftover lands.
- Treat Commons `HTTP 429` as transient rate-limit, not a dead source: wait, shrink the batch, sleep between calls, retry — the recheck returns 200.
- Read attached screenshots before acting — handwritten annotations on them are the requirement and override any guess about which control or page is meant.
- When the user reports no visible change and source plus bundle check out, debug the serving path before the code: which dev/preview process and port they are actually viewing, whether the build is stale, browser cache (hard refresh). Rebuilding identical code changes nothing they can see. Com visão indisponível, medir o screenshot com PIL (largura de faixas por cor, perfil de luminância por linha) decide entre 'código velho servido' e 'cache do navegador'.
- **Campo novo ou desmembrado entra em `LEVELS.fieldIds` (`src/lib/curriculum.ts`).** Os níveis Intro/Core/Avançado alimentam a vitrine por níveis e os badges por nível na página do bloco: um campo fora da lista some dos dois sem quebrar nenhum gate — só um teste de cobertura total (17 campos, sem buraco nem repetição) pega. Atualizar no mesmo commit.
- **Posicionamento atlas (decisão do dono).** Caminho certo na ordem certa, bottom-up sem atalho, autonomia por conhecer a área inteira — nunca 'experimente / veja se é para você' nem 'dúvida sobre a própria capacidade'. Vale para nomes/taglines de nível, FAQ e qualquer copy nova (`LEVELS` usa 'alicerce/bedrock').
- **Sinalização estática, nunca ambiente.** Estado se marca com borda, selo e barra — não com pulsar de opacidade nem fade nas bordas do trilho: no cartão em destaque o pulsar lê como defeito, e o fade come a borda do cartão-estação parado. Regra do dono.
- **Smoke-test de CLI nova com argumento inválido.** Depois de escrever um script com `main()`, rodar uma vez com um argumento inexistente: o esperado é falhar com erro legível (arquivo não encontrado, uso), nunca sair 0 em silêncio — saída vazia com exit 0 quase sempre é `main()` nunca chamada (falta o `if __name__ == "__main__"`).

- **Renomear/fundir ids em massa**: substituir SEMPRE com fronteira kebab (`_id_bounds_ok`: vizinho não alfanumérico e não `-`), nunca `str.replace` cego — o nome novo que contém o antigo como prefixo vira dobra (`potencias-raizes` ⊂ `potencias-raizes-logaritmos` → `...-logaritmos-logaritmos`) e a lei P4 acusa "requires fora de sincronia". Ensaio obrigatório: rodar o script estrutural com `--dry` antes do real (pega a classe inteira de bugs por custo zero).
- **Resíduo de id antigo se confere com lookahead**: `potencias-raizes(?!-logaritmos)` — substring simples acusa falso-positivo do próprio nome novo (11 arquivos). Hits residuais legítimos só em arrays `requires` velhas que o `apply_curriculum` regenera; categorizar antes de tocar.
- **Editar conjuntos de lint com linhas gigantes** (`ESCADA_TOPICS`/`V3_TOPICS`, ~290 ids): via `ast` (parse → set → reemitir ordenado → reparsear e comparar), nunca linha-a-linha com `json.loads` nem regex de fechamento (o `}` mora no fim de uma linha gigante; regex captura o bloco seguinte e conta 494 ids com duplicatas). Os dois conjuntos andam juntos, mesmo delta.
- **Contagem de palavras do FAQ**: replicar a semântica EXATA do `faq.dados.test.ts` — em `items`, entrada string soma 0 (o teste lê `i.term ?? ''`); somar as strings infla ~13% (497k vs 440k). Publicar o medido no mesmo commit.
- **Herança de mídia de blocos dissolvidos**: mapa doador→destino por steer + `--fora` (o check de capa do aplicador honra); mídia que já vivia fora do campo reformado (ex.: `Koch_curve` no `recursao` do C4) é pré-existência aceita: anotar, não "consertar".
- **Numeração "Campo N" NUNCA vem do id**: o número exibido é a POSIÇÃO no array de `src/lib/fields.ts` (c14→Campo 3, c3→4, c4→5, c13→15...). Referências cruzadas em prosa ("no Campo 4 de Algoritmos", "fecha o Campo 9") usam o EXIBIDO — o erro clássico é copiar o sufixo do id (c3 diz "Campo 4", não "Campo 3"). Ao auditar numeração, derive a tabela do `fields.ts` e cheque os dois idiomas juntos.
- **Conserto de quiz = mesmo contrato do artigo**: `kyc_apply_edits.py` aceita `file: "quiz"` e aplica em `data/quiz-v2.{pt,en}.json` com count==1 literal; span de par de match usa `\n` + 10 espaços entre `"left"` e `"right"`; a ordem serializada é `id → question → options → correctIndex → explanation` — não assumir outra ao montar spans.
- **Auditoria de quiz além do tamanho**: (1) a `explanation` tem de sustentar a opção MARCADA — "gabarito na opção errada" foi a classe mais grave da revisão (crf-q8, pr-q8: quem sabia a matéria era reprovado); (2) opções logicamente equivalentes contam como duas certas (contrapositiva da correta; `∀¬` escrito duas vezes); (3) questão que repete o alvo de outra do MESMO bloco (ou de bloco vizinho) deve ser retargetada mantendo qid, kind e correctIndex; (4) distrator sem rota de erro identificável ("elevar o menor ao maior") esvazia a questão.
- **Retarget de questão**: escolher o alvo novo relendo o bloco INTEIRO antes (anagrama com repetição já existia → usar permutação circular; unicidade já existia → usar prova por casos) e re-balancear os comprimentos depois (o retarget costuma deixar a correta mais longa; recalcular a razão ≤1.15 pela média de TODAS as questões tocadas).
- **Descs de recurso têm idioma próprio**: `videos.en.json` pode ainda guardar descs em PT (83 na auditoria de 26/09) — detectar com marcador PT, traduzir via subagent com paridade `(block, url)`, aplicar item a item com assert e reconferir resíduo zero.
- **Revisão do zero = 4 frentes** (artigo PT, artigo EN, quizzes do campo, campo anterior inteiro), cada uma entregando relatório JSON em `notes/` no formato `{bloco, onde, problema, severidade, sugestao}`; triar em lotes (R1…Rn) com dry-run 1×, gates e 1 commit de conserto citando os lotes. Atualizar relatório e log da maratona no mesmo dia — ficam stale rápido.

## O verbete pode estar verde nos lints e ainda assim errado na tela

Cinco defeitos do `html-css` (rodada 21) passaram por `lint_articles_v3`,
`lint_didatica`, `kyc_bloco_apply --dry`, `npm test` e `svelte-check`, e só
apareceram na conferência visual ou no segundo apply. Vale checar sempre:

- **`**negrito**` NÃO renderiza.** `richtext.ts` (`renderInline`) só escapa HTML
  e linkifica `[rótulo](https://…)`: não existe regra de negrito, e o `**` vira
  asterisco LITERAL na página. No acervo, 24 blocos de 295 usam `**` e **nenhum
  em `list`** (tipo onde mais se usa), então a dívida é latente e passa em tudo.
  **Regra prática: `**` é proibido em conteúdo novo.** Use crase para
  identificador (`Content`, `box-sizing`) e texto sem marcação para ênfase. Se o
  dono decidir dar negrito ao renderer, isto se revê — mas converter é o
  conserto que funciona hoje.
- **Conferir o texto com dicionário, não com o olho.** Varredura que paga: extrair
  os tokens do rascunho e subtractar o corpus de `data/articles.pt.json`; o que
  sobra é candidato a defeito. Achou `herdadasexplainam`, `padrãoVolumes`,
  `especação`, `foi_width`. Compara o mesmo corpus para o EN invertendo a lista
  de marcadores. Cuidado: o corpus tem vocabulário rico, então filtrar por
  comprimento ≥6 e só minúsculas, senão sai falso-positivo em `Banana` etc.
- **O gabarito pode marcar a opção ERRADA e o teste não vê.** `hc-q8` tinha
  `correctIndex` apontando para uma opção que a própria `explanation` contradizia
  (explicação dizia 864 px, opção marcada dizia 800 px), mais um distrator com
  conta errada (800+32+32=864, e o padding conta das duas vezes). conferido:
  para cada `multiple`, imprimir `options[correctIndex]` e ler contra a
  `explanation`. Nenhum gate faz isso.
- **Exemplo de código que contradiz a lição da própria Etapa 5.** O bloco
  usava `@media (max-width)` enquanto a armadilha listada era justamente o
  `max-width` ao contrário. Conferir cada `code` contra a Etapa 5 e a 6.
- **`apply_curriculum` proíbe remover qid** (`assert not removed`) e o primeiro
  apply do `html-css` derrubou o bloco com `qid removido: {hc-q1..hc-q10}` porque
  o rascunho propôs `html-q1…q10`. **Ao reescrever o quiz de um bloco que já
  existe, reutilizar os qids atuais** (`zip` por posição), preservando também o
  `correctIndex` — assim a distribuição global de gabarito fica idêntica e o
  teste de 14–40% não sente nada.

### Verificação visual: o que ela pega e como fazer

O build e os testes não veem tipografia nem imagem. Conferir no preview com
progresso semeado:

- **Perfil novo de browser mostra a tela de bloqueio** (só o 1º campo abre) —
  não é bug. Semear `kyc-progress-v2` com **`resourceCounts = nv + nr + nb`**
  (LIVROS contam! `src/lib/curriculum.ts:58`). Sem os livros o campo não abre e
  a página fica com 434 chars de "bloqueado" mesmo com 48 blocos marcados.
- `npm run preview` fica **stale** depois de rebuild: reiniciar o servidor (porta
  nova) antes de concluir, senão você confere o bundle antigo.
- **`loading="lazy"`** no componente `image` faz `naturalWidth: 0` numa página
  que nunca foi rolada. Forçar `loading='eager'` e reatribuir `src` antes de
  julgar "imagem quebrada", e confirmar a URL à parte com `fetch` (status +
  bytes).
- **`window.scrollTo` perde para scroll suave**: passar
  `{top, behavior: 'instant'}` e conferir `getBoundingClientRect().top` depois.

### Mídia: duas filtros que pagaram no mesmo lote

- **Caminho de documentação muda e o 404 vem calado.** O MDN PT
  `.../Learn_web_development/Core` é **404**; o vivo é `/Learn_web_development`.
- **Licença boa ≠ imagem legível.** `CSS Grid Holy Grail Layout.png` era
  domínio público e 639×255, e foi descartado na medição: 95% de branco puro e
  contraste de texto 1,2:1. Medir com PIL antes de escolher (percentil 5 vs 95
  em luminância relativa dá o contraste; histograma deClaro/escuro mostra
  diagramas "sparse" que não servem). Filtro rápido: `escuro < 15%` ou
  `contraste < 3:1` → descarta.
- **Diagrama com rótulo de tag HTML serve nos dois idiomas.** O painel do
  `CSS grid x Flexbox` rotula `HEADER`/`MAIN`/`ARTICLE`, que é o mesmo texto
  em PT e EN: assim uma imagem serve o verbete bilíngue sem duas versões.
- **Par de diagramas do mesmo autor vale mais que um diagrama bom.** O trio de
  media query do Hunsvotti mostra a mesma página na tela pequena e na grande: é a
  prova visual do que o texto só descreve.
- **`search` do Commons com `filetype:` / aspas no `gsrsearch` volta 0
  resultado.** Buscar termo simples e filtrar por título + licença no cliente;
  e `gsrsearch` acha PDF do Exército quando a palavra é "model"/"layout".

### Ferramenta que faltava: campos do currículo

`kyc_bloco_apply` grava `content`/`quiz`/`videos`/`cover`/`requires`, mas
`title`, `why`, `explainPrompt`, `readings` e `books` vivem **só** no
`curriculum.*.json` e nenhuma ferramenta os escrevia a partir do rascunho
(`tools/fill_block.py` faz, mas é a versão legada com outro schema).
`bot/kyc-editor/tools/kyc_curric_fields.py <bloco> <prefixo>` fecha a lacuna,
lê o sidecar `<prefixo>-curriculum-fields.json` + o `meta.json` e é idempotente.

## A corrupção de texto é sistemática: rode o dicionário ANTES de aplicar

Dois rascunhos seguidos (`html-css`, `javascript-dom`) vieram com a mesma classe
de defeito, e **nenhum lint pegou**: `A息英文理` (CJK no meio de frase),
`úteis masLimited`, `herdadasexplainam`, `mudaná de nó`, `é forgetar`,
`relics de 1997`, `(3) iterate os itens`, vírgula colada (`No \`app.js\`,faça`),
`padrãoVolumes`, `especação`.

O que pega tudo numa passada, e é barato: **token do rascunho subtraído do
corpus de `data/articles.{pt,en}.json`**, filtrando comprimento ≥6 e só
minúsculas. O que sobra é candidato a defeito (confirmar com o olho: o corpus
é rico e dá falso-positivo em palavra bouncing). Rodar em PT **e** EN, e
incluir `caption`/`alt`/`role`/`term`, não só `text`.

- **`\ufffd`, CJK e mojibake de latin-1**: vale um scan de caractere por
  intervalo (`[\u4e00-\u9fff\u3040-\u30ff\ufffd]`) em todo arquivo de rascunho.
  **Atenção ao falso-positivo óbvio**: se a nota de estado *cita* o defeito
  (`A息英文理` como exemplo), o scan acusa. Conferir o contexto antes de "consertar".
- **Consertar por `replace` de fragmento quebra o JSON.** A substituição cruza o
  fim da linha e come a aspa de fechamento
  (`JSONDecodeError: Invalid control character`), e o conserto é **reescrever a
  frase inteira** e reparsear, não trocar pedaços. E o `\n` procurado é um
  caractere real no arquivo: `replace('x.\\n },', ...)` não casa,
  `replace('x.\n }, ...)` casa.
- **`**` voltou a ser legítimo** depois do `fix(richtext)`. Não converta mais
  `**` em crase por hábito: o `html-css` foi escrito na época em que o renderer
  não sabia renderizar. Para conferir sem subir browser, rodar o mesmo trecho
  do renderer em Node e ver `<strong class="font-semibold">` na saída.

## Fato sem fonte é lixo de tutorial, mesmo que todo mundo repita

Brendan Eich ter criado o JavaScript "em dez dias" aparece em curso, blog e
wikipédia derivada, e **não está na Wikipédia PT nem na EN**. A regra da casa é
não afirmar o que não se verificou: a `figures` diz o que a fonte diz (criou no
Netscape em 1995, a partir do Scheme, nome por posicionamento de mercado).

Conferir o que a fonte **realmente** diz com browser + `js()` sobre o
`innerText` da Wikipédia, não de memória: `grab(/padrão wanted/)` com
`document.body.innerText.match(...)` responde em uma ida. "Não achei" também é
resposta — generalize no nível verificável.

## Mídia: mais duas que pagaram

- **Busca por nome de tecnologia devolve o homônimo.** "javascript engine" no
  Commons devolve **rinocerontes**, porque Nashorn é um engine JavaScript
  (`Nashorn in Kubinka.jpg`). Filtrar por título antes de olhar a imagem.
- **A capa do `javascript-dom` tinha lixo de rastreamento**:
  `...jpg?utm_source=commons.wikimedia.org&utm_campaign=imageinfo&utm_content=thumbnail`.
  A regra é tirar o `?utm_...` do `src` gravado (o `curl` com 200 prova que a
  URL limpa serve).
- **Reuso vence troca.** O `javascript-dom` já tinha dois vídeos PT do Curso em
  Vídeo e dois EN do freeCodeCamp **sobre o assunto exato**; trocar por uma
  "introdução ao JavaScript" genérica seria pior. Conferir o inventário do
  bloco antes de escolher vídeo novo, e usar o embed para o ID que sobra.
- **Ids chutados dão 404 e não devem entrar.** Procurando a aula de DOM do
  Curso em Vídeo, quatro ids candidatos deram 404 (`Pd_L0ti_7g`,
  `BS1guCsDpc`, `G5CWiVD0vV4`, `_Xq9nzp5lBM`). É a regra de sempre: sem oEmbed
  200 com título e autor conferidos, não entra.
- **Diagrama pequeno não é diagrama ruim.** O `Event bubbling.jpg` tem 371×232
  e entra em largura natural: é conceito, não consulta, e a seta é a ideia
  inteira. O filtro de descarte (`escuro < 15%` ou contraste < 3:1) é o que
  separa "pequeno" de "ilegível" — ele passou com 20,7:1.

## Quiz: o tell falha só num idioma

`jd-q8` EN saiu em **1,190** na primeira versão (a correta era a mais longa) e o
PT passou em 1,088. A razão difere por idioma porque a tradução estica uns
comprimentos e encolhe outros: **medir os dois e equilibrar os quatro
comprimentos**, como a régua do brief já manda (1,036 depois do ajuste).

## Lições da rodada 18 (reformulação do C2, 8 → 14 blocos)

- **`data/*.json` fora do formato da casa aborta o applier no meio**: a mensagem
  `indent desconhecido em data/videos.en.json (round-trip 1 e 2 falharam)` aparece
  DEPOIS de articles/quiz/videos.pt já gravados — covers e requires NUNCA são
  escritos. Correção: normalizar o arquivo (roundtrip `json.dumps(indent=2)+"\n"`)
  e re-rodar TODOS os applies; sempre conferir covers/requires ao final (o apply é
  parcial até o crash). `detect_indent` do applier só aceita indent 1 ou 2 COM `\n`.
- **Varredura de rename de id varre TUDO**: além de data/, os alvos são
  `ESCADA_TOPICS`, `V3_TOPICS` e as listas de ids de `curriculum.test.ts`
  (os índices em `src/lib/dados/` regeneram sozinhos). `lint_requires` lê o
  currículo e só fica 100% depois do `apply_curriculum`. Renomeio ainda deixa
  arquivos órfãos em `static/dados/t/` — apagar (ids não existem mais).
- **O EXPECTED do precheck é a fonte da verdade quando o goal de onda divergir**:
  no C2 o brief mandava `strings-e-texto requires [python-basico]` e o EXPECTED
  `[controle-de-fluxo]` (correto, pré-requisito real) — o subagent seguiu o
  EXPECTED e reportou a divergência; mesmo caso em `projeto-python depth 2`.
  Mudar o brief/meta, nunca "consertar" o EXPECTED para caber no rascunho.
- **Replicar o algoritmo de `faq.dados.test.ts` antes de editar `faq.ts`**:
  sites = URLs ÚNICAS de readings (não soma), `items` que são string contam 0
  palavras, palavras = text+title+items de articles.pt. Números novos do C2:
  296 blocos · 2.960 questões · 1.459 recursos (596/549/314 PT) · ~459 mil palavras.
- **Pool de imagens + ondas sem Commons**: colher todo o Commons ANTES das ondas
  (curl 200 por entrada, pausas ≥6s, backoff 429 progressivo) deixou os escritores
  com banca pronta e zerou o risco de rate limit nas ondas (3+5+6 subagents).
  3 ondas = bom ritmo; autochecagem obrigatória colada na resposta pegou tell,
  travessão e dedup antes do precheck.
