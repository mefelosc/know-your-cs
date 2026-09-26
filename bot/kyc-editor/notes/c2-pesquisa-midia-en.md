# C2: banco de vídeos em inglês (pesquisa de mídia EN)

Data da pesquisa: 2026-09-26 (UTC). Idioma do documento: PT-BR. Escopo: banco de
vídeos EM INGLÊS para o novo Campo 2 (Programação, Python), organizado nos sete
clusters pedidos (fundamentos, coleções/funções, OO, erros/debug, testes, venv/pip,
regex), mais o veredito dos 16 vídeos atuais do campo, os candidatos a embed por
bloco e as filmagens de época para as seções de História. O irmão PT e as imagens
ficam para outra frente.

## Como este banco foi montado

1. Os candidatos vieram de busca real no YouTube (páginas de resultado e páginas
   de canal e playlist, baixadas com user agent de navegador) e, no caso do CS50P,
   da página oficial de Shorts (`cs50.harvard.edu/python/2022/shorts/`), de onde
   cada short foi lido e depois conferido por oEmbed. Nada foi escrito de memória.
2. **Todo item entrou depois de oEmbed**
   (`https://www.youtube.com/oembed?url=<url>&format=json`, URL codificada com
   `urllib.parse.quote`, pace de 1,2 s, retry com espera em 429) **e HTTP 200**
   (`curl` com user agent de navegador). O título e o canal das tabelas são os
   valores verbatim devolvidos pelo oEmbed. Para cada vídeo li também a página
   do watch (`isUnlisted`, duração, views), por isso cada item é um ID real e
   vivo, não a promessa da busca.
3. **Dedup** contra `data/videos.{pt,en}.json` e `data/articles.{pt,en}.json`,
   pela mesma regra do `kyc_video_fix.py` (URL exata). Resultado: 1 colisão fora
   dos 16 atuais (seção 3), todos os demais candidatos livres.
4. **Playlists seguem a regra do projeto**: entrada sem `watch?v=` exige `thumb`
   explícita e verbatim, construída a partir do primeiro vídeo lido da página da
   playlist (`https://i.ytimg.com/vi/<primeiro-video>/hqdefault.jpg`) e conferida
   com HTTP 200. As playlists recomendadas abaixo já vêm com a thumb pronta.

## 1. Índice dos clusters

| Cluster / seção | Candidatos verificados | Canais |
|---|---|---|
| 4.1 Fundamentos | 29 | CS50, MIT OpenCourseWare, Corey Schafer, freeCodeCamp.org, Lex Clips, mCoding, CS50P Shorts |
| 4.2 Coleções e funções | 22 | Corey Schafer, MIT OpenCourseWare, Real Python, CS50P Shorts, Bro Code, mCoding |
| 4.3 Orientação a objetos | 17 | Corey Schafer, CS50P Shorts, MIT OpenCourseWare, ArjanCodes, mCoding, Computer History Museum |
| 4.4 Erros e depuração | 20 | CS50P Shorts, CS50, MIT OpenCourseWare, Corey Schafer, ArjanCodes, mCoding, Real Python, anthonywritescode, Patrick Loeber, Bro Code |
| 4.5 Testes | 13 | CS50, freeCodeCamp.org, Corey Schafer, anthonywritescode, ArjanCodes, mCoding, Tech With Tim, codebasics, Socratica |
| 4.6 Ambientes e pacotes | 16 | CS50, Corey Schafer, Real Python, Tech With Tim, ArjanCodes, Indently, teclado, Dave Gray, NeuralNine, CS50P Shorts |
| 4.7 Regex | 16 | CS50, CS50P Shorts, Corey Schafer, Computerphile, freeCodeCamp.org, Fireship, Socratica, codebasics, Patrick Loeber, Visually Explained, Alex Hyett |
| 4.8 Memória (tipos-memoria) | 6 | MIT OpenCourseWare, Computerphile, Next Day Video, Corey Schafer, Real Python |
| 7. Época (História) | 8 | Oracle Developers, IEEEComputerSociety, Computer History Museum, OxfordUnion, Lex Fridman, Real Python |

Soma: **147 candidatos** listados nas seções 4 e 7, todos com oEmbed e HTTP 200
conferidos nesta data e todos livres para uso (a única colisão está na seção 3). O
anexo de shorts do CS50P (seção 4.9) já está deduplicado do mesmo jeito.

## 2. Séries, playlists e canais

Todas conferidas por oEmbed (título e autor). A thumb é a entrada verbatim exigida
pelo teste de integridade para URL sem `watch?v=`: primeiro vídeo lido da página da
playlist e imagem conferida com HTTP 200.

| Série | Canal | URL | Cobre | Thumb (verbatim, 200) |
|---|---|---|---|---|
| CS50's Introduction to Programming with Python (CS50P) 2022 | CS50 | https://www.youtube.com/playlist?list=PLhQjrBD2T3817j24-GogXmWqO5Q5vYy0V | o CS50P inteiro, 10 aulas | https://i.ytimg.com/vi/OvKCESUCWII/hqdefault.jpg |
| CS50P Shorts | CS50 | https://www.youtube.com/playlist?list=PLhQjrBD2T381eWtNm274cXo8zxUFX-lyn | os 35 shorts do CS50P | https://i.ytimg.com/vi/cyURNr9LZdM/hqdefault.jpg |
| MIT 6.100L Introduction to CS and Programming using Python, Fall 2022 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLUl4u3cNGP62A-ynp6v6-LGBCzeH3VAQB | o curso do MIT inteiro (26 aulas) | https://i.ytimg.com/vi/xAcTmDO6NTI/hqdefault.jpg |
| 6.0001 Introduction to Computer Science and Programming in Python, Fall 2016 | MIT OpenCourseWare | https://www.youtube.com/playlist?list=PLUl4u3cNGP63WbdFxL8giv4yhgdMGaZNA | a edição anterior do mesmo curso | https://i.ytimg.com/vi/nykOeWgQcHM/hqdefault.jpg |
| Python OOP Tutorials - Working with Classes | Corey Schafer | https://www.youtube.com/playlist?list=PL-osiE80TeTsqhIuOqKhwlXsIBIdSeYtc | a série de 6 aulas de OO | https://i.ytimg.com/vi/ZDa-Z5JzLYM/hqdefault.jpg |
| Python - Setting up a Python Environment | Corey Schafer | https://www.youtube.com/playlist?list=PL-osiE80TeTt66h8cVpmbayBKlMTuS55y | venv, pip e PATH | https://i.ytimg.com/vi/xFciV6Ew5r4/hqdefault.jpg |
| Python Tutorials | Corey Schafer | https://www.youtube.com/playlist?list=PL-osiE80TeTt2d9bfVyTiXJA-UTHn6WwU | a série de tutoriais soltos | https://i.ytimg.com/vi/YYXdXT2l-Gg/hqdefault.jpg |
| Python Programming Beginner Tutorials | Corey Schafer | https://www.youtube.com/playlist?list=PL-osiE80TeTskrapNbzXhwoFUiLCjGgY7 | a série numerada do começo | https://i.ytimg.com/vi/YYXdXT2l-Gg/hqdefault.jpg |

Obs.: as duas últimas playlists do Corey compartilham o primeiro vídeo, por isso a
mesma thumb. As quatro primeiras são as que importam para o campo; as do Corey são
úteis como "série" no card de recursos.

## 3. IDs verificados que JÁ estão em uso (não reutilizar)

| ID | Título (oEmbed) | Canal | Onde já está | Substituto escolhido |
|---|---|---|---|---|
| xAcTmDO6NTI | Lecture 1: Introduction to CS and Programming Using Python | MIT OpenCourseWare | videos.en do bloco por-que-computar (C0) | Troquei por UdEX0E9lIQM (MIT 6.100L Lecture 2) em todo este banco. |

