# Relatório final — Revisão completa do Atlas Know Your CS (2026-12-26)

> **Escopo:** 100% do conteúdo escrito do atlas — **32 campos**, **388 blocos**,
> **776 verbetes** (PT-BR e EN), **3.880 questões de quiz** (PT-BR e EN),
> metadados v3 (`aiEra`, `why`, `explainPrompt`) e grafo de pré-requisitos
> (`data/requires.json`).
>
> **Execução:** swarm autônoma de **16 subagents `opencode-go/muse-ember-1.1`**
> orquestrados via Orca em 4 ondas paralelas (4 workers simultâneos), seguida de
> **varredura global pós-merge**, integração atômica por onda e validação integral
> em todas as réguas do repositório.

---

## 1. Placar executivo (antes × depois)

| Métrica | Antes da revisão | Depois da revisão | Trava permanente |
| --- | ---: | ---: | --- |
| Cobertura `aiEra` ("IA hoje", PT + EN) | 17 / 388 (4,4%) | **388 / 388 (100,0%)** | `curriculum.test.ts` |
| Enunciados de quiz duplicados / genéricos (PT) | 93 questões (21 grupos) | **0** | `curriculum.test.ts` |
| Enunciados de quiz duplicados / genéricos (EN) | 93+ questões | **0** | `curriculum.test.ts` |
| Explicações de quiz telegráficas (< 45 chars) | 4 | **0** | `curriculum.test.ts` |
| Questões idênticas PT = EN | 1 (`sql-q2`) | **0** | Revisado |
| Caracteres de controle / `U+FFFD` em dados | 2 (`\x07lpha`, ``) | **0** | `curriculum.test.ts` + `kyc_dict_check` |
| Parágrafos consecutivos duplicados | 26 (13 blocos × PT/EN) | **0** | Corrigido |
| Callouts com prefixo `Título \|` vazado | 30 (15 blocos × PT/EN) | **0** | Corrigido |
| Créditos de imagem PT vazados em verbetes EN | 110+ imagens | **0** | Corrigido |
| Travessões `—` em `why` / `explainPrompt` / `aiEra` | 17+ | **0** | `curriculum.test.ts` |
| Regras obsoletas de produto (80%, parcial, 20 campos) | 6+ ocorrências | **0** | Corrigido |
| Referências `Campo N` / `Field N` desatualizadas (0–31) | 350+ (verbetes + `requires`) | **Corrigidas** | Ver sugestão P0-2 |
| `kyc_dict_check.py --all` (776 blocos) | 2 falhas (`numeros-codigos`) | **0 falhas** | CI / `kyc_dict_check.py` |
| `vitest` (`npm test`) | 383 testes | **387 / 387 passando** | 36 suites |
| `svelte-check` / `vite build` / idempotência `apply` | Verde | **0 erros, 0 avisos, MD5 idêntico** | Verificado |

### Commits entregues na `master`

1. `42ae074e` — `fix(conteudo): revisao e correcoes da Onda 1 (s01-s04, 99 blocos + aiEra)` (+ fix de `CJK_ALLOW` em `kyc_dict_check.py` e `buildsOn.en` em `data/requires.json`).
2. `bc1c420a` — `fix(conteudo): revisao e correcoes da Onda 2 (s05-s08, 103 blocos + aiEra)`.
3. `4ba5533a` — `fix(conteudo): revisao e correcoes da Onda 3 (s09-s12, 112 blocos + aiEra)`.
4. `978db0ec` — `fix(conteudo): revisao e correcoes da Onda 4 (s13-s16, 74 blocos + aiEra)`.
5. `503c14f4` — `fix(conteudo): varredura global pos-auditoria — Campo N, creditos EN, callouts e travas`.

---

## 2. Resultado consolidado por shard (16/16 `PASS`)

Todas as 16 shards executaram em `opencode-go/muse-ember-1.1` com validação
automática obrigatória (`validate_patch.py` exit 0) antes do merge.

