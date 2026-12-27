# Plano de Melhoria Integral — Know Your CS (2026-12-27)

> Revisão profunda multi-frente (UI, UX, Conteúdo, Recomendações, Metodologia,
> Trailers de Campo e Engenharia) executada em modo `/goal` sobre o estado
> `668198b4` (`master`, 32 campos, 393 blocos, 3.930 questões, 39 playgrounds).

---

## 1. Diagnóstico consolidado da auditoria (Fase 1)

### 1.1 Embasamento de melhores práticas (pesquisa aplicada)

1. **Carga cognitiva & plataformas interativas de CS (CS50, Boot.dev, Exercism, Brilliant):**
   - Reduzir carga extrínseca acima da dobra: o aluno que volta para um campo ou bloco quer chegar no próximo passo concreto em 1 clique, sem atravessar barreiras promocionais ou caixas redundantes.
   - **Correção ativa de erro (*Active Error Correction*):** quando o aluno erra uma questão, o momento de maior retenção é a leitura imediata da explicação causal. Avançar automaticamente após um erro destrói esse momento e gera frustração.
   - **Descoberta progressiva & navegação sem parede surpresa:** busca global e índices devem sinalizar com honestidade o que está concluído (`✓`), aberto (`→`) ou travado (`🔒`) no cadeado sequencial.
2. **Princípios de Aprendizagem Multimídia de Richard Mayer (trailers curtos de campo):**
   - **Redundância & Modalidade:** exibir um parágrafo idêntico à locução congelado por 15 segundos compete pelo canal verbal sem acrescentar visão estrutural. A tela precisa decompor a fala em *beats* visuais curtos.
   - **Segmentação (*Segmenting*):** controles de capítulos clicáveis e velocidade (`1× / 1.25× / 1.5×`) devolvem o controle do ritmo ao aluno.
   - **Coerência & Sinalização:** tipografia, paleta e numeração do vídeo devem bater 100% com o site atual (`Instrument Serif + Plus Jakarta Sans + IBM Plex Mono`, Partes 0–6, Campos 0–31).
3. **Repetição espaçada & UX de revisão (FSRS / SM-2):**
   - Evitar psicologia de "dívida acumulada" (*due debt*): enquadrar sessões em lotes leves de 3 questões com opção explícita de fazer mais um lote.
   - Transparência de intervalo (`Acertou → +6d · Errou → +3d`) e vínculo direto ao bloco de origem para revisão profunda quando houver erro.

---

### 1.2 Inventário objetivo de defeitos e oportunidades encontradas

