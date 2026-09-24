# know-your-cs

Currículo sequencial de Ciência da Computação — **comece do zero, termine sem dúvida**.

Cadeia única de campos e blocos, no espírito de Bottom Up CS, Teach Yourself CS e OSSU. A jornada tem **17 campos e 287 blocos**; o Campo 0 é uma rampa pré-código e o Campo 2 começa o código real. A ordem é sugestão forte: entre blocos, a próxima tarefa concreta depende do que foi dominado antes.

> Local e privado. Dados só no seu navegador (`localStorage`). Sem backend.

Inspirado em [OSSU](https://github.com/ossu/computer-science), [TeachYourselfCS](https://teachyourselfcs.com/) e [roadmap.sh](https://roadmap.sh/).

## Stack

- **SvelteKit + Svelte 5 + TypeScript**
- **Tailwind CSS v4** — visual minimalista, **claro + escuro** (toggle no header, `src/lib/theme.ts`, sem flash via script em `src/app.html`)
- **Conteúdo como dados**: `data/curriculum.pt.json` + `data/curriculum.en.json` — **a ordem do JSON é a ordem do curso** (pré-requisito)
- **i18n PT-BR/EN** com switch no header (`src/lib/i18n.ts`)
- **Progresso local**: `src/lib/progress.ts` (`kyc-progress-v2`)
- **Hero interativo**: `src/lib/components/HeroPlayground.svelte` (byte de 8 bits tocável: dec/bin/char) + lógica pura em `src/lib/bits.ts` (testada). Mantém o minimalismo monocromático.
- **Testes**: Vitest · **Check**: svelte-check
- **Docker**: só dev (`Dockerfile.dev` + `docker-compose.yml`)

## Rodar local

```bash
cd know-your-cs
npm install
npm run dev      # http://localhost:5173
npm test         # suíte Vitest (paridade, campos, pré-requisitos e UI)
npm run check    # 0 erros
npm run build && npm run preview
```

## Regras de progressão (o coração do app)

Definidas em `src/lib/progress.ts` (puras e testadas):

- `PASS_SCORE = 100` — conclusão plena exige quiz 100% e todos os recursos vistos
- `isBlockDone` = 100% + checklist de recursos; após 3 tentativas, 80% pode marcar conclusão **parcial** e liberar a sequência
- `isBlockOpen` = sequência do campo; `isFieldOpen` exige 100% do campo anterior
- `globalScore` = % de blocos concluídos; sem rank por área
- `nextBlockId` = próximo bloco que combina portas, pré-requisitos e progresso

Na página do bloco (`src/routes/bloco/[id]/+page.svelte`):

1. Aba **Estudar**: cada recurso tem checkbox de visto; o quiz fica disponível depois do ritual de leitura
2. Aba **Quiz**: 10 questões em três partes, explicação e revisão; 100% conclui plenamente
3. A conclusão parcial (80% após três tentativas) destrava a sequência com honestidade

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

- **Lições estilo verbete wiki** (modelo: `historia-da-computacao`): `lede → seis etapas → timeline → keyTerms → figures → vídeo → callout`, com duas imagens verificadas. Fontes `data/articles.{pt,en}.json` + `data/covers.json` → `block.content`/`block.cover` via `python3 tools/apply_curriculum.py`. Blocos: `lede, heading, paragraph, list, image, video, callout, code, timeline, keyTerms, figures, links, svg, interactive, overview`. `ArticleBody.svelte` renderiza o glossário em grade; `orderForLearning` fixa a ordem canônica. Capa 16:9, imagens apenas Commons com crédito. **Embeds seguem o idioma**.
- **Verbo por idioma**: `data/videos.pt.json` usa conteúdo brasileiro com produtores de qualidade; `data/videos.en.json` usa inglês. Por bloco: explicador moderno e, quando existe, filmagem de época. **Todo ID do YouTube é verificado via oEmbed antes de entrar**.
- **Quizzes v2** (`data/quiz-v2.*.json`, mesmos IDs, mesmo `correctIndex` pt/en): 10 questões, distratores plausíveis, gabarito distribuído e explicações em ambos os idiomas. A prova mostra três partes, cronômetro e revisão questão por questão.
- **Campos e trilhas**: `src/lib/fields.ts` é a ordem canônica de runtime; `src/lib/trilhas.ts` agrupa a leitura sem alterar gates. `data/curriculum.*.json`, `src/lib/dados/index.*.json` e `static/dados/t/` são gerados; não edite os derivados à mão.

Cadeia atual (17 campos, 287 blocos): `C0 Pré-requisitos → C1 Matemática → C2 Programação → C3 Algoritmos → C4 Sistemas digitais → C4b Arquitetura → C5 Sistemas operacionais → C6 Redes → C7 Bancos → C8 Linguagens → C9 Engenharia → C10 Teoria → C11 Distribuídos → C12 Segurança → C13 IA → C14 Aplicadas → C15 Fluência`.

## Estrutura

```
know-your-cs/
  data/curriculum.pt.json / curriculum.en.json
  src/
    routes/+page.svelte              # vitrine da Jornada
    routes/campos/+page.svelte       # mapa dos campos e cadeia
    routes/campo/[id]/+page.svelte   # campo, trilhas e progresso
    routes/bloco/[id]/+page.svelte   # estudar (verbete + checklist) + quiz
    lib/progress.ts lib/curriculum.ts lib/fields.ts lib/trilhas.ts
    lib/components/QuizPlayer.svelte, ArticleBody.svelte, ResourceCards.svelte
```

## Roadmap

- [ ] Expandir tópicos por área (ex: mais CS básico entre `comeco` e `fundamentos`)
- [ ] Fila de revisão dos erros
- [ ] Export/import JSON do progresso
- [ ] PWA offline + streak
- [ ] Abrir o repo (templates, CoC, CI)

## Licença

MIT (local por enquanto — repo ainda privado).
