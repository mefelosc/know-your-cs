# Pesquisa — inspirações e benchmarks para o know-your-cs (2026-12-29)

> Relatório da Etapa 3 da automação de 2026-12-29. **Nada aqui foi implementado**:
> é insumo para decisão do dono. Pesquisa feita com **Agent Reach 1.6.3**
> (canais `web`, `github`, `youtube`, `v2ex`, `bilibili` + `reddit` adicionado)
> e ferramentas de busca/leitura web. O Reddit recusou requisições diretas do
> Agent Reach (HTTP 403 "blocked by network security", inclusive via Jina/Exa),
> então as opiniões do Reddit foram coletadas via busca web (trechos de threads
> públicas), sem leitura integral das páginas. Números de popularidade foram
> checados em 2026-12-29.

## 1. Panorama comparativo

| Projeto | Proposta | Escala / evidência | Forças principais | Limites / críticas | O que o KYC já tem |
|---|---|---|---|---|---|
| **free.uni** (`freeuni.tech`) | "4 anos de universidade por US$ 0": cursos, livros e bibliotecas de 12 universidades em ordem, por assunto | 12 universidades, 7 assuntos, 113 cursos + 134 séries extras + 28 bibliotecas (275 links), 46 livros; títulos de 8 universidades; preços oficiais 2026–27 | Narrativa de preço forte; plano de 4 anos gerado por assunto; exporta página HTML; prompt pronto para "seu professor de IA" com 7 regras pedagógicas; progresso local; estante 3D | **Portão de entrada**: exige colar link de um post do X e seguir `@noisyb0y1` (`FOLLOW` em `data.js`); "AI Camp" trava links com blur; só inglês; 12 universidades de elite; plano raso (4 matérias/ano); sem conteúdo próprio | Nada dessa narrativa de custo/plano de 4 anos; já temos um prompt de tutor por bloco (AiTutorCard/AiLab) |
| **free-shelf** (`xjli1972.github.io/free-shelf/`) | "A estante grátis para engenheiros de IA": 151 cursos, livros e guias, ordenados | 151 itens em 7 seções (Foundations, Training, Inference, Agents, Evals, AI coding, Getting hired), checados em dez/2026, 13 "slips" numerados = caminho curto | Curadoria honesta: tempo estimado, nº de aulas/capítulos, pré-requisito explícito, o que é grátis vs pago, data de checagem, avisos de desatualização; filtros (lido/não lido, ordem de leitura, mais curto, mais novo, tipo); progresso local; busca `/` e teclado; sem cookies (GoatCounter cookieless) | Um só tema (IA); visual 3D pode ser pesado; links externos (sem conteúdo próprio); manutenção contínua necessária | Já temos descrições curadas, `seen` por recurso, tempo por bloco (`tempos.json`) e auditoria de mídia; faltam metadados de "acesso/certificado/data de checagem" e uma visão "minha estante" global |
| **Faculdev** (`facul.dev`) | "Interactive learning roadmaps for CS": site irmão mais próximo do nosso | 192 cursos grátis filtráveis, 4 currículos universitários (MIT/Stanford/Berkeley/CMU), 25 provas universitárias adaptadas, 125 artigos clássicos, 52 posts de engenharia, 57 talks, 24 temas de estudo (flashcards + 10q), concepto do dia, teste de 10 perguntas, jobs, PT/EN | **Fontes muito fortes**: provas reais comentadas; biblioteca de papers/posts/talks com "por que importa"; filtros ricos (área, nível, formato, certificado, acesso); explica acesso ("sem cadastro", "conta grátis", "certificado pago"); "onde começar?" + conceito do dia; PT/EN; progresso local; estatísticas anônimas sem cookies | Modelo de negócio com patrocinadores e links de afiliado Amazon nos livros; conteúdo majoritariamente catálogo/curadoria externa, não verbetes próprios; conta não obrigatória mas há login/patrocínio; largura de catálogo pode diluir foco | Já temos currículo profundo próprio, quizzes 3 partes 100%, FIRe, 327 rebuilds, 51 simuladores, 82 SVGs, 32 projetos guiados, diagnóstico, trilhas por objetivo e certificados; não temos provas reais, biblioteca separada de papers/talks, catálogo filtrável nem conceito do dia |
| **Teach Yourself CS** (`teachyourselfcs.com`) | 9 disciplinas essenciais, com "por quê", 1 melhor livro + 1 melhor aula, ~100–200 h cada | 9 temas; atualização extensa em maio/2020; threads no HN com 1.308 e 1.169 pontos | Foco e clareza: responde "o quê, por quê, qual livro, qual vídeo"; orçamento de tempo por disciplina; "se for demais, foque em 2 livros"; FAQ honesto sobre SICP/Dragon Book/sequência | Desatualizado para 2026; só 9 temas, foco em sistemas clássicos; assume programador competente (não é para iniciante); sem prática interativa ou acompanhamento | Já somos mais amplos (32 campos, 393 blocos, PT/EN) e modernos (IA/GPU/quântico); falta o "par essencial" por campo (1 livro + 1 aula + horas) e um "mínimo viável" explícito |
| **OSSU** (`github.com/ossu/computer-science`) | Currículo completo de graduação em CS com cursos abertos | 214.115 stars, 26.603 forks, atualizado dez/2026; divisão Intro CS → Core CS → Advanced CS + projeto final | Estrutura de grau reconhecível; critérios explícitos de escolha de curso (aberto, recorrente, qualidade, CS2013); comunidade mundial; extras/readings | "Sprawling"/muito amplo e longo; risco de cursos externos mudarem/saírem; pouca mediação didática entre links; desistência alta | Nossa ordem bottom-up, 393 blocos e curadoria fixa resolvem parte disso; poderíamos expor melhor "núcleo essencial vs avançado/eletivas" e um plano exportável |
| **roadmap.sh** | Roadmaps visuais interativos + guias para carreiras em tech | 374.759 stars; site diz 3,2 M usuários registrados, 53 mil no Discord, ~90 mil novos/mês, 375 mil stars; AI Tutor; cookies/consentimento | Descoberta visual imediata; milhares de nós clicáveis com notas e links; comunidade gigante; tutoria por IA; progresso | É guia/checklist, não curso: "pick and choose", raso em fundamentos (matemática, física, teoria); poluição de cookies/ads; rápido de percorrer, fácil de esquecer | Nossa `/campos` já é uma trilha sequencial conectada (decisão do dono em 2026-12-13); um mapa visual exportável/compartilhável poderia complementar sem substituir |
| **freeCodeCamp** | Currículo prático de programação/web com certificações | 460.699 stars, 46.903 forks; currículos de Python, DSA, HTML/CSS/JS, bancos, back-end, etc.; fórum, notícias, rádio, podcast | Prática em massa (editores e testes no navegador); projetos reais; certificações gratuitas; comunidade/idiomas; hábito | Muito focado em desenvolvimento web/software e menos em CS teórico; login para salvar progresso; marca de conteúdo de terceiros | Já temos rebuilds/playgrounds (JS, Python/Pyodide, SQL, CPU, regex), projetos guiados e certificados; poderíamos dar mais peso a "problem sets" avaliados no fim de campo |
| **CS50** (`cs50.harvard.edu/x/`) | Curso introdutório de Harvard, gratuito e celebrável | Curso mais popular de Harvard; 2/3 dos alunos nunca programaram; C → Python → SQL → web → projeto final; certificado CS50 gratuito (70%) | Produção e narrativa didática de alto nível; aprendizado por problemas interessantes; comunidade e cultura; projeto final aberto | É um curso único (introdução), não um currículo de 32 campos; parte do valor está na comunidade/eventos e na marca Harvard | Nossa série documental v4 (64 vídeos PT+EN) e os verbetes já buscam produção narrativa; faltam "problem sets" mais exigentes por campo e, talvez, hábitos de comunidade |

