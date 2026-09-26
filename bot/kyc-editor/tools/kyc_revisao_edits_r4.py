#!/usr/bin/env python3
"""Gera o lote R4 (quizzes) da revisão do zero do Campo 1.

Edits literais (old -> new) em data/quiz-v2.{pt,en}.json, um por item do
relatório bot/kyc-editor/notes/c1-revisao-quiz.json. Sem regex: spans exatos.
Preflight embutido: cada 'old' precisa existir exatamente 1x no arquivo cru.
"""
import json, pathlib, sys

ROOT = pathlib.Path(__file__).resolve().parents[3]
E = []

def ed(block, lang, old, new, why):
    E.append({"file": "quiz", "block": block, "lang": lang, "old": old, "new": new, "why": why})

def pair(left, right, new_left=None, new_right=None):
    old = '"left": "%s",\n          "right": "%s"' % (left, right)
    new = '"left": "%s",\n          "right": "%s"' % (new_left, new_right)
    return old, new

FRP = "fracoes-razoes-porcentagem"
PRL = "potencias-raizes-logaritmos"
ALG = "algebra-basica"
FRG = "funcoes-e-graficos"
LQ  = "logica-e-quantificadores"
PCE = "provas-e-contraexemplos"
CRF = "conjuntos-relacoes-funcoes"
INR = "inducao-e-recursao"
CBN = "contagem-e-combinatoria"
TN  = "teoria-numeros"
PR  = "prob-estatistica"
CALC= "calculo-otimizacao"
BO  = "big-o"
RDC = "recorrencias-divide-conquer"

