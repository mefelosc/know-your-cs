# Auditoria Pedagógica e Metodológica — Know Your CS (2026-12-27)

> **Status (documento histórico):** todas as decisões aprovadas desta auditoria (D1–D13) já foram implementadas na Etapa 2 e na rodada Caminho Essencial. Para o estado atual do código, veja [`relatorio-etapa2-2026-12-27.md`](relatorio-etapa2-2026-12-27.md) e [`relatorio-caminho-essencial-margem-viva-costura-2026-12-30.md`](relatorio-caminho-essencial-margem-viva-costura-2026-12-30.md).

> **Escopo:** diagnóstico honesto, sem vacas sagradas, da **metodologia real** vivida pelo aluno e da **qualidade editorial e de curadoria** do conteúdo em si (textos, explicações de quiz, 871 leituras, 1.836 vídeos listados PT/EN, 393 embeds e 538 referências de livros nos 32 campos / 393 blocos).
> **Regra desta etapa:** nenhuma regra do produto nem conteúdo foi alterado ainda. Este documento traz evidências medidas no repositório, simulações dos dois perfis de aluno (iniciante absoluto e dev autodidata), auditoria forense dos textos e recomendações, contraste com a ciência da aprendizagem atual e **13 decisões concretas (D1–D13)** com trade-offs para aprovação do dono antes da Etapa 2.

---

## 1. Veredito Executivo

### O que o Know Your CS já acerta em cheio (não mexer na essência)
1. **Arquitetura curricular bottom-up real e verificável:** 32 campos em 7 Partes (0–6) com DAG acíclico de 631 arestas (`data/requires.json`), 36 caixas-pretas promissórias quitadas (`data/caixas-pretas.json`) e Matemática (`c1`) em prateleira paralela sob demanda. Isso é raro em qualquer currículo aberto.
2. **Escada didática uniforme nos 393 verbetes:** *História → Por dentro → Na prática → Onde se encaixa → Armadilhas clássicas → Exemplo guiado* oferece previsibilidade estrutural e aplica naturalmente o *Worked-Example Effect* (Sweller).
3. **Quiz com correção ativa em erro:** na revisão anterior, `QuizPlayer.svelte` passou a **pausar obrigatoriamente** no erro com explicação causal e filtro *Só erros* no fechamento.
4. **Calma visual e ausência de dark patterns:** zero anúncios, zero contagem regressiva punitiva, zero "vidas", zero paywall.

### As 8 falhas metodológicas estruturais que hoje quebram o fluxo do aluno
Se um aluno real começar hoje sem supervisão sua, ele bate de frente em **8 problemas sistêmicos** (todos provados no código e nos dados):

1. **Seis pilares pedagógicos já escritos nos dados estão 0% renderizados na UI:** `aiLab` (393/393), `explainPrompt`/auto-checagem (393/393), `predecessor` (393/393), `overview` no Modo Foco (393/393), `pickPrereqQuestions` (`review.ts`) e `MarginaliaPanel` existe em apenas 3/393 blocos (0,8%).
2. **Quiz 100% sem embaralhamento ao refazer:** `QuizPlayer.svelte` reapresenta as mesmas 10 questões na **mesma ordem** e com as **mesmas letras A/B/C/D** em toda tentativa. Refazer após um 9/10 treina memória espacial ("Q4 é C") em vez de recuperação conceitual — e o auto-avanço de 3,5 s some com a explicação quando o aluno acerta no chute.
3. **Portão de "marcar materiais vistos" + botão "Marcar todos" = atrito sem verificação real:** trava o quiz atrás de 3 a 8 links externos (no Bloco 1 exige até o livro inglês *Bottom Up CS* antes do Bloco 4 `ingles-tecnico`!), mas coloca um botão **"Marcar todos"** de 1 clique logo acima. Quem obedece trava 2 horas fora do site; quem clica "Marcar todos" sente que está burlando o sistema.
4. **Contradição da rampa pré-código (`JS antes de JS`):** há **62 laboratórios `rebuild` em JavaScript nas Partes 0–1** (o primeiro já no **Bloco 5** pedindo `Map<string, Map<string, number>>` em JS!) — e **215 de 315 rebuilds em JS (68,3%)** aparecem antes de JavaScript ser ensinado no Campo 22 (`c14`). Além disso, `RebuildHost` não salva conclusão, não dá XP, não tem dicas progressivas nem solução comentada após tentativas, e perde rascunhos ao fechar a aba (`sessionStorage`).
5. **Onboarding de 6 blocos seguidos de "meta-estudo" sem nenhuma vitória prática:** no Campo 0 (`aprender-a-aprender`) e Campo 1 (`contar-e-calcular`), os **primeiros 17 blocos** têm **0 playgrounds interativos e 0 SVGs próprios**; 6 dos 7 primeiros blocos são aulas sobre *como estudar / inglês / pesquisa / contrato de IA* antes de o aluno tocar em um único bit ou circuito.
6. **Modo Foco excessivamente fragmentado (mediana de 17 passos por bloco):** cada bloco vira 16 a 19 telas separadas (incluindo telas minúsculas de 3 linhas para `Para levar`, `IA hoje`, `Atores`, `Linha do tempo`), gerando ~6.680 cliques de "Próxima etapa" no atlas e repetindo os mesmos 5 termos entre `Conceitos-chave` (tela 9) e `Cartões` (tela 14) com 2 minutos de diferença e sem persistência.
7. **Muro intransponível para devs autodidatas (Perfil B):** sem nenhum mecanismo de **provar domínio**, um dev com 2 anos de JS/Python precisa cruzar **37 blocos** para abrir Hardware, **89** para C, **136** para Algoritmos, **185 blocos (1.850 questões e 851 links externos)** para abrir Sistemas Operacionais e **276** para Sistemas Distribuídos.
8. **Explosão matemática da fila de `/revisao` + ilusão de tempo:** a simulação exata de `review.ts` (1 bloco/dia, 1 lote de 3 revisões/dia, 85% de acerto) prova que a fila atrasada explode para **42 blocos no Dia 90**, **125 no Dia 180** e **292 blocos vencidos no Dia 365** — porque todo bloco é revisado para sempre sem crédito implícito pelos pré-requisitos (*FIRe*), sem memória de qual questão o aluno errou e com limite fixo de 3 questões por rodada. E `tempo.ts` promete `~98 h` contando só leitura + 30s/questão, ignorando 1.789 recursos externos e 323 `rebuild`s (~400–600 h reais).

---

## 2. Raio-X Empírico do Produto Real (Medido no Código e nos Dados)

### 2.1 Telemetria por Parte (32 campos, 393 blocos)

| Parte | Campos | Blocos | Leitura pura | Recursos travados | Rebuilds | Playgrounds | SVGs | Passos Foco/bloco |
| --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | ---: |
| **Parte 0** (Rampa pré-código + `c1`) | 5 | 54 | 7,9 h | 218 | **27** (todos JS) | 3 | 5 | 16,1–16,8 |
| **Parte 1** (Eletricidade → CPU) | 3 | 37 | 7,1 h | 180 | **35** (28 JS, 7 cpu-sim) | 5 | 13 | 16,8–17,0 |
| **Parte 2** (Assembly, C, Bancada, Git, Python) | 6 | 62 | 11,1 h | 298 | **61** (60 JS, 1 regex) | 3 | 6 | 16,9–17,9 |
| **Parte 3** (Algoritmos, Teoria, Compiladores) | 3 | 49 | 7,7 h | 218 | 38 (todos JS) | 10 | 16 | 16,9–17,9 |
| **Parte 4** (SO, Redes, Bancos, Segurança) | 4 | 61 | 11,6 h | 271 | 50 (todos JS) | 12 | 16 | 16,7–17,1 |
| **Parte 5** (Eng. Software, Web, Distribuídos, Cloud) | 4 | 58 | 8,7 h | 284 | 49 (todos JS) | 3 | 11 | 16,7–17,0 |
| **Parte 6** (Embarcados, IA, GPU, Gráficos, Mobile, Quântica, Fim) | 7 | 72 | 11,1 h | 320 | 63 (todos JS) | 5 | 9 | 16,2–17,2 |
| **Total** | **32** | **393** | **65,0 h** | **1.789** | **323** (`315` JS) | **41** | **76** | **mediana 17** |

