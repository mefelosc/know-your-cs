# Relatório Final — Revisão e Melhoria Integral do Know Your CS (2026-12-27)

> Execução completa em modo `/goal` sobre o plano
> [`docs/plano-melhoria-integral-2026-12-27.md`](./plano-melhoria-integral-2026-12-27.md),
> cobrindo UI, UX, Conteúdo (verbetes, quizzes, recomendações e metodologia),
> os 32 trailers de campo, Engenharia, Acessibilidade e PWA.

---

## 1. Resumo executivo dos resultados

| Frente | Antes da revisão | Depois da revisão | Trava / Evidência |
|---|---|---|---|
| **Placeholders quebrados em produção (`{yr}`, `{focus}`, `{node}`, `{title}`, `{slug}`)** | **65** ocorrências em `curriculum.pt.json` | **0** | Trava permanente em `tools/lint_content_quality.py` |
| **Explicações boilerplate de quiz (*"Isso mesmo... volte em Conceitos-chave"*)** | **316** em 79 blocos de 20 campos | **0 / 3.930** (100% causais PT+EN) | Trava permanente em `tools/lint_content_quality.py` |
| **Vazamentos de português nas descrições EN de recursos** | **109** (68 vídeos, 40 leituras, 1 livro) | **0** | Trava permanente em `tools/lint_content_quality.py` |
| **Meta-notas de bot, mistura PT+EN e descrições genéricas/telegráficas** | **214 PT + 196 EN** leituras/livros + **179** vídeos | **0** (857 reescritas curadas) | Trava permanente em `tools/lint_content_quality.py` |
| **Vídeos externos fora do tema** | 2 vídeos de Lei de Moore em `risc-cisc-arm` (EN) | Substituídos por 2 vídeos verificados via YouTube oEmbed (`Computerphile` + `LearningB1t0`) | Dedup + HTTP 200 oEmbed |
| **UX de Quiz (`QuizPlayer.svelte`)** | Auto-avanço de 3s roubava explicação em erros; `1–4/A–D` quebrado em `visual`/`editing`; termo *"prova"* | Correção ativa (pausa obrigatória em erros); anel 3,5s pausável em acertos; atalhos em `multiple`/`visual`/`editing`; barra segmentada; erros expandidos + filtro *"Só erros / Todas"* | Verificado no navegador + `400/400` testes |
| **Trailers de campo (32 vídeos + player)** | 16/32 roteiros desatualizados/truncados; `scene-ai` estática 15,3s; tipografia antiga; sem capítulos, velocidade ou legendas EN; trailer bloqueava CTA em `/campo/[id]` | 32 roteiros corrigidos (393 blocos, 0 travessões); 160 cenas HyperFrames atualizadas (`Instrument Serif + Plus Jakarta Sans`, `scene-ai` em 3 beats Mayer, `40/40` WCAG AA); 32 `.en.vtt`; `FieldTrailer` abaixo do CTA com capítulos clicáveis, `1×/1.25×/1.5×`, briefing editorial fallback e nota `needsAudioSync` nos 12 campos aguardando re-dublagem no desktop | `hyperframes check` PASS (`0` erros, `40/40` WCAG AA) + `fieldVideos.test.ts` |
| **Bug CSS em `/campo/[id]` linha 297** | `object-position: {field.cover.pos ?? '50% 50%'}` literal inválido (sem `$`) | Corrigido (`${...}`) | Verificado no DOM ao vivo (`badStyle: false`) |
| **Busca, Revisão, Simulado, Certificados e FAQ** | Busca ignorava cadeado e campos; `/revisao` sem origem/previsão/lote extra; `/simulado` sem `$devBypass`; `/certificado` sem nome; `/faq` sem busca e com aviso de hidratação SSR `{@html}` em EN | Busca com 32 Campos + Blocos e status `✓`/`→`/`🔒`; `/revisao` com bloco/campo, prévia `+Nd/+3d` e *"Fazer mais 3 questões"*; `/simulado` com `$devBypass`; `/certificado` com nome local + diploma dupla moldura; `/faq` com filtro instantâneo e parser Svelte puro (zero `{@html}`) | `search.test.ts` + `review.test.ts` + sonda ao vivo |
| **PWA / Engenharia / Acessibilidade** | Service Worker incluiria 132 MB de `/videos/*.mp4` no precache local; `<html lang>` estático; nome do aluno fora do backup JSON | `/videos/` e requisições `Range` excluídos do SW; `<html lang>` dinâmico PT/EN; `kyc-learner-name` incluído em `backup.ts` | `build/service-worker.js` + `build/dev.html` (404) |

---

## 2. Detalhamento por onda de execução e commits

1. **`e87e2b7d` — `docs: plano de melhoria integral multi-frente (2026-12-27)`**
   - Formalização do diagnóstico completo e do plano em 4 ondas embasado em Carga Cognitiva (CS50/Boot.dev/Exercism/Brilliant), Aprendizagem Multimídia de Richard Mayer e Repetição Espaçada (FSRS/SM-2).

