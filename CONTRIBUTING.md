# Como contribuir / Contributing

Obrigado por querer melhorar o **Know Your CS**! Todo tipo de contribuição ajuda: desde apontar um erro de digitação até corrigir código ou melhorar uma explicação.

## Reportar problemas e enviar feedback

A forma mais simples de contribuir é [abrindo uma Issue](https://github.com/mefelosc/know-your-cs/issues/new/choose) (em português ou inglês):

- **Conteúdo ou tradução:** conceito confuso, erro factual, explicação incompleta ou frase estranha em PT/EN.
- **Links, vídeos e legendas:** recurso quebrado, fora do ar ou com legenda desalinhada.
- **Bugs e UX:** falha em simulador, laboratório, quiz ou navegação no celular/desktop.
- **Relatos de estudo:** onde você travou ou o que te ajudou a entender melhor.

## Enviar Pull Requests

### 1. Rode localmente

```bash
git clone https://github.com/mefelosc/know-your-cs.git
cd know-your-cs
npm install
npm run dev
```

### 2. Regras importantes de conteúdo

- **Não edite arquivos gerados à mão** (`data/curriculum.{pt,en}.json`, `src/lib/dados/index.*.json` ou `static/dados/t/*.json`). Edite as fontes correspondentes em `data/` e regenere com `python3 tools/apply_fields_order.py`.
- **Paridade PT-BR / EN:** qualquer mudança de conteúdo, quiz, recurso ou texto de interface precisa manter os dois idiomas consistentes (mesmos IDs e mesma ordem de questões/respostas).
- **Fontes verificadas:** nunca invente URLs, IDs de vídeo ou citações.

### 3. Checks antes de abrir o PR

```bash
npm run check
npm test
python3 tools/lint_requires.py --ladder
python3 tools/lint_content_quality.py
python3 tools/lint_articles_v3.py
python3 tools/gen_tempos.py --check
npm run build
```

Todos esses checks também rodam automaticamente no GitHub Actions em cada PR.

---

## English summary

Thanks for contributing to **Know Your CS**! The fastest way to help is to [open an Issue](https://github.com/mefelosc/know-your-cs/issues/new/choose) in English or Portuguese for bugs, unclear explanations, broken links, translation fixes, or study feedback.

For pull requests, run `npm install && npm run dev`, keep PT-BR and EN in strict parity, never hand-edit generated files (`data/curriculum.{pt,en}.json`, `src/lib/dados/index.*.json`, `static/dados/t/*.json` — regenerate via `python3 tools/apply_fields_order.py`), and make sure `npm run check`, `npm test`, the four Python linters above, and `npm run build` all pass.
