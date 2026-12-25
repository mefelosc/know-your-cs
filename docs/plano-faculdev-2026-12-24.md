# Plano — lições do facul.dev (2026-12-24)

Levantamento ao vivo de https://www.facul.dev (via Obscura: home, currículo MIT,
quizzes por tópico, provas universitárias, conceito do dia, teste “por onde
começo?” e My progress), comparado ao propósito do Know Your CS (atlas de
32 campos Partes 0–6, 388 blocos, cadeado sequencial, quiz 100%/80% parcial,
sem backend).

## Diagnóstico

- O facul.dev é um **agregador-curadoria** de recursos externos (cursos de
  universidades, livros, papers, talks, vagas) com prática leve acoplada
  (flashcards + quiz de 10 por tópico, provas reais adaptadas). Forte em
  *descoberta, hábito e portas por objetivo*; fraco em profundidade didática:
  sem verbete autoral em 6 etapas, sem pré-requisitos amarrados, sem portão de
  domínio, navegação livre.
- O Know Your CS é o inverso: **curso fechado e verificável** (conteúdo
  autoral bilíngue com paridade travada por testes, mídia conferida via
  oEmbed/API, ordem bottom-up com cadeado), mas sem gancho de retorno diário
  nem portas de entrada por objetivo além da estrada única.

## Adotado agora

1. **Conceito de hoje** (`src/lib/daily.ts` + `DailyConcept.svelte` na home):
   1 questão/dia, determinística pela data, sorteada entre blocos concluídos
   + o próximo passo aberto; 3 tentativas; estado só no navegador
   (`kyc-daily-v1`). Não mexe em progresso/XP e não abre campo — é
   aquecimento/retorno, não portão. Discreto, sem placar de volume (decisão
   do dono, 2026-12-24).
2. **Portas de entrada por objetivo** (`src/lib/tracks.ts`, seção em
   `/campos`): trilhas nomeadas (Base do zero; Entrevista & engenharia;
   Dados & IA; Sistemas, redes & nuvem) que apontam para o primeiro campo.
   O cadeado sequencial continua mandando — campo travado mostra a tela de
   cadeado; a trilha orienta, não destrava.
3. **Já existia (verificado, sem código novo):** “revisar só os que não
   soube” nos flashcards (`FlashcardDeck`), CTA único de continuar na home,
   busca global (⌘K), progresso só no navegador.
4. **Simulado por campo** (`src/lib/exam.ts` + rota `/simulado/[campoId]`):
   até 20 questões dos blocos já abertos do campo (concluídos + passo atual),
   embaralhadas por seed campo+dia, no `QuizPlayer` de sempre (cronômetro e
   revisão questão a questão). Treino puro: não mexe em progresso nem no
   cadeado. Link na página do campo.
5. **Certificado imprimível por campo** (rota `/certificado/[campoId]`):
   ao fechar 100% dos blocos do campo, página de certificado gerada no
   navegador (com nota ◐ se houver bloco parcial) e botão imprimir/PDF.
   Sem rank, sem conta. Link aparece no campo concluído.

## Fase 2 (curadoria/dados, um bloco/campo por vez)

- **Provas reais curadas** (USP, MIT, Berkeley, CMU) como leituras das
  Partes finais — cada URL conferida (HTTP 200/oEmbed) antes de entrar,
  na régua atual de recursos justificados.
- **Papers clássicos, talks e posts de engenharia por campo** na seção
  recolhida de livros/recursos do campo, com resumo de uma linha
  (“por que importa”), no mesmo padrão de curadoria dos vídeos.
## Não adotar (ferem decisões do dono)

- Diagnóstico pontuado / ranking / placar de volume na home.
- Afrouxar o cadeado sequencial ou navegação livre de hub agregador.
- Currículo por links externos sem conteúdo autoral verificável.
- Vagas e patrocínio com leaderboard enquanto o repo for privado/local
  (revisitar só na abertura pública — itens 5–6 da fila do `AGENTS.md`).
