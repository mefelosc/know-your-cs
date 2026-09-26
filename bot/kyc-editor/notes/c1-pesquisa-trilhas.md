# C1: pesquisa das trilhas (matemática) e do método

Data da pesquisa: 2026-09-26 (UTC). Idioma: PT-BR.
Escopo: (1) como as rotas famosas tratam matemática; (2) a bancada do C1 (o que se ENSINA de método); (3) as cinco capacidades ao final do Campo 1; (4) fontes de problemas com gabarito para linkar nos verbetes.

Regra do projeto mantida: **rota se cita, bancada se ensina**. Nada de currículo alheio copiado: as rotas aparecem como mapa e como próximo passo, e o C1 ensina a própria bancada.
Nenhuma URL abaixo é inventada: todas foram abertas nesta sessão (curl ou urllib, User-Agent de navegador) e devolveram HTTP 200, com as ressalvas anotadas na seção 6. Nomes de livros sem URL aparecem sem link, por regra.

Estado atual do C1 (contexto do redesenho): 15 blocos, na ordem `fracoes-porcentagem`, `potencias-raizes`, `algebra-basica`, `funcoes-e-graficos`, `notacao-matematica`, `logica-discreta`, `conjuntos-funcoes`, `teoria-numeros`, `prob-estatistica`, `algebra-linear`, `calculo-otimizacao`, `combinatoria-inducao`, `recorrencias-series`, `grafos-intro`, `big-o`.
Hoje o campo tem **15 trilhas de um bloco cada** (`src/lib/trilhas.ts`), ou seja, a leitura na tela é fila, não mapa. A seção 7 traz uma proposta de agrupamento.
O C0 entrega antes: piso aritmético, bits, proposições e conectivos, pseudocódigo (Python começa no C2); o bloco `como-estudar` do C0 já ensina ritual de 25 minutos, recuperação ativa e revisão D+1/D+3/D+7. O C1 acrescenta o método ESPECÍFICO de matemática, sem repetir isso.

## 1. Como as rotas famosas tratam matemática

### 1.1 Teach Yourself CS (TYSCS)

- Matemática é o **quarto dos nove assuntos** da ordem oficial (Programação, Arquitetura, Algoritmos e Estruturas, **Matemática para CC**, Sistemas Operacionais, Redes, Bancos, Linguagens e Compiladores, Sistemas Distribuídos), com a regra do guia: 100 a 200 horas por assunto, livro **ou** vídeo, idealmente os dois.
- Justificativa declarada: "computação é um ramo crescido da matemática aplicada"; estudar direto dá vantagem competitiva sobre quem ignora.
- Escopo que ele desenha: a área mais relevante é a **matemática discreta** (o oposto de contínua), e o alvo realista é **lógica, combinatória e probabilidade, teoria dos conjuntos, teoria dos grafos e um pouco de teoria dos números** que sustenta a criptografia. **Álgebra linear** entra como área adicional, pela importância em computação gráfica e aprendizado de máquina.
- Progressão sugerida: começar pelas **notas de aula de László Lovász** (mais acessíveis e intuitivas que textos formais), passar para o livro **Mathematics for Computer Science** (notas longas do curso 6.042J) e usar as **videoaulas do 6.042J** como vídeo recomendado de discreta. Em álgebra linear: primeiro **Essence of Linear Algebra**, depois o livro e as videoaulas do Strang.
- Habilidade operacional: o guia **não é para quem nunca programou**, mas não exige nada de matemática formal antes.

O que o C1 deve CITAR: o mapa de assuntos, a ordem discreta-primeiro, o alvo "entendimento funcional" de lógica, contagem, probabilidade, conjuntos, grafos e um pouco de números, e a progressão intuição (Lovász/3B1B) → formal (MCS/Strang). Citar como horizonte de anos, nunca como conteúdo do C1.

O que o C1 deve ENSINAR ele mesmo: a bancada da seção 2. Do TYSCS sai apenas a confirmação de escopo (o que é matemática "para CC" e o que não é).

### 1.2 OSSU (Open Source Society University)

- **Pré-requisito de matemática**: "high school math" (álgebra, geometria, pré-cálculo). A página `pre-college math` detalha uma sequência linear com prova final por etapa: Aritmética (20 semanas), Pré-álgebra (14), Álgebra 1 (19), Geometria (25), Álgebra 2 (28), Trigonometria (18), Pré-cálculo (26). Ela recomenda revisar pelo The College Prep School e completar prática extra no **Khan Academy**, com a instrução explícita de **pausar o vídeo e resolver a maior parte dos problemas por conta própria**.
- **Core math** (obrigatório, dentro do Core CS): Cálculo 1A (Diferenciação, 13 semanas, 6-10h/semana), 1B (Integração, 13 semanas), 1C (Sistemas de coordenadas e séries infinitas, 6 semanas) pelo **MIT Open Learning Library** (alternativa: OCW 18.01SC) e **Mathematics for Computer Science 6.042J** (13 semanas, 5h/semana, pré-requisito Cálculo 1C).
- Temas listados no Core math: `discrete mathematics`, `mathematical proofs`, `basic statistics`, `O-notation`, `discrete probability`. A justificativa escrita: discreta é pré-requisito e vizinha de algoritmos e estruturas de dados, e **cálculo prepara para a discreta e desenvolve maturidade matemática**.
- O próprio OSSU lista soluções para os psets do 6.042: repositório com soluções de 2015/2019, repositório dos problemas de 2010 e a página de assignments de 2005 (com gabarito).
- **Processo**: seguir o Core de cima para baixo, pulando só o que já se domina com certeza; e "uma opção popular é fazer **os cursos de matemática em paralelo** com os cursos introdutórios". É exatamente a ideia da tagline do nosso C1.
- **Advanced math** (eletivas): Essence of Linear Algebra, 18.06SC (Álgebra Linear, 14 semanas, 12h/semana), 18.335J (Métodos numéricos), Introdução à Lógica Formal (forall x), Probability (Stat 110, Harvard).

