# memory.md — know-your-cs (contratos dos Campos 0 e 1)

> Fonte das premissas de reformulação (C0 em 25/09, C1 em 26/09). O
> `AGENTS.md` continua sendo a memória geral do projeto; este arquivo
> guarda TUDO sobre as reformulações: premissa, régua, ordem, pesquisa e
> log de decisões de cada campo.

## Premissa (decisão do dono, 25/09)

O Campo 0 é a **rampa pré-código** do atlas: ele não é uma versão comprimida
de um curso universitário, e sim o conjunto de **tudo que um iniciante precisa**
antes do primeiro código real. Quem termina o C0 consegue:

1. situar um problema no mapa da computação;
2. distinguir dado, representação, regra, abstração, programa e processo;
3. ler e executar uma bancada mínima de editor, interpretador e terminal;
4. escrever pseudocódigo com entrada, decisão, repetição e condição de parada;
5. usar Git básico, documentação em inglês, pesquisa reproduzível e comunidade
   como ferramentas de estudo.

Python, depuração e testes são o primeiro código real e ficam no Campo 2.
O C0 não promete fluência em inglês, domínio de uma linguagem ou domínio de
Git avançado. **Zero código real, só pseudocódigo.**

## Posicionamento atlas (vale para todo o projeto)

Caminho certo na ordem certa, bottom-up sem atalho, autonomia por conhecer
a área inteira. Nunca "experimente / veja se é para você" nem "dúvida sobre
a própria capacidade". Níveis: **Intro (o alicerce)** → Core (obrigatório) →
Avançado (eletivas).

## Régua de pré-requisito (resposta 2 do dono)

Entra no C0 **tudo que um iniciante precisa** para não ficar perdido no resto
do atlas: kit de sobrevivência amplo, mesmo com itens que só pagam dividendos
bem depois. Dentro do bloco, a aresta honesta continua valendo: `requires` é
tarefa concreta que trava sem aquele bloco; ponte conceitual usa `buildsOn`.

## Forma dos blocos

- Escada completa de 6 degraus, mesmos nomes e ordem, pt/en:
  História primeiro → Por dentro → Na prática → Onde se encaixa →
  Armadilhas clássicas → Exemplo guiado.
- PT completo primeiro, depois EN traduzido (nunca copiado); paridade rígida
  de ids, ordem, contagens, qids e `correctIndex`.
- Mídia verificada ou não embarca: Commons PD/CC0 via API (`thumburl`
  verbatim), YouTube via oEmbed, toda URL nova com HTTP 200. Hotlink, nunca
  binário no git. Sem travessão em texto novo.
- Quiz padrão 10q (Fundamentos → Aplicação → Armadilhas), `explanation`
  sempre preenchida, gabarito distribuído.

## Ordem canônica (redesenho aplicado em 25/09 — commit estrutural do C0)

17 blocos, rampa pré-código (Python real começa no C2): por-que-computar,
historia-da-computacao, como-estudar, o-que-e-computacao, numeros-e-operacoes,
numeros-codigos, anatomia-do-computador, o-que-e-um-programa,
proposicoes-e-conectivos, pensamento-computacional, instalacao-ambiente,
terminal-e-shell, git-essencial, ingles-tecnico, pesquisa-eficaz,
comunidade-oss, primeiro-repositorio (capstone com repositório real no GitHub).
Removidos: terminal-git, historia-do-git, introducao-ao-git (fundidos nos dois
novos). Requires em arbusto (profundidade do atlas ≈ HEAD; cadeia linear
propagava +3 níveis rio abaixo). Totais do atlas: 288 blocos, 580 vídeos PT,
2.880 questões.

## Pesquisa (base da reescrita)

- Espinha bottom-up: Bottom Up CS (domínio correto `.com`).
- Rotas de estudo: Teach Yourself CS, OSSU, CS50, MIT Missing Semester.
- Clássicos como ponte seletiva (nunca portão do C0): SICP, CLRS,
  Pragmatic Programmer, Code Complete, CS:APP, Nand2Tetris, TLCL, Pro Git,
  Python Tutorial.
