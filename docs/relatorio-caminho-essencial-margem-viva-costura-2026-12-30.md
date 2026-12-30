# Relatório — Caminho Essencial, Margem Viva, Costura Bottom-Up e Prática Verificável (2026-12-30)

> **Status:** Concluído integralmente (Fases 0 a 3 — **32/32 campos** e **393/393 blocos**, PT-BR + EN). **Nenhum commit realizado** (aguardando revisão do dono).
> **Plano de origem:** [`docs/plano-caminho-minimo-margem-viva-2026-12-29.md`](./plano-caminho-minimo-margem-viva-2026-12-29.md)

---

## 1. Resumo executivo

Aplicamos o princípio **“abundância na estante, escassez na mesa”** em todo o atlas sem remover nenhum conteúdo do acervo e preservando integralmente o quiz de 10 questões (100%) como único portão técnico, a paridade PT/EN e a arquitetura 100% estática (`adapter-static` + `localStorage` + PWA):

| Pilar | Entrega | Cobertura |
|---|---|---|
| **P1 — Caminho Essencial (padrão)** | Preferência `kyc-path-mode` (`essential` default / `full` em `⚙`), mesa limpa no bloco (verbete + 1 vídeo inline + 1 prática essencial + 1 leitura online de 1 página + espelho aberto opcional + quiz 100%) e **gaveta única recolhida “Aprofundar mais (+N)”** contendo `deepDive`, demais vídeos/leituras, referência ao livro-base, flashcards, `MasteryCard`, `MathJustInTime`, notas, checklist anti-alucinação, projeto guiado e `BlackBoxLedger`. | **393/393 blocos** (PT + EN) em `data/minimum-path.json` (embutido por bloco em `static/dados/t/<id>.json`) |
| **P1 — Livros-base por campo** | Destaque limpo em `/campo/[id]` (`#livro-base`) com acompanhamento pessoal opcional (`kyc-book-status-v1`: *Marcar em leitura / Em leitura / Lido*, sem trava técnica) + lembrete discreto ao concluir o campo + demais livros recolhidos em “Outros livros para aprofundar (+N)”. | **32/32 campos** (**44 livros-base/idioma** em `data/field-essentials.json`, 100% casados com `static/dados/field-books.json` e `courseUrl` válido) |
| **P1 — Espelho aberto opcional** | `AiTutorCard.svelte` ganhou gaveta recolhível “Ver resposta-modelo (opcional)” com resumo específico (2–4 frases) + 3 critérios objetivos de autoavaliação, sem nota, sem XP e sem travar o quiz. | **393/393 blocos** (PT + EN) |
| **P2 — Margem Viva (32 flagship)** | Migrada para `data/marginalia.json` mantendo os 3 pilotos originais intactos (com mandato duplo) e adicionando 29 novos flagship (1 por campo). Exibida por ícone visível **`✎ Dica à margem`** no trilho sticky (modos foco e contínuo) e nos headings de etapa, **100% separada do `deepDive`**. | **32/32 campos** (96 notas/idioma; taxonomia `leak`, `trap`, `why`, `intuition`, `skip`) |
| **P5 — Costura bottom-up entre campos** | Faixa compacta “Fio condutor deste campo” em `/campo/[id]`, linha de conexão na abertura de `/bloco/[id]` (`← Vem de … · → Prepara para …` + selo de promissórias no singular/plural), `handoffToNext` real no modal `showFieldDone` e no banner de conclusão, e linha `Base: … · Alimenta: …` em `FieldPreviewModal`. | **32/32 campos** (**86 arestas `appliesTo`/idioma** em `data/field-bridges.json`, direção estritamente bottom-up) |
| **P3 — Prática verificável** | Triagem completa dos **66 blocos sem `rebuild`**: **40 novos `rebuild`s** verificados (starter falha sem syntax error; solução passa 100%; `__WRONG__` nunca vira manual) + **26 blocos justificadamente sem rebuild**. Total do atlas subiu de **327 → 367 rebuilds** (`js: 323, pyodide: 31, cpu-sim: 5, sql: 7, regex: 1`). | **66/66 auditados** |
| **P4 — Recursos candidatos do PDF** | Todos os 7 recursos verificados ao vivo (`HTTP 200`); **8 inclusões** pontuais em paridade PT/EN (`Exercism` entrou com trilha C e trilha Python). Total do currículo subiu de **2.346 → 2.354 recursos** (`922 vídeos, 894 websites, 538 livros`). | **7/7 avaliados e incluídos** |

