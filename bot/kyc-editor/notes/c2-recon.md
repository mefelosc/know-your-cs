# C2 — Programação: recon para reformulação (26/09)

> Documento de partida da frente de pesquisa. Mesma premissa do C0/C1:
> **cada bloco é um pré-requisito bem explicado do resto**; rampa bottom-up sem
> atalho; **é aqui que o código real começa** (C0/C1 são pré-código).

## Estado atual (para redesenhar)

- Campo `c2` ("Campo 2 — Programação"), **8 blocos**, na ordem do array `fields.ts`:
  1. `python-basico` — "Python essencial" (raiz, sem requires)
  2. `pacotes-ambientes` — pip/venv/pyproject (requer python-basico)
  3. `estruturas-essenciais` — listas/dicts/conjuntos/tuplas (requer python-basico, big-o)
  4. `orientacao-objetos` — classes/contratos (requer python-basico)
  5. `tipos-memoria` — stack/heap/GC (requer python-basico, orientacao-objetos)
  6. `debug-erros` — erros/debug (requer python-basico, terminal-e-shell)
  7. `testes-design` — testes + SOLID (requer python-basico, debug-erros)
  8. `regex-ferramentas` — regex (requer terminal-e-shell)
- Cada bloco: ~1.0–1.3 mil palavras pt, 10 questões de quiz, 2 vídeos por idioma,
  capa própria, imagens inline, timeline, keyTerms, figures (estrutura moderna já aplicada).
- Vídeos fracos conhecidos (substituir): `debug-erros` PT traz debugger de **JavaScript**;
  `testes-design` EN traz curso de **Playwright/E2E** (fora do alvo); `tipos-memoria` PT
  traz vídeos de **ponteiros em C**; conferir vivos/qualidade de todos os 16.

## Dependentes (21 arestas externas — a reforma precisa manter ou remapear)

- `python-basico` ← apis-web, automatos, concorrencia, frontend-web, ia-ml, nlp-classico
- `estruturas-essenciais` ← arvores-heaps, hash-dinamica, nlp-classico, ordenacao-grafos, two-pointers
- `orientacao-objetos` ← arquitetura-software, paradigmas
- `tipos-memoria` ← compiladores, gerenciamento-memoria, recursao, so-processos
- `debug-erros` ← testes-design (interno); `testes-design` ← arquitetura-software, cicd-deploy, seguranca-software, testes-mutuacao

## Interfaces

- **Entrada (C1 termina assim)**: ler notação e traduzir para pseudocódigo; precificar
  algoritmo (O/Ω/Θ); lógica e quantificadores; conjuntos/funções; prova curta e indução.
  C2 é o primeiro campo com código real rodando.
- **Saída (C2 alimenta)**: C3 "Campo 4 — Algoritmos" (two-pointers, ordenacao-grafos,
  arvores-heaps, union-find, recursao, hash-dinamica, dp-greedy, grafos-avancados...);
  e os dependentes acima.

## Interatividade disponível no site

- Registry `src/lib/components/playgrounds/` com 17 interativos: BinarySearch, BitsFlip,
  BstInsert, DfaSimulator, DpKnapsack, GitMerge, GraphBfsDfs, MemoryLeak, ParsingTokens,
  PipelineCpu, RateLimiter, ShannonEntropy, SortingViz, SqlJoin, StackHeap, TcpHandshake
  (+ PlaygroundHost). **Não há REPL Python** — prática nova pode propor 1–2 playgrounds
  (candidatos: referências/escopo, traceback, passo-a-passo de depuração), mas o padrão
  é `code` anotado + exercício digitado.
- Blocos podem usar `interactive` (registry), `svg` (registry próprio), `code`.

## Perguntas para a pesquisa (C2)

1. **Quantos blocos e com que fronteiras?** fundir `python-basico`+`estruturas`? separar
   funções de controle? OO cedo (para herdar de tudo) ou tarde? testes/pytest cedo
   ("provar comportamento" desde o começo) ou após debug?
2. **Onde ficam venv/pip/pyproject?** cedo (sem "na minha máquina funciona") ou depois dos
   fundamentos da linguagem?
3. **Regex fica?** como bloco próprio ou vira "ferramentas de texto" (regex + pathlib +
   arquivos/CLI) — e o que disso pertence ao C2 vs C7 (scripts)?
4. **Lib padrão**: quais módulos (pathlib, json, datetime, random, collections) entram
   com exemplos, sem virar catálogo?
5. **Memória**: Python (referências, refcount, GC) vs C (stack/heap) — manter em Python
   com gancho para C4 (sistemas digitais) e C5 (SO)?
6. **Prática**: qual a "bancada" do C2 (escrever/rodar/depurar, ler traceback, REPL como
   laboratório, pequenos programas com gabarito) e como isso vira blocos/quiz/playground?
7. **O que NÃO entra**: frameworks web, datascience, async profundo, Django/Flask.

## Ferramentas de trabalho já prontas

- `data/articles.{pt,en}.json` (chave por bloco), `data/quiz-v2.*`, `data/videos.*`,
  `data/covers.json`, `src/lib/fields.ts`, `memory.md` (§ C0/C1), `AGENTS.md`,
  `docs/didatica-do-bloco.md` (régua das seis etapas).
- Pipeline: `bot/kyc-editor/tools/kyc_bloco_apply.py --prefix=cX`, `kyc_c1_precheck.py`
  (adaptável), `kyc_c1_estrutura.py` (padrão a clonar para C2), `apply_curriculum.py`,
  `split_curriculum.py`, `kyc_gates.sh`, `kyc_apply_edits.py` (edits literais).
- Relatórios da revisão do zero (padrão de auditoria): `notes/*-revisao-*.json`.
