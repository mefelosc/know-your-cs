#!/usr/bin/env python3
"""Gera bot/kyc-editor/notes/revisao-edits-2.json (lotes R2/R3):
C0 completo (conteúdo) + polish EN do C1 + swaps de embed EN + mídia de artigos.
As edições literais vão para o aplicador kyc_apply_edits.py (count==1 por idioma).
Edições dinâmicas (ocorrências múltiplas) são validadas aqui antes de entrar.
"""
import json, pathlib, re, urllib.parse, urllib.request

ROOT = pathlib.Path(__file__).resolve().parents[3]
E = []
def ed(block, lang, old, new, why=''):
    E.append({"block": block, "lang": lang, "old": old, "new": new, "why": why})

S = {l: (ROOT / f'data/articles.{l}.json').read_text() for l in ('pt', 'en')}

def must(lang, s, n=1):
    c = S[lang].count(s)
    assert c == n, f"[{lang}] esperado {n}x, achou {c}x: {s[:70]!r}"
    return s

def multi(lang, old, new, n, why=''):
    """Ocorrências idênticas que devem mudar TODAS (ex.: figure clone em 2 blocos)."""
    c = S[lang].count(old)
    assert c == n, f"[{lang}] esperado {n}x, achou {c}x: {old[:70]!r}"
    E.append({"block": "(global)", "lang": lang, "old": old, "new": new, "why": why, "count": n})

def dyn_all(lang, key, new, minctx=34):
    """Converte TODAS as ocorrências de um termo (contexto único por ocorrência)."""
    k = 0
    for m in re.finditer(re.escape(key), S[lang]):
        i = m.start()
        a = max(0, i - minctx); z = min(len(S[lang]), m.end() + minctx)
        ctx = S[lang][a:z]
        assert S[lang].count(ctx) == 1, f"contexto não único p/ {key!r}: {ctx[:60]!r}"
        ed('(global)', lang, ctx, ctx.replace(key, new), f'global: {key} -> {new}')
        k += 1
    assert k > 0, f"nada encontrado para {key!r}"
    print(f"dyn_all {lang} {key!r}: {k}x")

# ============================================================ C0 (pt + en)
# por-que-computar (en): bill -> count/calculation
must('en', 'computing was born because the bill grew too big for the hand')
ed('por-que-computar', 'en', 'computing was born because the bill grew too big for the hand',
   'computing was born because the count grew too big for the hand', 'bill = fatura; sentido é contagem')
dyn = [m for m in re.finditer(r'the bill that grew too big for the hand', S['en'])]
if dyn:
    ed('por-que-computar', 'en', 'the bill that grew too big for the hand',
       'the count that grew too big for the hand', 'título da Etapa 1')
ed('por-que-computar', 'en', 'carved bills into clay tablets', 'carved tallies into clay tablets', 'tally')
ed('por-que-computar', 'en', 'the bill carved in clay', 'the count carved in clay', 'caption')
ed('por-que-computar', 'en', 'returned the bill in months', 'returned the count in months', 'bill')
ed('por-que-computar', 'en', 'three hundred bills a day', 'three hundred calculations a day', 'bill')
# por-que-computar (pt): eco científico/ciência
must('pt', 'os cálculos científicos e astronômicos, a guerra e a')
ed('por-que-computar', 'pt', 'os cálculos científicos e astronômicos, a guerra e a',
   'os cálculos astronômicos e os calendários, a guerra e a', 'eco com "ciência e a simulação"')
must('en', 'scientific and astronomical calculation, war and')
ed('por-que-computar', 'en', 'scientific and astronomical calculation, war and',
   'astronomical calculation and calendars, war and', 'eco com "science and simulation"')

# historia-da-computacao: incluir Turing no mapa
ed('historia-da-computacao', 'pt', 'marco a marco: Babbage e Ada em babbage-ada-motores, von Neumann em von-neumann-modelo',
   'marco a marco: Babbage e Ada em babbage-ada-motores, Turing em maquinas-turing, von Neumann em von-neumann-modelo', 'marco 2 sem destino')