---

## 2. Novos arquivos e principais alterações

- **Dados (sidecars + fonte):**
  - `data/minimum-path.json` (393 blocos × PT/EN, 865 KB)
  - `data/field-essentials.json` (32 campos × PT/EN, 35 KB)
  - `data/field-bridges.json` (32 campos × PT/EN, 63 KB)
  - `data/marginalia.json` (32 blocos flagship × PT/EN, 104 KB)
  - `data/v3-meta.json` (+40 novos `rebuild`s → 367 totais)
  - `data/curriculum.{pt,en}.json` (+8 `readings` P4) e `src/lib/faq.ts` (contagens `2.354 / 894` atualizadas)
- **Módulos puros e stores (+ testes):**
  - `src/lib/pathMode.ts` + `src/lib/pathMode.test.ts` (`kyc-path-mode`, default `'essential'`)
  - `src/lib/bookProgress.ts` + `src/lib/bookProgress.test.ts` (`kyc-book-status-v1`, chave independente de idioma)
  - `src/lib/minimumPath.ts` + `src/lib/minimumPath.test.ts`
  - `src/lib/fieldBridges.ts` + `src/lib/fieldBridges.test.ts`
  - `src/lib/marginalia.ts` + `src/lib/marginalia.test.ts` (restaurado `resetMarginalia()` e adicionada trava de coexistência com `deepDive`)
  - `src/lib/backup.ts` + `src/lib/backup.test.ts` (`kyc-path-mode` e `kyc-book-status-v1` no backup JSON)
  - `src/lib/types.ts`, `src/lib/i18n.ts`
- **UI/UX:**
  - `src/routes/+layout.svelte` (seletor *Modo de estudo: Essencial | Completo* em `⚙`)
  - `src/routes/bloco/[id]/+page.svelte` (mesa limpa Essencial, gaveta única `Aprofundar mais (+N)`, linha P5, ícone `✎ Dica à margem` nos trilhos foco e contínuo, `handoffToNext` + lembrete discreto do livro-base no modal de conclusão)
  - `src/routes/campo/[id]/+page.svelte` (faixa *Fio condutor*, `#livro-base` com acompanhamento pessoal, *Outros livros para aprofundar*, `handoffToNext` + lembrete discreto)
  - `src/lib/components/ArticleBody.svelte`, `ResourceCards.svelte`, `AiTutorCard.svelte`, `MarginaliaPanel.svelte`, `FieldPreviewModal.svelte`, `RebuildHost.svelte`
- **Pipeline e travas permanentes:**
  - `tools/split_curriculum.py` (embute `minimumPath` em `static/dados/t/<id>.json`)
  - `tools/lint_content_quality.py` (`check_v2_sidecars` validando todos os 4 sidecars)
  - `src/lib/curriculum.test.ts` e `src/lib/runtimes/runtimes.test.ts` (atualizados para 367 rebuilds)

---

## 3. P3 — Triagem completa dos 66 blocos sem `rebuild`

### 3.1 Novos `rebuild`s verificados (40 blocos: 38 JS × 10 testes + 2 Pyodide × 8 testes)