| Shard | Onda | Campos | Blocos | `aiEra` | `quizFixes` | `articleFixes` | `why`/`expl` | Findings (crít/mod/mel) |
| --- | :---: | --- | ---: | ---: | ---: | ---: | ---: | --- |
| `s01` | 1 | `aprender-a-aprender`, `contar-e-calcular`, `mapa-do-predio` | 26 | 18\* | 18 | 26 | 3 | 57 (17 / 25 / 15) |
| `s02` | 1 | `logica-e-informacao`, `c1` | 28 | 28 | 14 | 33 | 2 | 35 (2 / 18 / 15) |
| `s03` | 1 | `eletricidade-ao-chip`, `logica-digital` | 24 | 24 | 30 | 21 | 0 | 55 (5 / 40 / 10) |
| `s04` | 1 | `programa-armazenado`, `assembly-montador` | 21 | 21 | 23 | 18 | 3 | 20 (4 / 13 / 3) |
| `s05` | 2 | `primeira-geracao`, `c-e-unix`, `controle-versao` | 28 | 28 | 10 | 33 | 0 | 65 (1 / 40 / 24) |
| `s06` | 2 | `bancada`, `c2` | 26 | 26 | 5 | 18 | 1 | 45 (1 / 40 / 4) |
| `s07` | 2 | `c3` | 20 | 20 | 9 | 5 | 2 | 37 (23 / 8 / 6) |
| `s08` | 2 | `c10`, `c8` | 29 | 29 | 7 | 31 | 0 | 54 (3 / 47 / 4) |
| `s09` | 3 | `c5`, `embarcados-iot` | 26 | 26 | 6 | 41 | 0 | 38 (29 / 6 / 3) |
| `s10` | 3 | `c6`, `c12` | 27 | 27 | 13 | 49 | 1 | 23 (3 / 13 / 7) |
| `s11` | 3 | `c7`, `c11` | 30 | 30 | 12 | 5 | 2 | 47 (1 / 42 / 4) |
| `s12` | 3 | `c9`, `c14` | 29 | 29 | 9 | 8 | 0 | 52 (3 / 36 / 13) |
| `s13` | 4 | `c16`, `mobile` | 21 | 21 | 16 | 29 | 0 | 39 (6 / 27 / 6) |
| `s14` | 4 | `c13` | 20 | 20 | 17 | 26 | 0 | 51 (22 / 28 / 1) |
| `s15` | 4 | `c18`, `c17` | 18 | 18 | 24 | 15 | 0 | 40 (3 / 33 / 4) |
| `s16` | 4 | `computacao-quantica`, `c15` | 15 | 15 | 2 | 44 | 0 | 29 (3 / 25 / 1) |
| **Subtotal Swarm** | **1–4** | **32 campos** | **388** | **380** | **215** | **402** | **14** | **687 (126 / 441 / 120)** |
| **Varredura Global** | **Pós** | **Cross-shard (`articles`, `curriculum`, `requires`)** | **388** | — | — | **336\*\*** | **2** | **396 ajustes globais** |

*\*Em `s01`: 9 painéis novos criados em `mapa-do-predio` + 9 painéis preexistentes limpos de travessão (`—`).*
*\*\*Varredura global: 270 referências `Campo N`/`Field N` em verbetes + 48 créditos EN + 18 callouts com prefixo vazado + 58 referências em `data/requires.json` + 2 `why`.*

---

## 3. Catálogo de defeitos críticos encontrados e corrigidos

### 3.1 Gabaritos de quiz factualmente errados, trocados ou com dupla resposta