Outras medições relevantes:
- **Tipos de questão (3.930 no total):** `multiple` 2.988 (**76,0%**), `ordering` 438 (11,1%), `match` 341 (8,7%), `editing` 163 (4,1%), `visual` **0 (0,0%)**.
- **Runtimes de `rebuild`:** `js` **315** (97,5%), `cpu-sim` 7 (2,2%), `regex` 1 (0,3%). Apesar de `RebuildHost.svelte` implementar código para `pyodide`, `c-wasm`, `sql` e `none`, **nenhum bloco usa `pyodide`, `c-wasm` ou `sql`**.
- **Rebuilds JS fora de hora:** **70** antes de C (Campo 10), **101** antes de Python (Campo 13) e **215 de 315 (68,3%)** antes de JavaScript/Web (Campo 22 `c14`).
- **Duplicação "Em 2026":** **45 blocos (11,5%)** já têm parágrafo "Em 2026..." na Etapa 4 *e* repetem outro bloco "Em 2026..." no `AiEraPanel`.
- **Slugs crus vazados na prosa PT:** **52 ocorrências** (ex.: `por-que-computar[17]` cita literalmente `historia-da-computacao`, `numeros-e-operacoes[18]` cita `pensamento-computacional`).

### 2.2 Inventário dos 6 Mecanismos Já Escritos nos Dados mas Mortos na UI

| Mecanismo | Onde existe nos dados/lib | Cobertura nos dados | Estado real na UI (`src/routes/`) |
| --- | --- | --- | --- |
| **`aiLab`** (objetivo, prompt com `{blocos}`, 3 armadilhas, `verifyCommand`) | `data/v3-meta.json` + `static/dados/t/*.json` | **393 / 393 (100%)** | **0% renderizado.** Nenhum componente lê `v3Full.aiLab`. |
| **`explainPrompt` + `recordSelfCheck`** (Auto-checagem 🪞 + `+5 XP`) | `data/curriculum.*.json`, `progress.ts:67`, `gamification.ts:177` | **393 / 393 (100%)** | **0% renderizado.** Nenhum componente exibe `explainPrompt` nem chama `recordSelfCheck`. |
| **`predecessor`** (`before`, `pain`, `invention`) | `data/v3-meta.json` + `i18n.ts:326–329` | **393 / 393 (100%)** | **0% renderizado.** |
| **`overview`** ("Mapa do bloco" em 4 pontos) | `data/articles.*.json` | **393 / 393 (100%)** | **0% renderizado no Modo Foco padrão** (`focusOfBlock` devolve `null` para blocos antes do 1º `heading`, e `ArticleBody` oculta `focusOf[i] !== focusStep`). Só aparece no modo contínuo. |
| **`pickPrereqQuestions`** (aquecimento de 1–3 questões de `requires`) | `src/lib/review.ts:119` | Pronto para os 393 blocos | **0% chamado** em qualquer rota. |
| **`MarginaliaPanel`** (notas de tradução direta + experimento) | `src/lib/marginalia.ts` | **3 / 393 (0,76%)** | Só existe em `da-tecla-ao-pixel`, `ordenacao-algoritmos` e `so-processos` — cria inconsistência estrutural no Modo Foco. |

---

## 3. Simulação Real das Jornadas dos Dois Perfis

### 3.1 Perfil A — Iniciante Absoluto (Primeira Semana: Bloco 1 → Bloco 9)
- **Minuto 0 (`/` → `/bloco/por-que-computar`):** a Home é limpa e instigante. Ao clicar no CTA, o aluno cai na tela `1/16 Abertura` de *Por que computar*. O `overview` desaparece porque o Modo Foco está ligado.
- **Minutos 2–12 (Telas `2/16` a `14/16`):** boa leitura nas Etapas 1–6 (com promessa explícita na Etapa 3: *"Repare que não há código aqui, e isso é proposital"*). Mas depois da Etapa 6 o aluno ainda precisa clicar em **7 telas seguidas de fechamento/extras** (`Linha do tempo`, `Conceitos-chave`, `Atores`, `Vídeo`, `Para levar`, `IA hoje`, `Cartões` repetindo os mesmos 5 conceitos de 2 minutos antes).
- **Minuto 15 (Tela `15/16 Fechamento`):** o quiz está **trancado**. Para liberar, o aluno precisa marcar 4 materiais externos — entre eles *Cibernética* (Wikipédia) e o livro inteiro em inglês *Bottom Up CS* (antes mesmo de fazer o Bloco 4 `ingles-tecnico`!). Bem no topo da lista está o botão **"Marcar todos"**. O aluno fica num dilema: sair do site por 2 horas no Bloco 1 ou clicar "Marcar todos" sentindo que trapaceou.
- **Minuto 20 (Tela `16/16 Quiz`):** faz as 10 questões e tira **9/10** (erra 1). A explicação do erro é excelente. Clica "Refazer": as mesmas 10 questões voltam na **mesma ordem e mesmas letras A/B/C/D**. Ele decora a letra da questão que errou e passa com 100% em 40 segundos.
- **Dias 2–4 (Blocos 2, 3, 4, 6, 7):** cinco blocos seguidos de *meta-instrução* ("como estudar", "estudar com IA", "inglês técnico", "contrato com IA", "pesquisa eficaz"), com **0 playgrounds interativos e 0 diagramas próprios**. O aluno ainda não viu um único bit, porta lógica ou conta de máquina.
- **Dia 3 (Bloco 5 — `como-uma-ia-funciona`):** **choque cognitivo abrupto.** Na tela `15/17 Coloque em prática`, a rampa "pré-código" entrega um editor pedindo para implementar em **JavaScript** `function treinar(texto)` retornando `Map<string, Map<string, number>>`, sem nunca ter ensinado o que é `function`, `Map`, laço ou sintaxe JS — e sem botão de dica nem solução comentada. No **Bloco 8 (`numeros-e-operacoes`)** e **Bloco 9 (`algoritmo-de-euclides`)**, mais JavaScript.

### 3.2 Perfil B — Dev Autodidata / Bootcamp (2 anos de JS/Python querendo base de CS)
- Chega ao site querendo entender **Eletricidade/Hardware**, **C**, **Sistemas Operacionais**, **Redes**, **Compiladores** ou **Distribuídos**.
- Entra em `/campos`: vê o mapa inteiro, adora a proposta — e descobre que **apenas o Campo 0 está aberto** (mais Matemática `c1`).
- Distância real atrás do cadeado (mesmo pulando `c1`):