ed('historia-da-computacao', 'en', 'milestone by milestone: Babbage and Ada in babbage-ada-motores, von Neumann in von-neumann-modelo',
   'milestone by milestone: Babbage and Ada in babbage-ada-motores, Turing in maquinas-turing, von Neumann in von-neumann-modelo', 'marco 2 sem destino')

# como-estudar
ed('como-estudar', 'pt', '"years": "nascida em 1961"', '"years": "nascida em 1955"', 'Oakley nasceu em 1955')
ed('como-estudar', 'en', '"years": "born 1961"', '"years": "born 1955"', 'Oakley 1955')
ed('como-estudar', 'pt', 'Dois hábitos profissionais sustentam esse ritual.', 'Três hábitos profissionais sustentam esse ritual.', 'lista três, anuncia dois')
ed('como-estudar', 'en', 'Two professional habits support this ritual.', 'Three professional habits support this ritual.', 'lista três, anuncia dois')
ed('como-estudar', 'en', 'are the horizon, not the bill.', 'are the horizon, not a requirement.', 'cobrança != fatura')
ed('como-estudar', 'pt', 'e correção que pesa correção e estilo', 'e avaliação que pesa acerto e estilo', 'eco "correção"')
ed('como-estudar', 'pt', 'vale mesmo para o pseudocódigo deste campo: projetar', 'vale mesmo para o planejamento em texto deste campo: projetar', 'termo definido só no bloco 10')
ed('como-estudar', 'pt', 'Escrever a entrada, a saída e a condição de parada antes do passo a passo', 'Escrever a entrada, a saída e o critério de término antes do passo a passo', 'jargão adiantado')
ed('como-estudar', 'en', 'The third habit holds even for this field pseudocode: designing', 'The third habit holds even for the text planning of this field: designing', 'gramática + jargão')
ed('como-estudar', 'en', 'Writing the input, the output and the stop condition before the step by step', 'Writing the input, the output and the stopping criterion before the step by step', 'jargão')

# o-que-e-computacao (pt): hífens
ed('o-que-e-computacao', 'pt', 'é a de uma rampa pré código', 'é a de uma rampa pré-código', 'hífen')
ed('o-que-e-computacao', 'pt', 'o Campo 0 é rampa pré código', 'o Campo 0 é rampa pré-código', 'hífen')
ed('o-que-e-computacao', 'pt', 'Os pré requisitos deste bloco são honestos', 'Os pré-requisitos deste bloco são honestos', 'hífen')
ed('o-que-e-computacao', 'en', 'Before a bill, ask what a rule can observe', 'Before a calculation, ask what a rule can observe', 'bill')

# numeros-e-operacoes: regra do arredondamento
ed('numeros-e-operacoes', 'pt', 'arredonde cada preço para a dezena mais próxima e some de cabeça', 'arredonde cada preço para a dezena ou unidade que bastar e some de cabeça', 'regra vs exemplos')
ed('numeros-e-operacoes', 'en', 'round each price to the nearest ten and add them in your head', 'round each price to the nearest ten or unit and add them in your head', 'regra vs exemplos')

# o-que-e-um-programa: alt e legenda
ed('o-que-e-um-programa', 'pt', '"alt": "Gcc.png",', '"alt": "Terminal com um compilador em ação",', 'alt = nome do arquivo')
ed('o-que-e-um-programa', 'en', '"alt": "Gcc.png",', '"alt": "Terminal with a compiler at work",', 'alt = nome do arquivo')
ed('o-que-e-um-programa', 'pt', '"caption": "O mesmo programa em forma de fluxograma:', '"caption": "Um programa em forma de fluxograma:', 'sem antecedente')
ed('o-que-e-um-programa', 'en', '"caption": "The same program drawn as a flowchart:', '"caption": "A program drawn as a flowchart:', 'sem antecedente')

# proposicoes: anos das figuras + legenda Port-Royal
ed('proposicoes-e-conectivos', 'pt',
   '"text": "Tratou verdadeiro e falso como símbolos com operações, e fundou a álgebra da lógica."\n        }',
   '"text": "Tratou verdadeiro e falso como símbolos com operações, e fundou a álgebra da lógica.",\n          "years": "1815–1864"\n        }', 'figura sem years')