Além dela, os 16 vídeos atuais do C2 (seção 5) continuam ocupando seus slots
enquanto o bloco dono não for redesenhado: os que ficarem não podem virar
candidato, os que saírem liberam o ID.

## 4.1 Fundamentos (sintaxe, variáveis, tipos, controle de fluxo)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | CS50P - Introduction | CS50 | https://www.youtube.com/watch?v=OvKCESUCWII | abertura | intro | o mapa do CS50P em 4 minutos; melhor gancho de abertura do bloco. |
| 2 | CS50P - Lecture 1 - Conditionals | CS50 | https://www.youtube.com/watch?v=_b6NgY_pMdw | aula completa | intro | condicionais com Malan; continua exatamente a aula 0 que o bloco já usa. |
| 3 | CS50P - Lecture 2 - Loops | CS50 | https://www.youtube.com/watch?v=-7xg8pGcP6w | aula completa | core | for e while com exemplos longos; fecha o essencial da linguagem. |
| 4 | Lecture 2: Strings, Input/Output, and Branching | MIT OpenCourseWare | https://www.youtube.com/watch?v=UdEX0E9lIQM | aula completa | core | a mesma matéria em versão de curso do MIT (strings, E/S, desvio). |
| 5 | Lecture 3: Iteration | MIT OpenCourseWare | https://www.youtube.com/watch?v=lzYrMcI92kw | aula completa | core | iteração no MIT 6.100L, 46 minutos, passo a passo. |
| 6 | Lecture 4: Loops over Strings, Guess-and-Check, and Binary | MIT OpenCourseWare | https://www.youtube.com/watch?v=fWNZAw5Bmco | aula completa | core | laços sobre strings com busca por tentativa; rigor de curso. |
| 7 | Lecture 7: Decomposition, Abstraction, and Functions | MIT OpenCourseWare | https://www.youtube.com/watch?v=Qf6OVR8MLnU | aula completa | core | funções como decomposição; a aula para quando o bloco separar funções do controle. |
| 8 | Python Tutorial for Beginners 2: Strings - Working with Textual Data | Corey Schafer | https://www.youtube.com/watch?v=k9TUPpGqYTo | aula completa | intro | strings no Corey Schafer, 2,1 milhões de views; referência do canal. |
| 9 | Python Tutorial for Beginners 3: Integers and Floats - Working with Numeric Data | Corey Schafer | https://www.youtube.com/watch?v=khKv-8q7YmY | aula completa | intro | inteiros e floats; o par numérico da aula de strings. |
| 10 | Python Tutorial for Beginners 6: Conditionals and Booleans - If, Else, and Elif Statements | Corey Schafer | https://www.youtube.com/watch?v=DZwmZ8Usvnk | aula completa | intro | condicionais e booleanos em 16 minutos. |
| 11 | Python Tutorial for Beginners 7: Loops and Iterations - For/While Loops | Corey Schafer | https://www.youtube.com/watch?v=6iF8Xb7Z3wQ | aula completa | intro | laços em 10 minutos; a versão curta do tema 3. |
| 12 | Harvard CS50’s Introduction to Programming with Python – Full University Course | freeCodeCamp.org | https://www.youtube.com/watch?v=nLRL_NcnK-4 | curso completo | intro | o CS50P inteiro num vídeo de 16 h; horizonte do campo, não item de bloco. |
| 13 | Variables - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=ylhcZZ7O3Tk | short | intro | short oficial de variáveis (página do CS50P); 7 min. |
| 14 | Functions - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=lGS6O47debI | short | intro | short de funções; 6 min, ótimo para o degrau Na prática. |
| 15 | Return Values - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=AetGXMcNU3M | short | core | valores de retorno, o short oficial (existe um segundo upload: Jt1p_qQYeUU). |
| 16 | Side Effects - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=a002hwAqLDw | short | core | efeitos colaterais; casa com a armadilha de função que imprime em vez de devolver. |
| 17 | Boolean Expressions - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=51BNn5Ojupw | short | intro | expressões booleanas, 11 min. |
| 18 | Conditionals - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=vGr1tvjqWs0 | short | core | condicionais em 11 min; par curto da aula 1. |
| 19 | For Loops - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=iTRBRXOMzeM | short | core | for em 9 min. |
| 20 | While Loops - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=CYobbeiGgp8 | short | core | while em 7 min. |
| 21 | String Methods - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=f4_ZPwvKF5g | short | core | métodos de string; o que o primo em C nunca ensina. |
| 22 | String Slicing - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=COWxTAPkr_k | short | core | fatiamento de string; casa com a armadilha de índice. |
| 23 | Python Quick Tip: F-Strings - How to Use Them and Advanced String Formatting | Corey Schafer | https://www.youtube.com/watch?v=nghuHvKLhJA | explainer | core | f-strings do Corey; formatação que o bloco cobra. |
| 24 | Python Tutorial: if __name__ == '__main__' | Corey Schafer | https://www.youtube.com/watch?v=sugvnHA7ElY | explainer | core | if __name__ == '__main__'; fecha o degrau de módulos. |
| 25 | 25 nooby Python habits you need to ditch | mCoding | https://www.youtube.com/watch?v=qUeud6DvOWI | curiosidade | core | 25 hábitos de Python iniciante; usar nas Armadilhas, não na abertura. |
| 26 | How to learn Python programming \| Guido van Rossum and Lex Fridman | Lex Clips | https://www.youtube.com/watch?v=F2Mx-u7auUs | curiosidade | intro | Guido sobre como aprender Python; abertura humana do campo. |
| 27 | Python's creator wishes this feature never existed | mCoding | https://www.youtube.com/watch?v=6Im38sF-sjo | curiosidade | core | o criador sobre a feature que se arrepende; curiosidade de fecho. |
| 28 | CS50P - Lecture 4 - Libraries | CS50 | https://www.youtube.com/watch?v=MztLZWibctI | aula completa | core | bibliotecas e pip install na aula 4 do CS50P; ponte para o bloco de ambientes. |
| 29 | Using the Python REPL | Python Morsels | https://www.youtube.com/watch?v=-PZPydgfqO0 | explainer | intro | o REPL como bancada; casa com a prática de experimentar no terminal. |

Dedup: todos livres em `videos.en.json`, `videos.pt.json`, `articles.en.json` e `articles.pt.json` (colisões só na seção 3).

