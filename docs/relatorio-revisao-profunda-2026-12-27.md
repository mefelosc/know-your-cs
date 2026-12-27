# Relatório Final — Revisão Profunda Multi-Frente (2026-12-27)

> Execução integral do plano registrado em `docs/plano-revisao-profunda-2026-12-27.md`.
> Cobertura real: **32 campos**, **393 blocos**, **3.930 questões (PT + EN)**,
> **323 laboratórios de reconstrução (`rebuild`)**, **3.194 links únicos da Wikipédia**,
> **2.589 vídeos únicos do YouTube**, **75 SVGs**, **39 playgrounds interativos**,
> **28 screenshots pré-correção + 11 screenshots pós-correção (Desktop & Mobile, Claro & Escuro)**
> e **32 composições HyperFrames dos trailers de campo (20 MP4s re-renderizados em 1080p)**.

---

## 1. Resumo Executivo (Antes × Depois)

| Dimensão | Antes da Revisão Profunda | Depois da Revisão Profunda | Prova / Gate |
| --- | --- | --- | --- |
| **Achados críticos e altos de conteúdo/código/quiz** (16 shards `d01`–`d16`) | 20 críticos + 124 altos (incl. 6 rebuilds quânticos com solução vazada, rebuilds impossíveis, TOTP fora da RFC 6238, backprop errado, RPO/RTO invertidos, airtime LoRaWAN errado, gabaritos monopolizados) | **0 críticos / 0 altos pendentes** (244 patches de verbete + 79 de quiz + 38 de rebuild executados e validados) | `kyc_code_exec.py` (580/580 Python OK) + `check_rebuilds_v2.cjs` (323/323, 0 issues) + Vitest 400/400 |
| **Links externos da Wikipédia (PT + EN)** | 12 HTTP 404 em PT + 15 `en.wikipedia` no PT com equivalente PT + 3 links Markdown não fechados + 1 link interno `/bloco/eletricidade-e-ao-chip` quebrado | **3.194 / 3.194 (100,0%) verificados HTTP 200 ao vivo** via MediaWiki API; **0 links internos quebrados** | Re-auditoria MediaWiki API + `lint_content_quality.py` |
| **Vídeos do YouTube (listados + embeds PT/EN)** | 43 meta-notas de bot em captions de embed + 1 embed EN em hindi (`tlb-traducao`) + 4 divergências título/descrição em PT | **2.589 / 2.589 (100,0%) verificados HTTP 200 ao vivo** via YouTube oEmbed; **0 meta-notas**; embed EN de `tlb-traducao` trocado por palestra em inglês verificada (`uyrSn3qbZ8U`) | Re-auditoria YouTube oEmbed + trava permanente em `lint_content_quality.py` |
| **Leituras recomendadas** | Leitura off-topic (`MongoDB Manual`) em `pt/new-sql-distribuido` | Substituída por documentação oficial da arquitetura do CockroachDB (HTTP 200) | Verificação HTTP 200 + `curriculum.test.ts` |
| **Ordem didática & DAG** | 4 inversões de dependência/ensino (`assembly-montador`, `bancada`, `c13`, `mobile`) | **4 campos reordenados** com DAG acíclico e camadas monotônicas (`instalacao-ambiente` em `layer: 4`) | `lint_requires.py --ladder` + `lint_ladder.py --strict` (0 violações, 0 avisos) |
| **Gabaritos de quiz** | 2 blocos monopolizados no índice `0` (`camada-fisica-enlace`, `containers-producao`) + gabaritos incorretos/ambíguos (`rl26-q4`, `tipos-q4`, `ccp-q7`, `enr-q7`, `bp-q7`, `cdc-q4`, `lbc-q8`, `ipy-q4`, `oo-q8`, `prj-q7`, `it2-q5`, `hci-q1`, `bst-q5`, etc.) | **0 blocos monopolizados**; distribuição global equilibrada `[829, 784, 782, 756]` (26,3% / 24,9% / 24,8% / 24,0%); trava permanente anti-monopólio no CI | `lint_content_quality.py` + `curriculum.test.ts` |
| **Laboratórios `rebuild`** | 322 rebuilds (`nuvem-multi-regiao` ausente), 322/322 com `solutionCheck` só em PT, 6 rebuilds quânticos vazando a solução completa acima dos stubs, 2 starters com constantes indefinidas (`DOC`/`MAIN_C`) | **323 / 323 rebuilds válidos**, **323 / 323 com `solutionCheckEn`** bilíngue natural em US English, **0 soluções vazadas**, `nuvem-multi-regiao` com 22 testes JS + trava permanente no CI | `check_rebuilds_v2.cjs` + `lint_content_quality.py` + `RebuildHost.svelte` |
| **UI, UX, Acessibilidade, SVGs & Playgrounds** | Contraste falho no dark (`Jornada`/`FAQ`), `SearchPalette` preso no header sem scrim, header mobile de 2 linhas (104px), diagramas transparentes ilegíveis no dark, seta dupla `← ←`, plural `BLOCOS 1/7`, dica de teclado no mobile, rank proibido `Nível N` em `/progresso`, aba `Conquistas 1` cortada em 390px, 6 SVGs e 2 playgrounds com strings PT hardcoded no EN, iframes YouTube ávidos | **Todos os 22 defeitos corrigidos e verificados visualmente** em 11 screenshots pós-correção (Desktop 1440px + Mobile 390px, Claro + Escuro, `overflowX: false`, `gearRight: 380 <= 390`) | `svelte-check` (0 erros, 0 avisos) + `npm run build` + inspeção visual |
| **Trailers de campo (HyperFrames)** | Fontes remotas via rede, prefixos `Campo N — ` duplicados, paradas de `scene-map` desalinhadas com o áudio narrado, piso tipográfico abaixo de 28px, 20 MP4s de 15/dez ainda com tipografia/layout antigos | **32/32 fontes HyperFrames** com 18 `.woff2` locais (`Instrument Serif` + `Plus Jakarta Sans` + `IBM Plex Mono`), `hyperframes check` **0e/0w** nos 4 eixos (`layout`, `contrast`, `craft`, `audio`), **20/20 trailers com voz sincronizada re-renderizados em 1080p 30fps (CRF 16)** e conferidos quadro a quadro | `hyperframes@0.10.41 check --json` + inspeção quadro a quadro dos MP4s |
| **Travas permanentes de CI e testes** | 400 testes, 8 linters | **400/400 testes (38 arquivos)**, **0 erros `svelte-check`**, build estático limpo (`build/dev.html` sem `devBypass` nem `Atlas Explorer`), **4 novas travas permanentes** em `tools/lint_content_quality.py` | Todas as réguas verdes |

