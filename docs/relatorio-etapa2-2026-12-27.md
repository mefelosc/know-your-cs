# Relatório Final — Etapa 2: Metodologia Pedagógica, Curadoria Anti-Genérico e Soft-Deploy Cloudflare Pages

> **Data:** 2026-12-27 · **Repositório:** `know-your-cs` (100% estático `adapter-static`, zero backend)
> **Plano de referência:** [auditoria-pedagogica-2026-12-27.md](auditoria-pedagogica-2026-12-27.md) (decisões D1–D13 aprovadas)

---

## 1. Resumo executivo

A Etapa 2 fechou todas as **5 ondas (2A–2E)** aprovadas após a auditoria pedagógica, sem adicionar backend nem quebrar o contrato estático do atlas (**32 campos, 393 blocos, 3.930 questões bilíngues**):

| Onda | Commit | Entregas principais |
|---|---|---|
| **2A — Núcleo pedagógico** | `fe375725` | Embaralhamento real de questões + alternativas A–D no retry (`quiz.ts`), `quizAutoAdvance` OFF por padrão, conclusão por **100% no quiz** sem portão externo (`progress.ts`), `freeNav` opcional (`freeNav.ts`), Caixa de Ferramentas do Campo 0 sob demanda (`unlock.ts`), FIRe sobre `requires` + `missedQids` + graduação após 4 revisões (`review.ts`), persistência de rebuilds (`rebuildProgress.ts`), anotações pessoais (`notes.ts`), cartões de memória persistidos (`flashcards.ts`) e backup JSON completo (`backup.ts`). |
| **2B — UI, Foco coeso e playgrounds** | `0ddf6654` | Modo Foco desfragmentado de ~17 → **9 passos coesos** (`article.ts`, `bloco/[id]/+page.svelte`), `overview` renderizado na Abertura em todos os 393 blocos, `AiTutorCard.svelte` (auto-checagem + prompt de Tutor IA Socrático + 3 `pitfalls` anti-alucinação + `verifyCommand` dos 393 `aiLab`), `PersonalNotesPanel.svelte` nos 393 blocos, `rebuild` JS recolhido como lab opcional nas Partes 0–1 + cola de sintaxe + dica após ≥ 2 erros em `RebuildHost.svelte`, 2 playgrounds pré-código (`PunchCardLoom` em `por-que-computar` e `AbacusEstimator` em `numeros-e-operacoes`), toggles `Navegação livre` e `Auto-avanço no quiz` em `⚙`, Caixa de Ferramentas destacada no Campo 0, lote `3 / 5 / 10` em `/revisao` e contador de rebuilds + tempo `(leitura + quiz)` em `/progresso`. |
| **2C — Curadoria verificada ao vivo** | `6a464b44` | **0 blocos 100%-Wikipédia** (todos os 18 PT + 16 EN ganharam fontes primárias HTTP 200: IMPA/OBMEP, IME-USP, OpenStax, Stanford, MIT OCW, CERN 1989, Kleppmann Cambridge, RFC 1951, Ciechanowski, cpu.land, LWN, Kernel Docs, IBM Quantum); removidos 3 links comerciais (`loja.sbm.org.br`); corrigidos `paralelismo-simd` (4 PT + 4 EN 100% SIMD), `benchmark-e-perfil` (3 aulas técnicas/UNIVESP em PT) e `compressao-intro` (limpeza simétrica de sobras de imagem/áudio); trocados 3 embeds PT vazados no EN (`cicd-deploy`, `consistencia-cap`, `git-em-equipe`), 8 vídeos maratona `"Full Course"` no EN e vlogs/clickbait no PT (`git-essencial`, `entrevistas-tecnicas`); zerados todos os vazamentos de PT em `videos.en.json`, leituras EN e capítulos de livros EN; **4 novas travas permanentes em `tools/lint_content_quality.py`**. |
| **2D — Refino editorial de prosa e quizzes** | `37c55b2a` | Aprofundados os **13 blocos de entrada/rampa** em PT e EN (≥ 1.507 palavras por idioma; `git-essencial` Etapa 2 com `.git/objects`, `blob`, `tree`, `commit` e endereçamento por hash; `terminal-e-shell` com `stdin`/`stdout`/`stderr`, pipes, redirecionamento, `$?` e `PATH`); `como-estudar` (verbete + `ce-q1`) 100% alinhado à nova metodologia; zerados os **15 PT + 15 EN despejos `"Para consultar o mapa, leia:"`**, **43 parágrafos com slugs crus**, **43 fechos robóticos `"Guarde para a recuperação"`** e **60 parágrafos duplicados `"Em 2026"` na Etapa 4**; densificadas **59 explicações curtas/formulaicas de quiz** em PT e EN (150–254 caracteres com mecanismo causal). |
| **2E — Cloudflare Pages & validação** | *(commit final)* | `FieldTrailer.svelte` exibe briefing editorial + transcrição bilíngue direto no build de produção sem `VITE_KYC_VIDEO_BASE` (zero 404 de MP4 no console); adicionado `static/_headers` (segurança + cache imutável); ajuste de rolagem no menu `⚙`; build estático verificado (`71 MB` sem MP4s gitignored, `0` arquivos > 10 MB, `/dev` devolve 404); inspeção visual real em Desktop/Mobile Claro/Escuro sem erros de console. |