| Campo | Bloco | Título | Runtime | Testes (PT/EN) |
|---|---|---|---|---|
| `logica-e-informacao` | `proposicoes-e-conectivos` | Proposições e conectivos: a lógica que sustenta tudo | `js` | 10/10 |
| `logica-e-informacao` | `algebra-booleana` | Álgebra booleana, tabelas e Karnaugh | `js` | 10/10 |
| `logica-e-informacao` | `numeros-codigos` | Números e códigos: binário, hex e Unicode | `js` | 10/10 |
| `logica-e-informacao` | `bits-bytes` | Bits, bytes e endianness | `js` | 10/10 |
| `logica-e-informacao` | `o-que-e-um-programa` | O que é um programa: da ideia às instruções | `js` | 10/10 |
| `logica-e-informacao` | `pensamento-computacional` | Pensamento computacional | `js` | 10/10 |
| `c1` | `fracoes-razoes-porcentagem` | Frações, razões e porcentagem | `js` | 10/10 |
| `c1` | `potencias-raizes-logaritmos` | Potências, raízes e logaritmos | `js` | 10/10 |
| `c1` | `algebra-basica` | Álgebra básica: a letra que representa um número | `js` | 10/10 |
| `c1` | `funcoes-e-graficos` | Funções e gráficos: a máquina de transformar números | `js` | 10/10 |
| `programa-armazenado` | `conjunto-instrucoes-isa` | ISA: conjunto de instruções | `js` | 10/10 |
| `programa-armazenado` | `risc-cisc-arm` | RISC vs CISC: x86, ARM e RISC-V | `js` | 10/10 |
| `c3` | `fluxo-np-pratica` | Fluxo máximo, emparelhamento e NP-difícil | `js` | 10/10 |
| `c8` | `sintaxe-gramaticas` | Sintaxe e gramáticas: EBNF e parsing | `js` | 10/10 |
| `c8` | `sistemas-tipos` | Sistemas de tipos: estático, dinâmico e inferência | `js` | 10/10 |
| `c8` | `genericidade-traits` | Genericidade e traits | `js` | 10/10 |
| `c8` | `paradigmas` | Paradigmas de programação | `js` | 10/10 |
| `c8` | `funcional-avancado` | Funcional avançado: closures e imutabilidade | `js` | 10/10 |
| `c8` | `programacao-logica` | Programação lógica: Prolog | `js` | 10/10 |
| `c8` | `tratamento-erros` | Tratamento de erros | `js` | 10/10 |
| `c8` | `concorrencia-linguagens` | Concorrência nas linguagens: async, atores e CSP | `js` | 10/10 |
| `c8` | `ferramentas-dsl` | Ferramentas e DSLs: linters, LSP e macros | `js` | 10/10 |
| `c6` | `modelos-osi` | Modelos OSI e TCP/IP: o mapa das camadas | `js` | 10/10 |
| `c6` | `cdn-edge` | CDN, edge e latência × banda | `js` | 10/10 |
| `c7` | `nosql-modelos` | Modelos NoSQL: documento, chave-valor, coluna e grafo | `js` | 10/10 |
| `c12` | `seguranca` | Modelagem de ameaças e defesa em profundidade | `js` | 10/10 |
| `c12` | `seguranca-software` | Segurança de software e supply chain | `js` | 10/10 |
| `c12` | `seguranca-redes` | Segurança de redes: firewall, VPN e pcap | `js` | 10/10 |
| `c12` | `resposta-incidentes` | Resposta a incidentes e forense digital | `js` | 10/10 |
| `c9` | `clean-code` | Código limpo: nomes, funções e coesão que sobrevivem | `js` | 10/10 |
| `c9` | `design-patterns` | Padrões de projeto: vocabulário para dor real | `js` | 10/10 |
| `c9` | `arquitetura-software` | Arquitetura de software: camadas, hexagonal e monolito modular | `js` | 10/10 |
| `c9` | `caching-estrategias` | Caching: camadas, invalidação e cache stampede | `js` | 10/10 |
| `c9` | `system-design` | System design: capacidade, gargalos e fronteiras de domínio | `js` | 10/10 |
| `c9` | `cicd-deploy` | CI/CD e deploy: pipeline, canary e feature flags | `js` | 10/10 |
| `c14` | `acessibilidade-web` | Acessibilidade: a interface que todo corpo usa (contraste WCAG 2.1) | `js` | 10/10 |
| `c11` | `distribuidos` | Sistemas distribuídos: por que distribuir e as falhas parciais | `js` | 10/10 |
| `c11` | `consistencia-cap` | Consistência e CAP sem mito: linearizabilidade e eventual | `js` | 10/10 |
| `c13` | `ia-ml` | IA e aprendizado de máquina: do tabuleiro ao gradiente | `pyodide` | 8/8 |
| `c13` | `features-avaliacao` | Features e avaliação honesta: o split que decide tudo | `pyodide` | 8/8 |