## 4.2 Coleções e funções (listas, dicts, conjuntos, tuplas, funções)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Python Tutorial for Beginners 4: Lists, Tuples, and Sets | Corey Schafer | https://www.youtube.com/watch?v=W8KRzm-HUcc | aula completa | core | listas, tuplas e conjuntos juntos em 29 min; 1,8 mi de views. |
| 2 | Python Tutorial for Beginners 5: Dictionaries - Working with Key-Value Pairs | Corey Schafer | https://www.youtube.com/watch?v=daefaLgNkw0 | aula completa | core | dicionários em 10 min; a outra metade do par. |
| 3 | Python Tutorial: Sets - Set Methods and Operations to Solve Common Problems | Corey Schafer | https://www.youtube.com/watch?v=r3R3h5ly_8g | aula completa | core | métodos e operações de conjunto; problemas reais do dia a dia. |
| 4 | Python Tutorial: Slicing Lists and Strings | Corey Schafer | https://www.youtube.com/watch?v=ajrtAuDg3yw | explainer | core | fatiamento; a operação que mais gera erro de índice. |
| 5 | Python Tutorial: Sorting Lists, Tuples, and Objects | Corey Schafer | https://www.youtube.com/watch?v=D3JvDWO-BY4 | explainer | core | ordenação com key; essencial antes de ordenar por campo. |
| 6 | Python Tutorial: Comprehensions - How they work and why you should be using them | Corey Schafer | https://www.youtube.com/watch?v=3dt4OGnU5sM | explainer | core | compreensões de lista e dicionário; abreviação que confunde quem começa. |
| 7 | Python Tutorial for Beginners 8: Functions | Corey Schafer | https://www.youtube.com/watch?v=9Os0o3wzS_I | aula completa | core | funções em 21 min; o degrau mais importante do bloco. |
| 8 | Optional Arguments in Python With *args and **kwargs | Real Python | https://www.youtube.com/watch?v=WcTXxX3vYgY | explainer | core | *args e **kwargs com a Real Python; assinatura que assusta. |
| 9 | Lecture 9: Lambda Functions, Tuples, and Lists | MIT OpenCourseWare | https://www.youtube.com/watch?v=h5abkZ_Ch6c | aula completa | core | MIT: lambda, tuplas e listas na mesma aula. |
| 10 | Lecture 10: Lists and Mutability | MIT OpenCourseWare | https://www.youtube.com/watch?v=Z4bm7xzYpKM | aula completa | core | listas e mutabilidade no MIT; ponte direta para tipos-memoria. |
| 11 | Lecture 14: Dictionaries | MIT OpenCourseWare | https://www.youtube.com/watch?v=lTgLOuaQsvk | aula completa | core | dicionários no MIT, 78 min; a alternativa de curso ao vídeo do Corey. |
| 12 | Lecture 8: Functions as Objects | MIT OpenCourseWare | https://www.youtube.com/watch?v=0fEJFRKJN4U | aula completa | avançado | funções como objetos; aprofunda o que o bloco só nomeia. |
| 13 | Python lists, sets, and tuples explained 🍍 | Bro Code | https://www.youtube.com/watch?v=gOMW_n2-2Mw | explainer | intro | Bro Code sobre as três coleções; 812 mil views, tom leve. |
| 14 | Python Tutorial: Variable Scope - Understanding the LEGB rule and global/nonlocal statements | Corey Schafer | https://www.youtube.com/watch?v=QVdf0LgmICw | explainer | core | escopo LEGB; a regra que explica por que a variável não mudou. |
| 15 | Python's sharpest corner is ... plus equals? (+=) | mCoding | https://www.youtube.com/watch?v=cGveIvwwSq4 | curiosidade | avançado | a esquina afiada do +=; armadilha de mutabilidade. |
| 16 | Python Tutorial: Clarifying the Issues with Mutable Default Arguments | Corey Schafer | https://www.youtube.com/watch?v=_JGmemuINww | explainer | avançado | argumento padrão mutável; a armadilha clássica do bloco. |
| 17 | Lists - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=xdpABsJZQYU | short | core | short de listas do CS50P, 9 min. |
| 18 | List Methods - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=sBaB1bcOgVE | short | core | métodos de lista; append, sort, pop sem mistério. |
| 19 | List and Dictionary Comprehensions - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=AK3HbkbgiQA | short | core | compreensões de lista e dicionário no CS50P. |
| 20 | Tuples - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=v9n6wYBq4HI | short | core | tuplas; imutabilidade explicada em 7 min. |
| 21 | Dictionaries - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=yPyFlO8G6rw | short | core | dicionários no CS50P, 19 min; melhor embed curto do bloco. |
| 22 | Dictionary Methods - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=3zJoCpvKhx4 | short | core | métodos de dicionário; get, keys, values. |

Dedup: todos livres. O par MIT L9/L10/L14 é o lado de curso; os shorts do CS50P são o lado de bancada.

## 4.3 Orientação a objetos (classes, herança, design)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | CS50P - Lecture 8 - Object-Oriented Programming | CS50 | https://www.youtube.com/watch?v=e4fwY9ZsxPw | aula completa | core | aula 8 inteira do CS50P sobre OO; o explicador moderno do bloco. |
| 2 | Python OOP Tutorial 1: Classes and Instances | Corey Schafer | https://www.youtube.com/watch?v=ZDa-Z5JzLYM | aula completa | intro | classes e instâncias, 5 milhões de views; abertura do par. |
| 3 | Python OOP Tutorial 3: classmethods and staticmethods | Corey Schafer | https://www.youtube.com/watch?v=rq8cL2XMM5M | aula completa | core | classmethods e staticmethods, 1,7 mi. |
| 4 | Python OOP Tutorial 5: Special (Magic/Dunder) Methods | Corey Schafer | https://www.youtube.com/watch?v=3ohzBxoFHAY | aula completa | core | métodos mágicos; o que faz len(objeto) funcionar. |
| 5 | Python OOP Tutorial 6: Property Decorators - Getters, Setters, and Deleters | Corey Schafer | https://www.youtube.com/watch?v=jCzT9XFZ5bw | aula completa | core | property, getters e setters; encapsulamento na prática. |
| 6 | Lecture 17: Python Classes | MIT OpenCourseWare | https://www.youtube.com/watch?v=tsMrUdynbQQ | aula completa | core | classes no MIT 6.100L, 47 min. |
| 7 | Lecture 19: Inheritance | MIT OpenCourseWare | https://www.youtube.com/watch?v=rgM7Z9BNm1s | aula completa | core | herança no MIT 6.100L, 76 min. |
| 8 | Classes - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=PuxM0hR32GA | short | intro | short de classes; embed curto do bloco. |
| 9 | Instance Variables - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=qEYdRDvqmcQ | short | core | variáveis de instância; a confusão clássica com variável de classe. |
| 10 | Instance Methods - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=klHr7F_xIig | short | core | métodos de instância. |
| 11 | Class Methods and Class Variables - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=ol7Ca8n2xa8 | short | core | class methods e variáveis de classe; fecha a confusão. |
| 12 | Uncle Bob’s SOLID Principles Made Easy 🍀 - In Python! | ArjanCodes | https://www.youtube.com/watch?v=pTB30aXS77U | aula completa | avançado | SOLID em Python, 19 min; a metade design do bloco. |
| 13 | This Is Why Python Data Classes Are Awesome | ArjanCodes | https://www.youtube.com/watch?v=CvQ7e6yUtnw | explainer | core | dataclasses, 872 mil views; classe sem cerimônia. |
| 14 | Composition Is Better Than Inheritance in Python | ArjanCodes | https://www.youtube.com/watch?v=0mcP8ZpUR38 | explainer | avançado | composição melhor que herança; o contra-argumento honesto. |
| 15 | super/MRO, Python's most misunderstood feature. | mCoding | https://www.youtube.com/watch?v=X1PQ7zzltz4 | explainer | avançado | super e MRO, a feature mais mal entendida; armadilha. |
| 16 | Python dataclasses will save you HOURS, also featuring attrs | mCoding | https://www.youtube.com/watch?v=vBH6GRJ1REM | explainer | core | dataclasses do mCoding, 988 mil views. |
| 17 | Object-Oriented Programming, lecture by Daniel Ingalls | Computer History Museum | https://www.youtube.com/watch?v=Ao9W93OxQ7U | época | curiosidade | aula de OOP de Daniel Ingalls (1989); filmagem de época, ver seção 7. |

Dedup: todos livres. O item 17 é filmagem de época e também serve ao bloco orientacao-objetos.

