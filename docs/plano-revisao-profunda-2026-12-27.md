# Plano de Revisão Profunda e Melhoria Integral — Know Your CS (2026-12-27)

> Plano consolidado após auditoria exaustiva das 4 frentes do projeto:
> 1. Verificação ao vivo de **100%** dos links, mídia, vídeos YouTube (2.282 refs / 2.267 URLs únicas), 3.243 URLs Wikipedia, 935 arquivos Wikimedia Commons, 322 exercícios `rebuild` em Node e `field-books.json`.
> 2. Leitura integral bloco a bloco dos **32 campos, 393 blocos e 3.930 questões** (PT + EN) em 16 shards auditadas (`d01`–`d16`), com execução real de código Python/C/JS/Bash e verificação de ordem de ensino contra `atlas_order.json`.
> 3. Auditoria linha a linha de todas as rotas, componentes, **39 playgrounds**, **75 SVGs** e inspeção visual de **28 screenshots reais** (Desktop `1440×900` e Mobile `390×844`, temas Claro e Escuro, PT e EN).
> 4. Auditoria quadro a quadro + `hyperframes check` nos **32 trailers de campo** em `~/Videos/kyc-aula/campos/`.

---

## Resumo Quantitativo dos Achados

| Frente | Escopo Auditado | Achados Concretos |
| :--- | :--- | :--- |
| **Frente 1 — Links, Mídia e Vídeos (ao vivo)** | 2.282 refs YouTube, 3.243 Wikipedia, 935 Commons, 1.050 URLs externas, 393 artigos PT/EN | **12 links Wikipedia PT em HTTP 404** · **15 links `en.wikipedia.org` no PT com equivalente exato em PT** · **44 meta-notas de bot em legendas de vídeo embutido (`articles.{pt,en}.json`)** · **5 títulos YouTube divergentes** · **2 descrições PT falsamente anunciando vídeo em inglês como "aula brasileira"** · **1 vídeo em hindi embutido no EN (`tlb-traducao`)** · **1 link interno quebrado (`/bloco/eletricidade-e-ao-chip`)** · **1 leitura PT off-topic (`MongoDB Manual` em `new-sql-distribuido`)** |
| **Frente 2 — Conteúdo, Quizzes, Rebuilds e Ordem (393 blocos)** | 16 shards (`d01`–`d16`), 393/393 blocos, 3.930/3.930 questões, 322 rebuilds | **1.648 achados totais**: **20 críticos**, **124 altos**, **613 médios**, **891 baixos** · **322/322 `solutionCheck` só em PT no EN** · **6 rebuilds quânticos vazando a solução completa acima dos stubs** · **2 blocos com 100% dos gabaritos `multiple` no índice 0** · **9 campos sinalizados como `reorder-candidate`** |
| **Frente 3 — UI/UX, Visual, Mobile, Playgrounds e SVGs** | Todas as rotas Svelte, componentes, 39 playgrounds, 75 SVGs, 28 screenshots | **22 defeitos concretos** (incluindo link `Jornada` ilegível no Dark Mode, `SearchPalette` preso dentro do `<header>` com `backdrop-blur` sem scrim, rail sticky em modo contínuo sobrepondo parágrafo, diagramas Wikimedia transparentes invisíveis no Dark Mode, cabeçalho mobile em 2 linhas, dupla seta `← ←`, atalhos de teclado destruindo quiz/flashcards no Modo Foco, `BLOCOS 1/7`, `catalogue`, 6 SVGs + 2 playgrounds com PT vazado no EN e `faq.ts` desatualizado) |
| **Frente 4 — 32 Trailers de Campo (HyperFrames)** | 32 projetos `source/` + MP4s `out/` + `audio.json` | Todos os 32 apresentavam `first_frame_empty`, `text_below_floor` (<28 px), `line_unread`, `@import` de Google Fonts via rede e divergência de paradas entre `scene-map.html` e `audio.json`; MP4s antigos de 15/12 ainda usavam Fraunces e parede de texto estática de 12 s em `scene-ai` |