## 2. Deep dive por projeto

### 2.1 free.uni — `freeuni.tech`
- **Como funciona:** landing única em inglês com 12 universidades (MIT, Stanford, Oxford, Harvard, Cambridge, ETH, Imperial, Berkeley + Yale, Princeton, CMU, Caltech); 7 assuntos (CS, IA, Matemática, Física, Negócios, Biologia/mente, História/ideias); catálogo com 113 cursos principais + 134 séries extras + 28 bibliotecas/livros (275 links), com tipos Vídeo/Curso/Livro, ano 1–4, assunto e universidade. Progresso em `localStorage` (`freeuni2`).
- **Diferenciais criativos:** abertura com o preço "rasgado" (`$270,924 → $0`), comparação de mensalidade anual por universidade (dados 2026–27), accordion com o plano de 4 anos por universidade, botão **"Build my 4 years"** que monta 4 matérias por ano para o assunto escolhido misturando universidades, **"Save as one page"** (HTML offline com checklist) e **"Copy for my AI teacher"** (prompt de 7 regras: perguntar nível/horas/objetivo; plano de 2 semanas; 5 perguntas após cada aula; explicar com exemplo; tarefa semanal; exame 8/10; nunca inventar conteúdo).
- **Problemas observados:** o código da página (`data.js`/`ai.js`) mostra um portão que exige colar o link de um post do X e seguir `@noisyb0y1` para liberar o plano e o "AI Camp"; abaixo da primeira dobra os cards ficam desfocados/embaralhados até o portão abrir. É um dark pattern de aquisição que sacrifica acesso, SEO, confiança e privacidade — **não copiar**. Além disso, é só inglês, oferta um plano raso (4 disciplinas/ano) e não tem conteúdo didático próprio.
- **O que aproveitar:** exportar o plano atual (HTML/Markdown) e um **prompt de tutor para a jornada inteira** com regras anti-alucinação; enquadrar o tempo/custo de forma memorável (sem sensacionalismo); curadoria por "ano sugerido" ou bloco de tempo.