ed('proposicoes-e-conectivos', 'pt',
   '"text": "Mostrou que circuitos elétricos calculam a álgebra de Boole, e ligou lógica e máquina."\n        }',
   '"text": "Mostrou que circuitos elétricos calculam a álgebra de Boole, e ligou lógica e máquina.",\n          "years": "1916–2001"\n        }', 'figura sem years')
ed('proposicoes-e-conectivos', 'en',
   '"text": "Treated true and false as symbols with operations, and founded the algebra of logic."\n        }',
   '"text": "Treated true and false as symbols with operations, and founded the algebra of logic.",\n          "years": "1815–1864"\n        }', 'figura sem years')
ed('proposicoes-e-conectivos', 'en',
   '"text": "Showed that electric circuits compute Boolean algebra, and joined logic to the machine."\n        }',
   '"text": "Showed that electric circuits compute Boolean algebra, and joined logic to the machine.",\n          "years": "1916–2001"\n        }', 'figura sem years')
ed('proposicoes-e-conectivos', 'pt', 'Outra página do mesmo tratado de Port-Royal:', 'Uma página da Lógica de Port-Royal:', 'sem antecedente')
ed('proposicoes-e-conectivos', 'en', 'Another page from the same Port-Royal treatise:', 'A page from the Port-Royal Logic:', 'sem antecedente')

# pensamento-computacional (en)
ed('pensamento-computacional', 'en', 'because structured thinking organizes the reasoning before organizing the text.',
   'because [structured programming](https://en.wikipedia.org/wiki/Structured_programming) organizes the reasoning before organizing the text.', 'termo perdido')
ed('pensamento-computacional', 'en', 'That manual trace is the Field 0 test table', 'That manual trace is the Field 0 desk check', 'teste de mesa = desk check')

# anatomia: compilador -> tradutor (timeline)
ed('anatomia-do-computador', 'pt', 'Cache, sistema operacional e compilador escondem detalhes', 'Cache, sistema operacional e tradutor escondem detalhes', 'termo ainda não definido')
ed('anatomia-do-computador', 'en', 'Cache, operating system, and compiler hide details', 'Cache, operating system, and translator hide details', 'termo ainda não definido')

# terminal-e-shell (en)
ed('terminal-e-shell', 'en', "The author online series opens with a real case", "The author's online series opens with a real case", 'possessivo')
ed('terminal-e-shell', 'en', 'trades clicks for written orders you can repeat, chain and save', 'trades clicks for written commands you can repeat, chain and save', 'command')
ed('terminal-e-shell', 'en', 'the shell is the program that reads the orders inside it', 'the shell is the program that reads the commands inside it', 'command')
ed('terminal-e-shell', 'en', 'save both orders in a .sh file and rerun instead', 'save both commands in a .sh file and rerun instead', 'command')
ed('terminal-e-shell', 'en', 'before any destructive order.', 'before any destructive command.', 'command')

# credito Shimodax (terminal EN; PT tem 2 objetos Zoc idênticos -> script posicional separado)
ed('terminal-e-shell', 'en', '"credit": "Shimodax (Wikimedia Commons)",\n      "creditUrl": "https://commons.wikimedia.org/wiki/File:Zoc_Main-Window_Screenshot.png"',
   '"credit": "Shimodax (Wikimedia Commons, CC0)",\n      "creditUrl": "https://commons.wikimedia.org/wiki/File:Zoc_Main-Window_Screenshot.png"', 'licenca faltando')

