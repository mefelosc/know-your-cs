# Plano UX direto (swarm 2026-12-11, pedido do dono)

Objetivo: projeto **straightforward** — menos cliques pra ir/voltar das aulas,
ordem de estudo cristalina, recomendados visíveis onde a decisão acontece,
zero informação repetida, minimalista **e** estético. Inspirações: facul.dev
(checklist + overlay + flashcards + currículos), roadmap.sh, OSSU.

## Princípios (decisões já tomadas pelo dono)
- Fundamentos e materiais recomendados moram **dentro do bloco**; campo é
  navegação+triagem (drawer de prévia sem listas).
- Sem cadeado de acesso; ordem = sugestão forte (Sua vez, numeração contínua).
- Repetição = poluição: cada informação tem **um** lugar na tela.
- Nada de trilho horizontal, painel de zeros, ou chrome decorativo.

## Swarm de pesquisa (subagentes ember max, somente leitura)
- S1 facul.dev a fundo: página de módulo (checklist+overlay), currículos por
  semestre/eletivas, hubs de recursos, flashcards/quiz, provas, busca.
- S2 auditoria do nosso código: caminhos de clique home→campo→bloco→quiz→
  próximo; inventário de duplicações e chrome residual (arquivo:linha).
- S3 referências externas: roadmap.sh, OSSU, teachyourselfcs, padrões de
  navegação por teclado/command palette em produtos de estudo minimalistas.

## Passos de implementação (em ordem, 1 commit verde por passo)
- P1 Cliques no bloco: “Marcar todos os vistos” no Aprofunde-se; atalhos
  N/P (próximo/anterior) e 1/2/3 (abas) fora de campos; hints nos cartões.
- P2 Campo direto: fora a seção Escada (duplica trilhas+base); billboard
  enxuto (sem linha CAMPO N duplicada, sem milestone); numeração contínua
  dos blocos no campo inteiro (estilo facul 1–10); pill “Sua vez” também
  nos cartões de /campos.
- P3 Drawer com recomendação: primeira recomendação do bloco (vídeo) no
  lugar da nota genérica — triagem sem duplicar a lista (que mora no bloco).
- P4 Header enxuto: agrupar som/backup/tour/reset num menu ⚙ (estilo pedra);
  fileira visível só com logo, progresso, busca, Jornada, FAQ, tema, idioma.
- P5 Síntese do swarm: incorporar achados S1–S3 que couberem (trilha curta,
  currículos, hub de recursos, simulado) — decidir um por vez, sem inchar.
- P6 Polimento visual: espaçamentos, estados vazios, dark/mobile, foco visível.
- P7 Verificação final: test/check/build verdes, screenshots das telas-chave,
  preview 4173 atualizado, relatório ao dono.

## Critérios de aceite por passo
- `npm test` + `svelte-check` 0/0 + `build` verdes antes do commit.
- Nenhuma informação repetida na mesma tela; contagem de cliques
  home→aula→quiz→próxima-aula não aumenta (ideal: diminui).