# ============ PT ============
ed(FRP,"pt","70 reais, descontando dois cadernos do total","70 reais, dividindo 84 por seis em vez de sete","frp-q6: rota do 70")
ed(FRP,"pt","30%, o aumento em relação ao novo valor","30%, o aumento em reais sem virar porcentagem","frp-q7: troca de razões")
ed(FRP,"pt","13%, arredondando a conta para o inteiro","13%, o aumento medido sobre o novo valor","frp-q7: troca de razões")
ed(PRL,"pt","O dobro do número 81, multiplicado na sequência","O número que somado a ele mesmo dá 81","prl-q3: distrator com rota real")
ed(PRL,"pt","1/6, porque o expoente vira denominador da fração","1/3, porque o expoente vira denominador da fração","prl-q8: 1/6 não fecha")
ed(ALG,"pt","7, tirando 3 dos dois lados da igualdade","7, somando 3 ao 11 antes de dividir","alg-q4: rota do 7")
# frg-q2: retarget para papel do coeficiente linear
ed(FRG,"pt","O que a inversa de uma função faz?","Numa função do primeiro grau, o que o coeficiente linear indica?","frg-q2: retarget")
ed(FRG,"pt","Recebe a entrada e devolve a saída original","Quanto a reta sobe a cada passo da entrada","frg-q2: opção")
ed(FRG,"pt","Multiplica a entrada pelo coeficiente angular","O maior valor que a saída pode alcançar","frg-q2: opção")
ed(FRG,"pt","Desloca a curva uma unidade para cima","Onde a reta cruza o eixo horizontal","frg-q2: opção")
ed(FRG,"pt","Recebe a saída e devolve a entrada original","Onde a reta cruza o eixo vertical do gráfico","frg-q2: opção")
ed(FRG,"pt","A inversa desfaz o caminho: entra a saída, sai a entrada que a produziu.","O coeficiente linear é o valor de b: a saída quando a entrada é zero, o ponto em que a reta cruza o eixo vertical.","frg-q2: explicação")
# lq-q2
ed(LQ,"pt","Todos os arquivos do projeto não compilam","Existe um arquivo do projeto que compila","lq-q2: opções 0/1 equivalentes")
ed(LQ,"pt","Alguns arquivos do projeto compilam","Nenhum arquivo do projeto deixa de compilar","lq-q2: reescrever a 3")
ed(LQ,"pt","A negação de “para todo” é “existe um que falha”; “nenhum” é forte demais e diz outra coisa.","A negação de “para todo” é “existe um que falha”; “nenhum” é forte demais, e “existe um que compila” não diz nada sobre os demais arquivos.","lq-q2: explicação")
ed(LQ,"pt","Todo pedido recusado tinha código inválido","Existe pedido com código inválido que foi aceito","lq-q4: opção 3 era equivalente à correta")
# lq-q8: retarget para leitura de contrapositiva
ed(LQ,"pt","Qual é o erro na frase “a negação de todo pedido é válido é nenhum pedido é válido”?","Qual frase é a contrapositiva de “se ontem choveu, o chão está molhado”?","lq-q8: retarget")
ed(LQ,"pt","Nada, a frase está correta como está","Se o chão está molhado, ontem choveu","lq-q8: opção")
ed(LQ,"pt","A negação de “todo” é “algum não”, não “nenhum”","Se o chão não está molhado, ontem não choveu","lq-q8: opção")
ed(LQ,"pt","Falta quantificar o domínio dos pedidos na frase","Se ontem não choveu, o chão não está molhado","lq-q8: opção")
ed(LQ,"pt","A negação deveria manter o “todo” e negar só o corpo","Ontem choveu e o chão não está molhado","lq-q8: opção")
ed(LQ,"pt","O “nenhum” é forte demais: basta um pedido inválido para negar o “todo”, sem derrubar os demais.","A contrapositiva nega as duas partes e troca as pontas: “se o chão não está molhado, então não choveu ontem”. Recíproca e inversa não são equivalentes.","lq-q8: explicação")
ed(PCE,"pt","Qual frase derruba a afirmação “todo número primo é ímpar”?","Qual destes números derruba a afirmação “todo número primo é ímpar”?","pce-q2: enunciado vs opções")
ed(PCE,"pt","“se p então não q”, a chamada inversa do condicional","“não p logo não q”, a chamada inversa, que não é equivalente","pce-q3: rótulo da inversa")
ed(PCE,"pt","“não p logo não q”, que não é equivalente","“se p então não q”, a negação do condicional","pce-q3: rótulo da negação")
# pce-q7: retarget (unicidade x casos)
ed(PCE,"pt","Qual passo fecha a parte de unicidade da prova de que existe um único inteiro x com x + 2 = 5?","Para provar que n² + n é sempre par para todo inteiro, a prova por casos mais natural separa os inteiros em…","pce-q7: retarget")
ed(PCE,"pt","testar o valor x = 3 em várias calculadoras diferentes","positivos e negativos","pce-q7: opção")
ed(PCE,"pt","provar antes de tudo que nenhum inteiro resolve a equação","primos e compostos","pce-q7: opção")
ed(PCE,"pt","supor que a equação não tem solução inteira nenhuma","quadrados perfeitos e os demais","pce-q7: opção")
ed(PCE,"pt","supor x e y com x + 2 = 5 = y + 2 e concluir x = y","pares e ímpares","pce-q7: opção")
ed(PCE,"pt","A unicidade se fecha supondo dois objetos que cumprem a propriedade e mostrando que são o mesmo.","Com n par, n² + n vira par + par; com n ímpar, ímpar + ímpar, que também dá par. Os dois casos cobrem todos os inteiros.","pce-q7: explicação")
ed(PCE,"pt","a hipótese da tese é difícil; a negação dela é fácil","provar a tese direto é difícil; a contrapositiva transforma o problema em algo fácil","pce-q10: par p2")
ed(CRF,"pt","Numa relação, um mesmo aluno aparece com duas notas. O que se conclui?","Numa relação, dois alunos aparecem com a mesma nota. O que se conclui?","crf-q5: enunciado vs gabarito")
# crf-q8: retarget para diferença de conjuntos
ed(CRF,"pt","Você somou os tamanhos de dois conjuntos e contou alguns elementos duas vezes. Qual conta corrige isso?","O conjunto A − B contém…","crf-q8: retarget")
ed(CRF,"pt","Subtrair os elementos da interseção","os elementos que estão em B e não em A","crf-q8: opção")
ed(CRF,"pt","Somar os elementos da interseção","os elementos que estão em A e não em B","crf-q8: opção")
ed(CRF,"pt","Multiplicar pelos elementos da união","os elementos que estão em A ou em B","crf-q8: opção")
ed(CRF,"pt","Dividir pelos elementos da interseção","os elementos que estão nos dois ao mesmo tempo","crf-q8: opção")
ed(CRF,"pt","|A ∪ B| = |A| + |B| − |A ∩ B|: a interseção é subtraída justamente para desfazer a dupla contagem.","A − B fica com quem está em A e fora de B: a diferença remove de A tudo que também aparece em B.","crf-q8: explicação")
# inr-q6: retarget (onde a forte é necessária)
ed(INR,"pt","Na indução forte, o que o passo pode supor?","Em qual prova a indução forte é a ferramenta necessária?","inr-q6: retarget")
ed(INR,"pt","Que vale apenas para o valor k isolado","Somar os primeiros n ímpares e chegar a n²","inr-q6: opção")
ed(INR,"pt","Que vale para k + 1, sem passar pelo k","Mostrar que o dominó derruba a fileira inteira","inr-q6: opção")
ed(INR,"pt","Que vale para todo inteiro, sem precisar provar","Somar 1 + 2 + ... + n e chegar a n(n+1)/2","inr-q6: opção")
ed(INR,"pt","Que vale para todos os valores de 1 até k","Decompor todo inteiro maior que 1 em fatores primos","inr-q6: opção")
ed(INR,"pt","A indução forte acumula: o passo pode usar todos os casos anteriores, e não só o vizinho.","Ali o passo precisa de um fator qualquer menor que k, não só do k − 1: é exatamente o que a hipótese forte libera.","inr-q6: explicação")
ed(INR,"pt","A afirmação de que n² + n + 41 é sempre primo falha em qual valor?","Qual é o menor valor de n que derruba a afirmação de que n² + n + 41 é sempre primo?","inr-q8: contraexemplo mínimo")
ed(INR,"pt","Ela vale de n = 0 a n = 39; em n = 40 o resultado é 1681, que é 41². Testar não é provar.","O contraexemplo mínimo derruba: vale de n = 0 a n = 39, e em n = 40 o resultado é 1681 = 41². Testar não é provar.","inr-q8: explicação")
# cbn-q8: retarget (permutação circular)
ed(CBN,"pt","Pegadinha: no comitê de 3 entre 8, por que a conta de 336 é dividida por 6?","Pegadinha: quantas arrumações diferentes existem para 5 pessoas numa mesa redonda, se girar a mesa não cria arrumação nova?","cbn-q8: retarget")
ed(CBN,"pt","Porque 6 é o número de pessoas que sobra","120, por 5!","cbn-q8: opção")
ed(CBN,"pt","Porque cada trio foi contado em 3! ordens","24, por (5 − 1)!","cbn-q8: opção")
ed(CBN,"pt","Porque a divisão mantém o resto igual a zero","60, pela metade de 5!","cbn-q8: opção")
ed(CBN,"pt","Porque o comitê tem exatamente 6 vagas","25, por 5 ao quadrado","cbn-q8: opção")
ed(CBN,"pt","Isso mesmo: contar com ordem infla cada grupo pelo fatorial das posições internas, 3! = 6, e dividir desfaz a contagem dupla.","Isso mesmo: em roda não existe o primeiro lugar, então fixe uma pessoa e arrume as outras quatro: (5 − 1)! = 24.","cbn-q8: explicação")
# tn-q4: par novo
ed(TN,"pt",'"question": "MDC(48, 18) é…",\n      "options": [\n        "12",\n        "9",\n        "2",\n        "6"\n      ],','"question": "MDC(252, 105) é…",\n      "options": [\n        "42",\n        "7",\n        "105",\n        "21"\n      ],',"tn-q4: par 252/105")
ed(TN,"pt","Isso mesmo: o Euclides desce 48 → 18 → 12 → 6 → 0 e o último resto não nulo é 6. Errou? Refaça os restos no papel.","Isso mesmo: o Euclides desce 252 → 105 → 42 → 21 → 0 e o último resto não nulo é 21. Errou? Refaça os restos no papel.","tn-q4: explicação")
ed(TN,"pt","Elevar o menor número ao maior e tirar o resto","Dividir sempre o menor pelo maior, sem trocar a ordem","tn-q5: distrator sem sentido")
ed(PR,"pt",'"correctIndex": 3,\n      "explanation": "Testar vinte hipóteses infla o erro: com 5% de corte, o acaso entrega um falso positivo quase de graça. Corrija por múltiplas comparações."','"correctIndex": 0,\n      "explanation": "Testar vinte hipóteses infla o erro: com 5% de corte, o acaso entrega um falso positivo quase de graça. Corrija por múltiplas comparações."',"pr-q8: gabarito na opção errada")
ed(CALC,"pt","No topo da curva, bem longe do centro","No ponto x = 2, onde a curva sobe mais rápido","calc-q6: distrator impossível")
# bo-q5: retarget (comparações não óbvias)
ed(BO,"pt","Do mais rápido ao mais lento, com n grande, a escada é…","Com n grande, qual destas comparações está correta?","bo-q5: retarget")
ed(BO,"pt","O(1), O(log n), O(n), O(n²)","O(n log n) cresce mais devagar que O(n²)","bo-q5: opção")
ed(BO,"pt","O(2ⁿ), O(n²), O(n), O(1)","O(n²) cresce mais devagar que O(n log n)","bo-q5: opção")
ed(BO,"pt","O(n), O(1), O(log n), O(n!)","O(log n) cresce mais rápido que O(n)","bo-q5: opção")
ed(BO,"pt","O(n²), O(n), O(n log n), O(1)","O(n) e O(n log n) são a mesma classe","bo-q5: opção")
ed(BO,"pt","Constante < log < linear < quadrático < exponencial: decore a escada nesta ordem.","Para n grande, n log n fica entre n e n²: cresce mais que a linear e menos que a quadrática.","bo-q5: explicação")
# rdc-q1: retarget (recorrência x fórmula fechada)
ed(RDC,"pt","O que uma recorrência define?","Qual é a diferença entre a recorrência e a fórmula fechada?","rdc-q1: retarget")
ed(RDC,"pt","Uma lista fixa de valores, calculada uma única vez","A fórmula fechada só vale para os primeiros termos","rdc-q1: opção")
ed(RDC,"pt","Um gráfico com os valores da entrada, desenhado","As duas são a mesma coisa escrita de dois jeitos","rdc-q1: opção")
ed(RDC,"pt","Cada termo a partir dos anteriores, com um caso base","A recorrência constrói passo a passo; a fechada entrega o termo direto em função de n","rdc-q1: opção")
ed(RDC,"pt","Uma soma infinita de parcelas que nunca termina","Só a fórmula fechada pode ser provada por indução","rdc-q1: opção")
ed(RDC,"pt","Cada termo sai dos anteriores, e o caso base ancora o começo: sem ele a definição gira no vazio.","Recorrência é receita passo a passo, termo sobre termo; a fórmula fechada entrega o termo direto, sem percorrer os anteriores.","rdc-q1: explicação")
ed(RDC,"pt","8, dobrando o valor do termo anterior","8, contando um passo além do pedido","rdc-q3: razão do 8")
ed(RDC,"pt","13, somando mais um passo na sequência","13, contando dois passos além do pedido","rdc-q3: razão do 13")
ed(RDC,"pt","16, o dobro da torre de quatro discos","30, o dobro da torre de quatro discos","rdc-q6: 2×15=30")
ed(RDC,"pt","31, o dobro de quinze discos mais um","31, o dobro dos quinze movimentos, mais um","rdc-q6: quinze movimentos")
o,n = pair("T(n) = T(n/2) + 1","O(log n), a busca binária","T(n) = 2·T(n/2) + n²","O(n²), o trabalho se concentra no topo")
ed(RDC,"pt",o,n,"rdc-q10: p1")
o,n = pair("T(n) = 2·T(n/2) + n","O(n log n), o merge sort","T(n) = T(n/2) + n","O(n), a soma dos níveis fecha em 2n")
ed(RDC,"pt",o,n,"rdc-q10: p2")
o,n = pair("T(n) = T(n−1) + 1","n passos, uma varredura","T(n) = T(n/4) + 1","O(log n), cada passo corta a entrada em quatro")
ed(RDC,"pt",o,n,"rdc-q10: p4")