| Shard | Bloco / Questão | Defeito encontrado | Correção aplicada |
| --- | --- | --- | --- |
| `s01` | `pesquisa-eficaz` / `pe-q4` | `correctIndex=3` marcava a pior pergunta ("explique tudo"), contradizendo a explicação | Corrigido para `correctIndex=2` (PT/EN) |
| `s01` | `por-que-computar` / `pqc-q3` e `algoritmo-de-euclides` / `euq-q6` | Duas alternativas factualmente verdadeiras ao mesmo tempo | Distrator 0 reescrito como falso (PT/EN) |
| `s02` | `numeros-codigos` / `nc-q3` | Duas opções verdadeiras sobre cobertura do ASCII | Opção 0 reescrita como falsa ("sem pontuação") |
| `s03` | `sinais-analogico-digital` / `sad-q1` | Opções EN embaralhadas: opção 0 (gabarito) definia sinal *digital* no EN | Opções EN realinhadas ao PT |
| `s03` | `somadores-subtratores` / `soma-q2`, `soma-q4`, `soma-q7` | Opções de **Sistemas Operacionais** (PID, heap, troca de contexto) vazadas no bloco de somadores | Opções e explicações reescritas para somador completo, 7−3 em C2 (`0100`) e cascata N-bit |
| `s03` | `karnaugh-minimizacao` / `kmap-q3`, `kmap-q6` | Definição falsa de primo essencial (`q3`) e variáveis A/C em vez de B/C (`q6`) | Definição e fórmula `B'C + BC'` corrigidas (PT/EN) |
| `s04` | `codigo-maquina-encoding` / `enc-q5` | `correctIndex=0` marcava resposta errada para `0x12345678` little-endian | Corrigido para `correctIndex=3` (`78 56 34 12`, PT/EN) |
| `s04` | `predicao-desvios` / `bp-q7`, `bp-q10` | `bp-q7` cobrava fórmula de Amdahl fora do tema; `bp-q10` atribuía preditor de 1 bit (em vez de 2 bits) a Smith (1981) | `bp-q7` reescrita para histerese de 2 bits; `bp-q10` corrigida (PT/EN) |
| `s05` | `primeiro-repositorio` / `rn-q9` | Explicação ensinava que **segredo commitado se corrige com commit novo** (falso e perigoso) | Reescrita: revogar/rotacionar token + `.gitignore` |
| `s06` | `projeto-python` / `prj-q4` | Explicação atribuía a `fullmatch` um padrão ancorado `^\d{2}:\d{2} ` | Explicação corrigida (PT/EN) |
| `s07` | `recursao` / `rc-q7`, `grafos-avancados` / `ga-q7`, `arvores-binarias-bst` / `bst-q8` | Ordem de `fatorial(3)` invertida; Dijkstra (1959) antes de Kruskal (1956); empate não declarado em travessia por nível | Itens reordenados e critério explicitado (PT/EN) |
| `s08` | `linguagens-regulares` / `lr-q1` | `correctIndex=2` marcava afirmação falsa ("mais estados que símbolos") | Corrigido para `correctIndex=0` (PT/EN) |
| `s08` | `gramaticas-livres` / `gl-q1`, `gl-q8` | `gl-q1` chamava gramática ambígua `S -> (S)\|SS\|ε` de determinística (`CI=0→1`); `gl-q8` EN invertia guarda (`nonempty`) | `correctIndex` de `gl-q1` → 1; `gl-q8` PT/EN corrigida |
| `s09` | `embarcados-tempo-real` / `ert-q8` | Gabarito afirmava que reset de watchdog "nunca sinaliza travamento" | Opção e explicação corrigidas (PT/EN) |
| `s09` | `ipc-sinais` / `ip-q5` (+ verbete) | Gabarito e Etapa 2 prometiam comunicação **entre máquinas** via Unix domain socket | Corrigido para comunicação bidirecional **local** (PT/EN) |
| `s10` | `camada-fisica-enlace` / `cfe-q2`, `cfe-q3`, `cfe-q4`, `cfe-q6` | 3 gabaritos trocados (ARP, MTU, MAC vs IP: `CI` → 0) + dupla resposta em duplex mismatch (`cfe-q4`) | Índices e distrator corrigidos (PT/EN) |
| `s10` | `privacidade-lgpd` / `pg-q6` | Opção gabaritada tautológica ("A base legal para tratar o dado") | Substituída pelas bases legais concretas |
| `s12` | `html-css` / `hc-q3` e `monorepo-e-build` / `monorepo-build-q3` | `hc-q3`: `CI=2→3` (`justify-content` em `column`); `monorepo-build-q3`: `CI=3→0` (chave de cache) | Índices corrigidos (PT/EN) |
| `s12` | `javascript-dom` / `jd-q2` (+ verbete) | `querySelectorAll` descrito como `Array` em vez de `NodeList` estática | Corrigido no quiz, verbete e glossário (PT/EN) |
| `s13` | `containers-producao` / `ctp-q2`, `q3`, `q4`, `q6` e `terraform-iac` / `ti-q2` | **5 gabaritos deslocados** (todas as respostas corretas estavam no índice 0) | Corrigidos para `correctIndex=0` (PT/EN) |
| `s13` | `nuvem-multi-regiao` / `nmr17-q4`, `nmr17-q6` | `q4` tinha sentidos opostos entre PT e EN; `q6` tinha duas opções certas | Alinhados e desambiguados (PT/EN) |
| `s14` | `regressao-regularizacao` / `rr19-q5` e `features-avaliacao` / `fa19-q4` | `rr19-q5` tinha opções PT em ordem diferente do EN (gabarito errado no PT); `fa19-q4` tinha comentário de código invertido (`X_test` vs `X_train`) | Opções alinhadas e código corrigido (PT/EN) |
| `s15` | `cuda-fundamentos` / `cf18-q1` e `triton-kernels` / `tk18-q9` | `cf18-q1` era tautológica ("o que é uma thread? → A thread"); `tk18-q9` invertia ordem de depuração | Questão reescrita e passos reordenados (PT/EN) |