O que o C1 deve CITAR: a divisão pré-requisito/Core/Avançado, a lista de temas, a regra de paralelismo e os cursos de destino (6.042J, 18.06SC, Stat 110, 18.335J, forall x). Citar como destino depois do campo.

O que o C1 deve ENSINAR ele mesmo: o piso de pré-cálculo que o OSSU pressupõe (álgebra, funções, notação) e a bancada de prova e contagem que ele cobra sem ensinar antes do 6.042J.

### 1.3 CS50 (Harvard)

- **Não existe trilha de matemática no CS50**. A matemática aparece dentro dos problemas, quando o problema cobra:
  - Semana 3 (Algoritmos): notação assintótica **O, Ω, Θ**, busca linear e binária, ordenações, recursão.
  - Semana 4 (Memória): **hexadecimal** como representação.
  - Problem sets: `credit` (algoritmo de **Luhn**, validação por **módulo 10**), `cash` (troco com abordagem gulosa), `readability` (índice de legibilidade com aritmética), `tideman` (grafos e detecção de ciclos), `speller` (tabela hash).
  - CS50 AI, Semana 2 (Uncertainty): **probabilidade, probabilidade condicional, variáveis aleatórias, independência, regra de Bayes**, probabilidade conjunta, redes bayesianas, amostragem, cadeias e modelos de Markov.
- Perfil declarado: curso para "concentrators and non-concentrators alike", dois terços dos alunos nunca estudaram CC antes.

O que o C1 deve CITAR: o enquadramento "a matemática aparece porque o problema cobra" (Luhn como gancho concreto de aritmética modular; big-O como fecho do campo; Bayes como porta da incerteza) e o padrão de correção por exatidão mais estilo. Citar como motivação, não como currículo.

O que o C1 deve ENSINAR ele mesmo: o que o CS50 usa pronto (contagem, congruência, custo assintótico, probabilidade discreta), na ordem do campo e com prova curta, que o CS50 não ensina.

### 1.4 MIT OCW: o que cada curso oferece de graça

| Curso | O que abre de graça | Gabarito | Uso no C1 |
|---|---|---|---|
| 6.042J Mathematics for Computer Science, Fall 2010 | Videoaulas completas, readings, recitações, 12 problem sets em PDF, exames | Exames e soluções de exame (a solução do exame final não está disponível); **psets sem solução** | Rota principal de discreta e prova: assistir e resolver psets |
| 6.042J, Fall 2005 | Notas de aula e a mesma ementa, em versão mais antiga | **Problem sets COM soluções em PDF** e exames com solução | Fonte de psets com gabarito para prova, indução, conjuntos, congruências |
| Mathematics for Computer Science (livro do curso) | PDF integral do livro (notas de aula do 6.042J) | Exercícios sem gabarito no corpo | Leitura densa de referência (citar, não importar) |
| 6.042J no Open Learning Library | Versão autoinstrucional do curso, com problemas para praticar no ritmo do aluno | Feedback do próprio ambiente | Alternativa sem data fixa para quem quer disciplina de curso |
| 18.06SC Linear Algebra, Fall 2011 | Videoaulas completas do Strang, problem sets por sessão, **problem-solving videos**, exames | **Cada sessão tem problem set e solução** (ex.: `ses1-1sol`) | Rota de álgebra linear: aprofundar depois do bloco `algebra-linear` |
| 18.06 Linear Algebra, Spring 2010 | Curso clássico do Strang com exames | Tipos de recurso confirmados: **Problem Set Solutions** e Exam Solutions | Segunda porta de álgebra linear |
| 6.041 / 6.041SC Probabilistic Systems Analysis | Videoaulas, notas, recitações, tutoriais, problem sets | **Problem sets com solução** e exames com solução | Rota de probabilidade depois do bloco `prob-estatistica` |
| 18.01SC Single Variable Calculus | Curso completo com vídeos, psets e exames (alternativa do OSSU para o Cálculo 1A a 1C) | Tipos de recurso confirmados: **Problem Set Solutions** e Exam Solutions | Base de cálculo para quem quiser formalizar |
| 18.02SC Multivariable Calculus | Curso completo | Tipos de recurso confirmados: **Problem Set Solutions** e Exam Solutions | Cálculo multivariável para ML e gráficos (citação) |
| 18.05 Introduction to Probability and Statistics, Spring 2022 | Aulas (slides e leituras), **problem sets com soluções e corretor interativo** no Open Learning Library, exames, materiais de R e applets | Problem sets com solução | Estatística de verdade depois do C1 (citação) |
| 6.006 Introduction to Algorithms, Fall 2011 | Curso completo de algoritmos | Tipos de recurso confirmados: **Problem Set Solutions** e Exam Solutions | Ponte citada para o campo de algoritmos (já usada no C0) |

O que o C1 deve CITAR: os cursos acima como destino, com a informação prática de onde há gabarito (2005 e 6.041 para psets; 18.06SC por sessão; 18.05 com corretor).
O que o C1 deve ENSINAR ele mesmo: a versão curta e suficiente dessas matérias que o resto do atlas cobra (o piso do campo), mais a bancada de método.

### 1.5 Khan Academy