---

## 2. Histórico de Commits da Revisão Profunda

Todos os commits foram gravados diretamente em `master` de forma atômica, sem tocar arquivos fora de escopo (`.opencode/`, `bot/kyc-editor/notes/` e binários `.mp4` permaneceram fora do git):

1. **`331c3183`** — `docs: plano de revisao profunda multi-frente (393 blocos, UI/UX, midia e trailers)`
   - Consolidação dos 1.648 achados das 16 shards (`d01`–`d16`), auditoria ao vivo de mídia/links, 22 achados visuais/UX e plano de 5 ondas (`6A`–`6E`).
2. **`4b7c7cf7`** — **Onda 6A** (`fix(midia): zera 12 wiki 404, 15 langlinks EN->PT, 43 meta-notas em embeds, link quebrado e travas de CI`)
   - 74 arquivos. Zerou todos os 404 da Wikipédia em PT, migrou 15 `en.wikipedia` → `pt.wikipedia` via API `langlinks`, corrigiu `/bloco/eletricidade-e-ao-chip` → `/campo/eletricidade-ao-chip`, limpou 43 meta-notas de bot em legendas de embeds, trocou o embed EN em hindi de `tlb-traducao` por `uyrSn3qbZ8U`, corrigiu 4 descrições de vídeos PT e a leitura off-topic de `new-sql-distribuido`, e adicionou trava permanente em `tools/lint_content_quality.py`.
3. **`f36add3f`** — **Onda 6B** (`feat(ordem): ajusta ordem didatica em assembly-montador, bancada, c13 e mobile com DAG e trilhas`)
   - 10 arquivos. Reordenou 4 campos em `src/lib/fields.ts`, `src/lib/trilhas.ts`, `data/requires.json` e testes:
     - `assembly-montador`: `registradores-pilha-chamadas` antes de `modos-enderecamento`;
     - `bancada`: `instalacao-ambiente` antes de `gcc-e-o-compilador`;
     - `c13`: `deep-learning` antes de `aprendizado-por-reforco`;
     - `mobile`: `testes-em-mobile` antes de `lojas-e-distribuicao`.