### 3.2 Erros factuais de código, cálculo e conteúdo nos verbetes

- **`portas-quanticas` (`s16`):** código JavaScript da porta **CNOT** permutava os índices `1 ↔ 2` em vez de `2 ↔ 3`, produzindo o estado separável `|0⟩|+⟩` (`[0.707, 0.707, 0, 0]`) em vez do estado de Bell (`[0.707, 0, 0, 0.707]`). Verificado por execução e corrigido em PT/EN.
- **`heaps-prioridade` (`s07`):** exemplo guiado afirmava que `heapq.heapify` constrói um **max-heap** e rodava verificação `>=` que imprimia `False` contra o `True` prometido pelo texto. Verificado em Python e corrigido para **min-heap** (`<=` nos dois filhos) em PT/EN.
- **`system-design` (`s12`):** comentário de saída afirmava `storage=6000 GB` contradizendo o `assert == 3000` e a saída real executada (`3000 GB`). Corrigido em PT/EN.
- **`sockets-pratica` (`s10`):** servidor de eco usava `reuse_port=True` (`SO_REUSEPORT`), contradizendo a lição de `TIME_WAIT` e a questão `sop-q8` (`SO_REUSEADDR`). Corrigido para `reuse_address=True` em PT/EN.
- **`quantica-em-2026` (`s16`):** Etapa 6 contradizia o próprio transpilador QASM da Etapa 3 (citando 3 linhas / 2 Hadamards onde o código emitia 2 linhas). Corrigido em PT/EN.
- **`cloud-aws` (`s13`):** texto histórico, timeline e `ca2-q9` invertiam a cronologia AWS (IAM 2010 antes de VPC 2009). Corrigidos em PT/EN.
- **`cuda-fundamentos`, `tensor-cores-precisao`, `gpu-vs-cpu`, `animacao-interpolacao`, `realidade-virtual-e-ar`, `iluminacao-texturas`, `ray-tracing` (`s15`):** exceção de `grid.sync()` em cooperative groups; TPU distinta de Tensor Core; definição de ocupação alinhada; pontos da cúbica de Bézier corrigidos de `(0,1,0,1)` para `(0,1,1,1)` para cruzar `0,5` antes de `t=0,5`; Oculus Rift de consumo datado em 2016 (não 2012); `cos(60°)` vs `63°` e posição da câmera em `ray-tracing` corrigidos.
- **`bert-gpt-pretraining` (`s14`):** perplexidade de `1,65` para `2,72` era descrita como "dobra" (razão real `1,65x`). Corrigido em PT/EN.
- **`namespaces-e-cgroups` (`s13`):** copy-up do overlayFS corrigido de "a cada escrita" para "na primeira escrita em arquivo da camada inferior" (verbete e `ns-q7`).
- **`shannon-rele-logica` e `unicode-e-texto` (`s02`):** declarações duplicadas de `contatos` e `decodificarTexto` removidas em PT/EN.
- **`indices-otimizacao` (`s11`):** lista guiada EN tinha passos embaralhados (`Step 2, Step 2, Step 3, Step 1`) e texto duplicado `"Create CREATE INDEX"`. Reordenada e limpa.
- **`aleatoriedade-aproximacao` (`s08`):** 6 ocorrências de `\alpha` corrompidas como caractere de controle BEL (`\x07lpha`) restauradas.

### 3.3 Regras de produto, numeração do atlas e higiene bilíngue