- Cursos gratuitos de matemática, do elementar ao superior, com exercícios de correção automática, dicas e resolução passo a passo, e acompanhamento de domínio. Existe versão em português.
- É a fonte de revisão que o OSSU indica para o pré-cálculo e que o guia da Susan Rigetti indica para revisar base antes do currículo.
- Limite honesto: ensina conta e procedimento, **não ensina a escrever prova** nem substitui problem set com solução escrita para comparar raciocínio.
- Ressalva de verificação: o site é uma aplicação de página única (SPA). Até um caminho inexistente devolve 200 (testado), então **não há deep link confiável por HTTP**: vale só a porta de entrada (seção 6). Os cursos ficam citados por nome (fundamentos, álgebra, trigonometria, pré-cálculo, cálculo, álgebra linear, estatística e probabilidade) e qualquer link para um curso específico deve ser conferido no navegador antes de entrar em verbete.

### 1.6 Consenso da comunidade sobre "how to self-study math"

Fontes conhecidas e verificáveis (todas com URL na seção 6):

| Fonte | Autor / ano | O que defende |
|---|---|---|
| So You Want to Study Mathematics | Susan Rigetti, 2022 | Roteiro de livros na ordem de um curso universitário (cálculo, introdução a provas, álgebra linear, álgebra, análise, EDO/EDP, eletivas). "Resolver os problemas é o único jeito de entender matemática": não há atalho. Alerta que gabarito de exercícios selecionados mostra a resposta e não o caminho, e que é melhor fazer todos; se for pesquisar a solução, tentar várias vezes antes. Khan Academy para pré-requisito; Math Stack Exchange e Project Euler como complemento |
| Mathematics for the adventurous self-learner | Neil Sainsbury, 2020 | No começo, escolher **livros com exercícios e soluções** (o feedback é o que permite aprender com o erro e destravar); preferir livros com boa exposição quando se estuda sozinho; alternar conteúdo difícil e fácil; pausas e caminhadas resolvem problema travado; MIT OCW para desemperrar; comunidades (/r/math, AoPS, Stack Exchange); a matemática da universidade troca a conta mecânica por lógica, dedução e raciocínio |
| There's more to mathematics than rigour and proofs | Terence Tao, 2007 | Três estágios: **pré-rigoroso** (intuitivo, por exemplos e cálculo), **rigoroso** (formal, provas, definições) e **pós-rigoroso** (a intuição volta, agora sustentada pelo rigor). A passagem para o rigoroso é a que costuma ser traumática, e ela é normal |
| Ask yourself dumb questions, and answer them! / Write down what you've done | Terence Tao | Testar o que acontece ao **retirar uma hipótese**, procurar caso especial e degenerado, tentar outro método para a mesma prova; e **escrever** todo argumento interessante em esboço, porque escrever testa se o entendimento é real e libera memória |
| Augmenting Long-term Memory; Using spaced repetition systems to see through a piece of mathematics | Michael Nielsen, 2018 e 2019 | Memória como escolha: prática distribuída (o esquecimento medido por Ebbinghaus) e repetição espaçada com Anki; "chunks" explicam parte da fluência dos experts; o SRS serve para **aprofundar** matemática, com cartões que cobram o porquê de uma definição simples (o exemplo do sinal de igual) |
| How To Study Math | Paul Dawkins, Paul's Online Math Notes | Três ideias grandes: **matemática não é esporte para espectador** (fazer, não assistir), **entender o princípio** por trás da fórmula em vez de decorar, e matemática é **cumulativa** (o que faltou antes volta a cobrar). Depois disso, notas, dever, prova e aprender com o próprio erro |
| Learning How to Learn | Barbara Oakley, Coursera | Modo focado e modo difuso, formação de blocos (chunking), ilusão de competência (reler não é saber) e prática espaçada. Curso aberto na Coursera (auditoria gratuita) e um dos mais conhecidos da plataforma |
| r/learnmath (wiki da comunidade) | comunidade | Consenso operacional do subreddit de quem estuda matemática sozinho: refazer exercício sem olhar, usar livro com resposta, pedir ajuda com a tentativa já feita |
| The Napkin project | Evan Chen | Projeto de livro livre "de visão geral" para o self-learner que quer subir de nível: pássaro, não microscópio, com o mapa das áreas antes do detalhe |

Síntese do consenso (o que as fontes concordam, em ordem de importância):

1. **O estudo é resolver problema**, não ler matemática (Dawkins, Rigetti, Sainsbury).
2. **Feedback cedo**: no início, fonte com gabarito; depois de tentar, não antes (Sainsbury, Rigetti).
3. **Concreto antes do abstrato**: caso pequeno, exemplo, desenho; depois definição e prova (Tao, estágio pré-rigoroso; 3B1B como versão moderna).
4. **Escrever é entender**: prova escrita e esboço de argumento, não só leitura (Tao; apêndice de escrita de provas do Sundstrom).
5. **Espaçar**: revisão distribuída, com ou sem software (Nielsen; o C0 já ensina o ritmo, o C1 aplica a derivações e provas).
6. **Higiene de hipótese**: contra-exemplo, caso-limite e "o que acontece se eu tirar esta hipótese" (Tao; capítulo de disproof do Book of Proof).
7. **Alternar difícil e fácil, e descansar** (Sainsbury); procurar comunidade quando travar (Sainsbury, OSSU, r/learnmath).

### 1.7 Síntese: citar contra ensinar (Campo 1)