---

## Frente 1 — Plano de Correção de Links, Mídia, Vídeos e Travas de CI (Wave 6A)

1. **Zerar os 12 links PT Wikipedia em HTTP 404** (verificados via MediaWiki API):
   - Substituir por artigos PT verificados (`HTTP 200`): `Argumento_de_diagonalização_de_Cantor`, `Ecma_International`, `Ed_(software)`, `Acoplamento_(teoria_dos_grafos)`, `Circular_buffer`, `Problema_da_vazão_máxima`, `Arranjo_(computação)`.
   - Para os 5 tópicos sem artigo na Wikipedia PT (`J. W. J. Williams`, `L. R. Ford Jr.`, `Servidor de nomes`, `Teorema do fluxo máximo e corte mínimo`, `Travessia de árvore`), aplicar a regra do `AGENTS.md`: link verificado para artigo PT mais próximo quando existe (`Sistema_de_Nomes_de_Domínio`, `Árvore_(estrutura_de_dados)`) ou busca Google (`https://www.google.com/search?q=...`).
2. **Converter os 15 links `en.wikipedia.org` no PT que têm artigo oficial em PT** (via `langlinks` da MediaWiki API): `Alec_Radford`, `Amazon_Web_Services`, `Ashish_Vaswani`, `C._Mohan`, `Entrega_contínua`, `Donald_Chamberlin`, `Fine-tuning_(aprendizado_profundo)`, `Git`, `Neo4j`, `Noam_Shazeer`, `Percy_Liang`, `Injeção_de_prompt`, `Descida_de_gradiente_estocástico`, `Transformer_(aprendizado_profundo)`, `Warren_McCulloch`.
3. **Corrigir link interno quebrado**: `/bloco/eletricidade-e-ao-chip` em `panorama-hardware` → `/bloco/eletricidade-e-circuito`.
4. **Zerar todas as 44 meta-notas de bot em legendas de vídeo embutido (`articles.{pt,en}.json`)**: remover `Substitui o vídeo anterior...`, `Replaces the previous video...`, prefixos `foque em ...` / `focus on ...` e trechos truncados, substituindo por descrições limpas e naturais.
5. **Corrigir vídeos e leituras divergentes**:
   - `pt/numeros-e-operacoes[1]`: corrigir título para `"Matemática Básica - Operações com frações (UNIVESP)"`.
   - `pt/features-avaliacao[1]`: indicar explicitamente "(em inglês)" na descrição/título (ou substituir por aula PT-BR verificada).
   - `pt/depuracao-embarcada[1]` e `pt/projeto-embarcado[2]`: corrigir descrições falsas ("Aula brasileira"/"Video brasileiro") para indicar honestamente que são recursos técnicos em inglês.
   - `en/tlb-traducao`: substituir embed em hindi por aula em inglês verificada via YouTube oEmbed (`HTTP 200`).
   - `pt/new-sql-distribuido`: substituir leitura off-topic (`MongoDB Manual`) por documentação oficial verificada de NewSQL/Spanner/CockroachDB (`HTTP 200`).
6. **Novas travas permanentes em `tools/lint_content_quality.py`**:
   - Proibir meta-notas de bot em captions de blocos `video` de `articles.{pt,en}.json`.
   - Verificar que todo link interno `/bloco/<slug>` e `/campo/<slug>` existe no currículo/campos.
   - Impedir monopólio de gabarito por bloco (`≥ 6` questões `multiple`/`editing` no mesmo `correctIndex`).

---

## Frente 2 — Plano de Correção de Ordem de Ensino, Conteúdo, Quizzes e Rebuilds (Waves 6B e 6C)