### 2.2 free-shelf — `xjli1972.github.io/free-shelf/`
- **Como funciona:** estante visual e lista de 151 recursos gratuitos de engenharia de IA, em 7 seções (Foundations, Training, Inference, Agents, Evals, AI coding, Getting hired), checados em dezembro/2026. Treze itens numerados formam o "short path". Marcação de lido em `localStorage`, filtros (lido/não lido, ordem de leitura, mais curto, mais novo, tipo), atalhos `/` e setas, GoatCounter sem cookies.
- **Diferenciais de curadoria:** cada card traz autor/ano, **tempo estimado**, quantidade de aulas/capítulos, **pré-requisito explícito** ("Before it: ..."), aviso honesto de gratuidade ("Free: ...; the book/video course are sold") e até ressalvas ("released in 2022/2023, newer models missing"; "also promotes the author's paid course"). Isso reduz frustração e aumenta confiança.
- **Limitações:** um só assunto (IA), 3D pesado, links externos, precisa de manutenção (151 checados à mão).
- **O que aproveitar:** metadados de **acesso** (grátis / exige conta / certificado pago) + **data de checagem** + **tempo/pré-requisito** por recurso; filtros de "minha estante" (vistos/não vistos, mais curtos, tipo) usando o `seen` que já temos; um "caminho curto" numerado por campo/objetivo (nossas trilhas por objetivo já são o embrião).

### 2.3 Faculdev — `facul.dev`
- **Como funciona:** site PT/EN com pegada de faculdade aberta. Tem introdução de CS em 17 módulos com grafo de pré-requisitos, 4 currículos oficiais (MIT, Stanford, Berkeley, CMU) com semestres e escolhas, **192 cursos gratuitos** com filtros (área, nível, acadêmico/não acadêmico, formato vídeo/texto/exercícios/projetos, certificado grátis/pago/nenhum) e nota de acesso; **25 provas universitárias reais adaptadas para múltipla escolha com correção e explicação**; 125 artigos clássicos, 52 posts de engenharia e 57 talks com resumo + "Why it matters"; catálogo de livros recomendados (links Amazon afiliados); 24 temas com flashcards + quiz de 10q; "Concept of the day" (3 tentativas com dicas); teste "Where do I start?" de 10 perguntas; vagas de emprego por região; progresso anônimo local; patrocinadores.
- **Forças:** amplitude de catálogo com metadados ricos e **provas reais comentadas** (raro em currículos abertos); bibliotecas temáticas separadas (papers/posts/talks) que funcionam como descoberta; PT/EN; UX de filtros e busca (Cmd+K).
- **Limites:** muito é catálogo de terceiros, não texto autoral próprio; monetização por patrocínio/afiliados; a camada de "faculdade" pode passar sensação de conteúdo raso se comparada a um verbete; alguns links externos sujeitos a apodrecer.
- **O que aproveitar (alto valor):**
  1. **Banco de provas reais adaptadas** (piloto em 2–3 campos com exames abertos MIT/Berkeley/CMU, com fonte e explicação);
  2. **Biblioteca "Clássicos"** de papers/posts/talks com resumo e "por que importa", construída a partir das leituras que já citamos + curadoria nova;
  3. **Filtros e rótulos de acesso** nos recursos;
  4. **Conceito do dia** (pode usar o acervo de flashcards/keyTerms sem virar gamificação pesada);
  5. Deixar o **diagnóstico** mais visível como "onde começar?" (já temos `/diagnostico`).

