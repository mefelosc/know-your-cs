# C2 — plano de reformulação (síntese das pesquisas, 26/09)

> Premissa herdada do C0/C1: **cada bloco é um pré-requisito bem explicado** do
> resto; rampa bottom-up, sem atalho. Aqui é onde o **código real começa**.
> Síntese das pesquisas `c2-pesquisa-{ordem,livros,trilhas,midia-pt,midia-en,historia}.md`
> + `c2-recon.md`. Este é o documento que manda nas ondas de rascunho.

## 1. Desenho adotado: 14 blocos

Adotado o desenho do `c2-pesquisa-ordem.md` §8 (validado no lint do projeto em
cópia local: **296 blocos, 0 violações (P1–P8)**, faixa 2, profundidade máx. 7,
e **nenhum dos 290 blocos atuais fora do C2 muda de profundidade**).

| # | id | Título pt | Título en | requires | depth | qid | status |
|---|---|---|---|---|---|---|---|
| 1 | `python-basico` | Python essencial | Essential Python | — | 1 | `py` | mantido (encolhe) |
| 2 | `controle-de-fluxo` | Decisão e repetição | Decisions and loops | python-basico | 1 | `cf` | **novo** (de py) |
| 3 | `strings-e-texto` | Strings e texto | Strings and text | controle-de-fluxo | 1 | `st` | **novo** (de py) |
| 4 | `funcoes` | Funções | Functions | controle-de-fluxo, strings-e-texto | 2 | `fn` | **novo** (de py) |
| 5 | `estruturas-essenciais` | Listas, dicionários e conjuntos | Lists, dictionaries and sets | funcoes, strings-e-texto, big-o | 2 | `es` | mantido (+aliasing) |
| 6 | `arquivos-e-io` | Arquivos e E/S | Files and I/O | strings-e-texto, controle-de-fluxo | 2 | `arq` | **novo** |
| 7 | `debug-erros` | Erros e depuração | Errors and debugging | arquivos-e-io, terminal-e-shell | 2 | `dbg` | mantido (posição nova) |
| 8 | `pacotes-ambientes` | Módulos e ambientes | Modules and environments | funcoes, python-basico | 2 | `pa` | mantido (fronteira nova) |
| 9 | `testes-design` | Testes e design | Testing and design | debug-erros, pacotes-ambientes | 2 | `td` | mantido (posição nova) |
| 10 | `orientacao-objetos` | Objetos e classes | Objects and classes | python-basico, funcoes | 2 | `oo` | mantido (mais tarde) |
| 11 | `tipos-memoria` | Referências e memória | References and memory | python-basico, orientacao-objetos | 2 | `tm` | mantido (escopo Python) |
| 12 | `iteradores-e-geradores` | Iteradores e geradores | Iterators and generators | orientacao-objetos, estruturas-essenciais | 2 | `itg` | **novo** |
| 13 | `regex` | Expressões regulares | Regular expressions | strings-e-texto, arquivos-e-io | 2 | `rx` | **renomeado** (regex-ferramentas) |
| 14 | `projeto-python` | Projeto do campo | Field project | testes-design, arquivos-e-io, regex | 2 | `prj` | **novo** (capstone) |

Os **três movimentos** (categorias do `trilhas.ts`):
1. **A língua** (1–4) — do pseudocódigo ao Python de verdade: guardar, decidir, repetir e decompor.
2. **Os dados e o que pode dar errado** (5–9) — coleções, arquivos, erro tratado, ambiente e prova.
3. **O modelo e as ferramentas** (10–14) — classe, memória, iteração, regex e o projeto do campo.

## 2. Reconciliações (ordem × trilhas)

- **14 blocos** (não a espinha de 10 da pesquisa de trilhas): o desenho de 14 é o
  único com prova de lint, arestas externas conferidas e migração mapeada; a de 10
  fica como alternativa registrada (`c2-pesquisa-ordem.md` §8.4 tem a variante de 13).
- **`testes-design`** = **teste primeiro**; entra só a "menor dose de design que muda
  decisão" (coesão, acoplamento, contrato). SOLID pleno e padrões ficam no Campo 9.