- Artefatos: `bot/kyc-editor/notes/c0-pesquisa-bottomup.md`,
  `bot/kyc-editor/notes/c0-pesquisa-livros.md`,
  `bot/kyc-editor/notes/c0-pesquisa-trilhas.md`.
- Diretriz do dono para os clássicos: **merge de todos, começando do zero
  de cada um** — verificar como cada um complementa o outro e adicionar o
  conteúdo nos blocos **parafraseado** (nunca copiado), do básico de cada
  livro em direção ao bloco.

## Segunda rodada — referência, história, bibliografia (25/09)

- História no C0: **mapa dos marcos** (Babbage/Ada, Turing, von Neumann,
  ENIAC, Unix/C, PC, internet); o fundo mora nos campos próprios
  (C4, C4b, C6, C8, C10).
- Bottom Up CS: **espinha fiel, adaptada** — a ordem bottom-up dele guia o
  C0, com nomes e profundidade adaptados à escada de 6 degraus.
- CS50, Missing Semester, Teach Yourself CS, OSSU: **bancada operacional +
  rotas citadas** (método de estudo, terminal/shell, Git e inglês técnico
  como blocos; as rotas são citadas, não copiadas).
- Matemática no C0: **piso + lógica** (estimativa, unidade, ordem,
  verificação + proposições e conectivos); formalização no C1.

## Síntese da pesquisa (25/09, 3 frentes, tudo com URL 200 verificada)

- **BottomUpCS** (`c0-pesquisa-bottomup.md`): corrente única em 9 capítulos
  (Unix/C → binário → arquitetura → SO → processo → VM → toolchain → ELF →
  ligação dinâmica). Público: quem já programa em C. Veredito: espinha
  confirmada (representação → hardware → SO → processo → programa), cortes
  do C0 confirmados (nada de ELF/VM/GOT no C0). Pontes: `numeros-codigos`
  (cap. 2), `anatomia` (cap. 3), `programa` (caps. 5 e 7, ideia),
  bancada (cap. 1, uso sem C).
- **Clássicos** (`c0-pesquisa-livros.md`): 5 pares complementares (SICP
  expressa × CLRS mede e prova; Nand2Tetris constrói × CS:APP interpreta;
  CS:APP física × CLRS matemática do custo; shell age × Git lembra;
  Pragmatic atitude × Code Complete técnica) + tabela área × livro com o
  ponto parafraseado. Python Tutorial só como ponte ao C2.
- **Trilhas** (`c0-pesquisa-trilhas.md`): regra "rota se cita, bancada se
  ensina". Bancada do C0 em 10 itens com origem por item. CS50 = acolhimento
  sem pré-requisito; TYSCS/OSSU = horizonte de anos; Missing = checklist de
  proficiência futura (só o subconjunto inicial se ensina no C0).

## Bloco do porquê (diretriz do dono, 25/09)

Antes da história vem o **porquê**: por que a computação surgiu, por que
ela importa. Tom de espanto honesto (referência interna: o que Sagan fez
pela astronomia; **só ideia, nada citado no projeto**, nenhum nome, nenhum
documentário como referência formal). Bloco novo `por-que-computar` abre o C0.

## Lista nova do C0 (redesenho 25/09, liberdade total, 17 blocos)

1. `por-que-computar` (NOVO) — o porquê: a necessidade que gerou a
   computação + por que importa + o que o atlas promete.
2. `historia-da-computacao` — mapa dos marcos, panorâmica leve.
3. `como-estudar` — ritual + rotas citadas + Pragmatic (portfólio) +
   Code Complete (design explícito em tarefa pequena).
4. `o-que-e-computacao` — dado, representação, regra, abstração, programa,
   processo + prefácio BottomUp (o porquê do bottom-up).
5. `numeros-e-operacoes` — piso aritmético.
6. `numeros-codigos` — bits, binário, hex, contexto (BottomUp cap. 2 +
   Nand2Tetris + CS:APP).
7. `anatomia-do-computador` — mapa CPU/memória/E-S (BottomUp cap. 3 +
   Nand2Tetris + CS:APP tour).