2. **`6de5b5cb` — Onda A: UI, UX e Fluxo de Aprendizagem**
   - [`src/lib/components/QuizPlayer.svelte`](../src/lib/components/QuizPlayer.svelte): correção ativa de erro (nunca avança automaticamente quando erra), botão **Pausar/Retomar** (e tecla `Espaço`) no anel de 3,5 s em acertos, atalhos `1–4` / `A–D` / `Enter` estendidos para `multiple`, `visual` e `editing`, barra de progresso segmentada por questão, filtro **Só erros / Todas** com erros abertos automaticamente na revisão final, prop `contexts` para `/revisao`, e remoção do termo *"prova"*.
   - [`src/lib/components/ResourceCards.svelte`](../src/lib/components/ResourceCards.svelte), [`src/lib/components/FlashcardDeck.svelte`](../src/lib/components/FlashcardDeck.svelte) e [`src/routes/bloco/[id]/+page.svelte`](../src/routes/bloco/[id]/+page.svelte): copy editorial calma (remoção de *"cai na prova"* e *"Prova do bloco"*), menos ruído âmbar por linha, confirmação rápida *"✓ Marcar visto"* após clicar num link na sessão, e atalhos seguros `Espaço`/`1`/`2` no `FlashcardDeck` na etapa dedicada do modo foco (`bindArrows={false}`).
   - [`src/lib/search.ts`](../src/lib/search.ts), [`src/lib/components/SearchPalette.svelte`](../src/lib/components/SearchPalette.svelte) e [`src/lib/search.test.ts`](../src/lib/search.test.ts): busca instantânea agora inclui os **32 Campos** e exibe status real de cadeado (`✓` feito, `→` aberto, `🔒` travado) respeitando `$devBypass`.
   - [`src/lib/review.ts`](../src/lib/review.ts), [`src/routes/revisao/+page.svelte`](../src/routes/revisao/+page.svelte) e [`src/lib/review.test.ts`](../src/lib/review.test.ts): helper puro `previewNextIntervals`, exibição de bloco/campo de origem com link para reabrir em erro, prévia `Acertou → +Nd · Errou → +3d`, enquadramento anti-dívida (*"rodada leve"*) e botão **"Fazer mais 3 questões →"**.
   - [`src/routes/simulado/[campoId]/+page.svelte`](../src/routes/simulado/[campoId]/+page.svelte): suporte a `$devBypass` e breadcrumb de retorno.
   - [`src/routes/certificado/+page.svelte`](../src/routes/certificado/+page.svelte) e [`src/routes/certificado/[campoId]/+page.svelte`](../src/routes/certificado/[campoId]/+page.svelte): campo opcional de nome persistido localmente (`kyc-learner-name`, oculto na impressão), moldura dupla editorial e emblema KYCS.
   - [`src/routes/faq/+page.svelte`](../src/routes/faq/+page.svelte), [`src/lib/faq.ts`](../src/lib/faq.ts) e [`src/lib/layers.ts`](../src/lib/layers.ts): filtro instantâneo no FAQ e correções de grafia US English (`Specializations`, `memorizing`, `organized`).

3. **`0e195e4f` — Onda B: Curadoria Integral de Conteúdo, Quizzes, Recomendações e Travas CI**
   - Executada com **5 workers paralelos `opencode-go/muse-ember-1.1`** (`gw1`–`gw5`) em shards disjuntas sob validador estrito:
     - **316** explicações boilerplate reescritas em PT e EN com mecanismos causais (atlas agora em **0 / 3.930** boilerplate).
     - **179** descrições de vídeos curadas em PT/EN (eliminando 68 vazamentos de PT no EN, a meta-nota de `pensamento-computacional` e textos telegráficos).
     - **362** descrições de leituras e livros curadas em PT/EN (eliminando os **65 placeholders `{yr}/{focus}/{node}/{title}/{slug}`**, **214 PT + 196 EN** meta-notas de bot/misturas PT+EN/genéricos, 41 vazamentos PT no EN, e suavizando CLRS em `c1/big-o` como referência opcional).
     - **2 vídeos fora do tema** (Lei de Moore) em `risc-cisc-arm` (EN) substituídos por dois vídeos autênticos verificados via YouTube oEmbed (`1jOJl8gRPyQ` *Computerphile — ARM Processor* e `5HddMVuZ8h4` *x86 vs. ARM: CISC vs. RISC*).
   - [`tools/lint_content_quality.py`](../tools/lint_content_quality.py) ampliado com 4 travas permanentes (boilerplate, placeholders `{...}`, meta-notas de bot e vazamentos PT em recursos EN).
   - Regeneração 2× via `tools/apply_fields_order.py` com idempotência comprovada (`md5sum` idêntico).