| Frente | Achado concreto | Impacto |
|---|---|---|
| **Conteúdo / Recomendações** | **65 placeholders Python não interpolados** (`{yr}`, `{focus}`, `{node}`, `{title}`, `{slug}`) em `desc` de leituras em `data/curriculum.pt.json`. | Crítico (texto quebrado em produção) |
| **Conteúdo / Quizzes** | **316 explicações boilerplate** remanescentes em 79 blocos de 20 campos (`c6`: 78, `c3`: 71, `c1`: 30, `logica-digital`: 29, etc.) — fórmulas como *"Isso mesmo... volte em Conceitos-chave"*. | Alto (enfraquece feedback causal) |
| **Conteúdo / Bilíngue** | **109 vazamentos de português no EN** nas descrições de recursos: **68 vídeos** (`data/videos.en.json`), **40 leituras** e **1 livro** (`data/curriculum.en.json`). | Alto (quebra paridade EN) |
| **Conteúdo / Recomendações** | **214 descrições PT** e **196 EN** com meta-notas internas de bot (`"(replaces the generic encyclopedia entry)"`, `"— focus on that section, because..."`, `"Substitui o vídeo anterior..."`), mistura PT+EN (`"o foco é the V=IR relation..."`) ou preenchimento genérico (`"Leitura de base: o verbete ASCII."`). | Alto (ruído editorial visível) |
| **Conteúdo / Vídeos externos** | `risc-cisc-arm` (EN) lista **2 vídeos sobre Lei de Moore** fora do tema RISC/CISC/ARM; 4 blocos PT de fronteira têm títulos em inglês que pedem curadoria/nota transparente; `c1/big-o` recomenda CLRS sem suavizar que é referência opcional. | Moderado/Alto |
| **UI / QuizPlayer** | Auto-avanço de 3s dispara **mesmo quando o aluno erra**, tirando a explicação da tela; atalhos `1–4 / A–D / Enter` só funcionam em `multiple` (quebrados em `visual` e `editing`); barra de progresso linear sem status por questão; tela final fecha revisões de erros por padrão; termo *"prova"* vaza na UI (regra: *Quiz*). | Alto (fluxo central do produto) |
| **UI / `/campo/[id]`** | **Bug real na linha 297:** ``style={`object-position: {field.cover.pos ?? '50% 50%'}`}`` sem `$` gera CSS literal inválido; `<FieldTrailer>` ocupa o topo acima do botão do próximo bloco. | Alto (bug CSS + hierarquia) |
| **UI / Recursos & Flashcards** | `ResourceCards` exibe *"Assista com atenção: cai na prova."* (contraria `AGENTS.md`) e repete selos; clicar no link não dá feedback visual de visita para facilitar marcar visto; `FlashcardDeck` não liga atalhos de teclado (`Espaço`, `1`, `2`) na etapa dedicada do modo foco. | Moderado |
| **UI / Busca (`Cmd+K`)** | `SearchPalette` mostra `→` até para blocos travados (levando direto à tela de cadeado) e não busca os **32 campos**. | Moderado |
| **UI / `/revisao`, `/simulado`, `/certificado`, `/faq`** | `/revisao` não mostra bloco/campo de origem, previsão de próximo intervalo nem opção de lote extra; `/simulado` não respeita `$devBypass`; `/certificado` inicia sem nome do aluno (*"concluiu todos os..."*); `/faq` não tem filtro rápido e `src/lib/layers.ts` usa grafia britânica `Specialisations`. | Moderado |
| **Trailers de Campo (32 vídeos)** | **16/32 roteiros desatualizados ou quebrados** pós-reordenação para 32 campos + P1: 5 números de campo errados (`c5`, `c6`, `c7`, `c10`, `c8`), 7 blocos iniciais errados, 3 títulos truncados (*"Panorama e Panorama"*, *"C e C em 2026"*, *"Comece por Assembly"*), 1 Parte errada (`controle-versao`), 4 contagens antigas (`c9`, `c13`, `c18`, `c17`) e 10 travessões. Cena `scene-ai.html` fica congelada **15,3s** em parágrafo literal (violando Mayer) e usa tipografia antiga (`Fraunces + Inter`). Player atual só tem legenda PT, sem capítulos, sem velocidade e com fallback preto feio se o MP4 faltar. | Alto |

---

## 2. Plano de execução em 4 ondas

### Onda A — UI, UX e Fluxo de Aprendizagem (código Svelte/TS + testes)

1. **`QuizPlayer.svelte`:**
   - **Nunca** auto-avançar em resposta errada (pausa obrigatória para leitura da explicação causal + avanço por botão ou `Enter`).
   - Em resposta correta, manter avanço suave (3,5s) com botão explícito **Pausar / Retomar** para quem quiser reler a explicação com calma.
   - Habilitar atalhos `1–4`, `A–D` e `Enter` para todos os tipos de 4 alternativas: `multiple`, `visual` e `editing`.
   - Substituir a barra fina por **segmentos por questão** (verde = acerto, vermelho = erro, âmbar = atual, neutro = pendente).
   - Na tela de certificação/resultado: abrir automaticamente `<details>` das questões erradas (`open={rec?.ok === false}`), adicionar filtro **Só erros (N) / Todas** quando houver erro, e trocar *"Revisão da prova"* → *"Revisão do quiz"*.
2. **`ResourceCards.svelte`, `FlashcardDeck.svelte` e `src/routes/bloco/[id]/+page.svelte`:**
   - Trocar *"Assista com atenção: cai na prova."* por texto editorial calmo (*"Aprofundamento curado para consolidar o bloco."* / *"Curated deep dive to lock in the block."*).
   - Trocar *"Prova do bloco"* / *"fazer a prova"* → *"Quiz do bloco"* / *"fazer o quiz"*.
   - Registrar recursos clicados na sessão atual (`visitedThisSession`) e oferecer confirmação limpa de *"Marcar visto ✓"* após o clique, reduzindo fricção sem retirar o controle consciente.
   - Ativar atalhos seguros no `FlashcardDeck` (`Espaço` vira, `1` não sei, `2` sei — sem sequestrar `←`/`→` do trilho de foco) quando o passo atual do modo foco for Cartões.
3. **`SearchPalette.svelte`:**
   - Respeitar `blockLock` + `$devBypass`: exibir `✓` (concluído), `→` (aberto) e `🔒` (travado com aviso discreto).
   - Incluir os **32 Campos** nos resultados de busca instantânea (com navegação direta para `/campo/[id]` quando aberto ou indicação de cadeado).