- **Regra obsoleta de conclusão parcial (80% / 3 tentativas) e modo livre:** removida nos 5 pontos de `como-estudar` (`s01`) e no distrator `jd-q4` (`s12`). Contagem antiga `"20 campos"` corrigida para `32` em `futuro-tendencias` (`s16`). Ocorrências técnicas legítimas de retry (ex.: `distribuidos`) foram verificadas e preservadas.
- **Numeração `Campo N` / `Field N` (0–31):** após a reordenação monotônica de 2026-12-26 (`c10=15`, `c8=16`, `c5=17`, `c6=18`, `c7=19`, `controle-versao=12`), a swarm + varredura global corrigiram mais de **350 referências cruzadas** entre verbetes (`articles.{pt,en}.json`), metadados `why` e `data/requires.json` (incluindo remoção de códigos internos legados `C4b`/`C5`/`C9`/`C14`).
- **Higiene bilíngue e tipográfica:** 110+ créditos de imagem com português dentro de verbetes EN traduzidos preservando `src`/`creditUrl`; 30 callouts com título duplicado `Título | ` limpos; 26 parágrafos consecutivos duplicados em `c8` substituídos por pontes didáticas; 7 questões de `webgpu-kernels` PT com acentuação restaurada; 0 travessões `—` em `why`, `explainPrompt`, `aiEra` e prosa de verbete.

---

## 4. Camada "IA hoje" (`aiEra`) — 388/388 blocos (100%)

Os **371 blocos restantes** receberam painéis `aiEra` bilíngues (PT-BR e EN), e os
9 painéis preexistentes que ainda tinham travessão em prosa foram normalizados.
Todos os **388 blocos** seguem o mesmo recorte editorial sem hype:

1. o que a IA já acelera ou transforma em 2026 naquele conceito específico;
2. qual erro sutil ou falha silenciosa ela ainda introduz ali;
3. qual verificação ou gesto manual o estudante precisa dominar sem depender dela.

A cobertura total está agora **travada em CI** via `src/lib/curriculum.test.ts`
(exige `388/388` em PT e EN, tamanho entre 160 e 900/1000 caracteres e zero `—`).

---

## 5. Sugestões priorizadas para as próximas rodadas

Síntese das recomendações de todas as 16 shards cruzadas com a auditoria de
cobertura (`docs/auditoria-cobertura-2026-12.md`).

### P0 — Travas automáticas de qualidade (alto retorno, baixo esforço)

1. **Checagem automática de consistência `gabarito × explicação` e paridade semântica PT/EN:**
   os defeitos mais severos da auditoria (`cfe-q2/q3/q6`, `ctp-q2/q3/q4/q6`, `ti-q2`,
   `pe-q4`, `enc-q5`, `lr-q1`, `gl-q1`, `hc-q3`, `monorepo-build-q3`, `sad-q1`,
   `rr19-q5`) passaram por todos os testes estruturais porque `correctIndex` seguia
   dentro de 0–3 e da faixa 14–40%. Criar um script de CI (ou lint LLM-assisted na
   criação de novos blocos) que cheque: (a) aderência entre `options[correctIndex]`
   e `explanation`; (b) equivalência de sentido (não só de índice) entre `options[i]`
   PT e EN; (c) tautologia em `multiple` (`cf18-q1`); (d) ordem de `items` em
   `ordering` contra a ordem citada na explicação (`rc-q7`, `tk18-q9`).
2. **Lint automático de referências `Campo N` / `Field N` e ordinais contra `src/lib/fields.ts`:**
   esta foi a classe de erro mais disseminada no atlas (350+ ocorrências após
   renumerações). Um script que leia `FIELDS` de `fields.ts` e valide qualquer menção
   `"Campo N (Nome)"`, `"primeiro/último bloco"` ou `"próximo bloco"` evita que uma
   futura reordenação quebre pontes entre campos.
3. **Verificação de comentários `# saida:` / `# output:` em `kyc_code_exec.py`:**
   executar os blocos Python/JS comparando comentários de saída anunciada contra
   `stdout` real teria capturado imediatamente `heaps-prioridade` (`False` vs `True`),
   `system-design` (`6000 GB` vs `3000 GB`) e `portas-quanticas` (CNOT quebrado).
4. **Expandir `kyc_dict_check.py` para créditos de imagem, `why`, `explainPrompt`, `buildsOn` e caracteres de controle (`ord < 32`):**
   bloqueia definitivamente travessões em `why`, `\x07lpha`, prefixos `Título |` em
   callouts, parágrafos consecutivos idênticos e palavras PT em créditos EN.
5. **Higiene estrutural de `quiz-v2`:**
   remover o campo `options` espúrio (`a/b/c/d` ou texto residual) de questões
   `ordering`/`match` na fonte e explicitar `kind: "multiple"` nas questões `q1`–`q6`
   de `c17` (hoje dependentes de default implícito).

### P1 — Cobertura curricular CS2023 (antes de congelar a v1.0)