| Tema do C1 | C1 ENSINA (bancada mínima) | C1 CITA (rota, como próximo passo) |
|---|---|---|
| Base numérica e algébrica | Fração e porcentagem do mundo real; potência e raiz; equação; função como entrada e saída; gráfico como dado | Khan Academy (revisão de base), pré-cálculo do OSSU |
| Notação matemática | Ler em voz alta: símbolo, índice, somatório, produto, conjunto, quantificador | Mathematics for Computer Science (capítulos de notação e provas), Book of Proof (capítulos 1 e 2) |
| Lógica e prova | Prova curta (direta, contrapositiva, contradição, indução simples) e contra-exemplo | 6.042J (2005 e 2010), Book of Proof, Sundstrom; forall x (lógica formal) |
| Conjuntos e funções | Pertencer, relacionar e transformar sem perder a definição | 6.042J readings; análise real só muito depois |
| Teoria dos números | Divisibilidade, primos, congruência módulo n (e o gancho do Luhn do CS50) | 6.042J (congruências), capítulo 11 do Book of Proof, criptografia no campo próprio |
| Probabilidade e estatística | Probabilidade discreta, condicional, esperança, média e desvio, armadilhas (independência, taxa-base) | CS50 AI Semana 2, 6.041 e 18.05, Stat 110 |
| Álgebra linear | Vetor e matriz como transformação; produto, sistema, o que é posto e por que importa | 3B1B (Essence), 18.06SC do Strang, 18.335J |
| Cálculo e otimização | Taxa de variação, derivada como inclinação, gradiente e descida para minimizar | 18.01SC, 18.02SC, cursos de ML depois |
| Combinatória e indução | Contar sem enumerar, princípio multiplicativo, combinações, indução | Capítulos 3 e 10 do Book of Proof; psets de 2005 |
| Recorrências e séries | Reconhecer e fechar recorrência simples; série geométrica e somatório | 6.042J (somas e recorrências), 6.006 |
| Grafos | Nó, aresta, grau, caminho, e quando o problema pede grafo | 6.006, CLRS, campos de algoritmos e sistemas |
| Complexidade (big-O) | Comparar custo, achar o termo dominante, O, Ω e Θ no papel | CLRS capítulo 3 e 6.006 (o rigor formal depois) |
| Método de estudo | A bancada da seção 2 (prova, contra-exemplo, exemplo concreto, psets com gabarito, caderno, revisão espaçada) | TYSCS (100 a 200h por tema), OSSU (paralelismo e planilha), CS50 (problema como motivação) |

## 2. A bancada do C1 (o que se ENSINA de método)

### 2.1 O que já é do C0 e o que o C1 acrescenta

| C0 (`como-estudar`) já ensina | O C1 acrescenta (matemática) |
|---|---|
| Ritual de 25 minutos: ver com pergunta, anotar, praticar, revisar | A prática vira **problem set com gabarito** e a revisão vira **refazer a prova de memória** |
| Recuperação ativa (fechar o texto e explicar) | Recuperação de **derivação**: reproduzir o argumento no papel, não reconhecer o texto |
| Revisão espaçada D+1, D+3, D+7 | Intervalos aplicados ao **caderno de provas** e a cartões de definição e fórmula |
| Portfólio de conhecimento, projeto pequeno por campo | **Caderno de provas e de erros** como artefato do campo |
| Evitar reler e sublinhar | Evitar "ler a solução e achar que entendeu": tentar antes, conferir depois, refazer a variante |

### 2.2 Os seis itens da bancada (o que cada bloco ensina, com a origem citada)