### Wave 6B — Ajustes Seguros de Ordem de Ensino (Intra-Campo, DAG e `requires.json` 100% Verificados)
Avaliar e aplicar os reordenamentos de maior ganho pedagógico sem quebrar nenhuma trava do `lint_requires.py --ladder` nem `fields.test.ts`:
1. **`bancada` (Campo 11):** mover `instalacao-ambiente` para o início da seção de ferramentas (antes de `gcc-e-o-compilador`, `linker-loader-elf`, `build-make-cmake`, `debug-gdb-valgrind`), eliminando o paradoxo de ensinar `gcc` e `gdb` antes de instalar o ambiente.
2. **`mobile` (Campo 29):** colocar `testes-e-qualidade-mobile` **antes** de `publicacao-lojas` (nunca publicar na loja antes de testar!).
3. **`assembly-montador` (Campo 8):** mover `registradores-pilha-chamadas` **antes** de `modos-enderecamento`, corrigindo o uso prematuro de `SP`/`PUSH`/`POP`/frame e as pontes vizinhas quebradas.
4. **`c9` (Campo 21):** posicionar `testes-de-contrato` após `testes-automatizados` (e antes de `cicd-deploy`) quando compatível com o DAG de `requires.json`.
5. **`c13` (Campo 26):** posicionar `aprendizado-por-reforco` após `deep-learning` e ajustar `mini-gpt` antes de `mlops-e-deploy` (construir o mini-GPT antes de colocá-lo em produção!).
6. **`c18` (Campo 27):** posicionar `programacao-paralela-cpu` na abertura do campo (ponte natural CPU multicore → GPU SIMT).

### Wave 6C — Correção Integral dos 20 Críticos, 124 Altos, Principais Médios e 322/322 `solutionCheckEn`
Execução via **8 workers paralelos (`opencode-go/muse-ember-1.1`)** sobre patches validados fora do repo + validador automático + execução real de testes JS/Python/C antes do merge:

1. **Todos os 20 defeitos CRÍTICOS zerados**:
   - `contrato-com-ia` (EN rebuild com regexes/cláusulas em inglês funcionais);
   - `compressao-intro` (alinhar formato RLE `contagem+símbolo` entre verbete, quiz e rebuild);
   - `predicao-desvios` `bp-q7` (substituir snippet errado de Amdahl por código real de preditor de 2 bits);
   - `convencao-de-chamadas` `cdc-q4` (qualificar x86 vs RISC-V `ra` e alinhar gabarito/artigo);
   - `biblioteca-padrao-c` `lbc-q8` (realinhar opções 2/3 EN com PT e gabarito);
   - `editor-de-texto` (definir `DOC` no starterCode ou passar como parâmetro nos testes);
   - `gcc-e-o-compilador` (definir `MAIN_C` no starterCode ou passar nos testes);
   - `git-em-equipe` (corrigir loop `sed` do script guiado de `git bisect` e testar execução);
   - `interpretador-por-dentro` `ipy-q4` + verbete + `python-basico` (corrigir mito falso de `.pyc` em `__main__` — `.pyc` só é gravado para módulos importados);
   - `verificacao-de-tipos-pratica` `tipos-q4` (garantir exatamente 1 alternativa correta de subtipagem contravariante/covariante);
   - `replicacao-backup` (corrigir plano de PITR para `pg_basebackup` + arquivamento WAL, diferenciando de `pg_dump` lógico);
   - `consistencia-cap` `ccp-q7` (corrigir gabarito PACELC `EC` vs `EL`);
   - `nuvem-multi-regiao` (corrigir desigualdades `lag <= RPO` e `failover + validação <= RTO`, e adicionar `rebuild` real ao bloco);
   - `protocolos-iot` (corrigir cálculo de tempo de voo LoRaWAN com preâmbulo/cabeçalho/CRC/coding rate ou formulação honesta);
   - `energia-e-consumo` `enr-q7` + verbete (corrigir fator de 10 no orçamento mAh da CR2032);
   - `aprendizado-por-reforco` `rl26-q4` (corrigir fórmula Q-learning `q + alpha * (r + gamma * max_next - q)`);
   - `deep-learning` (corrigir ordem do backprop — calcular `d_h` antes de atualizar `W2`, e declarar pesos iniciais exatos no starter de `trainXor`);
   - `cuda-fundamentos` (corrigir fórmula de índice linear 2D `row * width + col`);
   - `portas-quanticas` (corrigir pré-imagens da porta AND — saída `1` tem 1 pré-imagem `11`, saída `0` tem 3 — em texto, código, callout e testes PT+EN).