## 4.4 Erros e depuração (exceções, traceback, pdb, debugger)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | CS50P - Lecture 3 - Exceptions | CS50 | https://www.youtube.com/watch?v=LW7g1169v7w | aula completa | core | aula 3 do CS50P sobre exceções; explicador moderno do bloco. |
| 2 | Lecture 13: Exceptions and Assertions | MIT OpenCourseWare | https://www.youtube.com/watch?v=qT3_7FMuv-U | aula completa | core | exceções e assertivas no MIT 6.100L, 43 min. |
| 3 | Lecture 12: List Comprehension, Functions as Objects, Testing, and Debugging | MIT OpenCourseWare | https://www.youtube.com/watch?v=AZBxs3OvFrY | aula completa | core | MIT: compreensões, funções como objetos, testes e depuração. |
| 4 | Python Tutorial: Using Try/Except Blocks for Error Handling | Corey Schafer | https://www.youtube.com/watch?v=NIWwJbo-9_8 | aula completa | intro | try/except do Corey, 814 mil views; o primeiro contato. |
| 5 | Exception Handling Tips in Python ⚠ Write Better Python Code Part 7 | ArjanCodes | https://www.youtube.com/watch?v=ZsvftkbbrR0 | explainer | core | boas práticas de exceção; o que não capturar. |
| 6 | Why You Need Custom Exception Classes | ArjanCodes | https://www.youtube.com/watch?v=ebZB8dPrrog | explainer | avançado | exceções próprias, 6 min; quando criar a sua. |
| 7 | Using except: is a HUGE mistake | mCoding | https://www.youtube.com/watch?v=zrVfY9SuO64 | explainer | core | o except pelado é um erro enorme; armadilha. |
| 8 | How Do You Read a Python Traceback? | Real Python | https://www.youtube.com/watch?v=3p3p6kp39to | explainer | core | como ler um traceback; o melhor embed do bloco. |
| 9 | python: traceback basics + raise from (beginner - intermediate) anthony explains #283 | anthonywritescode | https://www.youtube.com/watch?v=wc6W-RaMJ7k | explainer | avançado | traceback e raise from; encadeamento de erro. |
| 10 | Debugging - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=2hsn7AxXKmg | short | core | short de depuração do CS50P, 18 min; substituto direto do pdb fraco. |
| 11 | Handling Exceptions - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=wjWMOYLNK_E | short | core | tratamento de exceções no CS50P, 10 min. |
| 12 | Raising Exceptions - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=BltXeMM96DA | short | core | levantar exceções; raise explicado em 8 min. |
| 13 | Stop Using print(): Learn the VSCode Debugger | ArjanCodes | https://www.youtube.com/watch?v=XmpIBsnc3xU | explainer | core | depurador do VS Code sem print, 7 min; a bancada do bloco. |
| 14 | python debugger crash course: pdb / breakpoint (beginner - intermediate) anthony explains #097 | anthonywritescode | https://www.youtube.com/watch?v=0LPuG825eAk | aula completa | core | pdb do zero, 15 min, pelo canal do mantenedor do pytest. |
| 15 | Python Quick Tip: Debugger and breakpoint() | Patrick Loeber | https://www.youtube.com/watch?v=aZJnGOwzHtU | explainer | intro | breakpoint() em 6 min; o mais curto sobre o assunto. |
| 16 | Start Python Debugging With pdb | Real Python | https://www.youtube.com/watch?v=bHx8A8tbj2c | explainer | intro | pdb da Real Python, 4 min; revisão. |
| 17 | Learn Python EXCEPTION HANDLING in 5 minutes! 🚦 | Bro Code | https://www.youtube.com/watch?v=V_NXT2-QIlE | explainer | intro | 5 min de tratamento de exceção; reserva leve. |
| 18 | Call Stacks - CS50 Shorts | CS50 | https://www.youtube.com/watch?v=aCPkszeKRa4 | explainer | avançado | pilha de chamadas explicada (contexto C); usar só como conceito. |
| 19 | Advanced Exception Handling in Python | NeuralNine | https://www.youtube.com/watch?v=ZUqGMDppEDs | explainer | avançado | tratamento de exceção avançado, 12 min; curso de fecho. |
| 20 | Fail Fast: The Most Misunderstood Software Principle | ArjanCodes | https://www.youtube.com/watch?v=YA0Wq1rcs6U | explainer | avançado | fail fast; princípio de projeto para o degrau Armadilhas. |

Dedup: todos livres. Sem o pdb fraco da CodeLucky; sem o short de C do CS50x.

## 4.5 Testes (pytest, unittest, TDD, fixtures)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | CS50P - Lecture 5 - Unit Tests | CS50 | https://www.youtube.com/watch?v=tIrcxwLqzjQ | aula completa | core | aula 5 do CS50P sobre testes; explicador moderno do bloco. |
| 2 | Pytest Tutorial – How to Test Python Code | freeCodeCamp.org | https://www.youtube.com/watch?v=cHYq1MRoyI0 | aula completa | core | curso de pytest do freeCodeCamp (já no bloco); continua sendo o mais completo. |
| 3 | pytest - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=6cnpRCUWhMY | short | core | short de pytest do CS50P, 15 min; melhor embed do bloco. |
| 4 | Python Tutorial: Unit Testing Your Code with the unittest Module | Corey Schafer | https://www.youtube.com/watch?v=6tNS--WetLI | aula completa | core | unittest do Corey, 1,5 mi; a base que o pytest substitui. |
| 5 | getting started with pytest (beginner - intermediate) anthony explains #518 | anthonywritescode | https://www.youtube.com/watch?v=mzlH8lp4ISA | explainer | core | primeiros passos com pytest, do mantenedor. |
| 6 | pytest: everything you need to know about fixtures (intermediate) anthony explains #487 | anthonywritescode | https://www.youtube.com/watch?v=ScEQRKwUePI | explainer | avançado | fixtures a fundo; o que o curso longo só apresenta. |
| 7 | How To Write Unit Tests For Existing Python Code // Part 1 of 2 | ArjanCodes | https://www.youtube.com/watch?v=ULxMQ57engo | aula completa | core | escrever testes para código que já existe, parte 1. |
| 8 | How to Write Great Unit Tests in Python | ArjanCodes | https://www.youtube.com/watch?v=EIV_ixKGPmc | explainer | core | testes unitários bons; critérios de qualidade. |
| 9 | Test-Driven Development In Python // The Power of Red-Green-Refactor | ArjanCodes | https://www.youtube.com/watch?v=B1j6k2j2eJg | explainer | avançado | TDD com red-green-refactor, 15 min. |
| 10 | Automated Testing in Python with pytest, tox, and GitHub Actions | mCoding | https://www.youtube.com/watch?v=DhUpxWjOhME | aula completa | avançado | pytest, tox e GitHub Actions; o degrau de CI do bloco. |
| 11 | Please Learn How To Write Tests in Python… • Pytest Tutorial | Tech With Tim | https://www.youtube.com/watch?v=EgpLj86ZHFQ | aula completa | core | pytest do Tech With Tim, 33 min; uso parcimonioso. |
| 12 | Python unit testing - pytest introduction | codebasics | https://www.youtube.com/watch?v=l32bsaIDoWk | explainer | intro | pytest do codebasics em 10 min; mais uma porta curta. |
| 13 | Unit Tests in Python \|\| Python Tutorial \|\| Learn Python Programming | Socratica | https://www.youtube.com/watch?v=1Lfv5tUGsn8 | explainer | intro | unit tests em 9 min; revisão. |

Dedup: todos livres, exceto cHYq1MRoyI0 que já é o slot atual que fica. Sem Playwright/E2E.