# como-estudar: créditos com licença/autor (6 imagens x 2 idiomas)
CRED = [
 ('ForgettingCurve.svg', 'Domínio público, via Wikimedia Commons', 'Public domain, via Wikimedia Commons'),
 ('Timer_-_Musei_del_cibo_-_Pomodoro_-_252.jpg', 'Museus de comida da província de Parma, CC BY-SA 3.0, via Wikimedia Commons', 'Food museums of the province of Parma, CC BY-SA 3.0, via Wikimedia Commons'),
 ('Computer_motherboard_6.jpg', 'Kurt Kaiser, CC0, via Wikimedia Commons', 'Kurt Kaiser, CC0, via Wikimedia Commons'),
 ('Teletype_33_ASR.jpg', 'TedColes, CC BY-SA 4.0, via Wikimedia Commons', 'TedColes, CC BY-SA 4.0, via Wikimedia Commons'),
 ('Python_3.2.2%27s_IDLE_Editor.jpg', 'Python Software Foundation, GPL, via Wikimedia Commons', 'Python Software Foundation, GPL, via Wikimedia Commons'),
 ('Raspberry_Pi_4_Model_B_-_Side.jpg', 'Laserlicht, CC BY-SA 4.0, via Wikimedia Commons', 'Laserlicht, CC BY-SA 4.0, via Wikimedia Commons'),
]
for slug, ptc, enc in CRED:
    for lang, cred in (('pt', ptc), ('en', enc)):
        old = None
        for nsp in (6, 8, 10):
            cand = f'"credit": "Via Wikimedia Commons",\n{" " * nsp}"creditUrl": "https://commons.wikimedia.org/wiki/File:{slug}"'
            if S[lang].count(cand) == 1:
                old = cand
                break
        assert old, f"span de credito nao unico p/ {slug} [{lang}]"
        ed('como-estudar', lang, old, old.replace('"Via Wikimedia Commons"', f'"{cred}"'), 'licenca+autor')

# comunidade-oss
ed('comunidade-oss', 'pt', 'Este bloco fecha o Campo 0. Pesquisar sozinho', 'Este bloco fecha a parte de pesquisa e comunidade. Pesquisar sozinho', 'falso: fecha no capstone')
ed('comunidade-oss', 'pt', 'O Campo 0 termina aqui; os campos de sistemas e engenharia', 'O Campo 0 segue até o bloco do primeiro repositório; os campos de sistemas e engenharia', 'falso')
ed('comunidade-oss', 'en', 'This block closes Field 0. Searching alone', 'This block closes the research and community part. Searching alone', 'falso')
ed('comunidade-oss', 'en', 'Field 0 ends here; the systems and engineering fields', 'Field 0 goes on until the first repository block; the systems and engineering fields', 'falso')

# internet-web-origens: falso "fecha o Campo 0"
ed('internet-web-origens', 'pt', 'Este tópico fecha o Campo 0, logo após a história do Unix e da linguagem C:',
   'Este bloco continua a trilha de história da computação, logo depois do Unix e da linguagem C:', 'falso fechamento')
ed('internet-web-origens', 'en', 'This topic closes Field 0, right after the history of Unix and the C language:',
   'This block continues the history trail of computing, right after Unix and the C language:', 'falso fechamento')

# Hamano years (idêntico em git-essencial e primeiro-repositorio -> count=2)
multi('pt', '"years": "nascido em 1969"', '"years": "2005–"', 2, 'Hamano assume o Git em jul/2005')
multi('en', '"years": "born 1969"', '"years": "2005–"', 2, 'Hamano assume o Git em jul/2005')

# ============================================================ C1 EN (polish)
# somas
ed('somas-e-series', 'en', 'sum from i equals one to n of a index i', 'sum from i equals one to n of a-sub-i', 'aᵢ lido errado')
ed('somas-e-series', 'en', 'the term a index i is the value entering', 'the term a-sub-i is the value entering', 'aᵢ')
ed('somas-e-series', 'en', 'stops being what does it give in this case and becomes how does the sum behave',
   'stops being “what does it give in this case?” and becomes “how does the sum behave?”', 'falas sem aspas')
# funcoes
ed('funcoes-e-graficos', 'en', 'the loose term is the intercept', 'the constant term is the intercept', 'termo errado')
ed('funcoes-e-graficos', 'en', 'build the four point table and draw it', 'build the four-point table and draw it', 'hífen')
ed('funcoes-e-graficos', 'en', 'the inverse answers the customer question, I paid 20, how many kilometres was that?',
   'the inverse answers the customer question: “I paid 20, how many kilometres was that?”', 'falas sem aspas')