| Objetivo do Dev | Blocos travados antes | Leitura pura | Recursos externos travados | Estimativa realista (leitura + recursos + quiz) |
| --- | ---: | ---: | ---: | ---: |
| Abrir **Hardware** (`F05 eletricidade-ao-chip`) | **37 blocos** | 5,3 h | 155 links | ~41 h |
| Abrir **C e Unix** (`F10 c-e-unix`) | **89 blocos** | 15,1 h | 406 links | ~108 h |
| Abrir **Algoritmos** (`F14 c3`) | **136 blocos** | 23,5 h | 633 links | ~168 h |
| Abrir **Compiladores** (`F16 c8`) | **168 blocos** | 28,4 h | 766 links | ~204 h |
| Abrir **Sistemas Operacionais** (`F17 c5`) | **185 blocos** | 31,1 h | 851 links | ~226 h |
| Abrir **Distribuídos** (`F23 c11`) | **276 blocos** | 47,4 h | 1.269 links | ~338 h |

- **Resultado previsível:** mesmo sendo o público com maior interesse por CS profunda, esse aluno **não vai** responder 1.850 questões sobre "como estudar", "inglês técnico", "Git básico" e "Python básico" antes de conseguir ler uma página de Sistemas Operacionais. Sem uma porta de **provar domínio**, o site perde metade do seu público natural na primeira visita.

---

## 4. Análise das 6 Frentes (Contrastada com Ciência da Aprendizagem)

### Frente 1 — Ritmo, Modo Foco e Carga Cognitiva (Sweller CLT)
- **Evidência atual:** o Modo Foco (padrão) fragmenta um bloco de ~10 min de leitura em **16–19 telas**. A Teoria da Carga Cognitiva distingue *carga intrínseca* (complexidade real do conceito) de *carga extrínseca* (atrito da interface). Telas de 3 linhas para `Para levar`, `Atores` e `IA hoje` criam *split-attention* e fadiga de navegação sem ganho cognitivo.
- **Perda de mapa mental:** o `overview` (que atua como *advance organizer* de Ausubel, reduzindo carga intrínseca antes da leitura) é descartado no Modo Foco!
- **Redundância imediata:** `Conceitos-chave` (glossário estático) e `Cartões de memória` (os mesmos 5 termos) aparecem separados por 2 minutos na mesma sessão. Pela ciência de *spacing*, testar os termos 2 minutos depois produz ilusão de competência; eles rendem muito mais quando substituem o glossário passivo (ou quando viram revisão 24–72 h depois).
- **Onboarding sem ganho rápido:** 6 blocos de meta-estudo antes do primeiro conceito de computação violam o princípio de *motivação intrínseca por competência precoce* (CS50 entrega binário na primeira hora; Nand2Tetris entrega a primeira porta lógica no Dia 1).

### Frente 2 — Prática, `RebuildHost` e a Contradição "JS na Rampa Pré-Código"
- **Evidência atual:** `62` rebuilds JS nas Partes 0–1 (antes de qualquer linguagem) e `215/315` rebuilds JS antes de JS ser ensinado (`c14`). Além disso, `RebuildHost` não tem persistência permanente de conclusão, não conta para progresso/XP, não tem *scaffolding* (dicas progressivas / worked example parcial) e não revela solução comentada após tentativas frustradas.
- **Ciência da aprendizagem (*Worked-Example Effect* & *Fading*, Sweller/Renkl):** jogar um iniciante direto num stub vazio `// TODO` em uma linguagem desconhecida gera *means-ends search* (tentativa e erro cega), estourando a memória de trabalho sem formar esquemas mentais. O caminho eficaz é **progressão gradual**:
  1. **Partes 0–1 (pré-código):** prática **sem exigir sintaxe de código** (playgrounds interativos / simuladores / traço guiado / previsão de saída), deixando o `rebuild` JS como **"Desafio opcional (para quem já sabe JS)"** recolhido ou substituído por laboratório interativo no futuro.
  2. **Partes 2–6 (pós-código):** manter `rebuild` como pilar central, adicionando **dicas em 2 níveis**, **persistência de conclusão em `localStorage`** e **guia de depuração / solução comentada após ≥ 2 execuções com falha** (além de adotar o runtime nativo `pyodide`/`sql` nos campos de Python e SQL quando viável, ou declarar explicitamente *"Micro-lab em JS — a sintaxe usada é só `if`/`for`/função"* com mini-cola de 10 linhas).

### Frente 3 — Quiz 100%, Portão de Recursos e Qualidade de Recuperação
- **Evidência atual (3 falhas simultâneas):**
  1. **Zero embaralhamento no retry (`QuizPlayer.svelte`):** refazer uma prova mantendo ordem das questões e letras A/B/C/D sabota o *Testing Effect* (Roediger & Karpicke) e transforma 100% em memorização espacial.
  2. **Punição integral em 9/10 vs. recuperação inteligente:** errar 1 questão e refazer todas as 10 imediatamente tem um dilema conhecido — se o aluno errou 1, obrigar a refazer as 9 que acertou *sem embaralhar* vira burocracia; mas se refizer **com ordem + opções embaralhadas** (ou numa rodada de consolidação focada + reteste espaçado), vira recuperação real.
  3. **Auto-avanço de 3,5 s em acerto:** rouba a explicação justamente quando o aluno *chutou* entre duas opções e acertou por sorte — exatamente o momento em que o feedback explicativo mais consolida memória (Butler et al., 2008).
  4. **Portão de "marcar todos vistos":** exigir 100% dos links externos (muitas vezes 40–120 min de YouTube + livros inteiros) *antes* de liberar o quiz + oferecer botão **"Marcar todos"** corrompe a honestidade do ritual. Um portão honesto exige apenas **o que o aluno realmente consegue fazer no próprio bloco** (estudar o verbete + tentar a prática/auto-checagem) e trata vídeos/leituras externos como **"Aprofundamento curado (recomendado, não bloqueante)"** — ou exige apenas **1 recurso escolhido pelo aluno** ("escolha ao menos 1 vídeo ou leitura para cruzar outra voz antes do quiz").

### Frente 4 — Cadeado Sequencial vs. "Provar Domínio" (Math Academy Placement)
- **Evidência atual:** o cadeado rígido sem saída afasta devs experientes (185 blocos antes de SO). Já liberar tudo sem prova ("modo livre") destrói a integridade do atlas e a confiança na ordem.
- **O melhor padrão moderno (Math Academy / Khan Mastery Challenge):** **Cadeado mantido + "Provar domínio" por Campo (ou por Bloco)!**
  - O site já tem a rota `/simulado/[campoId]` (`src/lib/exam.ts` montando 20 questões distribuídas pelos blocos do campo!).
  - Hoje `/simulado/[campoId]` está travado para campos fechados e "não mexe no progresso".
  - Se um campo fechado (ou o próximo campo da fila) oferecer uma **Prova de Domínio do Campo** (ex.: 20–25 questões sorteadas de todos os blocos do campo, **opções embaralhadas**, **nota exigida ≥ 95% ou 100%**, com cooldown ou re-sorteio diferente a cada tentativa se falhar):
    - Quem **realmente domina** aquele campo (ex.: dev que já domina Git, Python ou Web) **prova domínio em 10 minutos** e destrava o campo seguinte sem burocracia — com o campo marcado como **"Dominado por prova"** (distinto de "Estudado bloco a bloco", podendo voltar a ler qualquer bloco livremente!).
    - Quem **não domina** reprova na prova de 20 questões, vê *exatamente quais blocos errou* (feedback diagnóstico real!) e entra no campo sabendo por que precisa estudar ali!
    - **Resultado:** preserva 100% da filosofia de mastery learning, protege o iniciante absoluto, e resolve 100% da frustração do dev autodidata sem reintroduzir "modo livre"!

