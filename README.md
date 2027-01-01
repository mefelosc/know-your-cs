<p align="center">
  <a href="https://knowyourcs.pages.dev">
    <img src=".github/assets/banner.png" alt="Know Your CS — Atlas aberto e bilíngue de Ciência da Computação" width="100%" />
  </a>
</p>

<p align="center">
  <strong>Atlas aberto e bilíngue (PT-BR / EN) de Ciência da Computação</strong> — do ábaco e do transistor até sistemas distribuídos, compiladores e IA, um passo por vez, direto no navegador.
</p>

<p align="center">
  <a href="https://knowyourcs.pages.dev"><img src="https://img.shields.io/badge/acessar-knowyourcs.pages.dev-1c1917?style=flat-square&labelColor=b45309" alt="Site online" /></a>
  <a href="https://github.com/mefelosc/know-your-cs/actions/workflows/ci.yml"><img src="https://github.com/mefelosc/know-your-cs/actions/workflows/ci.yml/badge.svg" alt="CI" /></a>
  <img src="https://img.shields.io/badge/idioma-PT--BR%20%7C%20EN-44403c?style=flat-square" alt="PT-BR e EN" />
  <a href="LICENSE"><img src="https://img.shields.io/badge/licen%C3%A7a-MIT-44403c?style=flat-square" alt="Licença MIT" /></a>
</p>

### 👉 Acesse agora: **[https://knowyourcs.pages.dev](https://knowyourcs.pages.dev)**

> Gratuito, sem login, sem anúncios, sem backend e compatível com modo offline (PWA). Seu progresso fica salvo apenas no seu navegador (`localStorage`), com backup JSON em **Ajustes ⚙**.

---

## Por que este projeto existe?

Quem tenta estudar Ciência da Computação por conta própria — ou até durante a graduação — costuma esbarrar em dois problemas:

1. **Paralisia por excesso de escolha:** dezenas de cursos, listas infinitas de links e livros concorrendo pela sua atenção ao mesmo tempo. No Know Your CS, a tela mostra apenas o **Caminho Essencial** (verbete direto, 1 vídeo curado, 1 leitura online, 1 prática e o quiz). Todo o restante fica guardado a um clique na gaveta **"Aprofundar mais"**.
2. **Matérias desconexas:** disciplinas ensinadas como ilhas isoladas, sem explicar como uma destrava a próxima. Aqui a jornada é **bottom-up**, costurada entre campos para que você entenda por que está estudando cada peça e onde ela vai se encaixar adiante.

Todo o currículo foi desenhado do zero como um atlas autoral: verbetes em seis etapas, laboratórios executáveis, simuladores, quizzes de domínio e vídeos narrados construídos para ensinar computação como um todo coerente.

---

## Por dentro do atlas

| Vitrine inicial (tema escuro) | Jornada conectada dos 32 campos |
| :---: | :---: |
| <img src=".github/assets/preview-home.webp" alt="Tela inicial do Know Your CS em tema escuro" width="100%" /> | <img src=".github/assets/preview-jornada.webp" alt="Página da Jornada com as 7 Partes e o trilho vertical dos 32 campos" width="100%" /> |
| **Verbete em Modo Foco com *Tente antes de ler* e *Margem Viva*** | **Simuladores interativos no navegador** |
| <img src=".github/assets/preview-bloco.webp" alt="Verbete da-tecla-ao-pixel com selo de Dica à margem e cartão Tente antes de ler" width="100%" /> | <img src=".github/assets/preview-pratica.webp" alt="Bancada interativa de portas lógicas com tabela-verdade em tema escuro" width="100%" /> |

---

## O que você vai encontrar