4. **`8120c4d8`** — **Onda 6D** (`fix(ui): corrige contraste dark, SearchPalette portal, header mobile, trilho continuo, diagramas dark, teclado foco, SVGs/playgrounds e FAQ`)
   - 29 arquivos (+ `src/lib/portal.ts`).
   - Corrigiu contraste de `Jornada`/`FAQ` no modo escuro, criou `use:portal` em `SearchPalette` e `FieldPreviewModal` (resolvendo o aprisionamento no `<header>` com `backdrop-blur`), consolidou o header mobile em linha única (movendo PT/EN e tema para o menu ⚙ no `< sm`), adicionou botão acessível de Pausar/Continuar na vitrine (`WCAG 2.2.2`), corrigiu seta dupla `← ←`, removeu rank proibido em `/progresso`, ajustou padding das abas mobile em `/progresso`, endureceu atalhos de teclado no bloco (sem interferir em Quiz/Cartões), protegeu links `BlackBoxLedger` e `MathJustInTime` atrás do cadeado sequencial, adicionou base clara quente (`bg-[#faf6ee] p-3`) sob diagramas transparentes no modo escuro, substituiu `<iframe>` ávido do YouTube por fachada leve click-to-play, adicionou `Tab`/indentação + `Ctrl/Cmd+Enter` + rascunho em `sessionStorage` + `solutionCheckEn` ao `RebuildHost`, unificou `MarginaliaPanel` na família `Instrument Serif`, localizou integralmente 6 SVGs (`BinarySearchRange`, `DpTable`, `FsmStates`, `OsiModel`, `PipelineCpu`, `SqlJoinVenn`) e 2 playgrounds (`GitMerge`, `ParsingTokens`), e atualizou `src/lib/faq.ts` com os 32 campos e `673 mil palavras`.
5. **`5df0d37d`** — **Onda 6C** (`fix(conteudo): corrige 20 criticos, 124 altos, 6 rebuilds quanticos, gabaritos monopolizados e 323 solutionCheckEn`)
   - 347 arquivos. Mesclou todas as correções validadas de `f01`–`f04` (244 patches de verbete, 79 patches de quiz, 38 patches de rebuild incluindo o novo laboratório JS de 22 testes para `nuvem-multi-regiao` e remoção do vazamento de solução nos 6 blocos quânticos) + 323 traduções naturais em US English de `solutionCheckEn` (`s01`–`s02` + 10 atualizações pós-fix). Ajustou `instalacao-ambiente` para `layer: 4` e adicionou 3 novas travas permanentes em `tools/lint_content_quality.py` (anti-monopólio de gabarito `>= 6/10` por bloco, anti-duplicação de declaração `function` nos starters de `rebuild`, e obrigatoriedade de `solutionCheckEn` em todo `rebuild`).
6. **`28c5aa4f`** — **Onda 6E** (`docs(videos): atualiza handoff apos upgrade dos 32 fontes HyperFrames e re-render de 20 trailers`)
   - 1 arquivo (`docs/handoff-video-aulas.md`). Registrou as 18 fontes `.woff2` locais, os 32 fontes HyperFrames com `check = 0e/0w`, os 20 MP4s recém-renderizados e a fila exata de 12 campos pendentes de nova voz no desktop.
7. **`3b05a907`** — **Polimento pós-re-auditoria** (`fix(auditoria): fecha 3 links markdown da Wikipedia e ajusta folga do header mobile e espacamento em /progresso`)
   - 6 arquivos. Fechou os 3 últimos links Markdown da Wikipédia sem parêntese de fechamento (`genericidade-traits` ×2, `offline-e-sincronizacao` ×1) pegos pela re-auditoria ao vivo de parênteses balanceados, ajustou a folga do header mobile em 390px para o botão `⚙` nunca cortar nem com `DEV` + `%` simultâneos (`gearRight: 380 / 390px`, `overflowX: false`), e corrigiu o espaço antes de `·` no próximo passo de `/progresso`.

---

## 3. Verificações Executadas na Fase 7 (Todas Verdes)

- **Regeneração idempotente (`tools/apply_fields_order.py` × 2):** `MD5_IDEMPOTENT_OK` (`32 campos`, `393 blocos`, `3.930 questões` PT/EN).
- **`tools/lint_content_quality.py`:** `OK: qualidade editorial limpa (32 campos validados contra fields.ts)` (incluindo travas de embed meta-notes, links internos, monopólio de gabarito por bloco, duplicação de `function` em starters e cobertura 100% de `solutionCheckEn`).
- **`tools/lint_ladder.py --strict`:** `OK — 0 violação(ões), 0 aviso(s)` (`393/393` blocos, `631` arestas acíclicas, `36/36` caixas-pretas quitadas).
- **`tools/lint_requires.py --ladder`:** `OK — 393 blocos e 32 campos seguem a lei (P1–P8)`.
- **`tools/lint_didatica.py --strict`:** `393/393` blocos na escada fixa de 6 degraus (PT + EN).
- **`tools/lint_articles_v3.py`:** `393/393`, `dívida=0`, `falhas=0`.
- **`bot/kyc-editor/tools/kyc_svg_check.py`:** `75/75` SVGs + `39/39` playgrounds registrados, acessíveis e em uso.
- **`bot/kyc-editor/tools/kyc_dict_check.py --all`:** `786/786` blocos-idioma, `0` falhas.
- **`bot/kyc-editor/tools/kyc_code_exec.py --all`:** `580/580` blocos Python autocontidos executados sem erro (`0` falhas).
- **`check_rebuilds_v2.cjs data/v3-meta.json`:** `323/323` rebuilds (`315` JS, `39` com `starterCodeEn`/`testsEn`, `323` com `solutionCheck` + `solutionCheckEn`), `0` issues.
- **Re-auditoria ao vivo de links e vídeos:**
  - Wikipédia PT + EN (extração com parênteses balanceados via MediaWiki API): **3.194 / 3.194 = HTTP 200 (0 ausentes)**.
  - YouTube oEmbed (listados + embeds PT + EN): **2.589 / 2.589 = HTTP 200 (0 mortos)**.
