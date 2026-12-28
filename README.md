# Know Your CS

Atlas de Ciência da Computação em **32 campos · 393 blocos · 3.930 questões**,
em português e inglês — do alicerce (contar, representar, lógica) à fronteira
(IA, GPU, distribuídos, quântica), um passo por vez.

> v1.0.0 · dados e progresso só no seu navegador (`localStorage`), sem backend.
> Plano de lançamento: [`docs/plano-v1-2026-12-31.md`](docs/plano-v1-2026-12-31.md).

Inspirado em OSSU, TeachYourselfCS, Bottom Up CS e facul.dev no que ajuda o
estudo (clareza, portas de entrada, hábito); autoral no que sustenta o resto
(verbetes em seis etapas, pré-requisitos amarrados e portão de domínio).

## Stack

- **SvelteKit + Svelte 5 + TypeScript** com `adapter-static` (`fallback: '404.html'`).
- **Tailwind CSS v4** — editorial monocromático quente, claro/escuro,
  **Instrument Serif + Plus Jakarta Sans + IBM Plex Mono**.
- **Conteúdo bilíngue como dados** (`data/curriculum.{pt,en}.json`, gerado a
  partir de `articles`, `quiz-v2`, `videos`, `covers`, `v3-meta`, `requires`).
- **Prática e mídia local**: **327 rebuilds** (283 JS, 29 Python/Pyodide,
  7 SQL offline, 7 CPU-sim e 1 Regex), **51 simuladores interativos**,
  **81 SVGs** e **32 projetos guiados** com checklist persistido.
- **Progresso local**: `src/lib/progress.ts` (`kyc-progress-v2`), gamificação
  (`kyc-gamification-v1`), revisão espaçada (`kyc-review-v1`), projetos
  (`kyc-projects-v1`, `kyc-project-checks-v1`), cartões (`kyc-flashcards-v1`),
  rebuilds (`kyc-rebuilds-v1`), notas (`kyc-notes-v1`), diagnóstico
  (`kyc-diagnostic-v1`) e backup JSON em Ajustes ⚙.
- **PWA / offline**: `static/manifest.webmanifest`, ícones PNG em `static/icons/`
  e `src/service-worker.ts` (cache progressivo de blocos e capas, sem vídeos).
- **Testes**: Vitest · **Check**: `svelte-check` (0 erros) — **421+ testes**.

## Rodar

```bash
npm install
npm run dev      # http://127.0.0.1:5173
npm test         # Vitest
npm run check    # svelte-check
npm run build    # build estático em build/
npm run preview
```

Para trailers de campo em produção, defina `VITE_KYC_VIDEO_BASE` (ex.: URL da
CDN/bucket onde os `.mp4` estão hospedados). Sem essa variável, o plugin do
`vite.config.ts` remove `build/videos` após o build para não publicar vídeos
locais mortos, mantendo `static/videos/` intacto para desenvolvimento.

## Regras de progressão

- **Cadeado sequencial** (padrão): campo abre quando os blocos obrigatórios de
  `unlockAfter` fecham; bloco abre quando o campo abriu e o bloco anterior está
  concluído. `c1` (Matemática) e os 4 guias de apoio do Campo 0 rodam sob
  demanda desde o início.
- **Ajustes ⚙ → Navegação livre**: quem já programa pode abrir todos os 32
  campos e 393 blocos sem alterar o `%` real de domínio.
- **Conclusão (regra D2-A)**: **100% no quiz**. O quiz está sempre aberto;
  vídeos e leituras externos são aprofundamento curado opcional (`+5 XP`).
  Errou? Revise e refaça o quiz inteiro (ordem de questões e alternativas
  embaralhadas nas novas tentativas); não existe nota parcial.
- **Projetos guiados**: 32 projetos principais em `src/lib/dados/guided-projects.json`
  (no último bloco de cada campo e em `/campo/[id]`), com checklist persistido
  em `kyc-project-checks-v1`.