- **32 campos em 7 Partes (00–06) e 393 blocos bilíngues (PT-BR e EN)** — cada verbete segue uma escada didática fixa (história, por dentro, na prática, onde se encaixa, armadilhas e exemplo guiado).
- **64 vídeos documentais (32 em PT-BR + 32 em EN)** — em 1080p, com pílulas clicáveis de capítulo, legendas `.vtt` e transcrição completa.
- **3.930 questões com critério de domínio** — 10 questões por bloco, em 3 partes. O único portão para avançar é **100% no quiz** (com ordem e alternativas embaralhadas a cada nova tentativa) e revisão espaçada com **FIRe** em `/revisao`.
- **367 laboratórios executáveis no navegador** — 323 JavaScript, 31 Python (Pyodide), 7 SQL offline, 5 simuladores de CPU e 1 Regex.
- **51 simuladores interativos e 81 diagramas SVG** para visualizar conceitos abstratos na prática.
- **32 projetos guiados** com checklist persistido localmente — um projeto principal por campo.
- **Margem Viva** nos 32 blocos flagship (notas curtas à margem com intuições e armadilhas, sem poluir o texto principal).
- **Livro-base por campo** (com livros complementares recolhidos) e **2.354 recursos curados** (922 vídeos, 894 leituras online e 538 livros).

---

## Como começar

- **Começando do zero:** abra **[knowyourcs.pages.dev](https://knowyourcs.pages.dev)** e siga a trilha sequencial a partir da Parte 00. A matemática (`c1`) e a Caixa de Ferramentas do Campo 0 ficam abertas sob demanda desde o primeiro dia.
- **Já programa:** vá em **Ajustes ⚙ → Navegação livre** para abrir todos os 32 campos e 393 blocos sem alterar seu `%` real de domínio, ou faça o diagnóstico rápido de lacunas em **`/diagnostico`**.
- **Trocar idioma ou tema (claro/escuro):** tudo fica em **Ajustes ⚙** no topo da página.

---

## Use e mande seu feedback!

Este projeto foi construído para ser **usado de verdade** — e o que mais ajuda ele a ficar melhor é o relato de quem abriu um campo e tentou estudar.

Se você testar o atlas, por favor **[abra uma Issue no GitHub](https://github.com/mefelosc/know-your-cs/issues/new)** (em português ou inglês; iniciantes e pessoas experientes são igualmente bem-vindos). Todo retorno conta:

- **Conteúdo:** algum conceito confuso, erro técnico, explicação rasa ou tradução estranha em algum bloco ou questão;
- **Links e prática:** vídeo, leitura, legenda, simulador ou laboratório que não abriu ou se comportou de forma inesperada;
- **Experiência de uso:** conforto no celular ou no desktop, legibilidade, acessibilidade ou ritmo de estudo;
- **Relato geral:** o que funcionou bem, onde você travou ou o que te faria abandonar o estudo ali.

Se curtir a ideia, uma ⭐ no repositório também ajuda outras pessoas a descobrirem o atlas.

---

## Rodar localmente

Feito com SvelteKit, TypeScript e Tailwind CSS. Se quiser executar ou contribuir localmente:

```bash
git clone https://github.com/mefelosc/know-your-cs.git
cd know-your-cs
npm install
npm run dev
```

Outros comandos úteis:

- `npm test` — roda a suíte de testes
- `npm run check` — verifica os tipos do projeto
- `npm run build` — gera a versão de produção em `build/`

---

## English

**Know Your CS** is a free, bilingual (PT-BR / EN), static Computer Science atlas built to take learners from the abacus and transistors to distributed systems, compilers, and AI — one step at a time, with zero login, zero ads, and full offline PWA support.

Try it at **[https://knowyourcs.pages.dev](https://knowyourcs.pages.dev)** (switch language to English in the **⚙** menu). It includes **32 fields / 393 blocks**, **64 narrated 1080p field videos** with captions, **3,930 quiz questions** (100% mastery gate + FIRe spaced repetition), **367 browser-runnable labs**, **51 interactive simulators**, **81 SVG diagrams**, and **32 guided projects**.

If you give it a try, please **[open an Issue](https://github.com/mefelosc/know-your-cs/issues/new)** in English or Portuguese with bugs, unclear explanations, broken links, translation fixes, or study impressions.

---

## Licença

MIT — veja [`LICENSE`](LICENSE).