- **`npm run check` (`svelte-check`):** `0 errors and 0 warnings`.
- **`npm test` (Vitest):** `38 passed (38)`, `400 passed (400)`.
- **`npm run build` (`adapter-static`):** build concluído sem erros; `build/dev.html` verificado sem `devBypass` e sem `Atlas Explorer` (modo dev eliminado em compile-time na produção).
- **Inspeção visual pós-correção (11 screenshots reais no navegador Orca):**
  - Desktop Dark Home (`Jornada`/`FAQ` legíveis, botão `PAUSAR` visível na vitrine);
  - Desktop Dark `SearchPalette` aberto (scrim integral com `backdrop-blur` sobre a página inteira via `use:portal`);
  - Desktop Light `/campo/aprender-a-aprender` (seta única `← Todos os campos`, player do trailer com capítulos e velocidade abaixo do CTA);
  - Desktop Dark `/bloco/big-o` em modo contínuo rolado (trilho sem sobreposição de texto + diagramas Wikimedia legíveis sobre base clara quente);
  - Mobile 390×844 Dark Home com `DEV` + `2%` visíveis (header em 1 linha, `gearRight=380/390`, `overflowX=false`);
  - Mobile 390×844 Dark `/progresso` populado (sem rank `Nível N`, aba `Conquistas 1` 100% visível sem corte);
  - Mobile 390×844 Dark `/bloco/por-que-computar` em Modo Foco (`BLOCO 1/7` singular, dica de teclado oculta no touch).

---

## 4. Melhorias e Próximos Passos Recomendados (Pós-Revisão)

Os itens abaixo não são defeitos bloqueantes, mas representam os próximos saltos de maior retorno para o projeto:

1. **Re-dublagem dos 12 trailers restantes no desktop (6800 XT + Zonos3 Vulkan):**
   - As 12 composições HyperFrames já estão atualizadas com fontes locais, `0e/0w` e 3 beats Mayer (`logica-e-informacao`, `c1`, `mapa-do-predio`, `programa-armazenado`, `assembly-montador`, `c-e-unix`, `c10`, `c8`, `c5`, `c6`, `c7`, `c9`). Falta apenas gerar os novos MP3s de voz Thiago no desktop, renderizar os 12 MP4s e remover `needsAudioSync` em `src/lib/fieldVideos.ts`.
2. **Localização completa de `starterCodeEn` + `testsEn` nos demais ~276 rebuilds JS:**
   - Todos os 323 rebuilds agora exibem `prompt.en` e `solutionCheckEn` em inglês natural, e 39 blocos prioritários já trazem `starterCodeEn` + `testsEn` traduzidos. Estender `starterCodeEn`/`testsEn` para os blocos restantes completará 100% da paridade de código nos laboratórios em inglês.
3. **Deduplicação gradual de ~15 pares de questões temáticas próximas e polimento dos achados `medium`/`low` editoriais:**
   - Todos os 613 `medium` e 891 `low` das 16 shards (`d01`–`d16`) continuam preservados de forma estruturada em `scratch/deep-audit/aggregated_findings.json` caso queira agendar rodadas futuras de densificação estilística (ex.: atualizar menções históricas ao escalonador CFS para EEVDF no Linux 6.12+, enriquecer verbetes mais enxutos e unificar variante EN em alguns blocos antigos).
4. **Suíte E2E leve com Playwright/Chromium no CI:**
   - Transformar a bateria de verificações visuais e de interação (abertura de `SearchPalette`, foco/quiz por teclado, mobile 390px sem overflow horizontal, `/dev` ausente no build de produção) em testes E2E automatizados sobre `vite preview`.
5. **Trilha de áudio EN e 7 intros de Parte (próxima temporada documental):**
   - Após fechar os 12 trailers PT no desktop, produzir a dublagem em inglês dos trailers para paridade audiovisual bilíngue.