### Frente 5 — Retenção de Longo Prazo (`/revisao` + Flashcards + FIRe)
- **Simulação comprovada de `review.ts`:**
  - Dia 30: 6 vencidos → Dia 90: 45 vencidos → Dia 180: 128 vencidos → Dia 365: **295 vencidos** (com limite de 3/lote, a fila nunca zera!).
- **Por que o Math Academy resolve isso com FIRe (*Fractional Implicit Repetition*):**
  - O Know Your CS **JÁ TEM** um grafo completo `data/requires.json` (631 arestas)!
  - Quando o aluno conclui `c-ponteiros-memoria` (que requer `bits-bytes` e `inteiros-complemento2`), ele **acabou de praticar implicitamente** os pré-requisitos! Dar **crédito implícito (FIRe)** empurra o `due` dos ancestrais no grafo `requires` para frente, cortando em ~60–75% as revisões redundantes de blocos antigos já consolidados!
- **Três lacunas extras fáceis de corrigir sem backend:**
  1. **Memória de questões erradas (`missedQids`):** salvar quais `qid` o aluno errou antes de passar no quiz; quando o bloco voltar em `/revisao`, priorizar **exatamente as questões que ele já errou** em vez de sortear aleatoriamente 1 entre 10!
  2. **Intervalo inicial adaptativo + teto:** acertou 100% de 1ª → 1ª revisão em `5 dias`; precisou de 2+ tentativas → 1ª revisão em `2 dias`; teto máximo de intervalo (`120 dias`) ou graduação após 4 revisões seguidas sem erro.
  3. **Integrar cartões (`FlashcardDeck`) + `pickPrereqQuestions`:** persistir os termos marcados como `"Não sei"` nos flashcards (para voltar neles na revisão) e oferecer opcionalmente 1–2 questões de aquecimento dos pré-requisitos (`pickPrereqQuestions` já pronta em `review.ts`!) na abertura de blocos pesados.

### Frente 6 — Pilar "Potencializado pela IA", Auto-Checagem e Expectativa de Tempo
- **O achado mais surpreendente (Harvard PS2 Pal RCT, *Scientific Reports*, 2025):** IA dobra o ganho de aprendizado **somente** quando atua como **tutor socrático com guarda-corpos**, impedindo o aluno de pedir a resposta pronta e forçando recuperação ativa passo a passo.
- **No Know Your CS hoje:** o site promete na Home *"usando a IA para aprender mais fundo"* e já tem **393 `aiLab` completos** (com `goal`, `promptTemplate` preenchido com `{blocos}` que o aluno já estudou, `3 pitfalls` anti-alucinação e `verifyCommand`!) **e 393 `explainPrompt` completos** — **MAS NENHUM DOS DOIS APARECE NA TELA!** Só aparece um parágrafo passivo de 3 frases (`AiEraPanel`).
- **Oportunidade gigantesca sem backend:** ressuscitar `explainPrompt` + `aiLab` como um **único ritual compacto de "Auto-checagem + Tutor IA Socrático"** antes do quiz:
  1. Mostra o `explainPrompt` com uma caixa de texto opcional (salva localmente como caderno do bloco) para o aluno rascunhar a explicação com suas próprias palavras (efeito *Self-Explanation*, Chi 1994).
  2. Um botão **"Copiar prompt de Tutor Socrático (com meu rascunho)"** monta automaticamente o `aiLab.promptTemplate` + o rascunho do aluno + instrução explícita *"NÃO me dê a resposta pronta; aponte o primeiro erro de raciocínio e me faça 1 pergunta"* (padrão Harvard PS2 Pal!) + os 3 `pitfalls` para o aluno checar contra alucinação da IA.
  3. Mantém 100% estático, zero custo de API, e transforma "potencializado pela IA" de slogan em **mecanismo real**!
- **Transparência de tempo (`tempo.ts`):** separar claramente na UI o tempo de **"Leitura + quiz (~98 h)"** do esforço completo com aprofundamento e laboratórios (*"~10 min de leitura + 15–30 min de prática/aprofundamento por bloco"*), evitando frustração silenciosa.

---

## 4B. Auditoria Forense do Conteúdo em Si: Textos, Explicações, Referências e Recomendações

Além da mecânica de estudo, varremos integralmente os **393 verbetes PT/EN**, **3.930 explicações de quiz**, **871 leituras recomendadas**, **918 vídeos PT + 918 vídeos EN**, **393 embeds** e **538 indicações de livros**. O diagnóstico separa claramente o que já está em nível de referência do que ainda soa **genérico, repetitivo, raso ou mal curado**.

### 4B.1 Verbetes (textos e explicações) — profundidade real vs. vícios de molde
- **O que já é forte:** a densidade média é alta — **mediana de 1.880 palavras por bloco** (`min = 1.010`, `p90 = 2.396`, `max = 3.737`), zero blocos com Etapa 6 vazia e 580/580 trechos Python executáveis sem erro.
- **Onde ainda falha e soa "genérico / fórmula de IA":**
  1. **Blocos iniciais mais rasos do que o resto do atlas:** os 10 blocos mais curtos do atlas estão quase todos na **porta de entrada** (`comunidade-oss` 1.010p, `git-essencial` 1.028p, `numeros-codigos` 1.039p, `por-que-computar` 1.058p, `numeros-e-operacoes` 1.142p, `ingles-tecnico` 1.161p, `pensamento-computacional` 1.199p, `terminal-e-shell` 1.230p, `proposicoes-e-conectivos` 1.267p, `o-que-e-um-programa` 1.328p). Exemplo real: a Etapa 2 ("Por dentro") de `git-essencial` tem apenas **114 palavras** (dois parágrafos curtos sem abrir `.git/objects`, blobs, trees ou hashes de conteúdo) seguidas de um parágrafo artificial de links.
  2. **Parágrafos de "despejo de links" para passar no linter (Lei de Goodhart):** **11 blocos** trazem literalmente a frase `"Para consultar o mapa, leia: [Link 1], [Link 2], [Link 3]"` (`como-estudar`, `pensamento-computacional`, `comunidade-oss`, `numeros-e-operacoes`, `proposicoes-e-conectivos`, `o-que-e-computacao`, `o-que-e-um-programa`, `por-que-computar`, `terminal-e-shell`, `git-essencial`, `primeiro-repositorio`). Isso quebra o fluxo editorial e denuncia texto feito para satisfazer régua automática.
  3. **Cacoetes sintáticos repetidos em escala:**
     - `"A primeira (armadilha|confusão|regra|falha|ilusão)..."` aparece em **156 / 393 blocos (39,7%)**;
     - `"Uma camada abaixo..."` abre a Etapa 4 em **135 / 393 blocos (34,4%)**;
     - `"Quatro/Três confusões/erros/armadilhas..."` em **79 / 393 blocos (20,1%)**;
     - `"Este bloco encadeia/planta/conecta..."` em **57 / 393 blocos (14,5%)**, vazando **52 slugs crus** na prosa PT (`historia-da-computacao`, `transistor-moore`, `c-ponteiros-memoria`, `modelos-osi`, `pensamento-computacional`);
     - `"Guarde para a recuperação estes conceitos: ..."` fecha mecanicamente a Etapa 6 em **36 / 393 blocos (9,2%)**;
     - **45 blocos (11,5%)** duplicam um parágrafo `"Em 2026..."` dentro da Etapa 4 **e** outro no `AiEraPanel`.
  4. **Explicações de quiz (`3.930` PT + `3.930` EN):** mediana saudável (`141` caracteres PT, `142` EN; 0 boilerplate). Porém ainda há **16 explicações PT / 14 EN curtas (`< 65` chars)** e **65+ aberturas formulaicas** (`"A ordem é..."` × 65, `"Cada termo tem..."` × 10) que apenas listam o gabarito sem explicar o *mecanismo causal* nem por que o distrator mais tentador falha.