| # | Item | Como o C1 ensina | Origem citada (rota) | Onde entra |
|---|---|---|---|---|
| 1 | **Escrever prova curta** | Estrutura mínima de uma prova de 5 a 10 linhas: enunciado em uma frase, o que se sabe (hipóteses), o que se quer (tese), definições envolvidas, o argumento em passos, fecho. Modelo de prova por tipo: direta, contrapositiva, contradição, indução | Apêndice A do Sundstrom (diretrizes de escrita de prova); capítulos 4 a 8 do Book of Proof | `logica-discreta`, `conjuntos-funcoes`, `teoria-numeros`, `combinatoria-inducao` |
| 2 | **Contra-exemplo** | Reflexo antes de provar: testar n = 0, 1, 2, um caso pequeno desenhado, um caso de borda. Se a afirmação cair, o contra-exemplo é a resposta; se aguentar, o teste virou intuição para a prova | Capítulo 9 do Book of Proof (Disproof, Counterexamples); Tao (retirar hipótese, testar caso especial) | `logica-discreta`, `teoria-numeros`, `combinatoria-inducao` |
| 3 | **Exemplo concreto antes do abstrato** | Ordem fixa: caso pequeno numérico, padrão, definição, notação, generalização. Nunca começar pela definição seca | Estágios de Tao (pré-rigoroso antes do rigoroso); 3B1B e Better Explained como referência de intuição | Todos os blocos, com destaque em `funcoes-e-graficos`, `notacao-matematica`, `algebra-linear`, `prob-estatistica` |
| 4 | **Prática deliberada com problem sets** | Ciclo: sessão sem consulta, conferir no gabarito, nomear o erro (conta, definição ou estratégia), refazer do zero uma variante, voltar em D+3 e D+7. Regra de ouro: tentar várias vezes antes de olhar a solução | Sainsbury (livro com solução no começo); Rigetti (resolver é o único jeito); OSSU (pausar o vídeo e fazer os problemas) | Todos os blocos; fonte na seção 4 |
| 5 | **Caderno de provas e de erros** | Uma página por problema: enunciado, primeira tentativa, onde travou, gabarito, lição em uma frase, variante para refazer. Serve como memória externa e como matéria-prima da revisão | Tao (Write down what you've done); Sundstrom (diretrizes de escrita) | A partir de `logica-discreta`, mantido até o fim do campo |
| 6 | **Revisão espaçada aplicada à matemática** | Revisar refazendo a derivação e a prova de memória, não relendo; cartões de definição, fórmula e porquê; fila do caderno de provas em D+1/D+3/D+7 (ritmo herdado do C0) | Nielsen (Anki, chunks, prática distribuída, SRS para matemática) | Fecho de cada bloco; revisão de campo |

Observação de fronteira: o item 6 não repete o C0, ele muda o objeto. Lá se revisa conteúdo; aqui se revisa **produção** (a prova, a derivação, o contra-exemplo). E o item 1 é o mais "novo" do campo: nenhuma rota ensina isso antes do 6.042J, e o atlas cobra prova em vários campos seguintes.

### 2.3 Software de apoio: citado, não ensinado

Regra: nenhum bloco do C1 vira aula de software. As ferramentas são citadas dentro do conteúdo, com o papel de conferir intuição ou conta.

| Ferramenta | Para que serve no C1 | Regra de uso |
|---|---|---|
| Desmos | Ver a função mudando, testar parâmetro, checar gráfico antes de formalizar | Confere intuição; não substitui desenho à mão no caderno |
| GeoGebra | Geometria e álgebra juntas, planilha e cálculo em um só lugar | Idem; útil quando o problema é geométrico |
| Wolfram Alpha | Conferir conta, fatoração, derivada e solução passo a passo | Só depois de tentar; o passo a passo é para achar o erro, não para copiar a resposta |
| Anki | Repetição espaçada de definições, fórmulas e porquês | Opcional; o caderno de provas é o artefato principal |

O que o C1 NÃO deve importar: aulas de software, psets alheios copiados, ε-δ, medida e integração formal, provas de álgebra linear abstrata, métodos numéricos. Tudo isso mora nas rotas citadas (seção 1) e em campos próprios.

## 3. Capacidades ao final do Campo 1 (proposta de cinco)

No espírito da lista do C0 (cada item é uma capacidade verificável, não um tópico):

| # | Capacidade | Critério de saída (prova de que sabe) | Blocos que cobram | Onde isso continua |
|---|---|---|---|---|
| 1 | **Ler e escrever prova curta** | Escrever uma prova de 5 a 10 linhas com hipóteses, tese, definições e fecho, e apontar o que faltou numa prova alheia com um caso não coberto | `logica-discreta`, `conjuntos-funcoes`, `teoria-numeros` | 6.042J, Sundstrom, Book of Proof |
| 2 | **Provar por indução e fechar recorrências** | Provar por indução (base, hipótese, passo) e resolver uma recorrência simples sem decorar fórmula, conferindo os primeiros termos | `combinatoria-inducao`, `recorrencias-series` | 6.042J (indução), 6.006 (análise de algoritmos) |
| 3 | **Contar e modelar incerteza sem enumerar** | Dizer quantos casos existem e com que chance sem listar todos; calcular uma probabilidade condicional e explicar a diferença entre "possível" e "provável" | `prob-estatistica`, `combinatoria-inducao` | 6.041, 18.05, Stat 110 |
| 4 | **Ler e escrever notação matemática e traduzir para pseudocódigo** | Traduzir um somatório ou uma definição por conjuntos para pseudocódigo e vice-versa; ler "para todo" e "existe" sem trocar o significado | `notacao-matematica`, `conjuntos-funcoes`, `grafos-intro` | MCS (livro do 6.042J), campos de algoritmos |
| 5 | **Precificar um algoritmo e desconfiar do resultado** | Comparar dois algoritmos pelo termo dominante com O, Ω e Θ, e testar a conclusão em um caso pequeno antes de aceitar | `big-o`, `recorrencias-series`, `potencias-raizes` | CLRS, 6.006, campo de algoritmos |

Justificativa da escolha: as cinco cobrem o que o resto do atlas consome de matemática (prova em campos de teoria, contagem e probabilidade em ML e análise, notação em algoritmos, custo em todo lugar) e cada uma tem uma tarefa de saída observável, além de deixar explícito o que fica de fora do campo (cálculo formal, álgebra linear provada, estatística inferencial) como citação.

## 4. Fontes de problemas com gabarito (para linkar nos verbetes)

Critério de entrada: URL aberta nesta sessão (HTTP 200, seção 6) e gabarito existente ou feedback verificável. Fonte sem gabarito entra marcada como "sem gabarito".

### 4.1 Prova, discreta e indução (o miolo do C1)

| Fonte | O que traz | Gabarito | Onde serve no C1 |
|---|---|---|---|
| MIT 6.042J, Fall 2005 (OCW) | Problem sets do curso inteiro, em PDF, com página de assignments organizada por sessão | **Sim, solução em PDF por problem set** | Prova, indução, conjuntos, congruências, contagem: a melhor fonte oficial com gabarito |
| MIT 6.042J, Fall 2010 (OCW) | 12 problem sets em PDF, videoaulas e readings | Psets **sem solução**; exames com solução | Prática extra; exames como autoavaliação |
| Mathematics for Computer Science (livro do 6.042J) | Livro completo em PDF, com exercícios ao longo dos capítulos | Sem gabarito no corpo | Referência de leitura para quem quiser o texto formal por trás do bloco |
| 6.042J no MIT Open Learning Library | Curso autoinstrucional com problemas e ambientação de curso | Feedback do ambiente | Alternativa para quem quer ritmo de curso |
| Book of Proof (Richard Hammack) | Livro completo em PDF gratuito, do zero até provas, relações, funções e cardinalidade; capítulo 9 é dedicado a disproof e contra-exemplos | **Sim, seção de soluções no fim do livro** (exercícios ímpares, organizada por seção) | Fonte primária de prova curta e contra-exemplo |
| Mathematical Reasoning: Writing and Proof (Ted Sundstrom, GVSU) | Livro livre com apêndice de diretrizes de escrita de prova e exercícios por capítulo | **Apêndice C: respostas e dicas de exercícios selecionados** | Escrita de prova (item 1 da bancada) |
| Discrete Mathematics: An Open Introduction, 4ª ed. (Oscar Levin) | Livro livre, lógica e prova primeiro, depois grafos e contagem; exercícios interativos | **Apêndices A (dicas) e B (soluções selecionadas)** | Prática de indução, contagem e grafos |
| Repositórios de soluções do 6.042 (spamegg1, frevib) | Soluções de terceiros para as edições 2015/2019 e problemas de 2010 | Sim, mas **não oficial** | Último recurso quando a fonte oficial não tem gabarito |

### 4.2 Base, álgebra, cálculo, álgebra linear, probabilidade e estatística

| Fonte | O que traz | Gabarito | Onde serve no C1 |
|---|---|---|---|
| MIT 18.06SC Linear Algebra (OCW) | Problem sets por sessão, videoaulas e problem-solving videos | **Solução por sessão** (ex.: `ses1-1sol`) | Álgebra linear: praticar depois do bloco |
| MIT 6.041 / 6.041SC | Problem sets e exames com solução, videoaulas, recitações e tutoriais | **Sim** | Probabilidade: praticar depois do bloco |
| MIT 18.05 Spring 2022 | Problem sets com solução e corretor interativo, exames, applets | **Sim** | Estatística de verdade (citação) |
| OpenStax (matemática) | Livros-texto livres (pré-cálculo, cálculo, estatística e outros); a chave de respostas fica no fim de cada livro, conferir na edição adotada | Chave no próprio livro (conferir a edição) | Base e revisão de álgebra e funções |
| Paul's Online Math Notes | Aulas curtas e listas de problemas de álgebra, trigonometria e cálculo, com seção de como estudar | **Sim, solução por problema** | Piso algébrico e revisão de base |
| Khan Academy | Exercícios com dicas e resolução passo a passo e acompanhamento de domínio | Feedback automático (sem prova escrita) | Revisão de base; ver ressalva de deep link na seção 6 |
| LibreTexts (matemática) | Biblioteca de livros livres por assunto | Varia por livro | Consulta, quando o livro específico não estiver em outra fonte |

### 4.3 Fontes em português

| Fonte | O que traz | Gabarito | Onde serve no C1 |
|---|---|---|---|
| OBMEP: Provas e Soluções | Provas de todas as edições, com soluções, do nível escolar ao olímpico | **Sim** | Problemas de contagem, divisibilidade e prova em PT-BR |
| OBMEP: Banco de Questões | Questões catalogadas por assunto, com busca | Sim (resolução no banco) | Treino dirigido por tema |
| Portal da Matemática (IMPA/OBMEP) | Videoaulas em português por assunto, com material de apoio | Exercícios no material de apoio (conferir no curso escolhido) | Aula em PT-BR quando o texto em inglês travar (diretriz do projeto: preferir PT) |

### 4.4 Laboratórios de problema (para citar, não para cobrar)

| Fonte | O que traz | Gabarito | Uso |
|---|---|---|---|
| Project Euler | Problemas de matemática e programação em ordem de dificuldade | **Sem solução oficial** (verificação de resposta) | Motivação e prática; entra como citação, porque o gabarito comentado não existe |
| AoPS (wiki e fórum) | Problemas, provas e discussões de solução | Discussão da comunidade | Consulta quando o caminho da prova travar |

## 5. URLs verificadas (HTTP 200 em 2026-09-26)

Verificação com User-Agent de navegador e seguimento de redirect (`curl -L` ou urllib).

| URL | Status | Uso nesta nota |
|---|---|---|
| https://teachyourselfcs.com/ | 200 | Rota: ordem dos nove temas e seção de matemática |
| https://cs.ossu.dev/ | 200 | Rota: currículo Intro, Core, Avançado e projeto final |
| https://github.com/ossu/computer-science | 200 | Rota: README com a grade de matemática e as soluções listadas |
| https://ossu.dev/precollege-math | 200 | Pré-requisito de matemática do OSSU (sequência linear e provas finais) |
| https://cs50.harvard.edu/x/ | 200 | Rota: CS50, semanas e ementa |
| https://cs50.harvard.edu/x/syllabus/ | 200 | Rota: regras e ementa do CS50 |
| https://cs50.harvard.edu/x/2026/weeks/3/ | 200 | Matemática no CS50: notação assintótica O, Ω, Θ |
| https://cs50.harvard.edu/x/2026/psets/1/credit/ | 200 | Luhn e módulo 10 como gancho concreto |
| https://cs50.harvard.edu/x/2026/psets/1/cash/ | 200 | Aritmética e abordagem gulosa |
| https://cs50.harvard.edu/x/2026/psets/2/readability/ | 200 | Aritmética em índice de legibilidade |
| https://cs50.harvard.edu/x/2026/psets/3/tideman/ | 200 | Grafos e ciclos |
| https://cs50.harvard.edu/x/2026/psets/5/speller/ | 200 | Hashing |
| https://cs50.harvard.edu/ai/weeks/2/ | 200 | CS50 AI: probabilidade, Bayes, Markov |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/ | 200 | Curso 6.042J 2010 (videoaulas, readings, psets, exames) |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/video_galleries/video-lectures/ | 200 | Videoaulas de discreta (as recomendadas pelo TYSCS) |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/assignments/ | 200 | 12 psets em PDF (sem solução) |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/pages/exams/ | 200 | Exames com solução (final sem solução) |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2010/resources/mit6_042jf10_assn01/ | 200 | Exemplo de pset individual (link direto para verbete) |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/ | 200 | Curso 6.042J 2005 |
| https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/pages/assignments/ | 200 | Psets com solução (a fonte oficial com gabarito) |
| https://courses.csail.mit.edu/6.042/spring18/mcs.pdf | 200 | Livro Mathematics for Computer Science (PDF livre) |
| https://openlearninglibrary.mit.edu/courses/course-v1:OCW+6.042J+2T2019/about | 200 | 6.042J autoinstrucional |
| https://openlearninglibrary.mit.edu/courses/course-v1:MITx+18.01.1x+2T2019/about | 200 | Cálculo 1A do OSSU |
| https://openlearninglibrary.mit.edu/courses/course-v1:MITx+18.01.2x+3T2019/about | 200 | Cálculo 1B do OSSU |
| https://openlearninglibrary.mit.edu/courses/course-v1:MITx+18.01.3x+1T2020/about | 200 | Cálculo 1C do OSSU |
| https://openlearninglibrary.mit.edu/courses/course-v1:MITx+18.05r_10+2022_Summer/about | 200 | 18.05 autoinstrucional |
| https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/ | 200 | Curso 18.06SC (Strang) |
| https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/resources/mit18_06scf11_ses1-1sol/ | 200 | Exemplo de solução de problem set por sessão |
| https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/pages/ax-b-and-the-four-subspaces/the-geometry-of-linear-equations/ | 200 | Exemplo de página de sessão (com pset e solução) |
| https://ocw.mit.edu/courses/18-06-linear-algebra-spring-2010/ | 200 | 18.06 clássico |
| https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/ | 200 | Curso 6.041 |
| https://ocw.mit.edu/courses/6-041-probabilistic-systems-analysis-and-applied-probability-fall-2010/pages/assignments/ | 200 | Psets com solução do 6.041 |
| https://ocw.mit.edu/courses/6-041sc-probabilistic-systems-analysis-and-applied-probability-fall-2013/ | 200 | 6.041SC |
| https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/ | 200 | Cálculo 1 variável (alternativa do OSSU) |
| https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/ | 200 | Cálculo multivariável |
| https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/ | 200 | Curso 18.05 viva (a edição de 2014 responde 404) |
| https://ocw.mit.edu/courses/18-05-introduction-to-probability-and-statistics-spring-2022/pages/problem-sets/ | 200 | Página de psets do 18.05 (com soluções e corretor interativo) |
| https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-fall-2011/ | 200 | 6.006 (ponte já citada no C0) |
| https://www.youtube.com/playlist?list=PLZHQObOWTQDPD3MizzM2xVFitgF8hE_ab | 200 | Essence of Linear Algebra (recomendada por TYSCS e OSSU) |
| https://cims.nyu.edu/~regev/teaching/discrete_math_fall_2005/dmbook.pdf | 200 | Notas de Lovász (ponto de partida do TYSCS) |
| https://www.khanacademy.org/math | 200 | Khan Academy (porta de entrada; SPA, ver ressalvas) |
| https://pt.khanacademy.org/math | 200 | Khan Academy em português |
| https://www.susanrigetti.com/math | 200 | Guia So You Want to Study Mathematics |
| https://susanrigetti.substack.com/p/so-you-want-to-study-math | 200 | Mesmo guia em versão de newsletter |
| https://neilwithdata.com/mathematics-self-learner.html | 200 | Ensaio de Sainsbury (livros com solução, alternância difícil e fácil) |
| https://terrytao.wordpress.com/career-advice/theres-more-to-mathematics-than-rigour-and-proofs/ | 200 | Estágios pré-rigoroso, rigoroso e pós-rigoroso |
| https://terrytao.wordpress.com/career-advice/ask-yourself-dumb-questions-and-answer-them/ | 200 | Perguntas "bobas", hipóteses e casos especiais |
| https://terrytao.wordpress.com/career-advice/write-down-what-youve-done/ | 200 | Escrever o argumento como teste de entendimento |
| https://augmentingcognition.com/ltm.html | 200 | Nielsen: memória de longo prazo, Anki, prática distribuída |
| https://cognitivemedium.com/srs-mathematics | 200 | Nielsen: repetição espaçada para ver através de um pedaço de matemática |
| https://tutorial.math.lamar.edu/Extras/StudyMath/HowToStudyMath.aspx | 200 | Dawkins: matemática não é esporte para espectador |
| https://www.coursera.org/learn/learning-how-to-learn | 200 | Oakley: modo focado e difuso, chunking, ilusão de competência |
| https://www.reddit.com/r/learnmath/wiki/index/ | 200 | Wiki da comunidade de quem estuda matemática sozinho |
| https://web.evanchen.cc/napkin.html | 200 | Napkin (mapa de matemática superior para self-learner) |
| https://betterexplained.com/ | 200 | Intuição antes da forma |
| https://richardhammack.github.io/BookOfProof/ | 200 | Página oficial do Book of Proof (PDF livre e sumário) |
| https://richardhammack.github.io/BookOfProof/Main.pdf | 200 | PDF do Book of Proof (com a seção de soluções) |
| https://scholarworks.gvsu.edu/books/9/ | 200 | Sundstrom, Mathematical Reasoning (versão 2.1, com apêndices de respostas) |
| https://scholarworks.gvsu.edu/books/24/ | 200 | Sundstrom, versão 3 |
| https://discrete.openmathbooks.org/dmoi4.html | 200 | Discrete Mathematics: An Open Introduction, 4ª edição |
| https://openstax.org/subjects/math | 200 | OpenStax, catálogo de matemática |
| https://openstax.org/details/books/precalculus-2e | 200 | Pré-cálculo (livro livre; chave de respostas no fim da edição) |
| https://openstax.org/details/books/calculus-volume-1 | 200 | Cálculo 1 |
| https://openstax.org/details/books/statistics | 200 | Estatística |
| https://math.libretexts.org/ | 200 | LibreTexts matemática |
| https://www.obmep.org.br/provas.htm | 200 | OBMEP: provas e soluções (PT-BR) |
| https://www.obmep.org.br/banco.htm | 200 | OBMEP: banco de questões (PT-BR) |
| https://portaldaobmep.impa.br/ | 200 | Portal da Matemática (videoaulas em PT-BR) |
| https://projecteuler.net/archives | 200 | Project Euler (sem solução oficial, só verificação) |
| https://artofproblemsolving.com/community | 200 | Comunidade AoPS |
| https://artofproblemsolving.com/wiki/index.php | 200 | Wiki AoPS |
| https://github.com/spamegg1/Math-for-CS-solutions | 200 | Soluções de terceiros do 6.042 (não oficial) |
| https://github.com/frevib/mit-cs-math-6042-fall-2010-problems | 200 | Repositório de problemas do 6.042 2010 (não oficial) |
| https://www.desmos.com/ | 200 | Software citado: gráfico |
| https://www.desmos.com/calculator | 200 | Software citado: calculadora gráfica |
| https://www.geogebra.org/ | 200 | Software citado: geometria e álgebra |
| https://www.geogebra.org/classic | 200 | Software citado: suíte clássica |
| https://www.wolframalpha.com/ | 200 | Software citado: conferência de conta |
| https://www.wolframalpha.com/examples/mathematics | 200 | Exemplos de matemática |
| https://ankiweb.net/about | 200 | Software citado: repetição espaçada |

## 6. Ressalvas de verificação (o que NÃO entrou como link)

- **Khan Academy é SPA**: um caminho inexistente (`/math/this-course-does-not-exist-xyz`, testado) também devolve 200. Por isso não há deep link para cursos específicos nesta nota: só `https://www.khanacademy.org/math` e `https://pt.khanacademy.org/math`; qualquer curso citado por nome deve ser conferido no navegador antes de virar link.
- **math.stackexchange.com**: devolve 403 à verificação automatizada desta rede (bloqueio anti-bot, mesmo padrão do precedente Berkeley já registrado no `AGENTS.md`). A página é viva no navegador, mas por regra ela fica citada **sem link**.
- **people.vcu.edu/~rhammack/BookOfProof/**: conexão falhou nesta rede (erro de certificado, código 000). O endereço vivo do Book of Proof é o do GitHub Pages (`richardhammack.github.io/BookOfProof/`), que responde 200 e é o link usado.
- **Página de assignments de 2005 do 6.042J**: o OSSU ainda aponta o esquema antigo de URL (`.../mathematics/6-042j-.../assignments/`), que hoje responde 404. A URL nova (`/courses/6-042j-mathematics-for-computer-science-fall-2005/pages/assignments/`) responde 200 e é a usada.
- **18.05**: o endereço de 2014 aparece em buscas mas responde 404; a edição viva e completa é a de **Spring 2022**, cuja página de psets fica em `/pages/problem-sets/` (não em `/pages/assignments/`, que responde 404).
- **6.042J 2010 não tem solução de pset**: os psets oficiais com gabarito estão na edição de **2005**; as soluções da edição nova são de terceiros (spamegg1, frevib), marcadas como não oficiais.
- **Project Euler não tem solução comentada oficial**: entra como laboratório de motivação, nunca como gabarito de estudo de prova.

## 7. Implicações para o redesenho do C1

1. **Trilhas**: o campo hoje tem 15 trilhas de um bloco. A pesquisa sustenta agrupar em quatro faixas contíguas (respeitando a ordem plana e o `requires`): (a) base numérica e algébrica (`fracoes-porcentagem` a `notacao-matematica`), (b) lógica e prova (`logica-discreta`, `conjuntos-funcoes`, `teoria-numeros`), (c) incerteza e transformação (`prob-estatistica`, `algebra-linear`, `calculo-otimizacao`), (d) contagem e custo (`combinatoria-inducao`, `recorrencias-series`, `grafos-intro`, `big-o`). É sugestão estrutural, não mudança de ordem.
2. **Bancada como bloco visível**: o método específico de matemática pede um lugar próprio (bloco novo de abertura ou capacidade transversal espalhada por `logica-discreta` e `notacao-matematica`); o critério é não repetir o ritual do `como-estudar` do C0, e sim cobrar prova, contra-exemplo, psets com gabarito e caderno de provas.
3. **Fontes de problema por bloco**: a seção 4 dá o link direto para cada tema; a regra é linkar a fonte (nunca copiar o pset) e preferir a versão com gabarito oficial quando existir (2005, 6.041, 18.06SC, 18.05).
4. **Citações mínimas e honestas**: nenhuma rota vira exercício do C1; as rotas aparecem como próximo passo, com a URL verificada, no mesmo padrão do C0.
5. **Paralelismo confirmado**: a tagline do campo ("pode correr em paralelo desde o início") tem respaldo explícito no OSSU, que recomenda fazer os cursos de matemática em paralelo com os introdutórios. Vale manter a formulação e usar essa fonte como justificativa de projeto.
