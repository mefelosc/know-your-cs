# know-your-cs

Projeto educacional de Ciência da Computação — **saia da dúvida e compile seu conhecimento**.

Você está quase formando e ainda duvida do que sabe? Aqui você **descobre seu nível real por área** com quizzes de múltipla escolha estilo Duolingo, estuda com curadoria (vídeo + leitura + livro) e sobe de rank:

`Calouro → Graduando → Bacharel → Especialista → Mestre → Turing`

> MVP local e privado. Dados só no seu navegador (`localStorage`). Sem backend.

Inspirado em [OSSU](https://github.com/ossu/computer-science), [TeachYourselfCS](https://teachyourselfcs.com/) e [roadmap.sh](https://roadmap.sh/).

## Stack (MVP)

- **SvelteKit + Svelte 5 + TypeScript** (você pediu Svelte — mantido)
- **Tailwind CSS v4** (via `@tailwindcss/vite`, UI dark moderna)
- **Conteúdo como dados**: `data/curriculum.pt.json` + `data/curriculum.en.json` (mesmos IDs, fácil de ajustar)
- **i18n PT-BR/EN** com switch no header (`src/lib/i18n.ts`, persistido)
- **Progresso local**: `src/lib/progress.ts` + `localStorage` (`kyc-progress-v1`)
- **Testes**: Vitest (`src/lib/progress.test.ts`)
- **Docker**: só para dev (`Dockerfile.dev` + `docker-compose.yml`), não precisa em prod (app estática)

## Rodar local

```bash
cd know-your-cs
npm install
npm run dev
# → http://localhost:5173
```

Com Docker (opcional):

```bash
docker compose up --build
```

Build estático + testes:

```bash
npm test
npm run build
npm run preview
```

## Como funciona (UX)

1. **Home**: hero + `Descobrir meu nível` (diagnóstico) ou `Começar do zero` (trilhas).
2. **Diagnóstico** (`/diagnostic`): 16 questões (2 por área), uma por vez, feedback imediato com explicação → rank por área + global.
3. **Trilha** (`/area/[id]`): 3 tópicos por área, status (✓ ≥70%), % e badge de rank.
4. **Tópico** (`/topic/[id]`): aba `Aprender` (vídeo + leitura + livro + auto-check “sei explicar”) e aba `Quiz` (Duolingo-like: A/B/C/D → verificar → explicação → próxima).
5. **Ranks**: média dos quizzes da área; global = média das 8 áreas. Thresholds em `src/lib/ranks.ts`.

## Estrutura

```
know-your-cs/
  data/curriculum.pt.json / curriculum.en.json  # << edite o conteúdo aqui
  src/
    routes/+page.svelte            # home / dashboard
    routes/diagnostic/+page.svelte # diagnóstico 16Q
    routes/area/[id]/+page.svelte  # trilha
    routes/topic/[id]/+page.svelte # aprender + quiz
    lib/ranks.ts                   # Calouro..Turing
    lib/progress.ts                # localStorage + médias
    lib/i18n.ts                    # PT/EN
    lib/curriculum.ts              # loader + IDs
    lib/components/QuizPlayer.svelte, RankBadge.svelte, ProgressBar.svelte
```

## Ajustar conteúdo (você pediu)

Edite `data/curriculum.pt.json` e espelhe o `id` em `curriculum.en.json`. Cada tópico:

```json
{
  "id": "meu-topico",
  "title": "...",
  "why": "por que importa",
  "explainPrompt": "o que deve conseguir explicar",
  "videos": [{ "title": "...", "url": "..." }],
  "readings": [{ "title": "...", "url": "..." }],
  "books": [{ "title": "...", "author": "...", "chapter": "..." }],
  "quiz": [{ "id": "...", "question": "...", "options": ["a","b","c","d"], "correctIndex": 0, "explanation": "..." }]
}
```

Ranks em `src/lib/ranks.ts`. Textos de UI em `src/lib/i18n.ts`.

## Roadmap pós-MVP

- [ ] Mais tópicos/questões por área (contribuição `good first issue`)
- [ ] Fila de revisão (espaçamento simples dos erros)
- [ ] Export/import JSON do progresso
- [ ] PWA offline + streak/XP
- [ ] Abrir o repo (templates, CoC, CI lint+test+build)

## Licença

MIT (local por enquanto — repo ainda privado).
