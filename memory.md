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

## Ordem canônica (sob redesenho total — liberdade autorizada)

Lista vigente em `docs/campo-0-reformulacao.md` (16 blocos). O redesenho pode
criar, remover, fundir e renomear à vontade; a lista nova entra aqui quando
a pesquisa fechar.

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

## Log de decisões

- 25/09: liberdade total na lista de blocos; régua "tudo que um iniciante
  precisa"; zero código real; escada 6 completa; contrato aqui + Visão do
  `AGENTS.md` na retórica do atlas.
- 24/09: ver `docs/campo-0-reformulacao.md` (auditoria e checklist de prontidão).
