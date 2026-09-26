# C2: cronologia canônica do Python, com fonte por linha

> Pesquisa para as seções "História" (Etapa 1, `A história primeiro`) dos futuros blocos
> do Campo 2, mais os fatos verificáveis por cluster. Data da pesquisa: 2026-09-26 (UTC).
> Idioma: PT-BR.

## Como ler esta nota

- **Fonte por linha.** Toda URL citada foi aberta nesta sessão com `curl`
  (User-Agent de navegador Firefox) e devolveu HTTP 200 em 26/09/2026; a varredura
  completa, com os códigos, está na §6.
- **Fonte canônica dos releases antigos**: o arquivo `Misc/HISTORY` do repositório
  oficial do CPython. É o próprio arquivo que a FAQ manda consultar ("The rest is in
  the Misc/HISTORY file"), e é a única fonte oficial com as datas de 0.9.0 e 1.0.0.
- **[conferir]** marca o que não teve fonte sólida; o motivo está na §5. Sem fonte, o
  fato não entra em verbete.
- Fontes fora de python.org são só documentação oficial dos próprios projetos
  (pip/PyPA, pytest, repositório CPython); nenhuma fonte terceira foi usada.
- Sem travessão em texto novo (regra do projeto); este arquivo segue a regra.

## 1. Cronologia canônica (data, fato, fonte)

| Data | Fato | Fonte |
|---|---|---|
| dez/1989 | Guido van Rossum começa Python no CWI (Holanda), nas férias de Natal, como projeto pessoal "de hobby". O gatilho: a experiência com o ABC (bom, mas impossível de estender) e a necessidade de uma linguagem de script com acesso às chamadas do sistema Amoeba, em que ele trabalhava. | FAQ, "Why was Python created in the first place?" (https://docs.python.org/3/faq/general.html); prefácio de Guido (https://www.python.org/doc/essays/foreword/): "Over six years ago, in December 1989..." |
| 1990 a 1991 | Python é usado dentro do projeto Amoeba e cresce com o feedback dos colegas: "after just over a year of development". | FAQ (mesma seção) |
| fev/1991 | Primeiro release público, **0.9.0**, publicado no USENET: "In February 1991 ... I decided to post to USENET" (FAQ); no HISTORY: "Release 0.9.0 (February 1991)" e "Original posting to alt.sources." Dia exato **[conferir]**. | Misc/HISTORY (https://github.com/python/cpython/blob/main/Misc/HISTORY); FAQ |
| 26/jan/1994 | **Python 1.0**: "Release 1.0.0 (26 January 1994)". | Misc/HISTORY |
| 3/jan/1998 | **Python 1.5**: entra o módulo `re`, com sintaxe estilo Perl (novo no 1.5a3; as notas do release registram o `re` sincronizado com a última versão do string-sig). `regex` e `regsub` continuam existindo em paralelo por anos. | Misc/HISTORY (seção 1.5); docs 1.5.2 (https://docs.python.org/release/1.5.2/lib/module-re.html; https://docs.python.org/release/1.5.2/lib/module-regex.html; https://docs.python.org/release/1.5.2/lib/module-regsub.html) |
| 13/jun/2000 | **PEP 1**: nasce o processo de PEP (Python Enhancement Proposal). | https://peps.python.org/pep-0001/ (Created: 13-Jun-2000) |
| 13/jul/2000 | **PEP 202**: list comprehensions, alvo Python 2.0. | https://peps.python.org/pep-0202/ |
| 5/set/2000 | **Python 1.6**: Unicode entra na linguagem; chega o motor de regex SRE, de Fredrik Lundh. | Misc/HISTORY (seção 1.6) |
| 16/out/2000 | **Python 2.0**: "the largest new feature ... is a new fundamental data type: Unicode strings"; coletor de ciclos (GC); list comprehensions; atribuição aumentada; processo de PEP em uso ("As of September 2000, there are 25 PEPs"). | https://www.python.org/download/releases/2.0/; https://docs.python.org/3/whatsnew/2.0.html |
| mar/2001 | **Fundação da PSF**: primeira reunião da diretoria em 5/mar/2001; lançamento anunciado por Guido na 9ª Python Conference (Long Beach), em 6/mar/2001, "modeled after the successful Apache Software Foundation". | https://www.python.org/psf/records/board/history/; https://www.python.org/psf/press-release/pr200103/; https://www.python.org/psf/summary/ |
| 21/dez/2001 | **Python 2.2**: unificação de tipos e classes ("Type/Class Unification", PEP 252 e PEP 253; classe base `object`); iteradores e geradores (PEP 234, PEP 255). | https://www.python.org/download/releases/2.2/; https://docs.python.org/3/whatsnew/2.2.html |
| 3/dez/2008 | **Python 3.0** ("Python 3000"/"Py3k"), incompatível com a linha 2.x. | https://www.python.org/download/releases/3.0/ |
| 13/set/2015 | **Python 3.5**: corrotinas com `async`/`await` (PEP 492), operador `@` (PEP 465), módulo `typing` (PEP 484). | https://docs.python.org/3/whatsnew/3.5.html; https://peps.python.org/pep-0492/ |
| 23/dez/2016 | **Python 3.6**: f-strings (PEP 498). | https://docs.python.org/3/whatsnew/3.6.html; https://peps.python.org/pep-0498/ |
| 27/jun/2018 | **Python 3.7**: `dataclasses` (PEP 557), `breakpoint()` (PEP 553), `async`/`await` viram palavras reservadas. | https://docs.python.org/3/whatsnew/3.7.html; https://peps.python.org/pep-0557/ |
| 12/jul/2018 | **Guido deixa o BDFL**: mensagem "Transfer of power" na lista python-committers ("I'm basically giving myself a permanent vacation from being BDFL"); o estopim declarado foi o desgaste da PEP 572. | https://mail.python.org/pipermail/python-committers/2018-July/005664.html |
| 17/dez/2018 | **PEP 8016 aceita** por votação dos core devs: "PEP 8016 was accepted by a core developer vote described in PEP 8001 on Monday, December 17, 2018". A PEP 13 (criada em 16/dez/2018) passa a documentar o modelo. | https://peps.python.org/pep-8016/; https://peps.python.org/pep-0013/ |
| jan/2019 | **Primeiro Steering Council eleito** (5 pessoas); a PEP 13 lista a cronologia: "January 2019: PEP 8100". | https://peps.python.org/pep-0013/; https://peps.python.org/pep-8100/ |
| 14/out/2019 | **Python 3.8**: operador morsa `:=` (PEP 572, "the walrus operator"). | https://docs.python.org/3/whatsnew/3.8.html; https://peps.python.org/pep-0572/ |
| 1/jan/2020 | **Fim de vida do Python 2.7** ("January 1, 2020, was the day that we sunset Python 2"); o último release, 2.7.18, saiu em abr/2020 ("code freeze occurred on January 1 2020, but the final release occurred after that date"). | https://www.python.org/doc/sunset-python-2/; https://peps.python.org/pep-0373/ |
| 4/out/2021 | **Python 3.10**: pattern matching estrutural, `match`/`case` (PEP 634). | https://docs.python.org/3/whatsnew/3.10.html; https://peps.python.org/pep-0634/ |
| 7/out/2024 | **Python 3.13**: build free-threaded **experimental** (PEP 703) e JIT experimental (PEP 744); REPL novo. | https://www.python.org/downloads/release/python-3130/; https://docs.python.org/3/whatsnew/3.13.html; https://peps.python.org/pep-0703/; https://peps.python.org/pep-0744/ |
| 7/out/2025 | **Python 3.14**: free-threading **oficialmente suportado** (PEP 779, resolução de 16/06/2025); JIT segue experimental; coleta de lixo incremental; t-strings (PEP 750). | https://www.python.org/downloads/release/python-3140/; https://docs.python.org/3/whatsnew/3.14.html; https://peps.python.org/pep-0779/ |
| 5/ago/2026 | **Python 3.14.7**, estável atual na data desta pesquisa; a tabela oficial marca 3.14 como série "bugfix" (desde 7/out/2025) e o 3.15 como pré-release com lançamento planejado para 1/out/2026 (PEP 790). | https://www.python.org/downloads/; https://www.python.org/downloads/release/python-3147/; https://peps.python.org/pep-0790/ |

Curiosidade com fonte (bom gancho de abertura): o nome vem de "Monty Python's Flying
Circus", seriado da BBC: "Van Rossum thought he needed a name that was short, unique,
and slightly mysterious". Fonte: FAQ, seção "Why is it called Python?"
(https://docs.python.org/3/faq/general.html).

## 2. Fatos por cluster (fonte por linha)

### 2.1 venv (PEP 405)

- O módulo `venv` foi especificado na **PEP 405** (autora: Carl Meyer; criada em
  13/06/2011; Python 3.3) e entrou no **Python 3.3**, lançado em **29/09/2012**.
  Fonte: https://peps.python.org/pep-0405/ ; https://docs.python.org/3/library/venv.html
  ("Added in version 3.3") ; https://www.python.org/downloads/release/python-330/ .
- O que ele é, nas palavras das docs: ambientes "lightweight", "each with their own
  independent set of Python packages", descartáveis (recriar é trivial) e nunca
  versionados no Git. Fonte: https://docs.python.org/3/library/venv.html .
- Antes dele, isolar ambiente era trabalho do **`virtualenv`**, introduzido em **2007**
  por **Ian Bicking**: "allowed users to create isolated Python environments based on a
  central system installation of Python". Fonte: https://www.pypa.io/en/latest/history/ .
- A manutenção de pip e virtualenv passou para a **PyPA** em **28/02/2011** (criada por
  Carl Meyer, Brian Rosner e Jannis Leidel). Fonte: https://www.pypa.io/en/latest/history/ .
- Desde o **Python 3.4** (17/03/2014) o venv já cria o ambiente com **pip** por padrão:
  **PEP 453** (ensurepip), aceita por Martin von Löwis em 22/10/2013; a própria PEP diz
  que "the venv module and pyvenv command would be updated to make use of ensurepip in
  Python 3.4". Fontes: https://peps.python.org/pep-0453/ ;
  https://www.python.org/downloads/release/python-340/ .

### 2.2 pip (2008, PyPA)

- **2008**: "pip was introduced by Ian Bicking as an alternative to easy_install (the
  installer included with setuptools)". Fonte: https://www.pypa.io/en/latest/history/ .
- Data exata do primeiro release: **[conferir]**. O changelog oficial lista 0.1, 0.1.1,
  ... 0.2.1 sem data; a primeira entrada com data é o **1.0 (04/04/2011)**.
  Fonte: https://pip.pypa.io/en/stable/news/ .
- **28/02/2011**: PyPA assume a manutenção de pip e virtualenv. Fonte: pypa.io (acima).
- **Python 3.4 (17/03/2014)**: pip passa a vir com o Python por padrão, via `ensurepip`
  (PEP 453, aceita em 22/10/2013). Fonte: PEP 453 + release 3.4 (mesmas URLs da §2.1).

### 2.3 pytest (origem "py.test", Holger Krekel)

- **Origem**: "pytest originally was born as part of PyPy, to make it easier to write
  tests for it". Fonte: https://docs.pytest.org/en/stable/history.html .
- **jun/2003**: Holger Krekel (@hpk42) refatora o framework de testes do PyPy; dez/2003
  vem outra iteração (`pypy.tool.newtest`). Fonte: pytest History (acima).
- **set/out 2004**: no Europython 2004 nasce o projeto "std"; ainda em 2004 ele vira
  "py" e o `std.utest` vira **`py.test`**: "Around September/October 2004, the std
  project was renamed to py and std.utest became py.test". No mesmo mês, a biblioteca
  py se desmembra do PyPy. Fonte: pytest History (acima).
- O próprio docs fecha a questão do ano: "it's difficult to answer the question when
  pytest was started ... One possible interpretation is to pick Europython 2004, i.e.
  around June/July 2004." Fonte: pytest History (acima).
- **ago/2009**: py 1.0.0 traz fixtures ("funcargs"), arquitetura de plugins e
  monkeypatch. Fonte: pytest History (acima).
- **04/08/2009**: pytest 1.0.0 (changelog). **25/11/2010**: pytest 2.0.0 vira pacote
  próprio, ainda chamado de `py.test`. **ago/2016**: pytest 3.0.0 adota `pytest` como
  comando recomendado. Fontes: https://docs.pytest.org/en/stable/changelog.html ;
  pytest History.

### 2.4 re e a história do regex

- O módulo **`re`**, com sintaxe estilo Perl, é o formato atual desde o **Python 1.5**
  (jan/1998): ele é novo no 1.5a3 e as docs de 1.5.2 o descrevem como "re -- Perl-style
  regular expression operations", com `regex` e `regsub` ainda documentados em paralelo
  (eles só somem no 2.5). Fontes: Misc/HISTORY (1.5, com o "re.py ... new in 1.5a3" e a
  posterior troca para o motor PCRE de Philip Hazel) ;
  https://docs.python.org/release/1.5.2/lib/module-re.html ;
  https://docs.python.org/release/1.5.2/lib/module-regex.html ;
  https://docs.python.org/release/1.5.2/lib/module-regsub.html .
- **Motor SRE (Fredrik Lundh)**: entra na linha 1.6/2.0 (set/2000): "The new regular
  expression engine, SRE by Fredrik Lundh, is fully backwards compatible with the old
  engine ... SRE is faster than pre, and supports Unicode". Fonte: Misc/HISTORY (1.6).
- **Python 2.0**: as docs registram as duas implementações convivendo: "sre is the
  default implementation and includes Unicode support ... the older implementation
  (without Unicode support) is still available as the `pre` module". Fonte:
  https://docs.python.org/release/2.0/lib/module-re.html .
- **Python 2.5** (2006): "re and sre were swapped ... importing sre is deprecated".
  **Python 3.0**: "The sre module has been removed." Fonte: Misc/HISTORY (2.5 e 3.0).
- A sintaxe ensinada hoje é a mesma linha: "operations similar to those found in Perl".
  Fonte: https://docs.python.org/3/library/re.html .

### 2.5 OO em Python (influência do ABC/Modula-3)

- **Raiz documentada**: o **ABC**, linguagem do CWI em que Guido trabalhou ("I had
  extensive experience with implementing an interpreted language in the ABC group at
  CWI"); a ideia foi "a scripting language with a syntax like ABC but with access to the
  Amoeba system calls". Fonte: FAQ (https://docs.python.org/3/faq/general.html).
- Outra influência citada pela FAQ: **Modula-3**, "the origin of the syntax and
  semantics used for exceptions, and some other Python features". Fonte: FAQ.
- **Classes desde cedo**: o tutorial das docs 1.4 (Python 1.4 saiu em 25/10/1996) já tem
  o capítulo "Classes" (com herança), e a seção "New in Release 1.2" lista "New Class
  Features"; o What's New do 2.2 chama o modelo pré-2.2 de "old-style (classic)
  classes". Fontes: Misc/HISTORY (data do 1.4);
  https://docs.python.org/release/1.4/tut/tut.html ;
  https://docs.python.org/release/1.5.2/tut/tut.html ;
  https://docs.python.org/3/whatsnew/2.2.html .
- **Mudança canônica**: 2.2 (21/12/2001) unifica tipos e classes ("Type/Class
  Unification": PEP 252 e PEP 253; nasce a classe base `object`). Fontes:
  https://www.python.org/download/releases/2.2/ ; https://peps.python.org/pep-0252/ ;
  https://peps.python.org/pep-0253/ .
- **Smalltalk como influência: [conferir]**. Não aparece na FAQ nem no prefácio de
  Guido (as influências lá citadas são ABC, Modula-3 e a prática de sistemas em C).
  Não usar em verbete sem achar fonte.

### 2.6 Coleta de lixo (refcount + coletor de ciclos)

- O CPython usa **contagem de referências** como mecanismo primário; o coletor de ciclos
  "supplements the reference counting already used in Python". Fonte:
  https://docs.python.org/3/library/gc.html .
- O **coletor de ciclos entra no Python 2.0** (out/2000): "Garbage Collection of Cycles
  ... 2.0 fixes this problem by periodically executing a cycle detection algorithm";
  as notas de release chamam de "Optional Collection of Cyclical Garbage" e dão o
  crédito: "first proposed by Eric Tiedemann, and brought to implementation by Neil
  Schemenauer"; o módulo `gc` nasce aí. Fontes:
  https://docs.python.org/3/whatsnew/2.0.html ; Misc/HISTORY (seção "What's New in
  Python 2.0?").

## 3. Linhas prontas para timeline de 4 itens (por bloco provável)

A timeline do verbete tem exatamente 4 itens (regra do projeto). Sugestões montadas só
com linhas verificadas acima; escolher um conjunto por bloco.

- **`python-basico`**: dez/1989 (Guido começa Python no CWI, sucessor do ABC) → fev/1991
  (0.9.0 no USENET) → 16/10/2000 (2.0: Unicode, GC, list comprehensions) → 3/12/2008
  (3.0, a ruptura). Alternativa moderna: trocar os dois últimos por 14/10/2019 (morsa)
  e 4/10/2021 (match/case).
- **`pacotes-ambientes`**: 2007 (`virtualenv`, Ian Bicking) → 2008 (pip, alternativa ao
  easy_install) → 2011 (PyPA assume pip e virtualenv; PEP 405 em jun) → 2012/2014 (venv
  no 3.3; venv com pip por padrão no 3.4, via PEP 453).
- **`orientacao-objetos`**: ABC no CWI (anos 1980) → classes no tutorial desde 1.2/1.4
  (1996) → 21/12/2001 (PEP 252/253, unificação tipo/classe) → 27/06/2018 (dataclasses,
  PEP 557, a forma moderna de escrever classes de dados).
- **`tipos-memoria`**: refcount como mecanismo primário (CPython, desde o início) →
  16/10/2000 (coletor de ciclos, módulo `gc`) → 7/10/2024 (3.13, build free-threaded
  experimental, PEP 703) → 7/10/2025 (3.14, free-threading oficialmente suportado,
  PEP 779).
- **`debug-erros` / `testes-design`**: 2003/2004 (`py.test` nasce dentro do PyPy, com
  Holger Krekel) → ago/2009 (py 1.0: fixtures e plugins) → nov/2010 (pytest 2.0 vira
  pacote próprio) → ago/2016 (pytest 3.0, comando `pytest`).
- **`regex-ferramentas`**: 1998 (módulo `re` entra no 1.5, estilo Perl, convivendo com
  regex/regsub) → 2000 (motor SRE, de Fredrik Lundh) → 2006 (2.5: re e sre trocam de
  lugar) → 2008 (3.0: `sre` removido; a sintaxe do `re` fica).

## 4. Síntese em uma linha por item pedido

- Criação: **fim de 1989** (férias de Natal), CWI, por Guido van Rossum. Confirmado
  (FAQ + prefácio).
- Primeiro release público: **0.9.0, fevereiro de 1991** (USENET/alt.sources). Data
  confirmada ao mês; dia exato **[conferir]**.
- 1.0: **26/01/1994** (Misc/HISTORY).
- 2.0: **16/10/2000**; entram **Unicode** (destaque nº 1), **coletor de ciclos (GC)**,
  list comprehensions, atribuição aumentada e o processo de PEP. Confirmado.
- List comprehensions: **PEP 202** (criada 13/07/2000, alvo 2.0). Confirmado.
- PSF: **2001** (1ª diretoria 05/03/2001; anúncio 06/03/2001, IPC9, Long Beach).
  Confirmado.
- 3.0: **03/12/2008**. Confirmado.
- Saída de Guido como BDFL: **12/07/2018**; Steering Council: **PEP 8016** aceita em
  **17/12/2018**, primeira eleição em **jan/2019** (PEP 8100). Confirmado.
- Fim do Python 2.7: **01/01/2020** (último release 2.7.18 em abr/2020). Confirmado.
- Morsa (`:=`): **3.8, 14/10/2019** (PEP 572). Confirmado.
- Pattern matching (`match`/`case`): **3.10, 04/10/2021** (PEP 634). Confirmado.
- Free-threading/no-GIL experimental: **3.13, 07/10/2024** (PEP 703); oficialmente
  suportado no **3.14, 07/10/2025** (PEP 779). Confirmado.
- Estável em 26/09/2026 (python.org/downloads): **3.14.7** (5/ago/2026), série 3.14
  desde 7/out/2025; **3.15** planejado para **1/out/2026** (PEP 790). Confirmado.

## 5. Pendências e marcações [conferir]

1. **Dia exato do 0.9.0**: 20/02/1991 é o que se repete em fontes terceiras, mas não
   apareceu em nenhuma página python.org consultada; o Misc/HISTORY diz só "February
   1991" e a FAQ "In February 1991". Na prosa, usar "fevereiro de 1991".
2. **Smalltalk como influência do OO**: [conferir]; usar ABC (documentado) e Modula-3
   (exceções), que têm fonte.
3. **pip**: ano 2008 sólido (PyPA); dia/mês do primeiro release [conferir] (o changelog
   não dá data para 0.1/0.2).
4. **1.0 de 26/01/1994**: a data vem do Misc/HISTORY (notas oficiais); o anúncio em
   comp.lang.misc citado nas mesmas notas não foi aberto nesta sessão (não muda a data).
5. **"re desde o 1.5"**: evidência = HISTORY (re.py novo no 1.5a3, em 1997) + docs de
   1.5.2; o release final do 1.5 é 03/01/1998. Para timeline, usar 1998.
6. **3.15**: no momento da pesquisa é pré-release (o release final planejado é
   01/10/2026, depois desta data); se a prosa mencionar, dizer "planejado".
7. Nada de 3.14.x foi promovido a "história" aqui além da série; números de patch
   (3.14.1, 3.14.2...) não valem linha de timeline.

## 6. Verificação (curl, 26/09/2026)

Todas as URLs abaixo foram abertas com `curl` (User-Agent de navegador, seguindo
redirects). A varredura de 26/09/2026 deu **200 em 60 de 61** URLs; o único não-200 foi
um 429 transitório do GitHub (rate limit), que devolveu **200** na repetição após 20s
(idêntico para `raw.githubusercontent.com`). Lista com os códigos:

```
200 https://www.python.org/doc/essays/foreword/
200 https://docs.python.org/3/faq/general.html
200 https://github.com/python/cpython/blob/main/Misc/HISTORY   (1ª passada: 429; retry: 200)
200 https://www.python.org/download/releases/
200 https://www.python.org/download/releases/2.0/
200 https://docs.python.org/3/whatsnew/2.0.html
200 https://peps.python.org/pep-0001/
200 https://peps.python.org/pep-0020/            (verificado, não usado)
200 https://peps.python.org/pep-0202/
200 https://www.python.org/download/releases/2.2/
200 https://docs.python.org/3/whatsnew/2.2.html
200 https://peps.python.org/pep-0252/
200 https://peps.python.org/pep-0253/
200 https://www.python.org/psf/press-release/pr200103/
200 https://www.python.org/psf/summary/
200 https://www.python.org/psf/records/board/history/
200 https://docs.python.org/3/license.html
200 https://www.python.org/download/releases/3.0/
200 https://www.python.org/doc/sunset-python-2/
200 https://peps.python.org/pep-0373/
200 https://mail.python.org/pipermail/python-committers/2018-July/005664.html
200 https://peps.python.org/pep-8016/
200 https://peps.python.org/pep-0013/
200 https://peps.python.org/pep-8100/
200 https://docs.python.org/3/whatsnew/3.5.html
200 https://peps.python.org/pep-0492/
200 https://docs.python.org/3/whatsnew/3.6.html
200 https://peps.python.org/pep-0498/
200 https://docs.python.org/3/whatsnew/3.7.html
200 https://peps.python.org/pep-0557/
200 https://docs.python.org/3/whatsnew/3.8.html
200 https://peps.python.org/pep-0572/
200 https://docs.python.org/3/whatsnew/3.10.html
200 https://peps.python.org/pep-0634/
200 https://docs.python.org/3/whatsnew/3.13.html
200 https://www.python.org/downloads/release/python-3130/
200 https://peps.python.org/pep-0703/
200 https://peps.python.org/pep-0744/
200 https://docs.python.org/3/whatsnew/3.14.html
200 https://www.python.org/downloads/release/python-3140/
200 https://www.python.org/downloads/release/python-3147/
200 https://www.python.org/downloads/
200 https://peps.python.org/pep-0790/
200 https://peps.python.org/pep-0779/
200 https://peps.python.org/pep-0405/
200 https://docs.python.org/3/library/venv.html
200 https://www.python.org/downloads/release/python-330/
200 https://www.pypa.io/en/latest/history/
200 https://peps.python.org/pep-0453/
200 https://www.python.org/downloads/release/python-340/
200 https://pip.pypa.io/en/stable/news/
200 https://docs.pytest.org/en/stable/history.html
200 https://docs.pytest.org/en/stable/changelog.html
200 https://docs.python.org/release/1.5.2/lib/module-re.html
200 https://docs.python.org/release/1.5.2/lib/module-regex.html
200 https://docs.python.org/release/1.5.2/lib/module-regsub.html
200 https://docs.python.org/release/2.0/lib/module-re.html
200 https://docs.python.org/3/library/re.html
200 https://docs.python.org/3/library/gc.html
200 https://docs.python.org/release/1.4/tut/tut.html
200 https://docs.python.org/release/1.5.2/tut/tut.html
```

Notas da varredura:
- `https://www.python.org/download/releases/1.0/` e `.../0.9.0/` devolvem **404**: para
  1.0/0.9.0 a fonte oficial é o `Misc/HISTORY` (e a FAQ), não uma página de release.
- O diretório de documentação antiga (`https://docs.python.org/release/`) lista 1.4 em
  diante; o tutorial de 1.4 e o de 1.5.2 estão vivos (200) e foram usados na §2.5.
- `http://legacy.python.org/...` está quebrado hoje (404 no src de releases antigos);
  não usar em verbete.