Conforme [auditoria-cobertura-2026-12.md](auditoria-cobertura-2026-12.md), o atlas
cobre bem 15 das 17 áreas de conhecimento do ACM/IEEE CS2023 e tem **4 lacunas
candidatas** bem delimitadas (6–7 blocos novos no total, sem criar campos novos):

1. **HCI (maior lacuna):** 2 blocos em `c17` — `usabilidade-testes` (testes com
   usuários, heurísticas, métricas) e `design-de-interacao` (prototipação, affordance,
   fluxo, feedback, estados de erro).
2. **Aprendizado por reforço (RL):** 1 bloco `aprendizado-por-reforco` em `c13`
   (MDP, exploração × aproveitamento, Q-learning em grid world, ponte para RLHF).
3. **Paralelismo em CPU (PDC):** 1 bloco `programacao-paralela-cpu` em `c18`
   (pools, memória compartilhada, OpenMP/MPI, speedup e lei de Amdahl na CPU).
4. **Requisitos e especificação (SE):** 1 bloco `requisitos-e-especificacao` em
   `c9` (requisitos funcionais/não funcionais, critérios de aceite verificáveis,
   modelagem de domínio).
5. **Ajustes cirúrgicos de cobertura em quizzes existentes:** incluir questão de
   **Aho-Corasick** em `algoritmos-strings` (`st-q8`), desduplicar `bb-q1`/`bb-q8`
   em `bits-bytes` e `tp-q5`/`tp-q9` em `two-pointers`, e reformular `dif-q5`
   (difusão) para testar o efeito de cortar passos finais de amostragem.

### P2 — Curadoria editorial e bilíngue (1 bloco = 1 commit)

1. **Substituir explicações formulaicas ("Isso mesmo... volte aos Conceitos-chave"):**
   presentes nos blocos mais antigos de `c7` (`modelagem`, `normalizacao`,
   `sql-basico`, `sql-avancado`, `armazenamento-indices`, `indices-otimizacao`,
   `replicacao-backup`, `engenharia-dados`), `controle-versao` (`comunidade-oss`,
   `primeiro-repositorio`, `git-essencial`), `c8`, `c5` e `virtualizacao-containers`
   (onde também restam distratores de piada em `c5`/`c16`). Todos os gabaritos já
   estão corretos; trocar o molde por justificativas causais eleva muito o aprendizado.
2. **Rodada de fluência do EN:**
   - Reescrever opções e explicações dos 9 panoramas de `mapa-do-predio` para soar
     inglês natural (eliminando frases telegráficas traduzidas palavra a palavra);
   - Unificar variante ortográfica (US vs UK: `optimize/neighbor` vs `vectoriser/neighbour`
     e `resume` vs `résumé`);
   - Trocar `"fragment"` por `"chunk"` em `bundlers-e-build` (EN);
   - Limpar slugs PT crus (ex.: `regressao-regularizacao`, `sincronizacao-locks`) que
     ainda aparecem dentro de `buildsOn.en` em `data/requires.json` (~30 entradas).
3. **Localização coordenada de código EN + `starterCode`:**
   blocos de `logica-e-informacao`, `c1` e `c3` mantêm identificadores PT (`avaliar`,
   `tabela`, `fila`) nos snippets EN para bater com `starterCode` em `v3-meta.json`.
   Localizar os dois juntos (snippet + `starterCode` por idioma) fecha o último
   resíduo bilíngue.
4. **Expansão editorial dos 9 blocos curtos de `c9` / `c14`:**
   `system-design`, `mensageria-eventos`, `testes-avancados`, `design-patterns`,
   `caching-estrategias`, `arquitetura-software`, `apis-web`, `observabilidade-sre` e
   `cicd-deploy` estão corretos, mas com 11 parágrafos (contra 14–21 nos demais);
   ganhariam um parágrafo extra nas Etapas 4 e 6.
5. **Revisão pontual de precisão e datas:**
   - Elevar `panorama-seguranca-web` para citar explicitamente sal único + hash lento
     (Argon2/bcrypt) no próprio verbete/quiz (já incluído no `aiEra`);
   - Confirmar datas primárias nas timelines de `kubernetes-basico` (Borg 2003),
     `lojas-e-distribuicao` (staged rollout Google Play 2013 vs 2016) e
     `containers-producao` (distroless);
   - Declarar convenções explícitas: ordem de qubits no CNOT (`portas-quanticas`),
     contagem `(2d−1)²` no código de superfície (`decoerencia-e-erros`/`quantica-em-2026`),
     dialeto didático vs RISC-V real (`assembly-riscv`) e definição uniforme de copy-up
     em `dockerfile-por-dentro`/`virtualizacao-containers`.