> Em Partes 0–1 (`logica-e-informacao`, `c1`, `programa-armazenado`), os rebuilds JS ficam automaticamente classificados como laboratório opcional da rampa pré-código (`isPreCodeJsRebuild`), dentro da gaveta “Aprofundar mais” no modo Essencial.

### 3.2 Blocos mantidos justificadamente sem `rebuild` (26 blocos)

| Campo | Blocos | Motivo |
|---|---|---|
| `aprender-a-aprender` (5) | `por-que-computar` (possui playground `PunchCardLoom`), `como-estudar`, `estudar-com-ia`, `ingles-tecnico`, `pesquisa-eficaz` | Rampa metacognitiva de método, leitura e uso de IA (sem algoritmo executável central). |
| `contar-e-calcular` (3) | `o-que-e-computacao`, `historia-da-computacao`, `al-khwarizmi-algebra` | Blocos conceituais/históricos pré-código. |
| `mapa-do-predio` (9) | `da-tecla-ao-pixel` + `panorama-hardware`, `panorama-linguagens`, `panorama-so`, `panorama-bancada-git`, `panorama-algoritmos`, `panorama-redes-bancos`, `panorama-seguranca-web`, `panorama-ia-fronteira` | Visões panorâmicas de orientação pré-código antes de descer aos mecanismos. |
| `controle-versao` (1) | `comunidade-oss` | Etiqueta, issues, PRs e participação em open source (processo social, não função pura). |
| `c12` (1) | `privacidade-lgpd` | Bases legais, governança e conformidade regulatória (domínio jurídico). |
| `c15` (7) | `portfolio-github`, `comunicacao-tecnica`, `entrevistas-tecnicas`, `system-design-entrevista`, `carreira-junior`, `etica-tecnologia`, `futuro-tendencias` | Fechamento de carreira, comunicação escrita, ética e síntese de portfólio. |

---

## 4. P4 — Auditoria dos 7 recursos candidatos do PDF (8 inclusões PT/EN)

Nenhum dos 7 domínios existia previamente no currículo; todos responderam `HTTP 200` via GET e foram inseridos em paridade PT/EN no bloco de maior lacuna:

| Candidato | URL verificada | Bloco onde entrou | Papel |
|---|---|---|---|
| **UBL** | `https://github.com/Universidade-Livre/ciencia-da-computacao` | `como-estudar` | Contraponto PT-BR de ordem de matérias e cursos abertos |
| **SadServers** | `https://sadservers.com/` | `linux-admin` | Laboratórios reais de diagnóstico Linux no terminal |
| **Exercism (C)** | `https://exercism.org/tracks/c` | `cat-wc-em-c` | Fluência prática em ponteiros, buffers e memória em C |
| **Exercism (Python)** | `https://exercism.org/tracks/python` | `projeto-python` | Desafios idiomáticos com testes automatizados em Python |
| **SQLZoo** | `https://sqlzoo.net/wiki/SQL_Tutorial` | `consultas-em-sql` | Prática interativa de `SELECT`, `JOIN`, `GROUP BY` no navegador |
| **Project Euler** | `https://projecteuler.net/` | `algoritmo-de-euclides` | Problemas numéricos de MDC e aritmética modular |
| **Kaggle Learn** | `https://www.kaggle.com/learn` | `features-avaliacao` | Microcursos práticos de features e validação cruzada sem setup |
| **MS GenAI for Beginners** | `https://github.com/microsoft/generative-ai-for-beginners` | `rag-avaliacao-llm` | 21 aulas abertas de prompts, embeddings, RAG e avaliação de LLMs |