## 4.6 Ambientes e pacotes (venv, pip, pyproject, uv)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | CS50P - Lecture 4 - Libraries | CS50 | https://www.youtube.com/watch?v=MztLZWibctI | aula completa | core | pip install dentro da aula 4 do CS50P; o vídeo de prática do bloco. |
| 2 | Python Tutorial: pip - An in-depth look at the package management system | Corey Schafer | https://www.youtube.com/watch?v=U2ZN104hIcc | explainer | intro | pip a fundo, 9 min; 289 mil views. |
| 3 | Python Tutorial: VENV (Mac & Linux) - How to Use Virtual Environments with the Built-In venv Module | Corey Schafer | https://www.youtube.com/watch?v=Kg1Yvry_Ydk | aula completa | core | venv no Mac e Linux, 14 min; o vídeo canônico do Corey. |
| 4 | Python Tutorial: VENV (Windows) - How to Use Virtual Environments with the Built-In venv Module | Corey Schafer | https://www.youtube.com/watch?v=APOPm01BVrk | aula completa | core | venv no Windows; mesmo conteúdo, outro sistema. |
| 5 | Python Tutorial: virtualenv and why you should use virtual environments | Corey Schafer | https://www.youtube.com/watch?v=N5vscPTWKOk | explainer | intro | por que ambiente virtual; 869 mil views. |
| 6 | Python Tutorial: UV - A Faster, All-in-One Package Manager to Replace Pip and Venv | Corey Schafer | https://www.youtube.com/watch?v=AMdG7IjgSPM | aula completa | avançado | uv substituindo pip e venv; horizonte moderno. |
| 7 | This Tool Replaces pip, Poetry, pyenv, and More (It’s Fast) | ArjanCodes | https://www.youtube.com/watch?v=qh98qOND6MI | explainer | avançado | a mesma ferramenta pelo ArjanCodes. |
| 8 | How to Package and Publish Python Code the Right Way | ArjanCodes | https://www.youtube.com/watch?v=5KEObONUkik | aula completa | avançado | empacotar e publicar; quando o projeto vira pacote. |
| 9 | Packaging Your Python Code With pyproject.toml \| Complete Code Conversation | Real Python | https://www.youtube.com/watch?v=v6tALyc4C10 | aula completa | avançado | pyproject.toml explicado pela Real Python. |
| 10 | Installing Packages With pip: Python Basics | Real Python | https://www.youtube.com/watch?v=4GT8fPvZDv8 | aula completa | intro | pip do começo (já no bloco); canal de referência. |
| 11 | Python Virtual Environments - Full Tutorial for Beginners | Tech With Tim | https://www.youtube.com/watch?v=Y21OR1OPC9A | aula completa | core | venv do Tech With Tim (já no bloco); 390 mil views. |
| 12 | How To Setup A Virtual Environment For Python In Visual Studio Code In 2023 | Indently | https://www.youtube.com/watch?v=GZbeL5AcTgw | explainer | intro | ambiente virtual no VS Code, 4 min. |
| 13 | Python Virtual Environment and pip for Beginners | Dave Gray | https://www.youtube.com/watch?v=eDe-z2Qy9x4 | aula completa | core | ambiente virtual e pip juntos, 30 min. |
| 14 | The Complete Guide to Python Virtual Environments! | teclado | https://www.youtube.com/watch?v=KxvKCSwlUv8 | aula completa | core | guia completo de ambientes, 467 mil views. |
| 15 | Modules, Packages, Libraries - What's The Difference? | NeuralNine | https://www.youtube.com/watch?v=GUXxLy68EF8 | explainer | intro | módulo, pacote e biblioteca; a confusão de vocabulário. |
| 16 | Creating Modules and Packages - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=imrloYMePL0 | short | core | criar módulos e pacotes no CS50P. |

Dedup: todos livres, exceto os dois atuais que ficam (4GT8fPvZDv8, Y21OR1OPC9A).

## 4.7 Regex

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | CS50P - Lecture 7 - Regular Expressions | CS50 | https://www.youtube.com/watch?v=hy3sd9MOAcc | aula completa | core | aula 7 do CS50P sobre regex; explicador moderno do bloco. |
| 2 | Patterns - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=h_kGwBANynQ | short | core | short Patterns, o short de regex do CS50P. |
| 3 | Capture Groups - CS50P Shorts | CS50 | https://www.youtube.com/watch?v=LsW1lL6-ELU | short | core | grupos de captura; melhor embed do bloco. |
| 4 | Python Tutorial: re Module - How to Write and Match Regular Expressions (Regex) | Corey Schafer | https://www.youtube.com/watch?v=K8L6KVGG-7o | aula completa | core | módulo re a fundo, 53 min, 1,25 mi. |
| 5 | Regular Expressions (Regex) Tutorial: How to Match Any Pattern of Text | Corey Schafer | https://www.youtube.com/watch?v=sa-TUpSx1JA | aula completa | intro | regex do zero no Corey, 1,36 mi. |
| 6 | Regular Expressions in Python - FULL COURSE (1 HOUR) - Programming Tutorial | Patrick Loeber | https://www.youtube.com/watch?v=AEE9ecgLgdQ | aula completa | core | curso de 1 h do Patrick Loeber (já no bloco); reserva forte. |
| 7 | Regular Expressions - Computerphile | Computerphile | https://www.youtube.com/watch?v=528Jc3q86F8 | aula completa | curiosidade | Brailsford sobre regex (já no bloco); a metade conceito e história. |
| 8 | Defining Regular Expressions (RegEx) - Computerphile | Computerphile | https://www.youtube.com/watch?v=Qn_vjKYfwak | explainer | core | definir regex pela Computerphile; a notação antes do código. |
| 9 | Using Regular Expressions - Computerphile | Computerphile | https://www.youtube.com/watch?v=6gddK-cOxYc | explainer | core | usar regex na prática; o par do anterior. |
| 10 | RegEx Roman Numerals - Computerphile | Computerphile | https://www.youtube.com/watch?v=M3x5Z3iIoSU | curiosidade | avançado | números romanos com regex; curiosidade de fecho. |
| 11 | Learn Regular Expressions (Regex) - Crash Course for Beginners | freeCodeCamp.org | https://www.youtube.com/watch?v=ZfQFUJhPqMM | aula completa | core | crash course do freeCodeCamp, 45 min. |
| 12 | Regular Expressions (RegEx) in 100 Seconds | Fireship | https://www.youtube.com/watch?v=sXQxhojSdZM | curiosidade | intro | regex em 100 segundos; gancho de abertura. |
| 13 | Regular Expressions in Python \|\| Python Tutorial \|\| Learn Python Programming | Socratica | https://www.youtube.com/watch?v=nxjwB8up2gI | explainer | intro | regex no Socratica, 13 min. |
| 14 | Regular Expression Tutorial Python \| Python Regex Tutorial | codebasics | https://www.youtube.com/watch?v=sHw5hLYFaIw | explainer | core | regex do codebasics, 25 min. |
| 15 | Regular Expressions (Regex) - Visually Explained | Visually Explained | https://www.youtube.com/watch?v=V_DzcyGTXW0 | explainer | intro | regex visualizada, 11 min. |
| 16 | Finally Understand Regular Expressions - In Just 7 Minutes! | Alex Hyett | https://www.youtube.com/watch?v=IzBk58Eorr4 | explainer | intro | regex em 7 minutos; reserva. |

Dedup: todos livres, exceto os dois atuais (AEE9ecgLgdQ, 528Jc3q86F8) que seguem disponíveis como reserva.

## 4.8 Referências e memória em Python (apoio ao bloco tipos-memoria)

