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
  mesmos `quiz[].id` na mesma ordem + mesmo `correctIndex`).

## Padrões de código

- Lógica de progressão/rank: funções puras em `src/lib/*`, sempre com teste em `*.test.ts`.
- Componentes pequenos em `src/lib/components/` (QuizPlayer, ArticleBody, RankBadge, ProgressBar).
- Rotas: `/` (jornada), `/area/[id]`, `/topic/[id]` (pré-renderizadas via `entries()`).
- Commits convencionais em PT-BR (`feat:`, `fix:` …), sem remote (repositório local).

## Roadmap (ordem sugerida)

1. Replicar o verbete modelo para os demais tópicos do `comeco` e depois por área
   (`fundamentos` → …): cada um com capa, História/Contexto/Uso, `timeline` +
   `figures` (atores/empresas) + `keyTerms`, imagens verificadas e prova de 6+
   questões em 3 partes. `historia-da-computacao` é a referência pronta (18 blocos,
   capa, 2 vídeos, 6 questões pt/en).
2. Perfis locais com código simples (multiusuário no mesmo navegador, sem backend).
3. Backend (Supabase) com contas anônimas por código — SÓ quando abrir ao público.
4. Abertura do repo (templates, CoC, CI).

## Anti-metas (não fazer)

- Sem backend/auth por email agora; sem rank por área; sem diagnóstico; sem pular etapas;
- sem cor fora do feedback de quiz; sem URL não verificada; sem editar `curriculum.*.json` à mão.