4. **`src/routes/revisao/+page.svelte` (+ helper puro em `src/lib/review.ts`):**
   - Mostrar o **bloco e campo de origem** da questão em revisão, com link para abrir o verbete se errar.
   - Mostrar prévia de próximo intervalo (`Acertou → +Nd · Errou → +3d`) usando função pura testada (`previewNextIntervals`).
   - Enquadramento anti-dívida: *"Rodada leve de 3 questões · N aguardando na fila"* e botão **"Fazer mais 3 questões →"** ao terminar o lote quando ainda houver pendências.
5. **`src/routes/simulado/[campoId]/+page.svelte`:**
   - Respeitar `$devBypass` na tela de bloqueio e harmonizar cartões com a linguagem editorial atual.
6. **`src/routes/certificado/+page.svelte` e `src/routes/certificado/[campoId]/+page.svelte`:**
   - Adicionar campo opcional de **nome do estudante** salvo localmente (`kyc-learner-name`, oculto na impressão `@media print`) para eliminar o verbo solto no diploma.
   - Refinar moldura editorial dupla e selo geométrico KYCS para impressão limpa em A4/Carta.
7. **`src/routes/faq/+page.svelte` e `src/lib/layers.ts`:**
   - Adicionar busca/filtro instantâneo nas perguntas do FAQ e conferir atualização de números/funcionalidades (393 blocos, 39 playgrounds, `/progresso`, `/campos`, modo foco padrão, PWA offline).
   - Corrigir `'Specialisations and closure'` → `'Specializations and closure'` em `src/lib/layers.ts`.

---

### Onda B — Curadoria Integral de Conteúdo, Quizzes e Recomendações (4 workers `opencode-go/muse-ember-1.1` + oEmbed)

Para manter qualidade humana em escala sem regressões, a curadoria de dados roda em 4 shards disjuntas de workers `opencode-go/muse-ember-1.1` com validador rígido fora do repo (`scratch/goal-curation/`):

- **Worker `gw1` (Quizzes `c6` + `c3`):** reescrever todas as **149 explicações boilerplate** (78 em `c6` + 71 em `c3`, PT+EN) como explicações causais concretas (70–260 chars, sem travessão, sem alterar `correctIndex`, `kind` nem sentido da opção correta) e substituir eventuais distratores fracos/caricatos.
- **Worker `gw2` (Quizzes Parte 0/1: `c1`, `logica-digital`, `logica-e-informacao`, `programa-armazenado`, `eletricidade-ao-chip`):** reescrever todas as **115 explicações boilerplate** PT+EN com rigor conceitual e revisar distratores.
- **Worker `gw3` (Quizzes restantes + `videos.en.json` + vídeos telegráficos):** reescrever as **52 explicações boilerplate** restantes (`c2`, `aprender-a-aprender`, `contar-e-calcular`, `bancada`, `assembly-montador` e os 8 campos com 1 caso cada) + traduzir todos os **68 `desc` em português vazados em `data/videos.en.json`** para inglês US natural + limpar o meta-vazamento de `pensamento-computacional` em `data/videos.pt.json` + enriquecer descrições telegráficas de vídeo (`<45` chars) em PT/EN.
- **Worker `gw4` (Leituras e Livros PT/EN em `curriculum.{pt,en}.json`):** corrigir todos os **65 placeholders `{yr}/{focus}/{node}/{title}/{slug}`**, limpar os **214 PT + 196 EN meta-notas de bot / textos mistos PT+EN / genéricos `"Leitura de base: o verbete..."`**, traduzir as **40 leituras + 1 livro com vazamento PT no EN**, enriquecer descrições telegráficas (`<45` chars) e suavizar a recomendação do CLRS em `c1/big-o` como referência opcional de consulta. **100% das URLs existentes permanecem intactas.**
- **Coordenador (vídeos externos via oEmbed):** substituir os 2 vídeos fora do tema (Lei de Moore) em `risc-cisc-arm` (EN) por 2 vídeos autênticos de RISC/CISC/ARM verificados via YouTube oEmbed (`HTTP 200`, título e canal conferidos) e verificar/refinar a contextualização dos 4 vídeos com título inglês em `data/videos.pt.json`.

---

### Onda C — Trailers de Campo, Player Interativo e Pipeline HyperFrames

1. **`src/routes/campo/[id]/+page.svelte`:**
   - Corrigir bug CSS da linha 297 (`object-position: ${field.cover.pos ?? '50% 50%'}`).
   - Mover `<FieldTrailer>` **abaixo** do cartão principal de **Passo atual** (o aluno entra no campo e o CTA primário está imediatamente visível acima da dobra; o trailer fica logo abaixo como orientação documental opcional).