# potencias
ed('potencias-raizes-logaritmos', 'en', 'A bacteria culture doubles every hour', 'A bacterial culture doubles every hour', 'adjetivo')
ed('potencias-raizes-logaritmos', 'en', 'and a nanometre becomes 10⁻⁹ metre.', 'and a nanometre becomes 10⁻⁹ metres.', 'número')
ed('potencias-raizes-logaritmos', 'en', 'Then move three everyday numbers', 'Then put three everyday numbers', 'calque move')
ed('potencias-raizes-logaritmos', 'en', 'the answer to the classic how many times can I split this list in half is a count',
   'the answer to the classic “how many times can I split this list in half?” is a count', 'falas sem aspas')
# algebra-basica
ed('algebra-basica', 'en', 'using that rule with method', 'using that rule methodically', 'calque')
ed('algebra-basica', 'en', 'the three that added becomes a three that subtracts', 'the three that was added becomes a three that is subtracted', 'gramática')
ed('algebra-basica', 'en', 'a wrong one over a detail', 'a wrong one because of a detail', 'calque')
ed('algebra-basica', 'en', 'In 1770 the press released [Euler\'s Algebra](https://en.wikipedia.org/wiki/Elements_of_Algebra), written in numbered paragraphs',
   'In 1770 [Euler\'s Algebra](https://en.wikipedia.org/wiki/Elements_of_Algebra) came off the press, written in numbered paragraphs', 'calque')
ed('algebra-basica', 'en', 'With 50 reals in your pocket and notebooks at 6 reals each', 'With 50 reais in your pocket and notebooks at 6 reais each', 'reais')
ed('algebra-basica', 'en', 'at 20 reals and half-price ones at 10 reals, and the box office took in 200 reals', 'at 20 reais and half-price ones at 10 reais, and the box office took in 200 reais', 'reais')
# conjuntos
ed('conjuntos-relacoes-funcoes', 'en', 'from ruleless lists to a theory', 'from lists without rules to a theory', 'ruleless')
ed('conjuntos-relacoes-funcoes', 'en', 'is a well defined collection', 'is a well-defined collection', 'hífen')
ed('conjuntos-relacoes-funcoes', 'en', 'Relations earn a surname from their behaviour', 'Relations take their surname from their behaviour', 'idiomático')
# prob
ed('prob-estatistica', 'en', 'With one ninety year old in the mix', 'With one ninety-year-old in the mix', 'hífen')
ed('prob-estatistica', 'en', 'almost every numerical self deception.', 'almost every numerical self-deception.', 'hífen')
ed('prob-estatistica', 'en', 'that difference fits inside the swing of chance', 'that difference is within the range that chance alone produces', 'idiomático')
ed('prob-estatistica', 'en', 'The map of neighbors is short and dense', 'The map of neighbouring blocks is short and dense', 'vizinhos = blocos')
# algelin
ed('algebra-linear', 'en', 'The map of neighbors closes the fit', 'The map of neighbouring blocks closes the fit', 'vizinhos = blocos')
ed('algebra-linear', 'en', 'principal component analysis is projection in series, keeping the directions',
   'principal component analysis is projection applied in sequence, keeping the directions', 'in series')
ed('algebra-linear', 'en', 'The third application is many dimensional statistics.', 'The third application is many-dimensional statistics.', 'hífen')
ed('algebra-linear', 'en', '"alt": "Three dimensional coordinate system', '"alt": "Three-dimensional coordinate system', 'hífen')
# grafos
ed('grafos-intro', 'en', 'Step 5 — Classic traps: the black list of the drawing', 'Step 5 — Classic traps: the trap list of the drawing', 'black list')
ed('grafos-intro', 'en', '"alt": "Undirected graph with the degree labeled on each vertex', '"alt": "Undirected graph with the degree labelled on each vertex', 'en-GB')
ed('grafos-intro', 'en', 'park, never repeating anyone.', 'park, never repeating any of them.', 'anyone')
ed('grafos-intro', 'en', 'because every edge holds on at two ends', 'because every edge is held at two ends', 'regência')
# big-o en-GB
ed('big-o', 'en', 'estimating before optimizing means', 'estimating before optimising means', 'en-GB')
ed('big-o', 'en', 'write the class before optimizing', 'write the class before optimising', 'en-GB')
ed('big-o', 'en', 'ends up optimizing exactly what does not pay the bill', 'ends up optimising exactly what does not pay the bill', 'en-GB')
ed('big-o', 'en', 'Recognizing the beast changes', 'Recognising the beast changes', 'en-GB')
# indusao (inducao)
ed('inducao-e-recursao', 'en', 'put in the Liber abaci the question of how many pairs of rabbits would exist each month',
   'put the question of how many pairs of rabbits would exist each month in the Liber abaci', 'ordem')
