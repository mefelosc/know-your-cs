# Know Your CS

Atlas de Ciência da Computação em **32 campos · 388 blocos · 3.880 questões**,
em português e inglês — do alicerce (contar, representar, lógica) à fronteira
(IA, GPU, distribuídos, quântica), um passo por vez.

> v1.0.0 · dados e progresso só no seu navegador (`localStorage`), sem backend.
> Plano de lançamento: [`docs/plano-v1-2026-12-31.md`](docs/plano-v1-2026-12-31.md).

Inspirado em OSSU, TeachYourselfCS, Bottom Up CS e facul.dev no que ajuda o
estudo (clareza, portas de entrada, hábito); autoral no que sustenta o resto
(verbetes em seis etapas, pré-requisitos amarrados e portão de domínio).

## Stack

- **SvelteKit + Svelte 5 + TypeScript** com `adapter-static`.
- **Tailwind CSS v4** — editorial monocromático quente, claro/escuro, Fraunces
  + Inter + IBM Plex Mono.
- **Conteúdo bilíngue como dados** (`data/curriculum.{pt,en}.json`, gerado a
  partir de `articles`, `quiz-v2`, `videos`, `covers`, `v3-meta`, `requires`).
- **Progresso local**: `src/lib/progress.ts` (`kyc-progress-v2`), gamificação
  (`kyc-gamification-v1`), revisão espaçada (`kyc-review-v1`), projetos
  (`kyc-projects-v1`) e backup JSON em Ajustes ⚙.
- **Testes**: Vitest · **Check**: `svelte-check` (0 erros) — 380+ testes.

## Rodar

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm test         # Vitest
npm run check    # svelte-check
npm run build    # build estático em build/
npm run preview
```

## Regras de progressão

- **Cadeado sequencial** (padrão): campo abre quando as dependências de
  `unlockAfter` fecham; bloco abre quando o campo abriu e o bloco anterior está
  concluído. `c1` (Matemática) corre em paralelo desde o início.
- **Ajustes ⚙ → Navegação**: o usuário pode trocar para **Livre** (todos os
  blocos abertos; o próximo passo continua indicado) — padrão `Sequential`.
- **Conclusão**: somente **100% no quiz + todos os recursos vistos**. Errou?
  Revise e refaça o quiz inteiro; não existe nota parcial.
- **Projetos de campo**: sugestões no último bloco de cada campo; o aluno marca
  como concluído (não altera cadeado nem XP).
- **Revisão espaçada**: `/revisao` traz até 3 questões vencidas; acerto dobra o
  intervalo, erro volta para 3 dias (+2 XP por acerto).
- **Certificados**: `/certificado/[campoId]` (campo 100%) e `/certificado`
  (Jornada completa, 32/32), com imprimir/salvar PDF.

## Rotas principais

| Rota | Papel |
| --- | --- |
| `/` | abertura, o projeto, como funciona e próximo passo |
| `/campos` | estrada dos 32 campos + portas de entrada por objetivo |
| `/campo/[id]` | próximo passo do campo, trilha, simulado e certificado |
| `/bloco/[id]` | verbete em 6 etapas + extras, modo foco, prática, fechamento e quiz |
| `/revisao` | revisão espaçada de hoje |
| `/simulado/[campoId]` | simulado do campo (treino, não altera progresso) |
| `/faq` | perguntas frequentes (números conferidos por teste) |

## Conteúdo e mídia

- Fontes em `data/articles.{pt,en}.json`, `data/quiz-v2.{pt,en}.json`,
  `data/videos.{pt,en}.json`, `data/covers.json`, `data/v3-meta.json`,
  `data/requires.json`; `readings`/`books` vivem no esqueleto do currículo.
- **Nunca edite** `data/curriculum.*.json`, `src/lib/dados/index.*.json` ou
  `static/dados/t/*.json` à mão sem regenerar:
  `python3 tools/apply_fields_order.py` (apply_curriculum + split + tempos).
- **Vídeos**: oEmbed confere título/autor; PT = produção brasileira, EN =
  inglês. **Imagens**: Wikimedia Commons com crédito; larguras da API Commons.
- Réguas: `python3 tools/lint_didatica.py --strict`,
  `tools/lint_articles_v3.py`, `tools/lint_ladder.py --strict`,
  `tools/lint_requires.py --ladder` e `tools/gen_tempos.py --check`.
- Auditoria de mídia: `python3 tools/audit_media.py --report /tmp/media.json`
  (oEmbed + HEAD/GET + capas locais).

## Estrutura

```
data/                      fontes e currículo gerado (pt/en)
src/lib/                   progresso, unlock, revisão, projetos, campos, artigo
src/lib/components/        QuizPlayer, ArticleBody, Article extras, revisão...
src/lib/dados/             índice leve + tempos por bloco (gerado)
static/dados/t/            payload de cada bloco (gerado)
static/covers/             capas editoriais dos blocos e campos
static/videos/campos/      trailers dos campos (gitignored)
tools/                     apply_fields_order, split_curriculum, lints, audit_media
docs/                      plano v1.0, metodologia, curadoria e relatórios
src/routes/                home, campos, campo, bloco, revisão, simulado, certificados, FAQ
```

## Licença

MIT — veja [`LICENSE`](LICENSE).