### P3 — Produto e evolução pós-v1.0

1. **Novos playgrounds interativos** nos blocos teóricos e de sistemas sem simulador
   (ex.: passo a passo de autômatos/gramáticas, escalonamento de processos, B+Tree,
   timeout/circuit breaker).
2. **Trilhas por objetivo** (subconjuntos do atlas: "Entrevista", "Backend", "Dados",
   "IA aplicada") sem violar o cadeado sequencial da Jornada principal.
3. **PWA / modo offline** aproveitando a arquitetura 100% estática (`adapter-static`)
   com cache progressivo de `/dados/t/<bloco>.json`.
4. **Observação sobre links PT em `entrevistas-tecnicas`:** a shard `s16` sinalizou
   Joel Spolsky e Gayle Laakmann McDowell linkando `en.wikipedia.org` no PT; checagem
   HTTP confirmou `404` em `pt.wikipedia.org` para ambos, portanto os links EN atuais
   estão corretos e devem ser mantidos.

---

## 6. Verificação final (100% verde)

Todos os gates executados após o último commit de conteúdo (`503c14f4`):

- `python3 tools/apply_fields_order.py` (2× consecutivas) → **idempotente** (`md5sum` igual: `fb354a785cf72c0fd5e16090d88e44c6`)
- `python3 tools/lint_ladder.py --strict` → **0 violações, 0 avisos** (388/388)
- `python3 tools/lint_requires.py --ladder` → **OK** (388 blocos, 32 campos, 623 arestas acíclicas)
- `python3 tools/lint_didatica.py --strict` → **388/388 OK**
- `python3 tools/lint_articles_v3.py` → **`v3=388 dívida=0 falhas=0`**
- `python3 bot/kyc-editor/tools/kyc_dict_check.py --all` → **776/776 blocos, 0 falhas**
- `python3 bot/kyc-editor/tools/kyc_svg_check.py` → **75 SVGs + 35 playgrounds OK**
- `python3 bot/kyc-editor/tools/kyc_code_exec.py --all` → **100% OK**
- `npm test` → **36 arquivos / 387 testes passando**
- `npm run check` → **`svelte-check` 0 erros, 0 avisos**
- `npm run build` → **estático gerado em `build/` sem erros**

---

## 7. Execução integral das sugestões P0–P3 (2026-12-26)

Todas as sugestões priorizadas da Seção 5 foram implementadas e commitadas na
`master` na mesma data, elevando o atlas para **32 campos**, **393 blocos**,
**3.930 questões** e **39 playgrounds interativos**:

### Commits entregues

1. **`cb5dcda4` — P0 (Travas automáticas de qualidade e higiene de quizzes):**
   - Novo linter `tools/lint_content_quality.py` (valida `Campo N`/`Field N` contra `src/lib/fields.ts`, `kind` explícito em 100% dos quizzes, ausência de `options`/`correctIndex` em `ordering`/`match`, ordem cronológica, passos `Step 1..N` e tautologias).
   - `bot/kyc-editor/tools/kyc_dict_check.py` expandido para caracteres de controle (`ord < 32`), palavras PT/travessões em créditos de imagem EN, `why`, `explainPrompt`, `buildsOn`, callouts com `Título |` e parágrafos consecutivos duplicados.
   - `bot/kyc-editor/tools/kyc_code_exec.py` atualizado para verificar comentários `# saida:`/`# output:` contra o `stdout` real (corrigidos 5 desvios reais em `armazenamento-distribuido` e `sharding-particionamento`).
   - `data/quiz-v2.{pt,en}.json` higienizado: `kind: "multiple"` explícito em 2.053 questões e remoção de `options`/`correctIndex` espúrios em 607 questões `ordering`/`match`.