### 2.4 Teach Yourself CS
- **Forças:** é o melhor exemplo de **curadoria opinativa e enxuta**: para cada uma das 9 áreas, "por que estudar", 1 livro e 1 curso em vídeo, ~100–200 h por tópico, e um FAQ que enfrenta objeções (SICP, Dragon Book, ordem flexível, "e IA/gráficos?"). Alerta que não é para iniciantes absolutos e que o público é engenheiro autodidata.
- **Críticas/fraquezas:** atualização extensa só em maio/2020; foco em sistemas clássicos, sem IA moderna, segurança, web, cloud, mobile, etc.; sem prática interativa, comunidade ou medição de domínio.
- **O que aproveitar:** em cada `/campo/[id]`, um bloco "**par essencial**" (1 livro + 1 aula/curso + horas estimadas) e um "**se você só tem 1 mês**" (2–3 recursos). Também um FAQ de escolhas (“por que este livro?”, “por que esta ordem?”) para reduzir ansiedade. Manter a promessa de atualização periódica.

### 2.5 OSSU
- **Forças:** 214 mil stars; estrutura de graduação (`Intro CS → Core CS → Advanced CS → Final project`, com subáreas programming/math/systems/theory/security/applications/ethics); critérios públicos para aceitar cursos (aberto, recorrente, boa qualidade, aderente a CS2013); comunidade (Discord) e cultura de progresso. Atualizado em dez/2026.
- **Críticas da comunidade:** "pretty sprawling" (amplo demais), sensação de "lista de links" sem mediação, dificuldade de manter ritmo; cursos externos mudam de plataforma/ficam pagos.
- **O que aproveitar:** explicitar **núcleo vs avançado** e **critérios de curadoria** na UI/FAQ; exportar um **plano de estudos** consumível; considerar, no futuro, alguma forma leve de comunidade/commitment (mas hoje o projeto é sem backend/conta).

### 2.6 roadmap.sh
- **Forças:** descoberta visual incomparável (grafos de tópicos com notas e links), 375 mil stars/3,2 M usuários registrados, forte presença social/Discord, AI Tutor integrado e guias. Ótimo para "ver o mapa inteiro" e compartilhar.
- **Críticas:** é um guia para escolher, não um curso; conteúdo raso e, no roadmap de CS, faltam matemática/física/teoria; cookies/consentimento e modelo com anúncios; usuários dizem que roadmap.sh "não é tutorial nem curso estruturado".
- **O que aproveitar:** um **mapa visual exportável/compartilhável** (SVG/PNG) da Jornada ou de um campo, e links diretos por nó; **não** substituir nossa trilha editorial por um grafo denso — a decisão do dono em 2026-12-13 já privilegiou clareza. Talvez um modo "mapa" opcional em `/dev` ou botão "compartilhar meu progresso".