# ============ EN ============
ed(FRP,"en","70 reals, removing two notebooks from the total","70 reais, dividing 84 by six instead of seven","frp-q6: rota do 70")
ed(FRP,"en","60 reals, from the price of each notebook","60 reais, from the price of each notebook","frp-q6: reais")
ed(FRP,"en","72 reals, adding up the two known values","72 reais, adding up the two known values","frp-q6: reais")
ed(FRP,"en","12 reals, the price of a single notebook only","12 reais, the price of a single notebook only","frp-q6: reais")
ed(FRP,"en","Seven notebooks cost 84 reals. How much do five identical notebooks cost?","Seven notebooks cost 84 reais. How much do five identical notebooks cost?","frp-q6: reais")
ed(FRP,"en","Each notebook costs 84 ÷ 7 = 12 reals, and five of them give 12 × 5 = 60.","Each notebook costs 84 ÷ 7 = 12 reais, and five of them give 12 × 5 = 60.","frp-q6: reais")
ed(FRP,"en","30%, the increase measured against the new value","30%, the increase in reais taken as a percentage","frp-q7: troca de razões")
ed(FRP,"en","13%, rounding the account to the nearest integer","13%, the increase measured against the new value","frp-q7: troca de razões")
ed(FRP,"en","A 200-real bill became 230. What was the percentage change?","A 200-reais bill became 230. What was the percentage change?","frp-q7: reais")
ed(FRP,"en","12 reals, the value of the discount applied","12 reais, the value of the discount applied","frp-q5: reais")
ed(FRP,"en","28 reals, the price minus the discount","28 reais, the price minus the discount","frp-q5: reais")
ed(FRP,"en","30 reals, rounding the discount downwards","30 reais, rounding the discount downwards","frp-q5: reais")
ed(FRP,"en","37 reals, taking only three off the price","37 reais, taking only three off the price","frp-q5: reais")
ed(FRP,"en","A 40-real product with a 30% discount sells for how much?","A 40-reais product with a 30% discount sells for how much?","frp-q5: reais")
ed(FRP,"en","Thirty per cent of 40 gives a 12-real discount, and 40 minus 12 leaves the price at 28.","Thirty per cent of 40 gives a discount of 12 reais, and 40 minus 12 leaves the price at 28.","frp-q5: reais")
ed(ALG,"en","7, because 8 reals are left at the end","7, because 8 reais are left at the end","alg-q5: reais")
ed(ALG,"en","With 50 reals and notebooks at 6 reals, how many notebooks can you buy?","With 50 reais and notebooks at 6 reais, how many notebooks can you buy?","alg-q5: reais")
ed(PRL,"en","The double of the number 81, multiplied in sequence","The number that added to itself gives 81","prl-q3: distrator com rota real")
ed(PRL,"en","1/6, because the exponent becomes the denominator","1/3, because the exponent becomes the denominator","prl-q8: 1/6 não fecha")
ed(ALG,"en","7, taking 3 off both sides of the equality","7, adding 3 to 11 before dividing","alg-q4: rota do 7")
ed(FRG,"en","What does the inverse of a function do?","In a first-degree function, what does the linear coefficient indicate?","frg-q2: retarget")
ed(FRG,"en","Takes the input and returns the original output","How much the line rises per step of the input","frg-q2: opção")
ed(FRG,"en","Multiplies the input by the angular coefficient","The largest value the output can reach","frg-q2: opção")
ed(FRG,"en","Shifts the curve one unit upwards","Where the line crosses the horizontal axis","frg-q2: opção")
ed(FRG,"en","Takes the output and returns the original input","Where the line crosses the vertical axis of the graph","frg-q2: opção")
ed(FRG,"en","The inverse undoes the path: the output goes in, the input that produced it comes out.","The linear coefficient is the value of b: the output when the input is zero, the point where the line crosses the vertical axis.","frg-q2: explicação")
ed(LQ,"en","All the files in the project do not compile","There exists a file in the project that compiles","lq-q2: opções equivalentes")
ed(LQ,"en","Some of the files in the project compile","No file in the project fails to compile","lq-q2: reescrever a 3")
ed(LQ,"en","The negation of “for all” is “there exists one that fails”; “none” is too strong and says something else.","The negation of “for all” is “there exists one that fails”; “none” is too strong, and “one that compiles” says nothing about the remaining files.","lq-q2: explicação")
ed(LQ,"en","Every rejected order had an invalid code","There exists an order with an invalid code that was accepted","lq-q4: opção 3 era equivalente à correta")
ed(LQ,"en","What is wrong with the sentence “the negation of every order is valid is no order is valid”?","Which sentence is the contrapositive of “if it rained yesterday, the ground is wet”?","lq-q8: retarget")
ed(LQ,"en","Nothing, the sentence is correct as it stands","If the ground is wet, it rained yesterday","lq-q8: opção")
ed(LQ,"en","The negation of “all” is “some not”, not “none”","If the ground is not wet, it did not rain yesterday","lq-q8: opção")
ed(LQ,"en","The sentence is missing the domain of the orders","If it did not rain yesterday, the ground is not wet","lq-q8: opção")
ed(LQ,"en","The negation should keep the “all” and negate only the body","It rained yesterday and the ground is not wet","lq-q8: opção")
ed(LQ,"en","“None” is too strong: a single invalid order negates the “all”, without bringing the others down.","The contrapositive negates both parts and swaps the ends: “if the ground is not wet, then it did not rain yesterday”. The converse and the inverse are not equivalent.","lq-q8: explicação")
ed(PCE,"en","Which sentence brings down the claim “every prime number is odd”?","Which of these numbers brings down the claim “every prime number is odd”?","pce-q2: enunciado vs opções")
ed(PCE,"en","“if p then not q”, the so-called inverse of the conditional","“not p therefore not q”, the so-called inverse, which is not equivalent","pce-q3: rótulo da inversa")
ed(PCE,"en","“not p therefore not q”, which is not equivalent","“if p then not q”, the negation of the conditional","pce-q3: rótulo da negação")
ed(PCE,"en","Which step closes the uniqueness part of the proof that there is exactly one integer x with x + 2 = 5?","To prove that n² + n is always even for every integer, the natural proof by cases splits the integers into…","pce-q7: retarget")
ed(PCE,"en","test the value x = 3 on several different calculators","positive and negative","pce-q7: opção")
ed(PCE,"en","prove first of all that no integer solves the equation","prime and composite","pce-q7: opção")
ed(PCE,"en","suppose the equation has no integer solution at all","perfect squares and the rest","pce-q7: opção")
ed(PCE,"en","suppose x and y with x + 2 = 5 = y + 2 and conclude x = y","even and odd","pce-q7: opção")
ed(PCE,"en","Uniqueness closes by supposing two objects that fulfill the property and showing they are the same.","With n even, n² + n becomes even + even; with n odd, odd + odd, which is even again. The two cases cover every integer.","pce-q7: explicação")
ed(PCE,"en","the hypothesis of the thesis is hard; its negation is easy","proving the thesis directly is hard; the contrapositive turns it into an easy one","pce-q10: par p2")
ed(CRF,"en","In a relation, one student shows up with two grades. What follows?","In a relation, two students show up with the same grade. What follows?","crf-q5: enunciado vs gabarito")
ed(CRF,"en","You added the sizes of two sets and counted some elements twice. Which count fixes that?","The set A − B contains…","crf-q8: retarget")
ed(CRF,"en","Subtracting the elements of the intersection","the elements that are in B and not in A","crf-q8: opção")
ed(CRF,"en","Adding the elements of the intersection","the elements that are in A and not in B","crf-q8: opção")
ed(CRF,"en","Multiplying by the elements of the union","the elements that are in A or in B","crf-q8: opção")
ed(CRF,"en","Dividing by the elements of the intersection","the elements that are in both at the same time","crf-q8: opção")
ed(CRF,"en","|A ∪ B| = |A| + |B| − |A ∩ B|: the intersection is subtracted exactly to undo the double count.","A − B keeps whoever is in A and out of B: the difference removes from A everything that also shows up in B.","crf-q8: explicação")
ed(INR,"en","In strong induction, what may the step assume?","In which proof is strong induction the necessary tool?","inr-q6: retarget")
ed(INR,"en","That it holds only for the single value k","Summing the first n odd numbers to reach n²","inr-q6: opção")
ed(INR,"en","That it holds for k + 1 straight away","Showing that a domino topples the whole row","inr-q6: opção")
ed(INR,"en","That it holds for every integer, unproved","Summing 1 + 2 + ... + n to reach n(n+1)/2","inr-q6: opção")
ed(INR,"en","That it holds for every value from 1 up to k","Factoring every integer greater than 1 into primes","inr-q6: opção")
ed(INR,"en","Strong induction accumulates: the step may use every earlier case, not only the neighbour.","There the step needs an arbitrary factor smaller than k, not just k − 1: that is exactly what the strong hypothesis unlocks.","inr-q6: explicação")
ed(INR,"en","The claim that n² + n + 41 is always prime fails at which value?","What is the smallest n for which the claim that n² + n + 41 is always prime fails?","inr-q8: contraexemplo mínimo")
ed(INR,"en","It holds from n = 0 to n = 39; at n = 40 the result is 1681, which is 41². Testing is not proving.","The smallest counterexample is the sharpest: it holds from n = 0 to n = 39, and at n = 40 the result is 1681 = 41². Testing is not proving.","inr-q8: explicação")
ed(CBN,"en","Gotcha: in the committee of 3 out of 8, why is the count of 336 divided by 6?","Gotcha: how many different arrangements do 5 people have around a round table, if rotating the table creates no new arrangement?","cbn-q8: retarget")
ed(CBN,"en","Because 6 is the number of people left over","120, by 5!","cbn-q8: opção")
ed(CBN,"en","Because each trio was counted in 3! orders","24, by (5 − 1)!","cbn-q8: opção")
ed(CBN,"en","Because division keeps the remainder at zero","60, by half of 5!","cbn-q8: opção")
ed(CBN,"en","Because the committee has exactly 6 slots","25, by 5 squared","cbn-q8: opção")
ed(CBN,"en","That is it: counting with order inflates each group by the factorial of internal positions, 3! = 6, and dividing undoes the double count.","That is it: in a circle there is no first seat, so fix one person and arrange the other four: (5 − 1)! = 24.","cbn-q8: explicação")
ed(TN,"en",'"question": "GCD(48, 18) is…",\n      "options": [\n        "12",\n        "9",\n        "2",\n        "6"\n      ],','"question": "GCD(252, 105) is…",\n      "options": [\n        "42",\n        "7",\n        "105",\n        "21"\n      ],',"tn-q4: par 252/105")
ed(TN,"en","That is it: Euclid walks 48 → 18 → 12 → 6 → 0 and the last non-zero remainder is 6. Missed it? Redo the remainders on paper.","That is it: Euclid walks 252 → 105 → 42 → 21 → 0 and the last non-zero remainder is 21. Missed it? Redo the remainders on paper.","tn-q4: explicação")
ed(TN,"en","Raising the smaller to the larger and taking the remainder","Always dividing the smaller by the larger, without swapping the order","tn-q5: distrator sem sentido")
ed(TN,"en","Modulo p prime, with a coprime to p","With p prime and a coprime to p","tn-q8: opção clipeada")
ed(TN,"en","That is it: both hypotheses count, a prime modulus and a clear of the multiples of p. Modulo 15, the rule already fails.","That is it: both hypotheses count, a prime modulus and an a coprime to p. Modulo 15, the rule already fails.","tn-q8: explicação quebrada")
ed(TN,"en","That is it: both hypotheses count, a prime modulus and a clear of the multiples of p. Modulo 15, the rule already fails.","That is it: both hypotheses count, a prime modulus and a not a multiple of p. Modulo 15, the rule already fails.","tn-q8: explicação")
ed(PR,"en",'"correctIndex": 3,\n      "explanation": "Testing twenty hypotheses inflates the error: with a 5% cutoff, chance hands out a false positive almost for free. Correct for multiple comparisons."','"correctIndex": 0,\n      "explanation": "Testing twenty hypotheses inflates the error: with a 5% cutoff, chance hands out a false positive almost for free. Correct for multiple comparisons."',"pr-q8: gabarito na opção errada")
ed(CALC,"en","At the top of the curve, far from the center","At the point x = 2, where the curve rises faster","calc-q6: distrator impossível")
ed(BO,"en","From fastest to slowest, at large n, the ladder is…","At large n, which of these comparisons is correct?","bo-q5: retarget")
ed(BO,"en","O(1), O(log n), O(n), O(n²)","O(n log n) grows slower than O(n²)","bo-q5: opção")
ed(BO,"en","O(2ⁿ), O(n²), O(n), O(1)","O(n²) grows slower than O(n log n)","bo-q5: opção")
ed(BO,"en","O(n), O(1), O(log n), O(n!)","O(log n) grows faster than O(n)","bo-q5: opção")
ed(BO,"en","O(n²), O(n), O(n log n), O(1)","O(n) and O(n log n) are the same class","bo-q5: opção")
ed(BO,"en","Constant < log < linear < quadratic < exponential: learn the ladder in this order.","At large n, n log n sits between n and n²: it grows faster than linear and slower than quadratic.","bo-q5: explicação")
ed(RDC,"en","What does a recurrence define?","What is the difference between a recurrence and a closed form?","rdc-q1: retarget")
ed(RDC,"en","A fixed list of values, computed a single time","The closed form only holds for the first few terms","rdc-q1: opção")
ed(RDC,"en","A chart with the input values, drawn carefully","The two are the same thing written two ways","rdc-q1: opção")
ed(RDC,"en","Each term from the previous ones, with a base case","The recurrence builds step by step; the closed form gives the term directly in n","rdc-q1: opção")
ed(RDC,"en","An infinite sum of parcels that never reaches an end","Only the closed form can be proved by induction","rdc-q1: opção")
ed(RDC,"en","Each term comes from the previous ones, and the base case anchors the start: without it the definition spins in the void.","A recurrence is a step-by-step recipe, term over term; the closed form hands you the term directly, without walking through the previous ones.","rdc-q1: explicação")
ed(RDC,"en","8, doubling the value of the previous term","8, counting one step past the target","rdc-q3: razão do 8")
ed(RDC,"en","13, adding one more step along the sequence","13, counting two steps past the target","rdc-q3: razão do 13")
ed(RDC,"en","16, the double of the tower with four disks","30, the double of the tower with four disks","rdc-q6: 2×15=30")
ed(RDC,"en","31, the double of fifteen plus one","31, twice the fifteen moves, plus one","rdc-q6: quinze movimentos")
o,n = pair("T(n) = T(n/2) + 1","O(log n), binary search","T(n) = 2·T(n/2) + n²","O(n²), the work concentrates at the top")
ed(RDC,"en",o,n,"rdc-q10: p1")
o,n = pair("T(n) = 2·T(n/2) + n","O(n log n), merge sort","T(n) = T(n/2) + n","O(n), the levels add up to 2n")
ed(RDC,"en",o,n,"rdc-q10: p2")
o,n = pair("T(n) = T(n−1) + 1","n steps, a single sweep","T(n) = T(n/4) + 1","O(log n), each step cuts the input by four")
ed(RDC,"en",o,n,"rdc-q10: p4")

# ============ preflight ============
arqs = {}
for e in E:
    arqs.setdefault(e['lang'], None)
for lg in arqs:
    arqs[lg] = (ROOT/'data'/f'quiz-v2.{lg}.json').read_text()

ruins = []
for e in E:
    c = arqs[e['lang']].count(e['old'])
    if c != 1:
        ruins.append((e['lang'], e['block'], c, e['why'], e['old'][:90]))
if ruins:
    print(f"PREFLIGHT FALHOU: {len(ruins)} edits sem casamento único:")
    for r in ruins:
        print("  ", r)
    sys.exit(1)
print(f"preflight OK: {len(E)} edits (pt {sum(1 for e in E if e['lang']=='pt')} + en {sum(1 for e in E if e['lang']=='en')})")

out = ROOT/'bot/kyc-editor/notes/revisao-edits-3.json'
out.write_text(json.dumps({"edits": E}, ensure_ascii=False, indent=1))
print("escrito:", out)