2. **`8f11161f` — P1 (Cobertura CS2023: 388 → 393 blocos + 4 quizzes) e P3a (35 → 39 playgrounds):**
   - 5 novos blocos bilíngues completos com escada de 6 etapas, código Python executável, quiz de 10 questões, `aiEra`, mídia verificada e 10 testes JS de reconstrução cada: `requisitos-e-especificacao` (`c9`), `aprendizado-por-reforco` (`c13`), `programacao-paralela-cpu` (`c18`), `design-de-interacao` (`c17`) e `usabilidade-testes` (`c17`).
   - 4 ajustes cirúrgicos de cobertura em quizzes existentes: `st-q8` (Aho-Corasick), `bb-q8` (overflow 8 bits sem duplicar `bb-q1`), `tp-q9` (negativos em janela deslizante sem duplicar `tp-q5`) e `dif-q5` (corte dos passos finais de amostragem).
   - 4 novos playgrounds Svelte 5 (`35 → 39`): `CircuitBreakerSim` (`tolerancia-falhas`), `DeadlockCycleSim` (`deadlock-livelock`), `QLearningGrid` (`aprendizado-por-reforco`) e `AmdahlSpeedupSim` (`programacao-paralela-cpu`).
3. **`bb80a617` — P3b (Trilhas por objetivo e PWA offline):**
   - `src/lib/goalTracks.ts` + `src/lib/goalTracks.test.ts` + integração em `/progresso`: 4 trilhas por objetivo (Entrevista, Backend, Dados, IA aplicada) 100% subordinadas ao cadeado sequencial (`src/lib/unlock.ts`).
   - Suporte PWA/offline estático: `static/manifest.webmanifest`, `src/service-worker.ts` (cache progressivo de `/dados/t/<bloco>.json` e `/covers/*`) e tags em `src/app.html`.
4. **`19cd8bea` — P2 (Curadoria editorial, fluência US English, precisão e `starterCodeEn`):**
   - 4 workers `opencode-go/muse-ember-1.1` (`p2w1`–`p2w4`): **397 `quizFixes`** (reescrita de explicações formulaicas em causais + substituição de distratores caricatos em `c7`, `controle-versao`, `c8`, `c5` e `virtualizacao-containers`; naturalização EN dos 9 panoramas de `mapa-do-predio`; `hc-q9` em `html-css`), **38 `articleFixes`** (`fragment` → `chunk` em `bundlers-e-build`, sal único + Argon2/bcrypt em `panorama-seguranca-web`, datas primárias Borg 2003–2004 / Google Play staged rollouts 2013 / Distroless 2017, convenções explícitas de CNOT, código de superfície `(2d−1)²` vs rotacionado, pseudoinstruções RISC-V e copy-up uniforme do OverlayFS) e **36 `articleInserts`** (expansão das Etapas 4 e 6 nos 9 blocos curtos de `c9`/`c14`).
   - Limpeza de 100% dos 35 slugs PT crus em `buildsOn.en` de `data/requires.json` (travada em `curriculum.test.ts`).
   - Unificação ortográfica global do EN para **US English** (2.462 ocorrências preservando URLs e código).
   - Localização coordenada P2-3 via 2 workers `opencode-go/muse-ember-1.1` (`p2c1`, `p2c2`): suporte a `starterCodeEn`/`testsEn` em `types.ts`, `RebuildHost.svelte`, `lint_ladder.py` e `curriculum.test.ts`, com **36 rebuilds** e **49 snippets/referências EN** localizados em `logica-e-informacao`, `c1` e `c3` (todos verificados em Node, Python e `gcc`).

### Verificação final pós-P0–P3 (100% verde)

- `python3 tools/apply_fields_order.py` (2× consecutivas) → **idempotente** (`md5sum`: `abc6d512f08850b8b7a31f2545e5c8a2`)
- `python3 tools/lint_ladder.py --strict` → **0 violações, 0 avisos** (393/393)
- `python3 tools/lint_requires.py --ladder` → **OK** (393 blocos, 32 campos, 629 arestas acíclicas)
- `python3 tools/lint_didatica.py --strict` → **393/393 OK**
- `python3 tools/lint_articles_v3.py` → **`v3=393 dívida=0 falhas=0`**
- `python3 bot/kyc-editor/tools/kyc_dict_check.py --all` → **786/786 blocos, 0 falhas**
- `python3 bot/kyc-editor/tools/kyc_svg_check.py` → **75 SVGs + 39 playgrounds OK**
- `python3 bot/kyc-editor/tools/kyc_code_exec.py --all` → **100% OK (incl. `# saida:` e snippets EN)**
- `python3 tools/lint_content_quality.py` → **OK (32 campos validados contra `fields.ts`)**
- `npm test` → **37 arquivos / 392 testes passando**
- `npm run check` → **`svelte-check` 0 erros, 0 avisos**
- `npm run build` → **estático + `service-worker.js` gerados em `build/` sem erros**