ed('inducao-e-recursao', 'en', 'the well ordering principle guarantees that every non empty set',
   'the well-ordering principle guarantees that every non-empty set', 'hífens')
ed('inducao-e-recursao', 'en', 'strong induction, well ordering, recursion', 'strong induction, well-ordering, recursion', 'hífen no keyTerm')
ed('inducao-e-recursao', 'en', '18 446 744 073 709 551 615 moves', '18,446,744,073,709,551,615 moves', 'separador de milhar')
# contagem
ed('contagem-e-combinatoria', 'en', 'Gave name and shape to the drawer principle', 'Gave name and shape to the pigeonhole principle', 'pigeonhole')
ed('contagem-e-combinatoria', 'en', 'and [combinatorics](https://en.wikipedia.org/wiki/Combinatorics) received its first treatise there.',
   'and it was there that [combinatorics](https://en.wikipedia.org/wiki/Combinatorics) got its first treatise.', 'ordem')
ed('contagem-e-combinatoria', 'en',
   'To train with an answer key, the [OBMEP past exams](https://www.obmep.org.br/provas.htm) bring counting problems with solutions in Portuguese, and in English the 6.042 problem sets with solutions live in the [MIT 2005 edition](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/pages/assignments/).',
   'To train with an answer key, the [6.042 problem sets](https://ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-fall-2005/pages/assignments/) come with solutions in English, and whoever reads Portuguese finds more counting problems in the [OBMEP past exams](https://www.obmep.org.br/provas.htm).', 'EN prioriza MIT')
# logica quotes
ed('logica-e-quantificadores', 'en',
   'Keep the asymmetry: bringing a for all down is cheap, and proving a there exists is cheap too; the expensive moves are proving the for all and bringing the there exists down',
   'Keep the asymmetry: bringing a “for all” down is cheap, and proving a “there exists” is cheap too; the expensive moves are proving the “for all” and bringing the “there exists” down', 'termos sem marcação')
# provas
ed('provas-e-contraexemplos', 'en', 'organized geometric knowledge in [Euclid\'s Elements](https://en.wikipedia.org/wiki/Euclid%27s_Elements):',
   'organized geometric knowledge in the [Elements](https://en.wikipedia.org/wiki/Euclid%27s_Elements):', 'redundância')
ed('provas-e-contraexemplos', 'en', 'The strength of the method is being public:', 'The strength of the method lies in being public:', 'regência')
# calc
ed('calculo-otimizacao', 'en', 'a non convex landscape has several valleys', 'a non-convex landscape has several valleys', 'hífen')
ed('calculo-otimizacao', 'en', 'an error function, the so called loss', 'an error function, the so-called loss', 'hífen')
ed('calculo-otimizacao', 'en', 'the only method that works in high dimension is walking', 'the only method that works in high dimensions is walking', 'número')
ed('calculo-otimizacao', 'en', 'in high dimension, what stalls training are saddles', 'in high dimensions, what stalls training are saddles', 'número')
# fracoes
ed('fracoes-razoes-porcentagem', 'en', 'costs 1,200 reals', 'costs 1,200 reais', 'reais')
ed('fracoes-razoes-porcentagem', 'en', '= 864 reals.', '= 864 reais.', 'reais')
ed('fracoes-razoes-porcentagem', 'en', 'to 840 reals, and the 24-real gap proves', 'to 840 reais, and the 24-reais gap proves', 'reais')
ed('fracoes-razoes-porcentagem', 'en', 'Such a book sold what today fits into a spreadsheet', 'Such a book sold, in its time, what today fits into a spreadsheet', 'clareza')
ed('fracoes-razoes-porcentagem', 'en', 'An eighteenth-century arithmetic teaching the rule of three', 'An eighteenth-century arithmetic textbook teaching the rule of three', 'textbook')