2. **Todos os 124 defeitos ALTOS e correções cirúrgicas de qualidade (Médios de impacto direto)**:
   - Remover soluções completas vazadas acima dos stubs nos **6 rebuilds de Computação Quântica** (`qubit-e-superposicao`, `portas-quanticas`, `emaranhamento`, `algoritmos-quanticos`, `decoerencia-e-erros`, `quantica-em-2026`);
   - Redistribuir gabaritos 100%-índice-0 em `camada-fisica-enlace` e `containers-producao` (mantendo paridade exata PT/EN);
   - Corrigir todos os snippets/contas/testes comprovadamente falsos (`ray-tracing` `hit_sphere`, `auth-oauth` TOTP RFC 6238, `desenvolvimento-com-agentes` worktree, `escalonamento` FIFO `0/4/5`, `interpretadores-ast` escopo léxico/dinâmico, `estruturas-lineares` 11.350 deslocamentos + alocação CPython, `reducoes-chomsky`/`np-completude` contraexemplo real, `webassembly` `memory.grow`, `publicar-web` `ehPublicavel`, `arquitetura` razão 2,15 e linha de cache, `multiplexadores` decodificador, `ula-circuitos` carry lógico, `relogio-clock-sincronismo` `t_cq`, `latches-flipflops` EN async, `ponto-flutuante-ieee` +0/-0 e float32, `conjunto-instrucoes-isa` 32 bits, `paralelismo-simd` redução float e stride, `semicondutor-fisica` ~50x, `c-ponteiros-memoria`/`c-structs-alocacao`/`tipos-e-undefined-behavior`, `wal-recuperacao` SQLite vs ARIES, `ip-subredes` IPv6 multicast, `sockets-pratica` `reuse_port`, `normalizacao` 3NF vs BCNF, `sql-basico` contagem Paz, `perceptron-e-invernos` XOR, `otimizacao-ml` lr=1.0, `difusao-e-multimodal` `x_T`, `mini-gpt` forward com atenção real, `animacao-interpolacao` Bézier/smoothstep, `graficos-pipeline-3d` NDC, `docker-compose`, `embarcados-tempo-real`, `serverless`, `chroot-e-jails`, `kubernetes-basico`, `finops-e-custos`, `pascal-leibniz-calculadoras`, `hollerith-tabulation`, `fabricacao-de-chips`, `sinais-analogico-digital`, `rele-e-valvula`, `prob-estatistica`, `pacotes-ambientes`, `arvore-das-linguagens`);
   - Corrigir todas as questões com 2 respostas certas ou premissa falsa (`it2-q5`, `soma-q10`, `fsm-q10`, `aq-q10`, `cdc-q9`, `str-q8`, `ptr-q5`, `gcc-q7`, `vcs-q3`, `oo-q8`, `prj-q7`, `diff-q5`, `bst-q5`, `lc-q9`, `prt16-q1`, `ia-q6`, `rr19-q6`, `hci-q1`, `shn-q5`);
   - Corrigir prompts EN de rebuild em PT (`shannon-rele-logica`, `logica-e-quantificadores`, `maquinas-estado`, `predicao-desvios`) e adicionar **`solutionCheckEn` bilíngue para todos os 322 rebuilds** em `data/v3-meta.json`.
   - Corrigir pontes/forward-refs críticas em `estudar-com-ia`, `contrato-com-ia`, `pesquisa-eficaz`, `boot-kernel`, `primeiro-programa-binario`, `modos-enderecamento`, `registradores-pilha-chamadas`.