---

## 5. Validações e QA visual

| Verificação | Resultado |
|---|---|
| `python3 tools/apply_fields_order.py` (2× seguidas) | **`IDEMPOTENT OK`** (`md5sum` idêntico; `minimumPath` embutido em `static/dados/t/*.json`) |
| `python3 tools/lint_content_quality.py` | **`OK`** (inclui `check_v2_sidecars`: 393/393 `minimum-path`, 32/32 `field-essentials`, 32/32 `field-bridges`, 32/32 `marginalia`) |
| `python3 tools/lint_requires.py --ladder` | **`OK`** — 393 blocos e 32 campos seguem P1–P8 |
| `python3 tools/lint_articles_v3.py` | **`v3=393 dívida=0 falhas=0`** (`EXIT=0`) |
| `npm run check` | **`svelte-check found 0 errors and 0 warnings`** |
| `npm test -- --run` | **`Test Files 50 passed (50) · Tests 456 passed (456)`** (incl. regressão `__WRONG__` nos 367 rebuilds) |
| `npm run build` | **`✓ built in 10.96s`** (`adapter-static` limpo) |
| `python3 tools/audit_media.py` | 8.114 URLs auditadas · `4.789 ok` · `6 capas locais (0 faltando)` · `84 avisos` · `3.239 limitados (429/999)` · `2 falsos positivos de HEAD`: `kaggle.com/learn` (`HEAD 404`, **`GET 200`** confirmado ao vivo) e `census.gov/.../1890.html` (pré-existente, **`HEAD 200` e `GET 200`** confirmado ao vivo). **0 links mortos reais.** |
| QA visual Playwright + Chromium (`1920×960`, `1366×680`, `390×844`, claro/escuro) | 17 capturas iniciais + 6 re-capturas pós-polimento, **`0 overflow(s)`** em todas. |

### 5 polimentos encontrados e corrigidos no QA visual
1. Crases inline (ex.: `` `fork`/`pipe` ``, `` `fsync` ``) em `field-bridges.json` renderizadas literais → trocadas por `{@html rt(...)}` em `campo/[id]/+page.svelte` e `bloco/[id]/+page.svelte`.
2. Concordância singular/plural (`"1 promissórias quitadas"`) → adicionadas chaves `bridge_box_paid_one` e `bridge_box_open_one` em `i18n.ts`.
3. Mobile `390px` em `/campo/c5`: rótulo `→ ONDE VOCÊ VAI APLICAR:` espremia a lista ao lado → empilhado em `flex-col sm:flex-row`.
4. `/campo/c13` (3 livros-base): 3º card órfão à esquerda → expandido em `sm:col-span-2` para fechar a grade visual.
5. Mobile `390px` em `RebuildHost.svelte`: nomes longos de testes pendentes truncados + largura máxima reforçada → `break-words` + `min-w-0 max-w-full overflow-x-hidden`.

Screenshots inspecionados (após re-captura): `bloco-so-top-light-1366.png`, `bloco-so-margintip-light-1366.png`, `bloco-so-pratica-essencial-light-1366.png`, `bloco-so-aprofundar-aberto-light-1366.png`, `bloco-so-aprofundar-dark-1920.png`, `bloco-so-pratica-mobile-dark-390.png`, `campo-c5-top-light-1366.png`, `campo-c5-mobile-light-390.png`, `campo-c5-livrobase-light-1366.png`, `campo-c13-livrobase-dark-1920.png`, `campos-modal-light-1366.png` — todos limpos.

---

## 6. Pendências opcionais fora deste ciclo
- Os itens da Seção 11 do plano (exportar plano/prompt de tutor, metadados de acesso, “Minha Estante”, biblioteca de Clássicos, provas universitárias, conceito do dia, mapa visual compartilhável, plano por ritmo) permanecem no backlog.
- Opcionalmente, ajustar `tools/audit_media.py` em uma manutenção futura para fazer fallback `GET` também quando `HEAD` retorna `404` em domínios SPA (como Kaggle).