### 4B.2 Referências de leitura (`871` websites) — muito bom no núcleo, fraco na rampa
- **O que já é excelente:** a espinha central do atlas usa fontes primárias de altíssimo calibre — `ocw.mit.edu` (62), `man7.org` (43), `docs.python.org` (36), `developer.mozilla.org` (32), `datatracker.ietf.org` (21), OSTEP `pages.cs.wisc.edu` (19), `postgresql.org` (18), IME-USP (17), Computer History Museum (16), Beej's Guide (14), Crafting Interpreters (14), Nand2Tetris (12), Pro Git (12), Martin Fowler (12), Rust Book (11), RISC-V ISA Manual (10), CP-Algorithms (10). Wikipédia representa só **11,0% (96/871)** no PT e **12,3% (107/871)** no EN.
- **Defeitos reais de curadoria encontrados:**
  1. **18 blocos PT (e 16 EN) só recomendam Wikipédia (0 fontes primárias/curadas!)** — e **15 deles estão justamente na Parte 0** (`estudar-com-ia`, `o-que-e-computacao`, `numeros-e-operacoes`, `proposicoes-e-conectivos`, `unicode-e-texto`, `bits-de-imagem-e-som`, `compressao-intro`, `paridade-checksums`, `o-que-e-um-programa`, `fracoes-razoes-porcentagem`, `potencias-raizes-logaritmos`, `algebra-basica`, `funcoes-e-graficos`, `recorrencias-divide-conquer`, `da-tecla-ao-pixel`, além de `hipertexto-berners-lee`, `relogios-logicos` e `emaranhamento`). Exemplos flagrantes: `unicode-e-texto` só dá 2 Wikipédias em vez do ensaio clássico de Joel Spolsky / UTF-8 Everywhere; `relogios-logicos` só dá 2 Wikipédias em vez do paper original de Lamport (1978); `hipertexto-berners-lee` só dá 2 Wikipédias em vez da proposta original de 1989 do CERN!
  2. **Sobras de split fora do tema:** `compressao-intro` carrega `Pixel (Wikipédia)` e `RGB (Wikipédia)` (que pertencem a `bits-de-imagem-e-som`); `por-que-computar` (Bloco 1!) recomenda `Cibernética (Wikipédia)` e a home de `Bottom Up CS` (livro de sistemas Linux em inglês, antes de `ingles-tecnico`!).
  3. **3 links comerciais de livraria (`loja.sbm.org.br`)** listados como "Websites recomendados" em `somas-e-series`, `provas-e-contraexemplos` e `contagem-e-combinatoria` (páginas de compra, não leitura aberta).
  4. **44 URLs apontando apenas para homepage (`/`)** (`subversion.apache.org/`, `regular-expressions.info/`, `csapp.cs.cmu.edu/`, `bottomupcs.com/`, etc.) + descrições genéricas repetidas (`"seções synopsis, description e..."` × 8, `"estude a home do..."` × 4) em vez de deep-links para o capítulo/seção exato.

### 4B.3 Vídeos recomendados (`918` PT + `918` EN) e `393` embeds — defeitos cirúrgicos reais
- **O que já é forte:** excelente base universitária/autoral — PT lidera com UNIVESP (151), Bóson (38), Curso em Vídeo (22), Prof. Santiago (14), Ciência Todo Dia (11), Otávio Miranda (11), Full Cycle (11), WR Kits (9); EN lidera com Computerphile (56), MIT OCW (44), Neso Academy (39), freeCodeCamp (35), Ben Eater (23), CS50 (20), Jacob Sorber (16), 3Blue1Brown (9), Martin Kleppmann (7), StatQuest (7).
- **Defeitos reais de curadoria encontrados:**
  1. **Vídeos completamente fora do tema em `paralelismo-simd` (sobra de split com `benchmark-e-perfil`!):**
     - No **EN**, **todos os 4 vídeos** de `paralelismo-simd` são sobre **Flame Graphs (profiling)** em vez de vetorização SIMD!
     - No **PT**, `paralelismo-simd` tem **6 vídeos**, dos quais 4 são de teste de desempenho / profiling / `gprof` em vez de SIMD!
  2. **Sobra de split em `compressao-intro`:** carrega 2 vídeos de imagem/áudio (*O QUE É uma IMAGEM?* e *Áudio Digital Explicado*) que pertencem a `bits-de-imagem-e-som`.
  3. **3 embeds em português vazados dentro do site em INGLÊS (`articles.en.json`):** `cicd-deploy` (`SUBtNBWeiaE`), `consistencia-cap` (`syLXIvnUg0k`) e `git-em-equipe` (`lq3nawUnpEI`) exibem vídeos falados em português para leitores em EN!
  4. **Vazamentos de idioma em metadados de vídeo:**
     - **3 descrições em PT vazadas em `videos.en.json`:** `pentest-red-team`, `otimizacao-ml`, `system-design-entrevista`.
     - **14 campos `meta` com acentos/termos PT dentro de `videos.en.json`** (ex.: `linguagem do zero`, `projeto relacional`, `replicação`).
     - **`pt/numeros-e-operacoes`:** aula da **UNIVESP em português** descrita por engano como *"Recurso em inglês de referência sobre operações com frações"*!
     - **19 embeds no PT** usam o mesmo vídeo em inglês do EN sem equivalente BR ou aviso claro de idioma/legenda.
  5. **Vídeos maratona ("Full Course" de 3 h a 25 h) e vlogs/clickbait:**
     - **8 vídeos `"Full Course"` no EN**, incluindo **`Harvard CS50 – Full Computer Science University Course` (25 horas!)** dentro do **Bloco 1 (`por-que-computar`)** — incompatível com um bloco de 10 minutos!
     - No **PT**, alguns blocos caíram em vídeos de vlog casual/clickbait que destoam do rigor do atlas: `benchmark-e-perfil` (2 vídeos `#Cafezinho` + `Ajuda Linux - Dia 857`), `git-essencial` (`"Tudo sobre a TRETA que deu origem..."`), `entrevistas-tecnicas` (`"3 dicas para programadores conseguirem vaga"`).

### 4B.4 Livros recomendados (`538` indicações, `299` títulos únicos)
- **Veredito honesto:** **é a camada mais forte de curadoria do projeto!** **0 de 538 indicações** estão sem apontamento de capítulo, e o topo do catálogo é literalmente o cânone de CS (DDIA/Kleppmann, OSTEP, Pense em Python, CLRS, Kurose & Ross, Silberschatz, Patterson & Hennessy RISC-V, Pro Git, APUE, Goodfellow, Robert Love, Python Fluente, Making Embedded Systems, Kirk & Hwu GPU, Nand2Tetris).
- **Ajuste pontual apenas:** **9 entradas** têm apontamento de capítulo um pouco vago (*"Os capítulos sobre memória..."*, *"Os capítulos sobre metodologia..."*) em vez de números exatos de capítulo/seção, e algumas descrições repetem aberturas curtas (`"É o capítulo que..."` × 5).

---

## 5. Painel de Decisões Propostas (D1–D13) — Para Sua Aprovação

Nenhuma dessas decisões foi aplicada. Escolha o que aprovar (ou ajustar) para a **Etapa 2**:

### Bloco P0 — Corrigir antes do soft-deploy público (maior impacto metodológico)

#### **D1 — Embaralhamento real no `QuizPlayer` + controle de feedback**
- **Problema:** refazer o quiz mantém a mesma ordem de questões e as mesmas letras A/B/C/D (decoreba espacial); auto-avanço de 3,5 s esconde explicação em acertos no chute.
- **Opções:**
  - **A (Recomendada):** embaralhar **ordem das opções A–D** e **ordem das questões** a cada nova tentativa (mantendo seed determinística apenas na 1ª tentativa para paridade PT/EN se desejado), **desligar auto-avanço por padrão** (ou torná-lo opcional em `⚙`, já que `Enter` já avança em 1 tecla!), e manter a barra de 100%.
  - **B:** embaralhar opções/questões na retry + **reteste inteligente no erro leve** (errou 1–2 questões → faz uma rodada imediata das erradas + 2 aleatórias embaralhadas para provar entendimento sem punir com 10 repetidas).
  - **C:** manter fluxo atual (10 questões sempre) e só embaralhar opções A–D na retry.
- **Impacto:** pequeno (`QuizPlayer.svelte` + `quiz.ts` + testes).

#### **D2 — Resolver o portão de "materiais vistos" + botão "Marcar todos"**
- **Problema:** travar o quiz atrás de 4–8 links externos (incluindo livros inteiros em inglês no Bloco 1) enquanto oferece botão 1-clique "Marcar todos" gera atrito falso ou sensação de trapaça.
- **Opções:**
  - **A (Recomendada):** **desbloquear o quiz sem exigir links externos** (o verbete completo é autossuficiente para o quiz; conclusão = **quiz 100%**), mantendo vídeos e websites como **"Aprofundamento curado"** com checkboxes opcionais que continuam dando XP e acompanhando o que você já explorou (e trocar *Bottom Up CS* / *Cibernética* no Bloco 1 por leituras acessíveis em PT para iniciante).
  - **B:** exigir apenas **1 recurso externo à escolha do aluno** ("cruze ao menos 1 vídeo ou leitura além do verbete") e remover o botão "Marcar todos".
  - **C:** manter 100% dos recursos obrigatórios como hoje (sem alterar regra).
- **Impacto:** médio (`progress.ts`, `bloco/[id]/+page.svelte`, `faq.ts`, testes de `progress`/`unlock`).

#### **D3 — Tratar a contradição dos 62 `rebuild`s em JS nas Partes 0–1 (e 215 antes de `c14`)**
- **Problema:** iniciante absoluto cai em código JS (`Map`, funções, regex) no Bloco 5 e Bloco 8 apesar de a rampa prometer "pré-código".
- **Opções:**
  - **A (Recomendada):** nas **Partes 0–1**, apresentar o `rebuild` JS dentro de um painel recolhido claramente rotulado **"Laboratório opcional em código (para quem já conhece JS — não é exigido na rampa pré-código)"**, e nas **Partes 2–6** adicionar uma mini-cola recolhível de sintaxe JS (10 linhas) + **persistência de conclusão em `localStorage`** + **dica/solução guiada** em `RebuildHost.svelte`.
  - **B:** ocultar os 62 `rebuild`s das Partes 0–1 por padrão (só aparecem se o aluno ligar "Mostrar labs de código na rampa" em `⚙`), e planejar playgrounds visuais sem código para substituir os principais na Parte 0–1.
  - **C:** manter todos os 62 abertos como hoje e apenas melhorar o aviso de que é opcional.
- **Impacto:** pequeno/médio (`bloco/[id]/+page.svelte`, `RebuildHost.svelte`, novo store leve `rebuildProgress.ts`).

#### **D4 — Introduzir "Provar domínio" por Campo (resolver o Perfil B sem perder o cadeado)**
- **Problema:** devs experientes ficam presos atrás de 37 a 276 blocos de base que já dominam, causando abandono imediato.
- **Opções:**
  - **A (Recomendada):** manter o cadeado sequencial intacto, mas adicionar em cada campo travado (ou no próximo campo da fila) o botão **"Já domina este campo? Prove na avaliação"**: gera uma **Prova de Domínio** de **20 questões** (amostrando todos os blocos do campo, opções e ordem embaralhadas a cada tentativa). Passou com **95% ou 100%** (19/20 ou 20/20)? O campo abre como **"Dominado por prova"** (desbloqueando o próximo campo e deixando todos os blocos daquele campo abertos para consulta). Reprovou? Mostra exatamente quais blocos tiveram erro e recomenda estudar pela trilha normal (com re-sorteio diferente se tentar de novo).
  - **B:** permitir "Provar domínio" **bloco a bloco** (fazer o quiz de 10 questões 100% direto sem precisar percorrer os passos de leitura).
  - **C:** não criar prova de domínio; manter 100% linear mesmo para devs experientes.
- **Impacto:** médio (`unlock.ts`, `exam.ts`, `progress.ts`, `/campo/[id]`, `/campos`, `/simulado/[campoId]`, testes).

#### **D5 — Ressuscitar `explainPrompt` + `aiLab` (Auto-checagem + Tutor Socrático) e `overview` no Modo Foco**
- **Problema:** os 393 `aiLab` (prompt socrático + pitfalls + `verifyCommand`) e 393 `explainPrompt` já existem nos dados mas estão 0% visíveis; `overview` some no Modo Foco.
- **Opções:**
  - **A (Recomendada):**
    1. Exibir o `overview` ("O que você vai ver aqui") dentro da **Abertura** no Modo Foco.
    2. Criar um card enxuto **"Explique com suas palavras + Tutor IA"** antes do quiz, unindo `explainPrompt` (com caderno de rascunho salvo em `localStorage`) + botão de 1 clique **"Copiar prompt de Tutor Socrático"** montado a partir de `v3Full.aiLab` (com a regra *Harvard PS2 Pal* de nunca entregar resposta pronta + lista de 3 `pitfalls` para conferir alucinação).
    3. Evitar redundância em blocos que já têm "Em 2026" na Etapa 4 limpando a repetição ou consolidando no painel.
  - **B:** ativar apenas `explainPrompt` (sem caixa de texto) e um botão simples de copiar `aiLab.promptTemplate`.
  - **C:** manter `aiLab` e `explainPrompt` desligados e remover os dados mortos do payload (`static/dados/t/*.json`) para economizar banda.
- **Impacto:** médio (`bloco/[id]/+page.svelte`, `ArticleBody.svelte`, novo `AiTutorCard.svelte`).

#### **D6 — Desfragmentar o Modo Foco (de ~17 cliques para ~8–9 passos significativos)**
- **Problema:** 17 telas por bloco (com telas minúsculas de 3 linhas para `Para levar`, `Atores`, `IA hoje`, `Linha do tempo`) criam fadiga de clique e separam conceitos correlatos.
- **Opções:**
  - **A (Recomendada):** agrupar o Modo Foco em **8–9 passos com peso real**:
    1. `Abertura` (capa + promessa + `overview` de 4 pontos)
    2. `Etapa 1` (+ `Linha do tempo` e `Atores` recolhidos/integrados ao fim da história, onde fazem sentido!)
    3. `Etapa 2 — Por dentro`
    4. `Etapa 3 — Na prática` (+ `Vídeo para fixar` opcional)
    5. `Etapa 4 — Onde se encaixa` (+ `IA hoje` integrada como fecho de 2026!)
    6. `Etapa 5 — Armadilhas clássicas`
    7. `Etapa 6 — Exemplo guiado` (+ `Para levar`)
    8. `Prática & Auto-checagem` (Cartões de memória substituindo o glossário estático redundante + `Rebuild` + Auto-checagem/Tutor IA + Aprofundamento)
    9. `Quiz do bloco` (10 questões)
    *(De 17 telas fragmentadas → **9 passos coesos**, quase metade dos cliques, mantendo 100% do conteúdo!)*
  - **B:** juntar apenas os 5 extras de fim (`Linha do tempo`, `Conceitos`, `Atores`, `Vídeo`, `Para levar`, `IA hoje`) em 1 único passo `"Síntese e contexto"`, baixando de 17 para ~11 passos.
  - **C:** manter as 17 telas individuais como hoje (ou mudar o modo padrão para **Leitura contínua** e deixar o Modo Foco como opção).