---

## Frente 3 — Plano de Melhorias de UI, UX, Acessibilidade, Playgrounds e SVGs (Wave 6D)

1. **Header e Navegação (`src/routes/+layout.svelte`):**
   - Corrigir contraste Dark Mode nos links `Jornada` e `FAQ` (`dark:text-stone-400 dark:hover:text-stone-100`).
   - Mover `<SearchPalette>` para **fora** do `<header>` (fim do layout), eliminando o bug de `backdrop-blur` prender `position: fixed` e restaurando o scrim escuro em tela cheia.
   - Em mobile (`< sm`), manter `PT/EN` e alternador de tema dentro do menu ⚙ (exibindo no topo em `sm+`), garantindo um **header mobile limpo de 1 linha (56 px)**.
2. **Página do Bloco (`src/routes/bloco/[id]/+page.svelte`, `ArticleBody.svelte`, `RebuildHost.svelte`):**
   - Corrigir o trilho sticky no modo contínuo para **nunca sobrepor parágrafos** (posicionamento sticky correto abaixo do header com fundo sólido + z-index e padding).
   - Blindar `onBlockKey`: retornar imediatamente quando `tab === 'quiz'`; bloquear atalhos `1`/`2` em Modo Foco (protegendo Flashcards).
   - Mover a barra `← Anterior / Próxima etapa →` do Modo Foco para o **rodapé** de cada etapa ativa (incluindo Cartões, Matemática JIT, Margem Viva, Rebuild, Fechamento e Projetos).
   - Abrir `<details id="margem-viva">` automaticamente quando o aluno entra na etapa dedicada `Margem viva` no Modo Foco.
   - Corrigir `BLOCOS 1/7` → `BLOCO 1/7` (e EN `BLOCK 1/7`); ocultar dica `use ← → no teclado` em mobile (`hidden sm:inline`); localizar fallback `Block not found. ← home` em PT; fazer `window.scrollTo({ top: 0 })` ao trocar de aba para Quiz.
   - Eliminar `id="rebuild"` duplicado; adicionar em `RebuildHost.svelte`: suporte a `solutionCheckEn`, indentação com `Tab`, atalho `Ctrl/Cmd+Enter` para rodar testes e rascunho persistido em `sessionStorage`.
   - Em `ArticleBody.svelte`: aplicar placa clara sutil (`dark:bg-[#faf6ee] dark:p-2`) em diagramas Wikimedia transparentes (`.svg` / `.svg.png`) no Dark Mode; substituir `<iframe>` ávido do YouTube por fachada leve click-to-play com miniatura + botão play; refinar subtítulo informal `"o que roubar de cada um"` para tom editorial.