4. **`f67dd3c2` + `a93c7488` — Onda C & Onda D: Trailers de Campo, Player, PWA e Acessibilidade**
   - [`src/routes/campo/[id]/+page.svelte`](../src/routes/campo/[id]/+page.svelte): correção do bug de interpolação CSS na linha 297 (`object-position: ${...}`) e reposicionamento de `<FieldTrailer>` **abaixo** do cartão de Próximo passo.
   - [`src/lib/components/FieldTrailer.svelte`](../src/lib/components/FieldTrailer.svelte), [`src/lib/fieldVideos.ts`](../src/lib/fieldVideos.ts) e [`src/lib/fieldVideos.test.ts`](../src/lib/fieldVideos.test.ts): capítulos clicáveis com destaque ao vivo, velocidade `1× / 1.25× / 1.5×`, legendas e transcrições bilíngues (`32` arquivos `.en.vtt` gerados em `static/videos/campos/` e `~/Videos/kyc-aula/campos/out/captions/`), cartão de briefing editorial como fallback offline, e aviso transparente `needsAudioSync` nos 12 trailers cujo áudio de 15/12 aguarda re-dublagem Zonos3 no desktop.
   - Fontes HyperFrames em `~/Videos/kyc-aula/campos/source/` (32 campos × 5 cenas = 160 arquivos + `scripts.json`): roteiros corrigidos (393 blocos exatos, 0 travessões, fim de *"Panorama e Panorama"* / *"C e C em 2026"*), tipografia atualizada para `Instrument Serif + Plus Jakarta Sans + IBM Plex Mono`, cena `scene-ai.html` redesenhada em **3 beats visuais sequenciais** (Mayer), validada no `hyperframes check` com **0 erros e 40/40 checagens de contraste WCAG AA**.
   - [`docs/handoff-video-aulas.md`](../docs/handoff-video-aulas.md) atualizado com a fila exata de re-render no desktop GPU (Prioridade 1: 12 campos com voz alterada; Prioridade 2: 20 campos só re-render visual).
   - [`src/service-worker.ts`](../src/service-worker.ts): exclui `/videos/` do precache e passa requisições `Range` direto para a rede.
   - [`src/routes/+layout.svelte`](../src/routes/+layout.svelte): sincroniza `<html lang>` dinamicamente entre `pt-BR` e `en`.
   - [`src/lib/backup.ts`](../src/lib/backup.ts): inclui `kyc-learner-name` no backup/restore JSON.
   - [`src/routes/faq/+page.svelte`](../src/routes/faq/+page.svelte): substituição de `{@html}` por renderização em tokens Svelte puros, eliminando 100% dos avisos de hidratação SSR PT → cliente EN.

---

## 3. Bateria de verificação final (100% verde)

- `python3 tools/apply_fields_order.py` (2× idempotente, `md5sum` idêntico)
- `python3 tools/lint_content_quality.py` — **0 erros** (32 campos, 3.930 quizzes, 2.327 recursos)
- `python3 tools/lint_ladder.py --strict` — **393/393 blocos, 0 violações, 0 avisos**
- `python3 tools/lint_requires.py --ladder` — **393 blocos, 32 campos, 629 arestas acíclicas (P1–P8 OK)**
- `python3 tools/lint_didatica.py --strict` — **393/393 blocos OK**
- `python3 tools/lint_articles_v3.py` — **393/393 v3, dívida 0, falhas 0**
- `python3 bot/kyc-editor/tools/kyc_dict_check.py --all` — **786 arquivos varridos, 0 falhas**
- `python3 bot/kyc-editor/tools/kyc_svg_check.py` — **75/75 SVGs, 39/39 playgrounds OK**
- `python3 bot/kyc-editor/tools/kyc_code_exec.py --all` — **580/580 blocos Python executados, 0 falhas**
- `npx hyperframes@0.10.41 check` (amostra `aprender-a-aprender`) — **PASS, 0 erros, 40/40 WCAG AA**
- `npm test` — **38 arquivos, 400/400 testes passando**
- `npm run check` (`svelte-check`) — **0 erros, 0 avisos**
- `npm run build` — **build estático OK (`build/dev.html` = 404 genérico)**
- **Sonda no navegador headless (desktop `1360×900` + mobile `390×844`):** 0 erros de console, 0 overflow horizontal em `/`, `/campos`, `/campo/aprender-a-aprender`, `/campo/c10`, `/bloco/por-que-computar`, `/progresso`, `/revisao`, `/certificado/aprender-a-aprender`, `/faq` e `/dev`, com todas as interações novas confirmadas ao vivo.

---

## 4. Próximos passos opcionais fora desta máquina

1. **Desktop GPU (6800 XT + Zonos3 Vulkan):** seguir a seção 10 de [`docs/handoff-video-aulas.md`](./handoff-video-aulas.md) para re-dublar os 12 trailers com fala alterada e re-renderizar os 32 MP4s com as novas cenas HyperFrames (tipografia `Instrument Serif` + `scene-ai` em 3 beats).
2. **Perfis locais e sincronização futura:** continuam na fila de produto pós-v1.0 (sem alterar a arquitetura estática atual).