2. **`FieldTrailer.svelte` + `src/lib/fieldVideos.ts` + legendas EN:**
   - Enriquecer `FIELD_VIDEOS` com:
     - `chapters` reais (extraídos de `~/Videos/kyc-aula/campos/source/projects_timings.json`: Gancho, Promessa, Paradas, Na era da IA, Por onde começar) em PT e EN;
     - `transcriptEn` e `captionsEn` (`/videos/campos/<id>.en.vtt`) para todos os 32 campos;
     - `needsAudioSync` + nota honesta e discreta nos 14 trailers cujo áudio gravado em 15/12 ainda aguarda re-dublagem no desktop (número de campo ou bloco inicial alterado na reordenação de 26/12);
     - remoção dos 10 travessões das transcrições.
   - Gerar os **32 arquivos `.en.vtt`** sincronizados pelos timestamps reais em `static/videos/campos/` e `~/Videos/kyc-aula/campos/out/captions/`.
   - Redesenhado `FieldTrailer.svelte`: pílulas de **capítulos clicáveis** (busca o tempo exato no vídeo), seletor de **velocidade (`1× / 1.25× / 1.5×`)**, alternância automática de legenda/transcrição por idioma (`pt` / `en`), e **cartão editorial de briefing** como fallback elegante caso o MP4 não esteja hospedado no deploy estático (em vez de caixa preta de erro).
3. **Fontes HyperFrames (`~/Videos/kyc-aula/campos/source/`) + `docs/handoff-video-aulas.md`:**
   - Corrigir todos os **32 roteiros canônicos** em `~/Videos/kyc-aula/campos/source/scripts.json` (números de campo 0–31, blocos iniciais reais, fim de *"Panorama e Panorama"* / *"C e C em 2026"* / *"Comece por Assembly"*, contagens exatas pós-P1 = 393 blocos, zero travessões).
   - Evoluir os templates das cenas HyperFrames de todos os 32 campos em `~/Videos/kyc-aula/campos/source/<campo>/compositions/`:
     - Tipografia atualizada para `Instrument Serif + Plus Jakarta Sans + IBM Plex Mono`;
     - `scene-ai.html` redesenhada seguindo Mayer (**3 beats visuais animados** com destaque progressivo em vez de parágrafo estático de 15s).
   - Atualizar `docs/handoff-video-aulas.md` com o comando único e a fila exata dos 16 trailers prioritários para re-renderizar com Zonos3 Thiago Vulkan no desktop (sem degradar o áudio atual com TTS robótico nesta máquina).

---

### Onda D — Travas Permanentes de CI, Verificação Integral e Relatório Final

1. **Novas travas em `tools/lint_content_quality.py`:**
   - Zero explicações boilerplate de quiz (`0/3.930`).
   - Zero placeholders não interpolados (`{yr}`, `{focus}`, `{node}`, `{title}`, `{slug}`) em recursos.
   - Zero meta-notas de bot (`replaces the generic`, `focus on that section`, `Substitui o vídeo anterior`, `o foco é the `) e zero descrições genéricas `"Leitura de base: o verbete..."` em `readings`/`books`/`videos`.
   - Zero vazamentos de português em descrições EN de `videos`/`readings`/`books`.
2. **Bateria completa de validação:**
   - `python3 tools/apply_fields_order.py` (2× com `md5sum` idêntico)
   - `tools/lint_ladder.py --strict`, `tools/lint_requires.py --ladder`, `tools/lint_didatica.py --strict`, `tools/lint_articles_v3.py`, `tools/lint_content_quality.py`
   - `bot/kyc-editor/tools/kyc_dict_check.py --all`, `kyc_svg_check.py`, `kyc_code_exec.py --all`
   - `npm test`, `npm run check` (`svelte-check` 0 erros), `npm run build` (e conferir `build/dev.html` = 404).
3. **Sonda visual no navegador (desktop 1360×900 + mobile 390×844):**
   - `/`, `/campos`, `/campo/aprender-a-aprender`, `/bloco/por-que-computar`, `/progresso`, `/revisao`, `/certificado/aprender-a-aprender`, `/faq`, `/dev` — 0 erros de console, 0 overflow horizontal, interações de quiz, busca, capítulos do trailer e certificado conferidas ao vivo.
4. **Relatório final (`docs/relatorio-melhoria-integral-2026-12-27.md`) + atualização do `AGENTS.md`.**