# ============================================================ embaralhados (dyn)
# 'per cent' -> 'percent' (en, todas)  e 'well defined' -> 'well-defined' (en, todas)
dyn_all('en', 'per cent', 'percent', 28)
dyn_all('en', 'well defined', 'well-defined', 26)

# ============================================================ embeds EN (swap de idioma)
EMB = [
 ('o-que-e-computacao',
  '    {\n      "title": "Introduction to Computing Concepts - Basic Concepts (UNIVESP)",\n      "type": "video",\n      "youtubeId": "s3AKKqPclSw"\n    },',
  '    {\n      "title": "Computational Thinking - CS50\'s Computer Science for Business Professionals 2017 (CS50)",\n      "type": "video",\n      "youtubeId": "Q2f9h_-_Fv4"\n    },', 'embed EN em inglês'),
 ('pensamento-computacional',
  '    {\n      "title": "Introdução a Algoritmos - Curso de Algoritmos #01 - Gustavo Guanabara (Curso em Vídeo)",\n      "type": "video",\n      "youtubeId": "8mei6uVttho"\n    },',
  '    {\n      "title": "Intro to Algorithms: Crash Course Computer Science #13 (CrashCourse)",\n      "type": "video",\n      "youtubeId": "rL8X2mlNHPM"\n    },', 'embed EN em inglês'),
 ('conjuntos-relacoes-funcoes',
  '    {\n      "title": "Fundamentos Matemáticos para Computação - Relações Binárias (UNIVESP)",\n      "type": "video",\n      "youtubeId": "9VRO69il5RI"\n    },',
  '    {\n      "title": "RELATIONS - DISCRETE MATHEMATICS (TrevTutor)",\n      "type": "video",\n      "youtubeId": "FI6j5QZNVx0"\n    },', 'embed EN em inglês'),
 ('inducao-e-recursao',
  '    {\n      "title": "Fundamentos Matemáticos para Computação - Indução (UNIVESP)",\n      "type": "video",\n      "youtubeId": "CHg21YQ5j4c"\n    },',
  '    {\n      "title": "Intro to Mathematical Induction (Dr. Trefor Bazett)",\n      "type": "video",\n      "youtubeId": "GdM_iA1Zek4"\n    },', 'embed EN em inglês'),
 ('algebra-linear',
  '    {\n      "type": "video",\n      "title": "Geometria Analítica e Vetores - Aula 1 - Operações com Matrizes (UNIVESP)",\n      "youtubeId": "64f2s5-jy4U"\n    },',
  '    {\n      "type": "video",\n      "title": "Linear transformations and matrices | Chapter 3, Essence of linear algebra (3Blue1Brown)",\n      "youtubeId": "kYB8IZa5AuE"\n    },', 'embed EN em inglês'),
 ('calculo-otimizacao',
  '    {\n      "type": "video",\n      "title": "CÁLCULO I #1 - Introdução ao cálculo, limites e história (Matemática Rio)",\n      "youtubeId": "dNHAgYyCpTY"\n    },',
  '    {\n      "type": "video",\n      "title": "Derivative as a concept (Khan Academy)",\n      "youtubeId": "N2PpRnFqnqY"\n    },', 'embed EN em inglês'),
]
for blk, old, new, why in EMB:
    must('en', old)
    ed(blk, 'en', old, new, why)
print(f"embeds EN: {len(EMB)}")

# sanidade: nenhum id novo em uso nos dados
for vid in ('Q2f9h_-_Fv4','rL8X2mlNHPM','FI6j5QZNVx0','GdM_iA1Zek4','kYB8IZa5AuE','N2PpRnFqnqY'):
    for f in ('data/articles.pt.json','data/articles.en.json','data/videos.pt.json','data/videos.en.json'):
        txt = (ROOT/f).read_text()
        assert vid not in txt, f"{vid} já usado em {f}"
print("dedup ok")

out = ROOT / 'bot/kyc-editor/notes/revisao-edits-2.json'
json.dump({"edits": E}, out.open('w'), ensure_ascii=False, indent=1)
from collections import Counter
print(f"edits-2.json: {len(E)} edits ({dict(Counter(e['lang'] for e in E))})")