- **Impacto:** médio (`src/lib/article.ts`, `ArticleBody.svelte`, `bloco/[id]/+page.svelte`, `article.test.ts`).

---

### Bloco P1 — Retenção de longo prazo e onboarding real (antes ou logo após o soft-deploy)

#### **D7 — Consertar a explosão de `/revisao` com FIRe (crédito implícito no grafo `requires`) + memória de erros**
- **Problema:** sem FIRe e sem teto, a fila bate 125–292 blocos atrasados em 6–12 meses; e `/revisao` não sabe quais questões o aluno errou antes.
- **Opções:**
  - **A (Recomendada):**
    1. **FIRe leve sobre `data/requires.json`:** concluir um bloco empurra automaticamente o `due` de seus pré-requisitos diretos (1 salto) em `+50%` do intervalo atual (evitando revisar `bits-bytes` no mesmo dia em que você acabou de passar em `c-ponteiros-memoria`).
    2. **Prioridade por erro real (`missedQids`):** gravar quais `qid` o aluno errou antes de fechar 100% e priorizar essas questões quando o bloco voltar em `/revisao`.
    3. **Intervalo inicial adaptativo + graduação:** passou de 1ª → 5 dias; errou antes → 2 dias; após 4 acertos espaçados seguidos (`≥ 60d`), marcar como "Consolidado" (só volta se falhar em simulado/pré-req).
    4. **Lote configurável** (3 / 5 / 10 questões) com opções embaralhadas.
  - **B:** apenas adicionar FIRe + teto de 90 dias, sem gravar `missedQids`.
  - **C:** manter `review.ts` atual.
- **Impacto:** médio (`review.ts`, `bloco/[id]/+page.svelte`, `/revisao/+page.svelte`, testes).

#### **D8 — Reequilibrar o Onboarding (Campo 0) para entregar uma vitória concreta de computação na 1ª hora**
- **Problema:** 6 dos 7 primeiros blocos são meta-estudo (0 playgrounds, 0 SVGs nos 17 primeiros blocos). Um iniciante passa dias lendo sobre "como estudar" antes de experimentar um conceito real de computação.
- **Opções:**
  - **A (Recomendada):** manter `por-que-computar` e `como-estudar` como abertura enxuta, **mover `ingles-tecnico`, `contrato-com-ia` e `pesquisa-eficaz` para uma prateleira paralela de "Caixa de Ferramentas" (aberta sob demanda, igual à Matemática `c1`)** ou encurtar Campo 0 para 3 blocos essenciais (`por-que-computar` → `como-estudar` → `estudar-com-ia`), colocando o aluno em **Contar e calcular / Lógica e bits** já no **Dia 1–2**, e adicionar **2 playgrounds visuais leves** nos primeiros blocos (ex.: simulador de cartão perfurado de Hollerith/Jacquard no Bloco 1 e estimador/ábaco binário no Campo 1).
  - **B:** manter os 7 blocos do Campo 0 na fila linear, mas adicionar 2 playgrounds interativos leves nos blocos iniciais e corrigir os links de Bloco 1 (tirar *Bottom Up CS* em inglês do Bloco 1).
  - **C:** manter Campo 0 exatamente como está hoje.
- **Impacto:** A exige atualização de `fields.ts`/`unlock.ts`/`requires.json` + 2 playgrounds; B é puramente aditivo e cirúrgico.

#### **D9 — Transparência honesta de tempo (`tempo.ts`) e progresso de `rebuild`**
- **Problema:** a UI mostra `~98 h restantes` contando apenas leitura + 30s/questão, escondendo o peso real de prática/aprofundamento; e resolver os 323 `rebuild`s não deixa rastro nem em `/progresso`.
- **Opções:**
  - **A (Recomendada):** rotular explicitamente o número de `tempo.ts` como **"leitura + quiz"** (ex.: `≈ 98 h de leitura e quiz`) + mostrar na página do bloco os dois tempos (`≈ 10 min leitura · +15 min prática opcional`), e salvar em `localStorage` quais `rebuild`s foram concluídos (com contador discreto em `/progresso` e badge no card do `RebuildHost`).
  - **B:** só corrigir o rótulo de tempo sem rastrear `rebuild`.
- **Impacto:** pequeno (`tempo.ts`, `RebuildHost.svelte`, `progressView.ts`, `/progresso`).

#### **D10 — Limpeza de inconsistências estruturais pegas na auditoria**
- **Itens objetivos (baixo custo, zero polêmica):**
  - Substituir os **52 slugs crus** na prosa PT (ex.: `historia-da-computacao` → título legível / link correto, corrigindo `por-que-computar[17]` que aponta para o bloco errado como próximo!).
  - Decidir o destino de `MarginaliaPanel` (hoje só em 3/393 blocos): **remover dos 3 blocos** para uniformidade editorial *ou* transformar em **Caderno de Notas Pessoais do Aluno** disponível nos 393 blocos (salvo em `localStorage` e incluído no backup JSON!).

---

### Bloco P2 — Curadoria de Conteúdo, Textos, Explicações e Recomendações (Anti-Genérico)

#### **D11 — Elevação editorial dos textos e explicações (anti-molde e profundidade na rampa)**
- **Problema:** os 10 blocos mais curtos estão justamente na entrada (`git-essencial` com Etapa 2 de 114 palavras!), 11 blocos têm despejo artificial `"Para consultar o mapa, leia: ..."`, 36 fecham com `"Guarde para a recuperação..."`, 45 duplicam `"Em 2026"` e há cacoetes repetidos em 34–40% do atlas (`"A primeira armadilha..."`, `"Uma camada abaixo..."`), além de ~80 explicações de quiz curtas ou formulaicas (`"A ordem é..."`).
- **Opções:**
  - **A (Recomendada — Cirúrgica e de alto impacto primeiro):**
    1. **Reescrever e aprofundar os 10 blocos mais rasos** (especialmente a porta de entrada: `por-que-computar`, `numeros-e-operacoes`, `git-essencial`, `terminal-e-shell`, `o-que-e-um-programa`, `proposicoes-e-conectivos`, `pensamento-computacional`, `comunidade-oss`, `numeros-codigos`, `ingles-tecnico`) com mecanismos concretos (ex.: objetos `.git` em `git-essencial`).
    2. **Zerar todos os 11 despejos `"Para consultar o mapa, leia: ..."`** (integrando os links organicamente na narrativa), os **36 fechos robóticos `"Guarde para a recuperação..."`** e as **45 duplicações `"Em 2026"`** entre Etapa 4 e `AiEraPanel`.
    3. **Densificar as explicações curtas/formulaicas de quiz** (`< 75 chars` + `"A ordem é..."` sem causa) em PT e EN.
    4. *(Opcional em rodada seguinte)* Varredura estilística para variar os cacoetes `"Uma camada abaixo"` / `"A primeira..."` nos demais campos.
  - **B (Integral agora):** fazer toda a Opção A **mais** uma reescrita estilística com swarm de subagentes nos 393 blocos para eliminar cacoetes de molde no atlas inteiro antes do soft-deploy.
  - **C:** corrigir apenas os 11 despejos de links e os 52 slugs crus.
