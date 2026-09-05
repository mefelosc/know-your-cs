# AGENTS.md — know-your-cs

> Memória do projeto. Leia este arquivo antes de qualquer tarefa.
> Repo local e privado. PT-BR é o idioma padrão (código, commits e conteúdo).

## Visão

Currículo sequencial de Ciência da Computação: o usuário sai da dúvida sobre a própria
capacidade e “compila” conhecimento etapa por etapa, do básico (história, hardware, bits)
aos sistemas distribuídos. Uma cadeia única de tópicos, sem atalhos.

## Stack e arquitetura

- SvelteKit + Svelte 5 + TypeScript + Tailwind CSS v4 (`@tailwindcss/vite`), `adapter-static`.
- **Sem backend**: progresso só em `localStorage` (`kyc-progress-v1`, `kyc-lang`, `kyc-theme`).
- Tema claro/escuro via classe (`.dark` + `@custom-variant` em `src/app.css`), com script
  anti-flash em `src/app.html`. Visual minimalista monocromático; verde/vermelho SÓ no
  feedback de quiz (acerto/erro).
- Testes: Vitest. Tipos: `svelte-check` deve ficar em **0 erros**. Build: `vite build` estático.

## Regras de progressão (coração do app — não mudar sem pedir)

- `PASS_SCORE = 100` (`src/lib/progress.ts`). Quiz exige 100%, sem exceção.
- Tópico concluído = quiz 100% **E** todos os recursos marcados como vistos.
- Desbloqueio sequencial: a **ordem dos tópicos no JSON é o pré-requisito**; tópico 0 é livre.
- **Rank só global** (`% de tópicos concluídos`): Calouro → Graduando → Bacharel →
  Especialista → Mestre → Turing (`src/lib/ranks.ts`). Sem rank por área, sem diagnóstico.
- Ao navegar entre tópicos, a página volta sempre para a aba Estudar (nunca cai no quiz).

## Conteúdo bilíngue (contratos rígidos)

- `data/curriculum.{pt,en}.json` é GERADO — nunca edite à mão. Fontes + script:
  `data/articles.*.json`, `data/quiz-v2.*.json`, `data/videos.*.json`,
  `data/covers.json` (capas 21:9, mesmos `src` pt/en, `alt/caption` por idioma),
  `tools/apply_curriculum.py` (idempotente; re-execução não muda nada).
- **Paridade pt/en**: mesmos `topic.id`, mesmos `quiz[].id` na mesma ordem, mesmas contagens
  (o checklist de vistos usa índice). Textos traduzidos, não copiados.
- **Vídeos DIFEREM por idioma**: PT = conteúdo brasileiro bem produzido (Manual do Mundo,
  Ciência Todo Dia, UNIVESP/USP, Curso em Vídeo, Bóson, Matemática Rio, Código Fonte TV,
  Live de Python, Otávio Miranda, Gabriel Pato, IA Expert, TecMundo); EN = inglês (CS50,
  MIT OCW, 3B1B, freeCodeCamp, Corey Schafer…).
  Filmagem de época (ex: ENIAC 1946) pode ser o mesmo ID pt/en.
  Embeds das lições seguem o idioma (`articles.pt.json` ≠ `articles.en.json`).
- **NUNCA invente URL/ID**: todo vídeo do YouTube é verificado via oEmbed (título + autor
  conferem); imagens só do Wikimedia Commons, domínio público, com crédito + `creditUrl`.
  Use a `thumburl` devolvida pela Commons API (`iiurlwidth`), nunca chute a largura:
  `800px` passou a dar HTTP 400 em arquivos antigos (só larguras da tabela valem).
  Precedentes: um “ID famoso” de sorting estava deletado e foi trocado pelo hub
  Sound of Sorting; ENIAC + Hollerith `800px` quebraram e viraram `960px` via API.
- **Lições são verbetes wiki** (modelo: `historia-da-computacao`): estrutura fixa
  `lede → História → timeline → Contexto (onde se encaixa) → Uso (para que serve)
  → lista de exemplos → keyTerms (Conceitos-chave) → video → callout de estudo`.
  Blocos (`ContentBlock` em `src/lib/types.ts`): `lede, heading, paragraph, list,
  image, video, callout, code` + `timeline {items: {year,title,text}[]}` +
  `keyTerms {items: {term,definition}[]}` +
  `figures {items: {name,years?,role,text,src?,alt?,credit?,creditUrl?}[]}` (atores:
  pessoas + empresas, retratos verificados no Commons). Página do tópico tem capa
  (`topic.cover`, 21:9, só Commons verificado) + ficha lateral +
  índice “Nesta página” (`src/lib/article.ts`: `slugify`, `extractToc`) e seção
  “Aprofunde-se” em cards grandes por tipo (`ResourceCards.svelte`).