---

## 2. Verificação técnica executada

| Gate / Verificação | Resultado |
|---|---|
| `npm run check` (`svelte-check`) | **0 erros · 0 avisos** |
| `npm test` (Vitest) | **39/39 arquivos · 407/407 testes PASS** |
| `npm run build` (`adapter-static`) | **PASS** (`build/_headers` presente; `build/dev.html` → 404; `0` arquivos > 10 MB fora de `videos/` gitignored) |
| Idempotência (`tools/apply_fields_order.py` 2× MD5) | **0 diff** |
| `tools/lint_content_quality.py` (com 4 novas travas CI) | **OK (0 problemas)** |
| `tools/lint_ladder.py --strict` | **OK (393/393 · 0 violações · 0 avisos)** |
| `tools/lint_requires.py --ladder` | **OK (393 blocos · 32 campos · P1–P8)** |
| `tools/lint_didatica.py --strict` | **OK (393/393 escada 6 degraus PT+EN)** |
| `tools/lint_articles_v3.py` | **v3=393 · dívida=0 · falhas=0** |
| `bot/kyc-editor/tools/kyc_svg_check.py` | **PASS** (75 SVGs + 41 playgrounds incluindo `punch-card-loom` e `abacus-estimator`) |
| `bot/kyc-editor/tools/kyc_code_exec.py --all` | **PASS** (todos os snippets Python executados com saída conferida) |
| Verificação ao vivo de mídia nova da Onda 2C | **76/76 PASS** (24 YouTube via oEmbed + 52 fontes primárias HTTP 200 · 0 falhas) |
| Inspeção visual no navegador Orca | **Desktop Dark/Light + Mobile Light (390×844) · 0 erros de console** |

---

## 3. Como conectar o soft-deploy silencioso no Cloudflare Pages

O repositório pode continuar **privado** no GitHub (`github.com/mefelosc/know-your-cs`) durante a sua validação real como aluno:

1. No painel da Cloudflare → **Workers & Pages** → **Create** → **Pages** → **Connect to Git** → selecione o repo privado `know-your-cs` (branch `master`).
2. Configuração de build:
   - **Framework preset:** `SvelteKit` (ou `None`)
   - **Build command:** `npm run build`
   - **Build output directory:** `build`
   - **Environment variables:** `NODE_VERSION = 20` *(não defina `VITE_KYC_DEV_KEY` para manter `/dev` removido na produção pública; opcionalmente defina apenas no ambiente Preview se quiser inspecionar `/dev` no preview)*
3. Os vídeos MP4 em `static/videos/` estão no `.gitignore`, então o build no Cloudflare Pages sai leve (~71 MB, 0 arquivos acima de 10 MB) e `FieldTrailer.svelte` renderiza automaticamente o briefing editorial + transcrição bilíngue sem disparar 404.

---

## 4. Próximo passo (Etapa 3 — após sua validação ao vivo)

Conforme combinado, a **Etapa 3** começa somente depois do seu feedback usando o site no ar:
- Piloto de **1 trailer refeito com narração bilíngue (PT-BR e EN) via Gemini TTS**, publicado no YouTube (embed leve click-to-play em `FieldTrailer.svelte` com troca automática por idioma), e após sua aprovação escalar para os 32 campos.
