# know-your-cs

Currículo sequencial de Ciência da Computação — **comece do zero, termine sem dúvida**.

Cadeia única de tópicos, estilo faculdade/OSSU: da história da computação aos sistemas distribuídos. Cada etapa desbloqueia a próxima **só com quiz 100% + todo o conteúdo marcado como visto**. Rank global único:

`Calouro → Graduando → Bacharel → Especialista → Mestre → Turing`

> Local e privado. Dados só no seu navegador (`localStorage`). Sem backend.

Inspirado em [OSSU](https://github.com/ossu/computer-science), [TeachYourselfCS](https://teachyourselfcs.com/) e [roadmap.sh](https://roadmap.sh/).

## Stack

- **SvelteKit + Svelte 5 + TypeScript**
- **Tailwind CSS v4** — visual minimalista, **claro + escuro** (toggle no header, `src/lib/theme.ts`, sem flash via script em `src/app.html`)
- **Conteúdo como dados**: `data/curriculum.pt.json` + `data/curriculum.en.json` — **a ordem do JSON é a ordem do curso** (pré-requisito)
- **i18n PT-BR/EN** com switch no header (`src/lib/i18n.ts`)
- **Progresso local**: `src/lib/progress.ts` (`kyc-progress-v1`)
- **Hero interativo**: `src/lib/components/HeroPlayground.svelte` (byte de 8 bits tocável: dec/bin/char) + lógica pura em `src/lib/bits.ts` (testada). Mantém o minimalismo monocromático.
- **Testes**: Vitest · **Check**: svelte-check
- **Docker**: só dev (`Dockerfile.dev` + `docker-compose.yml`)

## Rodar local

```bash
cd know-your-cs
npm install
npm run dev      # http://localhost:5173
npm test         # 7 testes (ranks + progressão linear)
npm run check    # 0 erros
npm run build && npm run preview
```

## Regras de progressão (o coração do app)

Definidas em `src/lib/progress.ts` (puras e testadas):

- `PASS_SCORE = 100` — quiz exige 100%, sem exceção
- `isTopicDone` = quiz 100% **e** todos os recursos (vídeos + leituras + livros) marcados como vistos
- `isTopicUnlocked` = sequencial: o tópico 0 é livre; o tópico N exige o N−1 concluído
- `globalScore` = % de tópicos concluídos → rank global (`src/lib/ranks.ts`). **Sem rank por área.**
- `nextTopicId` = primeiro tópico desbloqueado e não concluído (botão Continuar)

Na página do tópico (`src/routes/topic/[id]/+page.svelte`):

1. Aba **Estudar**: cada recurso tem checkbox de visto; quiz bloqueado até `vistos == total`
2. Aba **Quiz**: múltipla escolha uma por vez, explicação imediata; 100% conclui e desbloqueia a próxima etapa
3. Tópico bloqueado mostra de qual etapa anterior depende, com link direto

## Adicionar conteúdo (a cadeia cresce aqui)

Edite `data/curriculum.pt.json` e espelhe os **mesmos IDs** em `curriculum.en.json`.
**Posição no arquivo = posição na jornada.** Para inserir um passo lógico entre dois tópicos, coloque-o entre eles.

```json
{
  "id": "meu-topico",
  "areaId": "fundamentos",
  "title": "...",
  "why": "por que importa",
  "explainPrompt": "o que deve conseguir explicar em voz alta",
  "videos": [{ "title": "...", "url": "...", "meta": "duração/fonte" }],
  "readings": [{ "title": "...", "url": "..." }],
  "books": [{ "title": "...", "author": "...", "chapter": "...", "url": "..." }],
  "quiz": [{ "id": "...", "question": "...", "options": ["a", "b", "c", "d"], "correctIndex": 0, "explanation": "..." }]
}
```

Contratos: `options` sempre com 4 itens únicos; `correctIndex` 0–3 **distribuído** (teste exige 14–40% por letra); IDs de quiz únicos; contagens pt/en iguais (o checklist de vistos usa índice).

## Lições, quizzes e vídeos: fluxo de conteúdo

- **Lições estilo verbete wiki** (modelo: `historia-da-computacao`, 18 blocos + capa): `lede → História → timeline → Contexto → Uso → empresas/atores (`figures`) → keyTerms → video → callout`. Fontes `data/articles.{pt,en}.json` + `data/covers.json` → `topic.content`/`topic.cover` via `python3 tools/apply_curriculum.py`. Blocos: `lede, heading, paragraph, list, image, video (youtubeId), callout, code` + `timeline {year,title,text}[]` + `keyTerms {term,definition}[]` + `figures {name,role,text,src…}[]`. Render: `ArticleBody.svelte` (âncoras + timeline vertical + cards de atores + glossário); capa 21:9 + índice lateral e ficha via `extractToc` (`src/lib/article.ts`); “Aprofunde-se” em cards grandes (`ResourceCards.svelte`). Imagens: só URL verificada (Wikimedia, domínio público) + crédito. **Embeds seguem o idioma**.
- **Vídeos por idioma**: `data/videos.pt.json` (conteúdo brasileiro bem produzido) e `data/videos.en.json` (só exceções; o padrão EN já é CS50/MIT/3B1B/freeCodeCamp). Por tópico: explicador moderno + filmagem de época quando existir (ex: história tem Manual do Mundo/CrashCourse + ENIAC 1946 do Hagley). **Todo ID do YouTube é verificado via oEmbed antes de entrar**.
- **Quizzes v2** (`data/quiz-v2.*.json`, mesmos IDs, mesmo `correctIndex` pt/en): distratores plausíveis da mesma categoria + gabarito distribuído. Modelo `historia-da-computacao` tem 6 questões em 3 partes (Conceitos → Aplicação → Pegadinhas); a prova mostra cronômetro e revisão questão por questão.
- **Quizzes restantes**: embaralhamento determinístico por `qid` (mesma permutação em pt/en) feito pelo script — sem mais “sempre letra A”. O padrão para refinar uma área: adicionar o tópico em `quiz-v2` e rodar o script.

Cadeia atual (28 tópicos): `comeco` (história → hardware/software → bits/bytes → como estudar) → fundamentos → matemática → DSA → sistemas → banco de dados → engenharia → teoria → eletivas.

## Estrutura

```
know-your-cs/
  data/curriculum.pt.json / curriculum.en.json
  src/
    routes/+page.svelte              # jornada linear (timeline) + rank global
    routes/area/[id]/+page.svelte    # área com estados 🔒/atual/concluído
    routes/topic/[id]/+page.svelte   # estudar (checklist) + quiz 100%
    lib/progress.ts lib/curriculum.ts lib/ranks.ts lib/i18n.ts lib/theme.ts
    lib/components/QuizPlayer.svelte, RankBadge.svelte, ProgressBar.svelte
```

## Roadmap

- [ ] Expandir tópicos por área (ex: mais CS básico entre `comeco` e `fundamentos`)
- [ ] Fila de revisão dos erros
- [ ] Export/import JSON do progresso
- [ ] PWA offline + streak
- [ ] Abrir o repo (templates, CoC, CI)

## Licença

MIT (local por enquanto — repo ainda privado).