| # | Título exato (oEmbed) | Canal | URL | Tipo | Nível | Nota de uso |
|---|---|---|---|---|---|---|
| 1 | Lecture 11: Aliasing and Cloning | MIT OpenCourseWare | https://www.youtube.com/watch?v=hpsp-LQurco | aula completa | core | aliasing e clonagem no MIT; o vídeo certo para o bloco tipos-memoria. |
| 2 | 5. Tuples, Lists, Aliasing, Mutability, and Cloning | MIT OpenCourseWare | https://www.youtube.com/watch?v=RvRKT-jXvko | aula completa | core | tuplas, listas, aliasing e mutabilidade no 6.0001; alternativa. |
| 3 | Garbage Collection (Mark & Sweep) - Computerphile | Computerphile | https://www.youtube.com/watch?v=c32zXYAK7CI | explainer | core | coletor de lixo mark and sweep (já no bloco); metade conceito. |
| 4 | Garbage Collection in CPython | Next Day Video | https://www.youtube.com/watch?v=P-8Z0-MhdQs | aula completa | avançado | coleta de lixo do CPython; detalhe de implementação. |
| 5 | Python Quick Tip: The Difference Between "==" and "is" (Equality vs Identity) | Corey Schafer | https://www.youtube.com/watch?v=mO_dS3rXDIs | explainer | core | == contra is; melhor embed do bloco. |
| 6 | "is" vs "==" in Python – What's the Difference? (And When to Use Each) | Real Python | https://www.youtube.com/watch?v=CZ8bZPqtwU0 | explainer | core | a mesma distinção pela Real Python. |

Dedup: todos livres, exceto c32zXYAK7CI que é slot atual que fica.

## 4.9 Anexo: shorts do CS50P mapeados (todos vivos)

| Short | ID | URL | Duração | Views | Listado? |
|---|---|---|---|---|---|
| Variables | ylhcZZ7O3Tk | https://www.youtube.com/watch?v=ylhcZZ7O3Tk | 7:29 | 36.250 | sim |
| Functions | lGS6O47debI | https://www.youtube.com/watch?v=lGS6O47debI | 6:19 | 100.067 | sim |
| Return Values | AetGXMcNU3M | https://www.youtube.com/watch?v=AetGXMcNU3M | 6:56 | 36.413 | sim |
| Side Effects | a002hwAqLDw | https://www.youtube.com/watch?v=a002hwAqLDw | 6:52 | 46.151 | sim |
| Boolean Expressions | 51BNn5Ojupw | https://www.youtube.com/watch?v=51BNn5Ojupw | 11:18 | 44.683 | sim |
| Conditionals | vGr1tvjqWs0 | https://www.youtube.com/watch?v=vGr1tvjqWs0 | 11:34 | 37.871 | sim |
| For Loops | iTRBRXOMzeM | https://www.youtube.com/watch?v=iTRBRXOMzeM | 8:55 | 27.360 | sim |
| While Loops | CYobbeiGgp8 | https://www.youtube.com/watch?v=CYobbeiGgp8 | 6:46 | 28.667 | sim |
| String Methods | f4_ZPwvKF5g | https://www.youtube.com/watch?v=f4_ZPwvKF5g | 6:58 | 24.190 | não (link oficial do curso) |
| String Slicing | COWxTAPkr_k | https://www.youtube.com/watch?v=COWxTAPkr_k | 6:20 | 16.034 | não (link oficial do curso) |
| Lists | xdpABsJZQYU | https://www.youtube.com/watch?v=xdpABsJZQYU | 9:26 | 24.440 | sim |
| List Methods | sBaB1bcOgVE | https://www.youtube.com/watch?v=sBaB1bcOgVE | 5:26 | 15.480 | não (link oficial do curso) |
| List and Dictionary Comprehensions | AK3HbkbgiQA | https://www.youtube.com/watch?v=AK3HbkbgiQA | 11:09 | 20.865 | não (link oficial do curso) |
| Tuples | v9n6wYBq4HI | https://www.youtube.com/watch?v=v9n6wYBq4HI | 7:58 | 15.156 | não (link oficial do curso) |
| Dictionaries | yPyFlO8G6rw | https://www.youtube.com/watch?v=yPyFlO8G6rw | 19:27 | 45.767 | sim |
| Dictionary Methods | 3zJoCpvKhx4 | https://www.youtube.com/watch?v=3zJoCpvKhx4 | 9:41 | 23.668 | não (link oficial do curso) |
| Reading and Writing Files | 0bCWJjW7SgA | https://www.youtube.com/watch?v=0bCWJjW7SgA | 9:29 | 11.089 | não (link oficial do curso) |
| Reading and Writing CSVs | VRbkyEFCqZo | https://www.youtube.com/watch?v=VRbkyEFCqZo | 20:00 | 25.223 | sim |
| Creating Modules and Packages | imrloYMePL0 | https://www.youtube.com/watch?v=imrloYMePL0 | 8:55 | 14.349 | não (link oficial do curso) |
| Random | yec-UUauUV8 | https://www.youtube.com/watch?v=yec-UUauUV8 | 10:20 | 18.170 | sim |
| Style | nbkWuDrl3UI | https://www.youtube.com/watch?v=nbkWuDrl3UI | 11:35 | 27.690 | sim |
| Debugging | 2hsn7AxXKmg | https://www.youtube.com/watch?v=2hsn7AxXKmg | 18:19 | 93.017 | sim |
| Handling Exceptions | wjWMOYLNK_E | https://www.youtube.com/watch?v=wjWMOYLNK_E | 10:26 | 25.901 | sim |
| Raising Exceptions | BltXeMM96DA | https://www.youtube.com/watch?v=BltXeMM96DA | 5:55 | 17.611 | não (link oficial do curso) |
| Classes | PuxM0hR32GA | https://www.youtube.com/watch?v=PuxM0hR32GA | 7:45 | 16.617 | sim |
| Instance Variables | qEYdRDvqmcQ | https://www.youtube.com/watch?v=qEYdRDvqmcQ | 6:02 | 11.955 | sim |
| Instance Methods | klHr7F_xIig | https://www.youtube.com/watch?v=klHr7F_xIig | 9:35 | 12.303 | sim |
| Class Methods and Class Variables | ol7Ca8n2xa8 | https://www.youtube.com/watch?v=ol7Ca8n2xa8 | 12:17 | 10.921 | não (link oficial do curso) |
| Patterns | h_kGwBANynQ | https://www.youtube.com/watch?v=h_kGwBANynQ | 14:56 | 16.353 | sim |
| Capture Groups | LsW1lL6-ELU | https://www.youtube.com/watch?v=LsW1lL6-ELU | 9:31 | 15.850 | sim |

(São 30 shorts do CS50P; o mapa completo inclui ainda os que não
pertencem ao C2, como Recursion, Pillow, API Calls e Visual Studio Code for CS50,
registrados no script de pesquisa, fora deste arquivo. **Onze dos shorts são não
listados**: existem só pelo link da página oficial do curso, mas oEmbed e HTTP 200
respondem e o embed funciona igual. Todos os itens que este banco recomenda como
embed ou vídeo principal de bloco são listados.)

## 5. Veredito dos 16 vídeos atuais, com substituto por bloco

Todos os 16 estão vivos, com oEmbed ok e `isUnlisted=False`. O veredito usa a régua
do campo: Python real, sem C, sem E2E, sem canal amador.