8. `o-que-e-um-programa` — programa × processo, texto→executável como ideia
   (SICP + CS:APP + CLRS corretude/parada + BottomUp caps. 5/7).
9. `proposicoes-e-conectivos` — lógica + tabela verdade como contrato
   (Nand2Tetris).
10. `pensamento-computacional` — pseudocódigo com parada (CLRS problema e
    pseudocódigo neutro + SICP avaliação + Code Complete higiene).
11. `instalacao-ambiente` — VS Code, PATH, máquina local (contraste com o
    Codespace pronto do CS50).
12. `terminal-e-shell` (NOVO, herda shell de `terminal-git`) — TLCL.
13. `git-essencial` (NOVO, funde `historia-do-git` + `introducao-ao-git` +
    git de `terminal-git`) — história do git vira a Etapa 1; ciclo básico
    (Pro Git) + rede de segurança + memória externa.
14. `ingles-tecnico` — leitura de docs (CS50 dublagem como rampa).
15. `pesquisa-eficaz` — dúvida, erro, docs/man, fontes, IA com verificação.
16. `comunidade-oss` — perguntar bem, exemplo mínimo, CoC, honestidade.
17. `primeiro-repositorio` (NOVO, capstone) — repo de notas em markdown,
    histórico como memória externa; ensaio do Final Project.

Removidos: `terminal-git`, `historia-do-git`, `introducao-ao-git`
(conteúdo reaproveitado nos novos; IDs apagados com scrub completo +
gates). Ordem acima é bottom-up: porquê → mapa → método → representação →
hardware → programa → lógica → bancada → ferramentas → capstone.

## Log de decisões

- 25/09: liberdade total na lista de blocos; régua "tudo que um iniciante
  precisa"; zero código real; escada 6 completa; contrato aqui + Visão do
  `AGENTS.md` na retórica do atlas.
- 25/09 (madrugada): ao terminar a reescrita, REVISAR TUDO DO ZERO
  (segunda passada completa de leitor iniciante nos 17 blocos) antes de
  considerar pronto; usar todo o tempo disponível, sem pressa.
- 24/09: ver `docs/campo-0-reformulacao.md` (auditoria e checklist de prontidão).

## Campo 1 — Matemática (reformulação 26/09, mesma premissa do C0)

Premissa replicada do C0: refazer o campo inteiro sob a régua "cada bloco é um
pré-requisito bem explicado do resto", liberdade total para criar/fundir/remover,
zero código real (Python começa no C2) e **matemática em notação Unicode**
(o site não renderiza LaTeX; zero katex/mathjax no código).

### Pesquisa (5 frentes, `c1-pesquisa-*.md`, tudo verificado)
- **Ordem**: 9 fontes (6.042/MCS, Book of Proof, Velleman, Concrete Mathematics,
  Rosen, MML, TYSCS, OSSU, Khan) → 3 movimentos (linguagem das grandezas →
  rigor discreto → ferramentas do código). Proposta de 17 blocos com lint
  simulado (0 violações, 290 blocos, escada de faixas idêntica).
- **Livros**: 22 fichas + canon BR (FME, Guidorizzi, Boldrini, Elon, SBM);
  vereditos: `notacao-matematica` morre; provas viram bloco próprio; indução
  separa de combinatória; estatística descritiva entra em prob-estatistica;
  trigonometria e teoria da informação não entram (ficam nas rotas citadas).
- **Trilhas/método**: "rota se cita, bancada se ensina" vale no C1; bancada =
  prova curta, contraexemplo, concreto antes do abstrato, psets com gabarito,
  caderno de provas/erros, revisão espaçada de derivações; software só citado.
  Capacidades de saída (5): prova curta; indução e recorrência; contar e
  modelar incerteza; ler notação e traduzir para pseudocódigo; precificar
  algoritmo (O/Ω/Θ).
- **Mídia**: banco PT (108 candidatos; UNIVESP/Ferretto/Equaciona à frente) e
  EN (105; 3B1B/Khan/MIT); 60/60 vídeos atuais vivos; 4 diagramas Commons
  PD/CC0 verificados; substitutos para vídeos fracos anotados nos bancos.