- **Impacto:** A é focado (~60–90 blocos) e eleva radicalmente a primeira impressão; B é uma nova campanha multi-shard (várias horas).

#### **D12 — Curadoria rigorosa das 871 leituras recomendadas (zero Wikipédia-only, zero livraria, zero homepage genérica)**
- **Problema:** 18 blocos PT (15 deles na Parte 0!) e 16 EN só recomendam Wikipédia; 3 blocos linkam páginas comerciais da loja SBM; 44 apontam para homepages genéricas (`/`), `por-que-computar` exige *Bottom Up CS* em inglês no Dia 1 e `compressao-intro` mistura `Pixel`/`RGB`.
- **Opções:**
  - **A (Recomendada):**
    1. **Trocar os 18 blocos PT e 16 EN 100%-Wikipédia** para que **100% dos 393 blocos** tenham pelo menos 1 fonte primária/curada fora da Wikipédia (papers clássicos como Lamport 1978 e Berners-Lee 1989, ensaios canônicos como Joel Spolsky sobre Unicode, apostilas OBMEP/IME-USP/MIT OCW, visualizadores interativos — todas verificadas HTTP 200 ao vivo!).
    2. **Remover os 3 links comerciais (`loja.sbm.org.br`)**, limpar as sobras de split (`Pixel`/`RGB` em `compressao-intro`, `Cibernética`/`Bottom Up CS` em `por-que-computar`) e trocar as principais **44 homepages genéricas** por deep-links para capítulos/seções exatos.
    3. **Reescrever descrições genéricas** (`"estude a home do..."`, `"seções synopsis..."`) deixando claro *o que* extrair daquela leitura.
    4. **Adicionar trava no CI (`lint_content_quality.py`):** proibir bloco com 100% Wikipédia nas leituras e proibir domínios de loja comercial.
  - **B:** corrigir apenas os 18 blocos 100%-Wikipédia, as 3 lojas SBM e as sobras de split (`por-que-computar`, `compressao-intro`), deixando as 44 homepages para depois.
- **Impacto:** médio (pesquisa e verificação HTTP 200 ao vivo + edição de `data/curriculum.{pt,en}.json` e trava de CI).

#### **D13 — Curadoria cirúrgica dos 1.836 vídeos, 393 embeds e 538 livros**
- **Problema:** `paralelismo-simd` está contaminado por vídeos de Flame Graphs / `gprof` (4/4 no EN e 4/6 no PT!), `compressao-intro` tem 2 vídeos de imagem/áudio de outro bloco, 3 embeds em português vazaram no EN (`cicd-deploy`, `consistencia-cap`, `git-em-equipe`), 3 descrições PT + 14 `meta` PT vazaram em `videos.en.json`, `pt/numeros-e-operacoes` chama aula da UNIVESP de "em inglês", 8 blocos EN trazem maratonas `"Full Course"` de 3h–25h (CS50 inteiro no Bloco 1!) e há vlogs/clickbait pontuais no PT (`#Cafezinho`, `"TRETA"`, `"3 dicas para vaga"`).
- **Opções:**
  - **A (Recomendada):**
    1. **Correção imediata de todos os erros factuais/de idioma:** substituir os vídeos de Flame Graphs/`gprof` em `paralelismo-simd` (PT+EN) por aulas reais de SIMD; limpar os 2 vídeos de imagem/áudio em `compressao-intro`; trocar os 3 embeds PT vazados no EN por palestras em inglês verificadas via oEmbed; limpar os 3 `desc` PT, 14 `meta` PT no EN e o rótulo errado da UNIVESP em `numeros-e-operacoes`.
    2. **Substituir os 8 vídeos maratona `"Full Course"` (EN)** e os **vlogs/clickbait pontuais (PT)** (`benchmark-e-perfil`, `git-essencial`, `entrevistas-tecnicas`) por palestras/aulas cirúrgicas de 10–30 min verificadas via oEmbed.
    3. **Revisar os 19 embeds PT em inglês:** trocar por equivalentes PT-BR de alto nível onde houver (UNIVESP, Akita, Bóson, etc.) ou marcar claramente `[em inglês · legendas PT]` quando o clássico original (MIT 6.824, Ben Eater, Computerphile) for a melhor opção.
    4. **Refinar os 9 apontamentos vagos de capítulo nos livros** para capítulo/seção exatos e adicionar trava no CI contra vazamento PT em `videos.en.json` (`desc` e `meta`).
  - **B:** fazer apenas os itens 1 e 4 (erros objetivos e vazamentos) e manter os vídeos maratona/vlogs por agora.
- **Impacto:** médio (verificação 100% ao vivo via YouTube oEmbed + edição de `data/videos.{pt,en}.json`, `data/articles.{pt,en}.json` e trava de CI).

---

## 6. Resumo de Prioridade Sugerida para a Etapa 2

Para entrar no seu teste real como aluno (e no soft-deploy silencioso no Cloudflare Pages) com **metodologia afiada E conteúdo/curadoria sem nada genérico**:

1. **Combo Metodologia (P0 — muda a experiência real de estudo):**
   - **D1-A** (embaralhar quiz no retry + desligar auto-avanço por padrão)
   - **D2-A** (quiz liberado sem exigir links externos; aprofundamento curado opcional)
   - **D3-A** (rebuilds JS recolhidos como opcionais nas Partes 0–1 + persistência/dicas no `RebuildHost`)
   - **D4-A** (**Provar domínio** por campo com prova de 20 questões ≥ 95–100% para devs experientes)
   - **D5-A** (ressuscitar `overview` no foco + `explainPrompt` + botão de **Tutor IA Socrático** com os 393 `aiLab`)
   - **D6-A** (desfragmentar o Modo Foco de 17 → ~9 passos coesos)
2. **Combo Retenção & Fluxo (P1):**
   - **D7-A** (FIRe no grafo `requires` + memória de `missedQids` em `/revisao`)
   - **D8-B** (ou **D8-A** se quiser encurtar o Campo 0 para entregar computação real já no Dia 1)
   - **D9-A** + **D10** (rótulo honesto de tempo, progresso de `rebuild`, 52 slugs crus e Margem Viva virando notas pessoais nos 393 blocos)
3. **Combo Curadoria & Textos Anti-Genérico (P2 — antes da divulgação pública, ou já junto na Etapa 2):**
   - **D11-A** (aprofundar os 10 blocos mais rasos da entrada, zerar os 11 despejos de links, 36 fechos robóticos, 45 duplicações "Em 2026" e explicações curtas de quiz)
   - **D12-A** (zerar os 18 blocos PT / 16 EN 100%-Wikipédia, remover 3 lojas SBM, trocar homepages genéricas por deep-links curados e travar no CI)
   - **D13-A** (corrigir `paralelismo-simd`, `compressao-intro`, 3 embeds PT no EN, vazamentos de `desc`/`meta`, substituir os 8 `"Full Course"` maratona e vlogs/clickbait, e precisar os 9 capítulos vagos de livros).

Com suas decisões sobre **D1–D13**, executamos exatamente o pacote que você aprovar na **Etapa 2** e já subimos o soft-deploy silencioso no **Cloudflare Pages** para você validar tudo como aluno real.