- **Revisão espaçada com FIRe**: `/revisao` oferece lotes de **3, 5 ou 10**
  questões vencidas, agenda **+5d** na 1ª revisão e **+2d** após erro (com
  botão *"↺ Chutei (+2d)"*), aplica crédito implícito sobre pré-requisitos
  (`requires`) e consolida após 4 revisões limpas (teto 120d).
- **Diagnóstico de lacunas**: `/diagnostico` aplica 15 questões reais em 5
  pilares para sugerir por onde começar na Navegação livre, sem alterar o `%`.
- **Certificados**: `/certificado/[campoId]` (campo 100%) e `/certificado`
  (Jornada completa, 32/32), com imprimir/salvar PDF.

## Rotas principais

| Rota | Papel |
| --- | --- |
| `/` | vitrine pública, 3 perguntas, fita dos 32 campos e próximo passo |
| `/campos` | trilha vertical conectada dos 32 campos (Partes 00–06) |
| `/campo/[id]` | próximo passo do campo, trilha, projeto guiado, simulado e certificado |
| `/bloco/[id]` | modo foco em 9 passos: abertura, 6 etapas, prática/fechamento e quiz |
| `/progresso` | painel pessoal editorial (visível após ≥1 bloco concluído) |
| `/diagnostico` | diagnóstico rápido de lacunas em 5 pilares |
| `/revisao` | revisão espaçada FIRe de hoje (lotes 3 / 5 / 10) |
| `/simulado/[campoId]` | simulado do campo (treino, não altera progresso) |
| `/faq` | perguntas frequentes (números conferidos por teste) |

## Conteúdo e mídia

- Fontes em `data/articles.{pt,en}.json`, `data/quiz-v2.{pt,en}.json`,
  `data/videos.{pt,en}.json`, `data/covers.json`, `data/v3-meta.json`,
  `data/requires.json`; `readings`/`books` vivem no esqueleto do currículo.
- **Nunca edite** `data/curriculum.*.json`, `src/lib/dados/index.*.json` ou
  `static/dados/t/*.json` à mão sem regenerar:
  `python3 tools/apply_fields_order.py` (apply_curriculum + split + tempos).
- **SEO**: `python3 tools/gen_sitemap.py` regenera `static/sitemap.xml` a partir
  do currículo (`static/robots.txt` permite tudo exceto `/dev`).
- **Vídeos**: oEmbed confere título/autor; PT = produção brasileira, EN =
  inglês. **Imagens**: Wikimedia Commons com crédito; larguras da API Commons.
- Réguas: `python3 tools/lint_didatica.py --strict`,
  `tools/lint_articles_v3.py`, `tools/lint_ladder.py --strict`,
  `tools/lint_requires.py --ladder`, `tools/lint_content_quality.py` e
  `tools/gen_tempos.py --check`.
- Auditoria de mídia: `python3 tools/audit_media.py --report /tmp/media.json`
  (oEmbed + HEAD/GET + capas locais).

## Estrutura

```
data/                      fontes e currículo gerado (pt/en)
src/lib/                   progresso, unlock, revisão FIRe, diagnóstico, campos
src/lib/components/        QuizPlayer, ArticleBody, AiTutorCard, RebuildHost...
src/lib/dados/             índice leve, tempos e projetos guiados
static/dados/t/            payload de cada bloco (gerado)
static/covers/             capas editoriais dos blocos e campos
static/icons/              ícones PNG do PWA e apple-touch-icon
static/videos/campos/      trailers dos campos (gitignored; fora do build sem env)
tools/                     apply_fields_order, split_curriculum, lints, gen_sitemap
docs/                      planos, metodologia, curadoria e relatórios
src/routes/                home, campos, campo, bloco, progresso, diagnóstico, revisão, FAQ
```

## Licença

MIT — veja [`LICENSE`](LICENSE).