### Ordem canônica nova (17 blocos)
1. `fracoes-razoes-porcentagem` (R; era fracoes-porcentagem)
2. `potencias-raizes-logaritmos` (R; era potencias-raizes)
3. `algebra-basica` (M)
4. `funcoes-e-graficos` (M)
5. `somas-e-series` (N; absorve somatório de notacao-matematica + séries de recorrencias-series)
6. `logica-e-quantificadores` (R; era logica-discreta)
7. `provas-e-contraexemplos` (N)
8. `conjuntos-relacoes-funcoes` (R; era conjuntos-funcoes)
9. `inducao-e-recursao` (N; absorve indução de combinatoria-inducao)
10. `contagem-e-combinatoria` (N; absorve contagem de combinatoria-inducao)
11. `teoria-numeros` (M)
12. `grafos-intro` (M)
13. `prob-estatistica` (M; absorve estatística descritiva)
14. `algebra-linear` (M)
15. `calculo-otimizacao` (M)
16. `big-o` (M)
17. `recorrencias-divide-conquer` (N; absorve T(n) de recorrencias-series)

Removidos: `notacao-matematica`, `combinatoria-inducao`, `recorrencias-series`.
(R = renomeado, M = mantido, N = novo; herança de capa/mídia no brief.)

### Arestas de requires (≤3; detalhe na §8.3 da pesquisa)
1:[] 2:[1] 3:[2] 4:[3] 5:[3,4] 6:[proposicoes-e-conectivos] 7:[6] 8:[6,4]
9:[7,8] 10:[8] 11:[9,10] 12:[8,9] 13:[10,5] 14:[3,4] 15:[14,4]
16:[5,6,4] 17:[9,16]. Profundidades 0–7; C1 segue faixa 2; big-o em 5 mantém
C2/C3 como estão. O campo ganha entradas paralelas (arbusto), de propósito.

### Ajustes fora do C1 (mesmo commit)
- 4 arestas remapeadas: recursao (C3) ← inducao-e-recursao; algebra-booleana
  (C4), automatos (C8), computabilidade (C10) ← logica-e-quantificadores.
- Conserto do C13: nlp-classico ganha estruturas-essenciais (C2) de pai
  (P6 violaria após prob-estatistica ir a profundidade 7).
- Opcionais NÃO aplicados (anotados): cripto-simetrica ← teoria-numeros;
  busca-planejamento ← grafos-intro.

### Migração técnica (padrão C0)
- `kyc_bloco_apply.py --prefix=c1` por bloco, com `--fora` = id antigo
  (renomeados) ou doadores (novos: somas←notacao+rs; inducao/contagem←ci; rdc←rs).
- `kyc_c1_estrutura.py`: aplica os 17, remove 7 IDs das fontes, cria 9 conchas
  (5 novos + 4 renomeados, estes herdam books/readings por COPY), reordena,
  remapeia arestas externas, sincroniza fields/trilhas e roda o scrub.
- qids: 8 mantidos preservam os 10 qids; renomeados/novos com prefixo novo
  (frp, prl, lq, crf, ses, pce, inr, cbn, rdc).
- Selo `depth`: 1 no trio base (1–3), 2 no resto do campo.
- Livros/leituras: precedente C0 — mantidos ficam como estão; novos ganham
  curadoria da pesquisa; renomeados herdam (COPY).
- Scrub: 181 menções aos 7 IDs antigos em data/ + src/lib (122 renomeados,
  59 dissolvidos); mecânico para renomeados, com relatório para os dissolvidos.

### Log C1
- 26/09: recon; pesquisa em 5 frentes (deleg_6f56df7d, 39min); síntese;
  decisões de notação (Unicode), qids (prefixos novos p/ renomeados e novos),
  escopo do fora (trigonometria/teoria da informação/diagonalização ficam de
  fora de propósito; registrado na §8.6 da pesquisa).