3. **Home, Jornada, Campo, Progresso, Dev e Modais:**
   - `+page.svelte`: `<title>` bilíngue, remover travessões da prosa, ajustar wrap do CTA longo em mobile.
   - `FieldShowcase.svelte`: `catalogue` → `catalog` + botão acessível **Pausar/Retomar** (WCAG 2.2.2).
   - `FieldPreviewModal.svelte`: incluir `$devBypass` no banner de status e garantir overlay fora de ancestrais filtrados.
   - `campos/+page.svelte`: `whitespace-nowrap` em `CAMPO N` (sem dígito órfão no mobile), remover travessão e ajustar tempo verbal `"conclui"`; reagir a mudanças de hash `#part-N`.
   - `campo/[id]/+page.svelte`: remover seta duplicada `← ← Todos os campos`, localizar fallback `docTitle`, remover travessão no rótulo travado.
   - `progresso/+page.svelte`: corrigir clipping da aba `Conquistas` em 390 px (`overflow-x-auto` + espaçamento compacto); remover rótulo de rank `NÍVEL N (CODIFICADOR)` (em conformidade com `AGENTS.md`: sem ranks).
   - `dev/+page.svelte`: encurtar opção do select para `"Camadas (L0–L7)"` sem corte.
   - `BlackBoxLedger.svelte` e `MathJustInTime.svelte`: respeitar `blockLock` + `$devBypass` em links para blocos futuros (exibir estado travado informativo em vez de mandar o aluno para parede de cadeado).
   - `MarginaliaPanel.svelte`: substituir fonte legada `'Bricolage Grotesque'` e cores neon de fallback pela paleta editorial pedra/âmbar.
   - `PlaygroundHost.svelte` e `InlineSvg.svelte`: localizar `"Interativo"`, `"simulação:"` e `"diagrama:"`.
   - **6 SVGs** (`BinarySearchRange`, `DpTable`, `FsmStates`, `OsiModel`, `PipelineCpu`, `SqlJoinVenn`) + **`ParsingTokens.svelte`** + **`GitMerge.svelte`**: localizar títulos `<title>`, `aria-label` e linhas do diff em PT/EN.
   - `src/lib/faq.ts`: listar todos os 32 campos na ordem real, atualizar contagem real (~805 mil palavras), citar exportação/importação JSON em `progresso`, remover travessões e corrigir descrição bilíngue no EN.

---

## Frente 4 — Plano de Melhoria Real dos 32 Trailers de Campo (Wave 6E)

1. **Fontes locais determinísticas**: copiar os 18 arquivos `.woff2` (`Instrument Serif`, `Plus Jakarta Sans`, `IBM Plex Mono`) para `assets/fonts/` de cada um dos 32 projetos HyperFrames, eliminando `@import` externo.
2. **Zerar avisos do `hyperframes check`**:
   - `first_frame_empty` = **0** (quadro 0 já composto com capa, número, kicker e título limpo sem prefixo duplicado `Campo N —`).
   - `text_below_floor` = **0** (toda tipografia principal e secundária ≥ 28 px, legível em celulares).
   - `line_unread` = **0** (paradas de `scene-map` 100% sincronizadas com `audio.json`, descrições concisas ≤ 13 palavras e stagger mais ágil).
   - `scene-ai` em **3 beats progressivos** (princípio de segmentação de Mayer) sincronizados à duração real de `audio.json['ai']['duration']`, sem travessões.
3. **Renderização real dos 20 trailers com locução sincronizada**: gerar novos MP4s 1080p 30 fps (CRF 16) em `~/Videos/kyc-aula/campos/out/` e `static/videos/campos/`, verificar quadros-chave visualmente e manter os 12 projetos com renumeração pendente prontos e documentados em `docs/handoff-video-aulas.md`.

---

## Critério de Conclusão (Fase 7)

O objetivo só será encerrado após:
- Todas as Waves **6A–6E** aplicadas em commits limpos e verdes na branch `master`;
- `python3 tools/apply_fields_order.py` idempotente (2× MD5 igual);
- Re-auditoria ao vivo de links/mídia (0 Wikipedia 404, 0 YouTube morto, 0 meta-nota de bot em embeds/recursos, 0 link interno quebrado);
- Todos os linters e testes verdes (`lint_content_quality.py`, `lint_ladder.py --strict`, `lint_requires.py --ladder`, `lint_didatica.py --strict`, `lint_articles_v3.py`, `kyc_dict_check.py --all`, `kyc_svg_check.py`, `kyc_code_exec.py --all`, `npm test`, `npm run check` = 0 erros, `npm run build` com `build/dev.html` = 404);
- Captura e inspeção visual de **screenshots pós-correção** (Desktop + Mobile, Claro + Escuro) provando visualmente que os defeitos foram sanados;
- Relatório final completo em `docs/relatorio-revisao-profunda-2026-12-27.md`.