| Bloco | Vídeo atual | ID | Duração | Views | Veredito | Substituto recomendado |
|---|---|---|---|---|---|---|
| python-basico | CS50P - Lecture 0 - Functions, Variables | JP7ITIXGpHk | 105:38 | 2.989.482 | **fica** (é a âncora do campo) | nenhum. |
| python-basico | Python for Beginners – Full Course [Programming Tutorial] | eWRfhZUzrAc | 279:59 | 4.862.750 | sai do par principal (6 h junto com a aula 0) | UdEX0E9lIQM (MIT 6.100L Lecture 2) ou os shorts Variables/Functions; o curso de 4h40 do freeCodeCamp fica como reserva de horizonte. |
| pacotes-ambientes | Installing Packages With pip: Python Basics | 4GT8fPvZDv8 | 20:45 | 26.470 | **fica** | se a régua for alcance: U2ZN104hIcc (289 mil views) ou MztLZWibctI (pip dentro do CS50P). |
| pacotes-ambientes | Python Virtual Environments - Full Tutorial for Beginners | Y21OR1OPC9A | 9:05 | 390.283 | **fica** | alternativa moderna de fecho: AMdG7IjgSPM (uv) ou qh98qOND6MI. |
| estruturas-essenciais | CS50x - Lecture 5 - Data Structures | PmAI76OGE_E | 123:50 | 157.572 | sai (é estrutura de dados em C, 2 h) | W8KRzm-HUcc (Corey, listas/tuplas/conjuntos) e daefaLgNkw0 (dicionários); alternativa de curso: h5abkZ_Ch6c e lTgLOuaQsvk (MIT). |
| estruturas-essenciais | Data Structures: Crash Course Computer Science #14 | DuDz6B4cqVc | 10:06 | 1.108.414 | sai (mapa genérico de estruturas, pertence ao C3) | yPyFlO8G6rw (Dictionaries CS50P Shorts) como embed; o par de vídeos acima. |
| orientacao-objetos | Python OOP Tutorial 4: Inheritance - Creating Subclasses | RSl87lqOXDE | 19:40 | 1.504.183 | **fica** (herança, 1,5 mi) | nenhum. |
| orientacao-objetos | Python OOP Tutorial 2: Class Variables | BJ-VvGyQxho | 11:41 | 1.940.111 | troca de ordem (variável de classe antes de classes e instâncias) | ZDa-Z5JzLYM (OOP 1: Classes and Instances) como abertura; e4fwY9ZsxPw se o bloco quiser a aula completa do CS50P. |
| tipos-memoria | Garbage Collection (Mark & Sweep) - Computerphile | c32zXYAK7CI | 16:21 | 295.055 | **fica** (metade conceito do coletor de lixo) | nenhum. |
| tipos-memoria | Essentials: Pointer Power! - Computerphile | t5NszbIerYc | 20:00 | 484.222 | sai (ponteiros em C; o bloco é referência, refcount e GC em Python) | hpsp-LQurco (MIT, aliasing e clonagem); alternativa RvRKT-jXvko; para o lado do coletor, P-8Z0-MhdQs. |
| debug-erros | Python Debugging with pdb: A Beginner's Guide | SijGz115V-o | 7:46 | 874 | sai (874 views, canal pequeno, 7 min raso) | 2hsn7AxXKmg (Debugging, CS50P Shorts) ou XmpIBsnc3xU (depurador do VS Code); pdb a fundo: 0LPuG825eAk. |
| debug-erros | Debugging - CS50 Shorts | VtkMZjvvKaU | 30:28 | 25.267 | sai (CS50x em C com debug50, não é Python) | LW7g1169v7w (CS50P Lecture 3, Exceptions) e 3p3p6kp39to como embed. |
| testes-design | Software Testing Course – Playwright, E2E, and AI Agents | jydYq7oAtD8 | 63:30 | 173.160 | sai (Playwright e E2E, fora do alvo do bloco) | tIrcxwLqzjQ (CS50P Lecture 5, Unit Tests) ou 6cnpRCUWhMY (short pytest); se o lado design ficar, pTB30aXS77U. |
| testes-design | Pytest Tutorial – How to Test Python Code | cHYq1MRoyI0 | 88:38 | 373.376 | **fica** (o curso de pytest mais completo) | nenhum. |
| regex-ferramentas | Regular Expressions in Python - FULL COURSE (1 HOUR) - Programming Tutorial | AEE9ecgLgdQ | 64:47 | 130.303 | sai do par principal (bom, mas o explicador moderno é o CS50P) | hy3sd9MOAcc (CS50P Lecture 7) e K8L6KVGG-7o (Corey, 1,25 mi) como reservas fortes. |
| regex-ferramentas | Regular Expressions - Computerphile | 528Jc3q86F8 | 17:18 | 271.446 | **fica** (conceito e história, Computerphile) | nenhum. |

### Candidatos a embed por bloco (URL que ainda não ocupa slot)

| Bloco | Embed principal | Reserva | Por quê |
|---|---|---|---|
| python-basico | https://www.youtube.com/watch?v=OvKCESUCWII | https://www.youtube.com/watch?v=ylhcZZ7O3Tk | abertura de 4 min do CS50P, apresenta o curso e o primeiro programa. |
| pacotes-ambientes | https://www.youtube.com/watch?v=MztLZWibctI | https://www.youtube.com/watch?v=imrloYMePL0 | pip install demonstrado dentro da aula do CS50P. |
| estruturas-essenciais | https://www.youtube.com/watch?v=yPyFlO8G6rw | https://www.youtube.com/watch?v=xdpABsJZQYU | dicionários (o mais difícil das quatro coleções) em 19 min. |
| orientacao-objetos | https://www.youtube.com/watch?v=PuxM0hR32GA | https://www.youtube.com/watch?v=qEYdRDvqmcQ | classes em 7 min, sem cerimônia. |
| tipos-memoria | https://www.youtube.com/watch?v=mO_dS3rXDIs | https://www.youtube.com/watch?v=CZ8bZPqtwU0 | identidade contra igualdade, a porta de entrada de referência em Python. |
| debug-erros | https://www.youtube.com/watch?v=3p3p6kp39to | https://www.youtube.com/watch?v=wc6W-RaMJ7k | ler o traceback é a primeira habilidade do bloco. |
| testes-design | https://www.youtube.com/watch?v=6cnpRCUWhMY | https://www.youtube.com/watch?v=mzlH8lp4ISA | pytest em 15 min pelo CS50P. |
| regex-ferramentas | https://www.youtube.com/watch?v=LsW1lL6-ELU | https://www.youtube.com/watch?v=sXQxhojSdZM | grupos de captura, o degrau que mais confunde. |

## 6. Explicador moderno por bloco futuro (CS50P e MIT 6.100L)

Mapa do que existe de aula moderna em inglês para cada bloco do campo redesenhado.
Lacuna é lacuna: nem o CS50P nem o 6.100L cobrem tudo, e o banco diz onde.

| Bloco futuro | CS50P | MIT 6.100L | Observação |
|---|---|---|---|
| python-basico / controle de fluxo | Lecture 0 (já em uso), Lecture 1 (Conditionals), Lecture 2 (Loops) + Shorts Variables, Conditionals, For/While | Lecture 2 (Strings, I/O, Branching), Lecture 3 (Iteration), Lecture 4 | O par ideal é CS50P L0 + MIT L2; o MIT L1 está ocupado pelo C0. |
| funções (se separar do controle) | Lecture 0 + Shorts Functions, Return Values, Side Effects | Lecture 7 (Decomposition, Abstraction, and Functions), Lecture 8 (Functions as Objects) | O MIT L7 é a melhor aula de "por que funções" do acervo. |
| coleções (listas, dicts, conjuntos, tuplas) | Lecture 2 + Shorts Lists, List Methods, Tuples, Dictionaries, Dictionary Methods, Comprehensions | Lecture 9 (Lambda, Tuples, Lists), Lecture 10 (Lists and Mutability), Lecture 14 (Dictionaries) | Cobertura excelente nos dois; o MIT L10 é a ponte natural para tipos-memoria. |
| orientacao-objetos / SOLID | Lecture 8 (Object-Oriented Programming) + Shorts Classes, Instance Variables, Instance Methods, Class Methods | Lecture 17 (Python Classes), Lecture 19 (Inheritance), Lecture 20 (Fitness Tracker example) | Para o lado design, só ArjanCodes cobre (SOLID, composição, dataclasses). |
| tipos-memoria | não há aula | Lecture 11 (Aliasing and Cloning); 6.0001 Lecture 5 (Tuples, Lists, Aliasing, Mutability) | O CS50P não fala de memória; o gancho com C4/C5 fica por conta do texto. |
| debug-erros / exceções | Lecture 3 (Exceptions) + Shorts Debugging, Handling Exceptions, Raising Exceptions | Lecture 12 (… Testing and Debugging), Lecture 13 (Exceptions and Assertions) | MIT L12 e L13 são o par de curso para este bloco. |
| testes / pytest | Lecture 5 (Unit Tests) + Short pytest | Lecture 12 (a metade de testing) | O CS50P é a referência; anthonywritescode cobre fixtures e parametrize. |
| venv / pip / pyproject | Lecture 4 (Libraries) + Short Creating Modules and Packages | não há aula (o curso usa ambiente pronto) | Lacuna real: o banco usa Corey, Real Python, Tech With Tim e ArjanCodes aqui. |
| regex | Lecture 7 (Regular Expressions) + Shorts Patterns, Capture Groups | não há aula | Lacuna real no MIT; o banco usa Corey e Computerphile. |
| arquivos e CSV (se regex virar ferramentas de texto) | Lecture 6 (File I/O) + Shorts Reading and Writing Files, Reading and Writing CSVs; Corey Uh2ebFW8OYM | não há aula | Cobertura boa se o bloco absorver arquivos e CLI. |