### 2.7 freeCodeCamp
- **Forças:** prática intensiva no navegador, currículos certificáveis, projetos reais, comunidade gigantesca (fórum, notícias, rádio, podcast), 460 mil stars. Ideal para "aprender fazendo".
- **Limites:** ênfase em web/software e menos em fundamentos de CS; login para sincronizar; certificados não equivalem a formação profunda.
- **O que aproveitar:** reforçar **problem sets práticos** por campo (desafios com testes executáveis, além dos rebuilds de bloco) e talvez um "projeto final de campo" com critérios verificáveis (já temos `guided-projects` com testes — podemos dar mais destaque e autoavaliação). Evitar a tentação de "gamificar por horas".

### 2.8 CS50
- **Forças:** excelência narrativa e de produção; problemas instigantes; progressão C → Python → SQL → web → projeto final; comunidade/cultura; certificado gratuito com 70%; tradução de abertura em PT.
- **Limites:** é uma introdução, não substitui os 32 campos; parte do brilho depende da marca/eventos.
- **O que aproveitar:** a filosofia de **problem set + projeto final**, já ecoada nos nossos rebuilds/projetos guiados; a série v4 de vídeos já segue o padrão documental. Podemos melhorar os enunciados de prática para "problemas de verdade" com contexto do mundo real e critérios de autoavaliação.

## 3. Vozes da comunidade (Reddit/HN — via busca web; Reddit direto bloqueado)

- **Teach Yourself CS vs OSSU:** "I'm more of a fan of teachyourselfcs — it's more focused than OSSU; after that you can cherry pick things from OSSU" (r/learnprogramming). Outro relato: "teachyourselfcs é sólido, mas uma abordagem muito seca e vai levar muito tempo" (r/learnprogramming).
- **OSSU:** "OSSU is pretty sprawling" / "is it still relevant?" são perguntas recorrentes (r/opensourcesociety, r/learnprogramming); sua comunidade valoriza a estrutura de grau e a gratuidade, mas sofre com amplitude e desistência.
- **roadmap.sh vs OSSU:** "OSSU seems more thought out and gives you a simpler step…"; "roadmap.sh is a set of guidelines you can pick and choose from, not a full tutorial or structured online course" (r/computerscience; r/learnprogramming).
- **Tendência 2026:** threads pedem mapas "goal-based" de cursos grátis (CS50, OSSU, TYCS, Odin, freeCodeCamp, MIT) e diagnósticos por objetivo; confirma a oportunidade de trilhas por meta + plano exportável.
- **Por que confiar (com cautela):** são opiniões não científicas e o Reddit bloqueou leitura completa; use como sinal de demanda, não como prova.

## 4. O que vale trazer para o know-your-cs — priorizado (esforço × impacto)

> Critérios: manter estático/sem backend, progresso local, PT/EN com paridade, visual editorial monocromático, sem ads/ranks, cadeado sequencial, offline/PWA e a profundidade dos verbetes.