- **Vídeos por tópico**: explicador moderno por idioma (PT BR / EN) + filmagem de
  época quando existir (mesmo ID pt/en, ex: ENIAC 1946 via Hagley). PT evita canais
  amadores: prefira Manual do Mundo, Ciência Todo Dia, UNIVESP, Curso em Vídeo, Bóson.
- **Prova da etapa** (`QuizPlayer.svelte`, estilo freeCodeCamp): provas longas (modelo 6
  questões) em 3 partes (`quizSection`: Conceitos → Aplicação → Pegadinhas),
  cronômetro `mm:ss` e tela de certificação com **revisão questão por questão**
  (sua resposta vs. correta + explicação). 100% segue obrigatório.
- **Barra de qualidade dos quizzes**: 4 opções únicas, distratores plausíveis da mesma
  categoria (números vizinhos, conceitos adjacentes, confusões reais), gabarito distribuído
  (teste trava 14–40% por letra), `explanation` sempre preenchida. Posição do gabarito é
  a MESMA em pt/en (shuffle com seed do `qid`, salt compartilhado; teste trava
  mesmos `quiz[].id` na mesma ordem + mesmo `correctIndex`). Termos de
  `keyTerms` com 2+ letras (`P` sozinho quebra o teste).

## Padrões de código

- Lógica de progressão/rank: funções puras em `src/lib/*`, sempre com teste em `*.test.ts`.
- Componentes pequenos em `src/lib/components/` (QuizPlayer, ArticleBody, RankBadge, ProgressBar).
- Rotas: `/` (jornada), `/area/[id]`, `/topic/[id]` (pré-renderizadas via `entries()`).
- Commits convencionais em PT-BR (`feat:`, `fix:` …), sem remote (repositório local).

## Roadmap (ordem sugerida)

1. **Expansão do currículo (28 → ~46 tópicos)** — cobrir todo o CS imaginável, mantendo
   a cadeia linear. Novos tópicos (`+`); cada um com o pacote completo ×2 idiomas
   (capa, verbete ~18 blocos, 2 vídeos, leitura, livro, prova de 6 em 3 partes):
   - `comeco` (4, só completar conteúdo): replicar modelo nos 3 restantes.
   - `fundamentos` (3→5): + `debug-erros` + `tipos-memoria`.
   - `matematica` (3→4): + `combinatoria-inducao`.
   - `dsa` (3→5): + `recursao` + `hash-dinamica`.
   - `sistemas` (3→5): + `concorrencia` + `virtualizacao-containers`.
   - `banco-dados` (3→4): + `indices-otimizacao`.
   - `engenharia` (3→5): + `system-design` + `cicd-deploy`.
   - `teoria` (3→4): + `criptografia-informacao`.
   - `eletivas` (3→8): + `frontend-web` + `nuvem-devops` + `engenharia-dados` +
     `entrevistas-tecnicas` + `paradigmas`.
   Referência pronta: `historia-da-computacao` (18 blocos, capa, `figures`, 2 vídeos,
   6 questões pt/en).
2. Perfis locais com código simples (multiusuário no mesmo navegador, sem backend).
3. Backend (Supabase) com contas anônimas por código — SÓ quando abrir ao público.
4. Abertura do repo (templates, CoC, CI).

## Protocolo de execução autônoma (yolo / madrugada)

- **1 tópico = 1 commit**, mensagem PT-BR convencional. `git log` é o rastreador de
  progresso; retomar sempre do último commit verde.
- **Só commita verde**: `npm test` + `svelte-check` 0 erros + `npm run build` +
  HTTP 200 em toda mídia nova + preview renderizando. Se ficar vermelho, o commit
  descreve o que falta — nunca commita quebrado como “pronto”.
- **Nunca travar esperando o usuário**: sem ferramenta de pergunta em sessão
  autônoma; decisão pendente vira nota no log do commit e segue para o próximo item.
- Permissões yolo ficam em `.opencode/opencode.json` (allowlist do repo + `deny`
  em pergunta e `.env`). Mídia sempre hotlink (Commons/YouTube verificados) —
  **não** baixar binários para o git.

## Anti-metas (não fazer)

- Sem backend/auth por email agora; sem rank por área; sem diagnóstico; sem pular etapas;
- sem cor fora do feedback de quiz; sem URL não verificada; sem editar `curriculum.*.json` à mão.