## 7. Filmagens de época para as seções de História

A resposta honesta primeiro: **não existe filmagem de 1991 (lançamento do Python)
usável no YouTube**. O que existe, e serve muito bem à seção de História, é o
criador contando a história em primeira pessoa e uma história oral de museu. Duas
ressalvas registradas: nenhuma dessas peças é 4:3 de arquivo, e a única filmagem
verdadeiramente de época que achei é a aula de OOP de 1989 do CHM, que serve ao
bloco de orientação a objetos, não ao nascimento do Python.

| # | Título (oEmbed) | Canal | Duração | Upload | Por que serve |
|---|---|---|---|---|---|
| recomendado 1 | The Story of Python, by Its Creator, Guido van Rossum | Oracle Developers | 4:01 | 2019-02-25 | o criador conta a origem em primeira pessoa (Oracle, 2019): projeto de férias em dezembro de 1989, herança do ABC, nome tirado de Monty Python. É o registro mais direto que existe no YouTube hoje. |
| recomendado 2 | Guido van Rossum: The Early Years of Python | IEEEComputerSociety | 11:31 | 2015-01-29 | a entrevista da IEEE Computer Society (2015) sobre os primeiros anos: o ABC, a escolha do nome e o que ele faria diferente. Cabe como leitura de abertura da seção de História. |
| recomendado 3 | Oral History of Guido van Rossum, part 1 | Computer History Museum | 191:59 | 2018-07-26 | história oral do Computer History Museum (2018), em duas partes; é fonte primária longa e honesta, para quem quiser ouvir o criador por horas. |
| recomendado 4 | Object-Oriented Programming, lecture by Daniel Ingalls | Computer History Museum | 45:36 | 2016-08-30 | aula de OOP de Daniel Ingalls no CHM, de 1989, filmada na época; a única filmagem verdadeiramente de época da lista, ideal para a História do bloco orientacao-objetos. |
| extra | 2018 Fellow Award Honoree Introduction & Remarks—Guido van Rossum | Computer History Museum | 10:05 | 2018-05-02 | premiação do CHM a Guido em 2018; recorte curto de cerimônia. |
| extra | Creator of Python Programming Language, Guido van Rossum \| Oxford Union | OxfordUnion | 51:28 | 2019-12-30 | Guido no Oxford Union (2018); plateia universitária, perguntas de carreira. |
| extra | Guido van Rossum: Python \| Lex Fridman Podcast #6 | Lex Fridman | 86:44 | 2018-11-22 | entrevista longa do Lex Fridman (2018), anterior à era dos LLMs; boa para contexto histórico. |
| extra | A History of Python Versions and Features: Early Days → Python 3.3 | Real Python | 40:22 | 2025-09-04 | história das versões do Python pela Real Python; útil como cronologia. |

Sugestão de uso: abertura do campo com J0Aq44Pze-w (4 min, conta a origem),
história do bloco de OO com Ao9W93OxQ7U (aula de 1989), e os extras entram só se
o texto pedir mais.

## 8. Achados e recomendações

1. **O CS50P Shorts é a mina do campo**: são 35 na página oficial, 30 mapeados na
   seção 4.9 e todos verificados, de 4 a 19 min, cada um casando com um degrau da
   escada. É a fonte de embed mais barata e mais confiável para os verbetes do C2.
2. **O MIT 6.100L tem uma aula para quase tudo, menos regex e ambientes**; a
   Lecture 1 está ocupada pelo C0 (`por-que-computar`), então o banco entra pela
   Lecture 2. Registrar: qualquer revisão do C0 que libere a L1 reabre a opção.
3. **O CS50P não cobre memória**: o bloco tipos-memoria depende do MIT L11 (e do
   6.0001 L5), mais o lado conceitual do Computerphile. O Pointer Power sai.
4. **Dois vídeos reprovaram no oEmbed mesmo com HTTP 200** (`iHVs_HkjdmI`, PyCon
   2014, devolve 401; `URndRl97q_0`, devolve 404) e um do Khan (`3OmTIf-SOU`)
   devolve 400. Ficam fora do banco pela regra do projeto; o assunto deles está
   coberto por P-8Z0-MhdQs e 1Lfv5tUGsn8.
5. **O bloco de testes tinha o defeito conhecido**: o curso de Playwright/E2E sai
   e o par passa a ser o curso de pytest do freeCodeCamp (fica) mais o CS50P L5 ou
   o short de pytest. A metade design do bloco já tem ArjanCodes esperando.
6. **O pdb fraco da CodeLucky sai**: 874 views num canal pequeno; o short de
   depuração do CS50P (18 min) é o substituto certo, com o canal do mantenedor do
   pytest para quem quiser pdb a fundo.
7. **A ferramenta moderna (uv) já tem vídeo de referência** em dois canais do
   banco (Corey e ArjanCodes); se o campo quiser pip/venv como base e uv como
   horizonte, os dois já estão listados e verificados.
8. **Playlists**: as 4 oficiais (CS50P, CS50P Shorts, MIT 6.100L, MIT 6.0001) e as
   2 do Corey saem daqui com thumb verbatim conferida, no mesmo formato do dado
   que o teste de integridade cobra.

## 9. Contagem da verificação

- **170 URLs de vídeo verificadas** por oEmbed + HTTP 200 nesta frente;
  **167 aprovadas** e 3 reprovadas só no oEmbed (listadas no achado 4).
- **62 playlists** de canal conferidas por oEmbed (as 30 do MIT OCW, as 25 do Corey
  Schafer, 6 da busca e 1 do CS50P Shorts); 8 thumbs verbatim construídas e
  conferidas com HTTP 200 (CS50P, CS50P Shorts, MIT 6.100L, MIT 6.0001, Corey OOP,
  Corey Environment, Corey Tutorials, Corey Beginners).
- **16 vídeos atuais do C2** reabertos um por um: 16 de 16 vivos, nenhum não
  listado, com duração e views lidos na página.
- **Dedup**: 1.162 IDs do YouTube referenciados nos quatro arquivos de dados; 17
  colisões, sendo 16 os próprios atuais e 1 o MIT L1 do C0 (seção 3).
- Buscas: 109 consultas ao YouTube com user agent de navegador; CS50P Shorts
  mapeado pela página oficial do curso. Nenhuma URL foi baixada para dentro do
  repositório; scripts e resultados ficaram no scratch da sessão.

Ferramentas: `c2_search.py` (colheita), `c2_verify.py` (oEmbed + curl + página do
vídeo), `c2_playlists.py`/`c2_pl_oembed.py`/`c2_pl_thumb.py` (playlists e thumb)
e `c2_candidates.py` (montagem e dedup), todos no scratch da sessão; nenhum deles
toca o repositório além deste arquivo.