- 26/09 (madrugada): rascunhos completos em 2 ondas de subagents (deleg_ff0ca002,
  10 blocos, 52min; deleg_788c11d9, 7 blocos, 1h21min) — 85 arquivos em notes/.
  Precheck 17/17 + dry-run individual 17/17 verdes. O ensaio `--dry` do script
  estrutural pegou 2 bugs antes do real (scrub corrompia prefixo — `potencias-raizes`
  contido em `potencias-raizes-logaritmos` — e narrowing) e o scrub ganhou fronteira
  de id. Aplicado: estrutura + apply_curriculum (290 blocos) + split; ESCADA_TOPICS
  290 / V3_TOPICS 289 (edição via AST); FAQ recalculado (440 mil palavras, 2.900
  questões, 1.399 recursos pt); teste novo do C1. Gates: P1–P8 ok, v3=289 falhas=0,
  escada=290, 137 testes, svelte-check 0/0, build 290. **Commit `b00e4b2` + push.**
- 26/09 (05:45): revisão de leitura disparada em 4 frentes (deleg_09d49fa1:
  C1-pt, C1-en, C1-quizzes, C0-final); achados entram como commit de conserto.
- 26/09 (revisão do zero concluída): 180 achados (C1-pt 33, C1-en 56, quizzes 57,
  C0 34) triados em lotes de conserto — R1 82 edits + R2 129 + R3 (embeds/artigos)
  + R4/R4b (171 + 18, quizzes via applier estendido `file=quiz`). Classes: numeração
  de Campo pela posição exibida (não o id!), gabaritos em opção errada (crf-q8,
  pr-q8), opções logicamente equivalentes (lq-q2/q4), retargets de colisão
  intra-bloco (frg-q2, lq-q8, pce-q7, crf-q8, inr-q6, cbn-q8, tn-q4, bo-q5,
  rdc-q1), tells de comprimento ≤1.15, reais no EN. **Commits `1f1492a` +
  `9548cb3`** (este também traduz 83 descs PT em videos.en.json).
- Próximo passo: **C2 (Python)** na mesma premissa (recon → pesquisa → brief →
  rascunhos → precheck → gates).


## Campo 2 — Programação em Python (reformulação 26/09, 8 → 14 blocos)

- Mesma premissa do C0/C1 ("cada bloco é um pré-requisito bem explicado"). Pesquisa
  6 frentes (`c2-pesquisa-*.md`), desenho em `c2-plano.md`, contrato das ondas em
  `c2-brief-rascunho.md` (com a TABELA de numeração exibida por Campo — fonte de
  verdade quando o goal de onda divergir do brief).
- **Ordem canônica (3 movimentos):** 1 `python-basico` → 2 `controle-de-fluxo` →
  3 `strings-e-texto` → 4 `funcoes` → 5 `estruturas-essenciais` → 6 `arquivos-e-io`
  → 7 `debug-erros` → 8 `pacotes-ambientes` → 9 `testes-design` → 10 `orientacao-objetos`
  → 11 `tipos-memoria` → 12 `iteradores-e-geradores` → 13 `regex` (renomeado de
  `regex-ferramentas`) → 14 `projeto-python` (capstone). `strings-e-texto` requer
  `controle-de-fluxo` (EXPECTED do precheck manda); `projeto-python` depth 2.
- Toolchain: `c2-recon/plano/brief-rascunho/curriculum-fields.json`,
  `kyc_c2_precheck.py` (EXPECTED = fonte da verdade), `kyc_c2_estrutura.py`
  (pop do id antigo + rename + leituras/livros + fields/trilhas), applier com
  `--fora=regex-ferramentas`.
- Ativos: `c2-videos.json` (14 blocos, lacuna EN dos iteradores fechada depois por
  rodada de complemento), `c2-leituras.json` (86 URLs únicas), `c2-pool-imagens.json`
  (42 inline + 18 capas PD/CC0; 6 itens já no atlas = só inline, nunca capa).
- Pós-commit: **AGENTS.md ainda cita 290 blocos (3 trechos) — pendência**
  (arquivo protegido, aprovação expirou); qid `st-q*` colide com
  `algoritmos-strings` (C4) por design herdado (qid não é único global).
- Números novos do FAQ: 296 blocos · 2.960 questões · 1.459 recursos
  (596 vídeos/549 sites/314 livros PT; 593/551/315 EN) · ~459 mil palavras PT.