| # | Ideia (origem) | Impacto | Esforço | Encaixe / nota |
|---|---|---|---|---|
| 1 | **"Exportar meu plano / prompt de tutor com meu progresso"** (free.uni + free-shelf) | Alto | Baixo–Médio | Botão em `/progresso` (e/ou `⚙`) para baixar um HTML/Markdown com campo atual, próximo bloco, % e horas estimadas, fila do FIRe e trilha escolhida, + prompt de tutor com regras anti-alucinação (reaproveita AiTutorCard/AiLab). 100% local, sem backend, com a marca editorial. |
| 2 | **Metadados de confiança nos recursos** (free-shelf + facul.dev) | Alto | Médio | Rótulos `grátis / exige conta / certificado pago`, `tempo estimado`, `pré-requisito` e `checado em` nos cards de leitura/vídeo/curso; base pronta no `audit_media.py`. Reduz frustração e reforça a curadoria. |
| 3 | **"Minha estante" / biblioteca filtrável** (free-shelf + facul.dev) | Alto | Médio–Alto | Visão global dos ~2.346 recursos (ou pelo menos dos vistos/pendentes) com filtros por tipo, campo, tempo, lido/não lido, acesso; usa o `seen` existente. Requer indexação no build (static) e cuidado com payload. |
| 4 | **Biblioteca de clássicos: papers, posts e talks** (facul.dev) | Médio–Alto | Médio | Seção própria com ~120 papers/posts/talks históricos já mapeados pelo campo (Shannon, Cook, Karp, Lamport, DDIA etc.) com resumo curto + "por que importa" + link para o bloco relacionado; descoberta e autoridade sem mexer no fluxo do verbete. |
| 5 | **Provas universitárias adaptadas** (facul.dev) | Alto | Alto | Piloto com 2–3 campos (Cálculo, Algoritmos, Sistemas/Redes) usando provas abertas (MIT OCW/Berkeley/CMU) adaptadas para múltipla escolha com explicação e fonte; alto valor para universitários, mas exige licença/citação e curadoria cuidadosa. |
| 6 | **"Par essencial" por campo + FAQ de escolhas** (TYCS) | Médio–Alto | Baixo | No topo de `/campo/[id]` (ou em `<details>`): 1 livro + 1 aula/curso + horas estimadas, e um "se só tiver 1 mês". Ajuda quem quer o mínimo sem se perder no mapa. |
| 7 | **Plano de estudos por ritmo (semestral/4 anos)** (free.uni + facul.dev) | Médio–Alto | Médio | Em `/progresso`, gerar plano simples por horas/semana usando `tempos.json` (ex.: "12 semanas", "2 anos"), exportável; cuidado para não prometer diploma nem pressionar com prazos. |
| 8 | **Conceito do dia / desafio diário leve** (facul.dev) | Médio | Baixo | Reaproveita flashcards/keyTerms e o streak existente; na home ou `/progresso`, 1 cartão por dia com "revelar" e link para o bloco. Evitar notificações/ansiedade. |
| 9 | **Mapa visual compartilhável da Jornada** (roadmap.sh) | Médio | Médio | Exportar SVG/PNG da trilha dos 32 campos (ou de um campo) com status de progresso para compartilhar; mantém a trilha linear atual como padrão. |
| 10 | **Mais "problem sets" com testes executáveis** (freeCodeCamp/CS50) | Alto | Alto | Além dos 327 rebuilds, um desafio final autoavaliável por campo (fora do quiz 100%): enunciados com casos de teste, feedback e projeto guiado. Grande impacto pedagógico, mas é a maior empreitada. |
| 11 | **Contas/comunidade/fórum** (fCC/OSSU/roadmap) | Alto (escala) | Muito alto | Conflita com o anti-goal atual "sem backend/auth" (backlog já prevê Supabase só quando abrir ao público). Não fazer agora; o export de progresso (#1) cobre parte do benefício sem servidor. |

### O que NÃO copiar
- **Portão de seguir no X para liberar conteúdo** (free.uni): dark pattern, quebra acesso anônimo/SEO/privacidade e contradiz o posicionamento do projeto.
- **Ads, cookies de consentimento e links de afiliado** (roadmap.sh, facul.dev): o KYC é sem anúncios/rastreamento; manter.
- **Exigir login para salvar progresso** (freeCodeCamp/roadmap/facul): nosso `localStorage` + PWA offline é diferencial.
- **Peso visual 3D/Canvas** (free.uni/free-shelf): manter a identidade editorial enxuta e o carregamento rápido.
- **Catálogo sem mediação** (OSSU/roadmap): nossa vantagem é o verbete autoral em 6 etapas; não trocar profundidade por quantidade de links.

## 5. Leitura recomendada do dono (resumo)

- O KYC já é mais **profundo e original** que todos os benchmarks (verbetes PT/EN, quizzes 100%, FIRe, 327 rebuilds, simuladores, vídeos documentais, projetos guiados).
- As melhores ideias de baixo custo e alto retorno são **exportar plano + prompt de tutor com progresso**, **metadados de acesso/tempo/checagem** e **biblioteca filtrável/"minha estante"**; depois, **clássicos (papers/talks)** e **"par essencial" por campo**.
- **Provas universitárias** e **problem sets autoavaliáveis** são os maiores saltos de valor percebido, mas exigem mais curadoria/engenharia e são bons candidatos para uma v2.
- O que mais se destaca como **anti-exemplo** é o portão social da free.uni; nossa proposta de acesso livre, local e offline deve permanecer.

**Próximo passo:** aguardando a escolha do dono sobre quais dessas frentes implementar (nada foi implementado nesta etapa).
