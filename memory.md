# memory.md — know-your-cs (contrato do Campo 0)

> Fonte da premissa do C0. Criado em 25/09/2026 por decisão do dono.
> O `AGENTS.md` continua sendo a memória geral do projeto; este arquivo
> guarda TUDO sobre a reformulação do Campo 0: premissa, régua, ordem,
> pesquisa e log de decisões.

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