- **`iteradores-e-geradores`** = protocolo de iteração, `yield`, `with` e o decorador
  **só de leitura** (o `@` que aparece no pytest). Autoria de decorators é "Python extras":
  fora.
- **Playgrounds**: candidatos registrados (**`PythonNomesObjetos`** para aliasing/refs e
  **`RegexMatch`** para regex; `TracebackReader` opcional) — **backlog**, 1 playground = 1
  commit, não entram neste lote.

## 3. Capacidades de saída do campo (pesquisa de trilhas §5)

Ao fim do C2 o aluno consegue: (1) escrever, rodar e entregar programa pequeno;
(2) ler traceback e transformar erro em diagnóstico; (3) escolher estrutura pelo custo;
(4) depurar com método; (5) provar comportamento com teste; (6) definir abstração pequena
com contrato e ler código alheio. Cada uma com prova observável nos quizzes/bancada.

## 4. Migração (o que o script estrutural faz)

- **Blocos**: 8 → 14 (`+6` novos; `regex-ferramentas` renomeado para `regex`; ids
  `py/pa/es/oo/tm/dbg/td` mantidos). Atlas: **290 → 296**. Questões do campo: **80 → 140**.
- **qids novos**: `cf, st, fn, arq, itg, prj` (cada 10, q1–q10). `regex` herda `rx-*`.
- **requires**: tabela do §1 (substitui os requires atuais; as 21 arestas externas
  permanecem — nenhum consumidor externo precisa remapa).
- **Capas**: 6 novas (`cf, st, fn, arq, itg, prj`) — Commons PD/CC0, verificadas; mantidos
  conservam as suas (título pode mudar).
- **Mídia**: vídeos/embeds vêm de `c2-videos.json`; leituras/livros de `c2-leituras.json`
  (ambos por bloco e idioma).
- **Knobs**: `fields.ts` (blockIds c2), `trilhas.ts` (CATS c2 = três movimentos),
  `ESCADA_TOPICS` (+6), `V3_TOPICS` (290→296, via AST), `faq.ts` (290→296 blocos,
  2.900→2.960 questões, recursos), `curriculum.test.ts` (teste do C2 novo se preciso).
- **Transplante anotado**: o kit de terminal (grep/sed) sai de `regex` e é citado como
  destino do Campo 5 (`shell-scripting`) — anotar para a frente futura do C5.

## 5. Pipeline e artefatos

1. ✅ pesquisas (6) + recon + inventário (`c2-inventory.json`).
2. ⏳ curadorias: `c2-videos.json`/`c2-midia-atribuicao.md` e `c2-leituras.json`/
   `c2-leituras-atribuicao.md` (`deleg_3220478b`).
3. ⏳ `c2-brief-rascunho.md` (este é o contrato dos rascunhos).
4. ⏳ rascunhos em 2 ondas de subagents: `c2-<id>.{article.pt,article.en,quiz.pt,quiz.en,meta}.json`.
5. ⏳ `kyc_c2_precheck.py` (clone do C1) → dry-run por bloco (`kyc_bloco_apply.py --prefix=c2`).
6. ⏳ `kyc_c2_estrutura.py` (clone do C1): rename, conchas dos novos, requires, fields,
   trilhas, knobs, why/explainPrompt dos 14, capas.
7. ⏳ `apply_curriculum.py` + `split_curriculum.py` + FAQ + testes.
8. ⏳ `kyc_gates.sh` verde → commit (1 commit, PT-BR) + push.
9. ⏳ revisão do zero do C2 (4 frentes, molde da revisão do C1) → consertos → commit.

## 6. Notas abertas

- `why` e `explainPrompt` dos 14 blocos: autorar junto da estrutura (pt/en).
- `debug-erros` mantém o id (renomear para `erros-e-depuracao` é opcional, custo zero).
- Nome do campo: permanece "Campo 2 — Programação".
- Próximos campos depois do C2: C14 (Computação aplicada?) segue a fila original; C3 já
  consome `estruturas-essenciais` deste campo.
