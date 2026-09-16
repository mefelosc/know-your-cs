# Fusões propostas (6 pares), aguardando aval do dono

A auditoria achou 6 pares que ensinam a mesma disciplina duas vezes, em blocos vizinhos.
Fundir = manter o sobrevivente, portar o que só o outro tem e apagar o duplicado (com quiz,
capa e vídeos). Nada foi apagado: cada fusão mexe em conteúdo e espera a sua palavra.

## c4b: memoria-cache + hierarquia-memoria -> sobrevive memoria-cache
- Veredito: duplicata
- O que se repete: Mesmo campo, posições vizinhas (10 e 11 de 18) e mesmo syllabus: pirâmide registrador→cache→RAM→disco, localidade temporal/espacial, linha de cache de 64 B, hit/miss e o padrão de acesso linha x coluna. As etapas se emparelham (A2≈B1, A3≈B2, A4) e só a prosa é diferente.
- Portar antes de apagar: Sobrevive `memoria-cache` (6 etapas, código linha x coluna, história 1965/1968, capa e quiz próprios); some `hierarquia-memoria`. Dele devem entrar: a tabela de latências em ns/µs/ms com o argumento de custo da SRAM ('por que não construir tudo rápido'), os dois vídeos PT (UNIVESP aula 11 e DesCOMPlica, melhores que o 'Nand2Tetris: projeto 3' atual) e as leituras. Se nada disso for portado perde-se a tabela de latências, o argumento econômico e os dois vídeos; corrigir depois as menções a `hierarquia-memoria` no texto de `benchmark-profiling` e `predicao-desvios`.

## c11: streaming-kafka + mensageria-streaming -> sobrevive streaming-kafka
- Veredito: duplicata
- O que se repete: Mesmo syllabus em quase todas as etapas: tópico/partição/ordem por chave, offset/retenção/replay, grupos e rebalance, as três semânticas de entrega e compactação. Cinco das seis etapas de `streaming-kafka` têm equivalente em `mensageria-streaming` (A1≈B1/B2, A2≈B2/B5, A3≈B4, A4≈B3/B5, A6≈B6).
- Portar antes de apagar: Sobrevive `mensageria-streaming` (mais completo: fila x log, desbalanceamento de chave, incidente de rebalance, fronteira do exactly-once, kcat) e some `streaming-kafka`; repontar o `requires` de `armazenamento-distribuido`, hoje apontando para streaming-kafka. Devem entrar do outro: o consumidor idempotente com `seen`/`set`, a simulação de log/offset/poll e o gancho de tolerância a falhas (disjuntores/backpressure). Se não for portado, perde-se o código de dedup e a simulação de offset (o 'vídeo' Confluent é página, não vídeo — não portar como vídeo).

## c12: forense-incidentes + resposta-incidentes -> sobrevive forense-incidentes
- Veredito: duplicata
- O que se repete: Mesma disciplina duas vezes, com títulos espelhados ('Forense e resposta a incidentes' x 'Resposta a incidentes e forense aplicada'): preparação/playbook, conter sem desligar a máquina, cadeia de custódia, relatório/postmortem e o alerta de não reiniciar aparecem nos dois (A1≈B1, A2≈B1/B3, A4≈B5, A5≈B4). B acrescenta o ciclo NIST, triagem e volatilidade; A acrescenta linha do tempo, backup 3-2-1 e
- Portar antes de apagar: Sobrevive `forense-incidentes` (é requerido por `privacidade-lgpd` e pelo próprio `resposta-incidentes`; e é o 9/13, então remover o 13/13 do fim do campo não desloca os outros blocos) e some `resposta-incidentes`. Devem entrar: ciclo NIST de 6 fases, triagem evento x incidente, a lista de ordem de volatilidade, comunicação e prazos legais, postmortem blameless com dono e prazo e o código de triagem (ps/ss/journalctl). Se nada for portado perde-se exatamente esse material — método forense, drill de hash, timeline e backup 3-2-1 continuam no sobrevivente.

## c13: arvores-ensembles + arvores-boosting -> sobrevive arvores-ensembles
- Veredito: duplicata
- O que se repete: Os dois títulos prometem a mesma coisa ('Árvores e ensembles: random forest e boosting' x 'Árvores e boosting: random forest, XGBoost e LightGBM') e o corpo confirma: impureza/poda, bagging, random forest, boosting e importância são ensinados nos dois (A Etapas 2–4 ≈ B Etapas 1–3). Um deles é supérfluo.
- Portar antes de apagar: Sobrevive `arvores-ensembles` (posição 5, logo após `ml-classico`, onde o assunto é devido; tem história, exercício de Gini e é elo da cadeia) e some `arvores-boosting`. Devem entrar do outro: XGBoost/LightGBM (valores ausentes, dado tabular), as faixas de hiperparâmetros, early stopping e o quadro árvores x redes. Se nada for portado, perde-se o recorte prático de gradient boosting e as faixas de hiperparâmetros; história, impureza, poda e o guiado de Gini seguem no sobrevivente (alternativa simétrica: manter `arvores-boosting` e portar história/impureza/poda/Gini — o critério é a posição na 

## c11: consistencia-cap + replicacao-consistencia -> sobrevive consistencia-cap
- Veredito: duplicata
- O que se repete: Cobrem o mesmo núcleo: modelos de consistência do linearizável ao eventual (A Etapa 1 ≈ B Etapa 3), CAP e PACELC (A Etapa 2 ≈ B Etapa 4) e a conta de quórum R+W>N (A Etapa 7 ≈ B Etapa 2); 'consistência eventual converge quando as escritas param' aparece nos dois.
- Portar antes de apagar: Sobrevive `consistencia-cap` (bloco 4: é o dono do tema e é requerido por `relogios-distribuidos`; o 11 não é requerido por ninguém) e some `replicacao-consistencia`. Devem entrar: garantias por sessão/read-your-writes, quem resolve conflitos (LWW/CRDT) e a medição em produção (replicação síncrona no Postgres, pg_stat_replication). Se nada for portado, perde-se o exemplo SQL de medição de atraso e o recorte por sessão; modelos, CAP/PACELC e Jepsen seguem no sobrevivente.

## c12: seguranca-pratica + pentest-red-team -> sobrevive seguranca-pratica
- Veredito: duplicata
- O que se repete: Duas versões do mesmo ritual de pentest, quase seção a seção: autorização/escopo assinado, reconhecimento, explorar com impacto contido, relatório com evidência e severidade, reteste (A 1–4 ≈ B 1–3/5–6). B acrescenta a distinção pentest x red team e as métricas de cobertura.
- Portar antes de apagar: Sobrevive `seguranca-pratica` (bloco 4; é requerido por `owasp-top10`, `seguranca-software` e pelo próprio `pentest-red-team`) e some `pentest-red-team` (13/13, não requerido por ninguém). Devem entrar: regras de engajamento detalhadas, recon passivo x enumeração com o código whois/headers, o quadro pentest x red team e as métricas de cobertura/tempo de detecção. Se nada for portado, perde-se exatamente esse quarteto; história, recon, prova de impacto, relatório e engenharia social continuam no sobrevivente.

## Como eu faria
1. Portar para o sobrevivente os trechos exclusivos (texto, vídeos, leituras) nos dois idiomas.
2. Repontar quem depende do removido (`requires`) para o sobrevivente.
3. Remover o bloco de `data/articles.*.json`, `data/quiz-v2.*.json`, `data/curriculum.*.json`, `data/covers.json`, `src/lib/fields.ts` e da faixa de trilha.
4. Gates completos + conferir a contagem de blocos do campo.