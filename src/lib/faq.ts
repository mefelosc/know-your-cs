import type { Locale } from '$lib/i18n';

/**
 * FAQ do produto — perguntas que chegam antes de a pessoa começar.
 * Paridade rígida: todo item tem `q`/`a` nos dois idiomas (teste em faq.test.ts).
 * Texto de resposta aceita `[rótulo](/rota)` ou `[rótulo](https://…)`.
 */
export interface FaqItem {
  id: string;
  q: Record<Locale, string>;
  a: Record<Locale, string[]>;
}

export const FAQ_PAGE: Record<'title' | 'lede' | 'closing', Record<Locale, string>> = {
  title: { pt: 'Perguntas frequentes', en: 'Frequently asked questions' },
  lede: {
    pt: 'Quem fez, para quem é, por que o quiz exige 100% e o que ainda não existe. Sem resposta de folheto: se eu não sei, o item não entra.',
    en: 'Who made it, who it is for, why quizzes demand 100%, and what does not exist yet. No brochure answers: if I cannot back it, it does not go in.'
  },
  closing: {
    pt: 'Faltou a sua pergunta? Mande, este FAQ cresce com as dúvidas reais, não com as que eu imaginei.',
    en: 'Missing your question? Send it, this FAQ grows from real questions, not from the ones I guessed.'
  }
};

export const FAQ: FaqItem[] = [
  {
    id: 'o-que-e',
    q: { pt: 'O que é o Know Your CS?', en: 'What is Know Your CS?' },
    a: {
      pt: [
        'Um atlas aberto e bilíngue (PT-BR e EN) de Ciência da Computação, desenhado para ensinar a área inteira de forma conectada — sem atalhos e sem listas intermináveis de links. São **32 campos** e **393 blocos**: do ábaco ao agente de IA, passando por hardware, bits, matemática, algoritmos, sistemas operacionais, redes, banco de dados, compiladores, teoria, sistemas distribuídos, segurança, cloud, GPUs, gráficos, embarcados, mobile e computação quântica.',
        'Cada bloco é um verbete de estudo (com história, explicação, termos-chave, prática, um vídeo e fontes para aprofundar) fechado por um quiz de 10 questões. O caminho completo está na [Jornada](/campos).'
      ],
      en: [
        'An open, bilingual (PT-BR and EN) Computer Science atlas designed to teach the entire field as one connected story — no shortcuts and no endless lists of links. It holds **32 fields** and **393 blocks**: from the abacus to AI agents, covering hardware, bits, math, algorithms, operating systems, networking, databases, compilers, theory, distributed systems, security, cloud, GPUs, graphics, embedded systems, mobile and quantum computing.',
        'Each block is a study article (history, explanation, key terms, practice, one video and sources to go deeper) closed by a 10-question quiz. The whole path lives in the [Journey](/campos).'
      ]
    }
  },
  {
    id: 'pra-quem',
    q: { pt: 'Para quem foi feito?', en: 'Who is it for?' },
    a: {
      pt: [
        'Para quatro pessoas, principalmente: quem quer aprender computação por conta própria e não sabe por onde começar; quem fez curso ou bootcamp e sente buracos na base; quem está na faculdade e quer enxergar a ordem das matérias; e quem já programa, mas quer entender o que roda embaixo.',
        'O que não serve: quem procura certificado rápido, atalho ou lista de macetes. O quiz exige 100%, não porque eu seja rígido, mas porque passar com 70% é decorar e esquecer.'
      ],
      en: [
        'Mainly four kinds of people: those who want to learn computing on their own and do not know where to start; those who took a course or bootcamp and feel holes in their foundations; those in college who want to see how the subjects fit in order; and those who already code but want to understand what runs underneath.',
        'Who it does not serve: anyone after a fast certificate, a shortcut or a cheat sheet. Quizzes demand 100%, not out of strictness, but because passing at 70% is memorizing and forgetting.'
      ]
    }
  },
  {
    id: 'por-que',
    q: { pt: 'Por que ele existe?', en: 'Why does it exist?' },
    a: {
      pt: [
        'A dor é velha e conhecida: material bom e gratuito existe aos montes, mas está espalhado em mil lugares, e quase ninguém diz a **ordem**. O resultado é previsível: a pessoa começa por um framework, trava em algo que não entende, e conclui que "não leva jeito para isso".',
        'O objetivo é dar o mapa inteiro na ordem certa: do alicerce à fluência, bottom-up e sem atalho. Autonomia vem de conhecer a área inteira, não de adivinhar o próximo passo. Na prática, "eu não consigo" quase sempre quer dizer "eu comecei no lugar errado", e lugar errado tem conserto.'
      ],
      en: [
        'The pain is old and well known: good free material exists in abundance, scattered across a thousand places, and hardly anyone tells you the **order**. The outcome is predictable: you start with a framework, get stuck on something you never learned, and conclude you are "not cut out for this".',
        'The goal is to hand over the whole map in the right order: from bedrock to fluency, bottom-up, no shortcuts. Autonomy comes from knowing the entire field, not from guessing the next step. In practice, "I cannot do this" almost always means "I started in the wrong place", and the wrong place is fixable.'
      ]
    }
  },
  {
    id: 'custo',
    q: { pt: 'Quanto custa? Tem conta, login ou anúncio?', en: 'What does it cost? Any account, login or ads?' },
    a: {
      pt: [
        'Zero. Não há login, conta, assinatura, anúncio nem rastreamento, não existe nenhum script de analytics no site.',
        'O progresso fica gravado apenas no seu navegador. O código é MIT.'
      ],
      en: [
        'Nothing. No login, no account, no subscription, no ads and no tracking, there is not a single analytics script on the site.',
        'Your progress is stored only in your browser. The code is MIT.'
      ]
    }
  },
  {
    id: 'pre-requisitos',
    q: { pt: 'Preciso saber programar (ou matemática) antes de começar?', en: 'Do I need to know programming or math before starting?' },
    a: {
      pt: [
        'Não. A jornada começa numa rampa pré-código: mapa, representação, aritmética, máquina, programa como conceito, terminal, lógica, Git básico e pesquisa. O primeiro bloco é [Por que computar](/bloco/por-que-computar); o C entra no [Campo 10](/campo/c-e-unix), a bancada no [Campo 11](/campo/bancada) e Python, depuração e testes no [Campo 13](/campo/c2).',
        'A matemática do Campo 3 pode correr em paralelo desde o início. Ela sustenta algoritmos e teoria, mas não é porteira para entender um primeiro programa.'
      ],
      en: [
        'No. The journey starts with a pre-code ramp: map, representation, arithmetic, machine, program as a concept, terminal, logic, basic Git and research. The first block is [Why compute](/bloco/por-que-computar); C enters [Field 10](/campo/c-e-unix), the workbench [Field 11](/campo/bancada) and Python, debugging and tests [Field 13](/campo/c2).',
        'Field 3 mathematics may run in parallel from the start. It underpins algorithms and theory, but it is not the gate for understanding a first program.'
      ]
    }
  },
  {
    id: 'organizacao',
    q: { pt: 'Como o conteúdo está organizado?', en: 'How is the content organized?' },
    a: {
      pt: [
        'Em três níveis: **Jornada › campo › bloco**. Os 32 campos sobem das bases à fronteira (Aprender a aprender, Contar e calcular, Lógica e informação, Matemática, O mapa, Da eletricidade ao chip, Lógica digital, Programa armazenado, Assembly e o montador, A primeira geração, C e Unix, A bancada, Controle de versão, Do C ao Python, Algoritmos e estruturas, Teoria, Linguagens e compiladores, Sistemas operacionais, Redes, Bancos de dados, Segurança e criptografia, Engenharia de software, Web, Distribuídos, Virtualização e cloud, Embarcados e IoT, IA, GPU e paralelismo, Gráficos e interação, Mobile, Computação quântica e Fechamento). O bloco é a unidade de estudo.',
        'Dentro de um bloco a ordem é sempre a mesma: história primeiro, por dentro, na prática, onde se encaixa, armadilhas clássicas e exemplo guiado, seguidos de conceitos-chave, prática de reconstrução, materiais e quiz.'
      ],
      en: [
        'In three levels: **Journey › field › block**. All 32 fields climb from bedrock to the frontier (Learning to learn, Counting and calculating, Logic and information, Mathematics, The map, From electricity to the chip, Digital logic, The stored-program computer, Assembly and the assembler, The first generation, C and Unix, The workbench, Version control, From C to Python, Algorithms and structures, Theory, Languages and compilers, Operating systems, Networking, Databases, Security and cryptography, Software engineering, Web, Distributed systems, Virtualization and cloud, Embedded and IoT, AI, GPUs and parallelism, Graphics and interaction, Mobile, Quantum computing and Closing). A block is the unit of study.',
        'Inside a block the order never changes: history first, under the hood, in practice, where it fits, classic pitfalls and guided example, followed by key terms, rebuild practice, resources and the quiz.'
      ]
    }
  },
  {
    id: 'ordem',
    q: { pt: 'Quem decidiu essa ordem? Ela é confiável?', en: 'Who decided that order? Can I trust it?' },
    a: {
      pt: [
        'A ordem não é opinião. Cada bloco declara de quais outros blocos depende, e existe uma lei escrita de pré-requisitos, três faixas (fundamento, intermediário, avançado), fiscalizada em todo teste automatizado. Se alguém inverter a base (ensinar cache antes de memória), a verificação falha e o projeto não fecha.',
        'Os campos, por sua vez, vieram da comparação entre currículos reais e correntes (CS2023/ACM, ABET, SWEBOK, CC2020, GI, NIST/SFIA), mais uma frente que cartilha antiga não cobre: criptografia pós-quântica, governança de IA e engenharia de sistemas de IA.'
      ],
      en: [
        'The order is not an opinion. Every block declares which other blocks it depends on, and there is a written prerequisite law, three bands (foundational, intermediate, advanced), checked by the automated test suite. Invert the base (teach cache before memory) and the check fails; the project does not ship.',
        'The fields came from comparing real, current curricula (CS2023/ACM, ABET, SWEBOK, CC2020, GI, NIST/SFIA), plus a front that old syllabi do not cover: post-quantum cryptography, AI governance and AI systems engineering.'
      ]
    }
  },
  {
    id: 'quiz-100',
    q: { pt: 'Por que o quiz exige 100%?', en: 'Why does the quiz demand 100%?' },
    a: {
      pt: [
        'Porque 100% é o critério de domínio (mastery learning): só avança quem erra zero. Com 70% você não passou, você foi aprovado por média, e a média esconde exatamente o buraco que vai te travar três blocos depois. O quiz fica sempre aberto (vídeos e leituras externas são aprofundamento curado opcional, não porteira).',
        'Errou uma questão? O bloco não fecha: releia a explicação, volte à etapa correspondente e refaça o quiz inteiro (a ordem das questões e das alternativas embaralha a cada nova tentativa para evitar decoreba). Sem média, sem limite de tentativas e sem meio-termo.'
      ],
      en: [
        'Because 100% is the mastery criterion: only those who miss zero move on. At 70% you did not pass, you were passed by an average, and the average hides precisely the hole that will block you three blocks later. The quiz is always open (external videos and readings are curated optional deep dives, never a gate).',
        'Missed a question? The block does not close: reread the explanation, go back to the matching step, and retake the whole quiz (question and option order shuffle on every retry to prevent positional memorization). No averaging, no attempt cap, no middle ground.'
      ]
    }
  },
  {
    id: 'cadeado',
    q: { pt: 'Preciso seguir tudo em ordem?', en: 'Do I have to follow everything in order?' },
    a: {
      pt: [
        'Por padrão, sim. Dentro do bloco, a leitura abre em modo foco (uma etapa por vez; a página inteira pode ser ativada em Configurações ⚙). Entre blocos e campos, o cadeado sequencial guia seu próximo passo na ordem real de dependência do atlas — e quem já programa pode ligar a **Navegação livre** no menu ⚙ para explorar qualquer campo sem alterar o % real de domínio.',
        'Além disso, a Matemática (`c1`, 17 blocos) e os 4 guias de apoio do Campo 0 (Inglês técnico, Como uma IA funciona, Contrato com a IA e Pesquisa eficaz) ficam abertos sob demanda desde o dia 1, permitindo chegar ao Campo 1 após os 3 blocos essenciais. Ao concluir seu primeiro bloco, **Meu progresso** abre para acompanhar domínio, rebuilds e lacunas.'
      ],
      en: [
        'By default, yes. Inside a block, reading opens in focus mode (one step at a time; full-page scrolling can be enabled in Settings ⚙). Between blocks and fields, the sequential lock guides your next step in the atlas’s true dependency order — and experienced developers can toggle **Free navigation** in the ⚙ menu to explore any field without changing their real mastery percentage.',
        'In addition, Mathematics (`c1`, 17 blocks) and Field 0’s 4 toolkit guides (Technical English, How an AI works, AI contract and Effective research) stay open on demand from day one, letting beginners reach Field 1 after the 3 core blocks. Once you finish your first block, **My progress** opens to track mastery, rebuilds and gaps.'
      ]
    }
  },
  {
    id: 'tempo',
    q: { pt: 'Quanto tempo leva para terminar?', en: 'How long does it take to finish?' },
    a: {
      pt: [
        'Depende do quanto você já sabe e do tempo que tem por dia, mas a escala é mensurável: **393 blocos**, cerca de **913 mil palavras** em português, **3.930 questões** de quiz e **2.354 recursos** recomendados (922 vídeos, 894 websites, 538 livros). O ajuste de ritmo no menu ⚙ já mostra suas horas restantes de leitura + quiz.',
        'Traduzindo: no ritmo de um bloco por dia, dá pouco mais de um ano. Não é curso de fim de semana, e nada aqui expira: parar não zera progresso nem te devolve para a estaca zero.'
      ],
      en: [
        'It depends on how much you already know and how much time you have per day, but the scale is measurable: **393 blocks**, roughly **913 thousand words** in Portuguese, **3,930 quiz questions** and **2,354 recommended resources** (922 videos, 894 websites, 538 books). The pace estimate in the ⚙ menu already shows your remaining reading + quiz hours.',
        'In plain terms: at one block per day, just over a year. This is no weekend course, and nothing here expires: stopping neither resets your progress nor sends you back to square one.'
      ]
    }
  },
  {
    id: 'progresso',
    q: { pt: 'Meu progresso fica salvo? Sincroniza entre aparelhos?', en: 'Is my progress saved? Does it sync across devices?' },
    a: {
      pt: [
        'Fica salvo no seu navegador, não em servidor. Sincronização automática na nuvem ainda não existe, mas você pode **exportar e importar seu progresso em JSON** pelo menu ⚙ sempre que trocar de navegador ou aparelho (ou quiser guardar um backup).',
        'A contrapartida é o que você ganha: sem conta, sem e-mail, sem senha, sem rastreamento. Nada seu sai da sua máquina.'
      ],
      en: [
        'It is saved in your browser, not on a server. Automatic cloud sync does not exist yet, but you can **export and import your progress as JSON** from the ⚙ menu whenever you switch browsers or devices (or want a backup).',
        'The trade-off is what you get: no account, no email, no password, no tracking. Nothing of yours leaves your machine.'
      ]
    }
  },
  {
    id: 'fontes',
    q: { pt: 'De onde vêm os vídeos, as imagens e os livros?', en: 'Where do the videos, images and books come from?' },
    a: {
      pt: [
        'De curadoria manual, item por item. As imagens dos verbetes vêm do Wikimedia Commons (domínio público ou Creative Commons, com crédito, licença e link para o arquivo original) e são servidas otimizadas em WebP pelo próprio site junto com as capas editoriais dos 32 campos. Vídeo verificado pelo título e pelo autor reais antes de entrar, e os vídeos **mudam conforme o idioma**: em português, aula brasileira; em inglês, CS50, MIT e 3Blue1Brown.',
        'Link quebrado ou vídeo apagado é tratado como bug, não como detalhe. Toda a mídia externa é auditada regularmente, enquanto capas e imagens otimizadas ficam hospedadas localmente no site com os devidos créditos.'
      ],
      en: [
        'From manual curation, item by item. Article images come from Wikimedia Commons (public domain or Creative Commons, with credit, license and a link to the original file) and are served as optimized WebP copies from the site itself alongside the 32 field editorial covers. Videos are verified by real title and author before they go in, and videos **change with the language**: Brazilian lectures in Portuguese, CS50, MIT and 3Blue1Brown in English.',
        'A broken link or a deleted video counts as a bug, not a detail. All external media is regularly audited, while covers and optimized images are served from the site itself with full attribution.'
      ]
    }
  },
  {
    id: 'ia',
    q: { pt: 'O conteúdo foi escrito por IA?', en: 'Was the content written by AI?' },
    a: {
      pt: [
        'Boa parte sim, sob curadoria, e é justo desconfiar disso. O que sustenta o material não é a origem, são os contratos: toda fonte é verificada uma a uma antes de entrar, o texto é reescrito por bloco, e erro de conteúdo é tratado como bug, não como "opinião".',
        'Onde um dado não pôde ser confirmado na fonte primária, ele sai do texto ou entra declarado como incerto. Você vai encontrar números com fonte, e vai encontrar ausência de número onde a fonte não apareceu.'
      ],
      en: [
        'Much of it, yes, under curation, and it is fair to be suspicious of that. What holds the material up is not its origin but its contracts: every source is verified one by one before it goes in, text is rewritten block by block, and a content error is treated as a bug, not as an "opinion".',
        'Wherever a figure could not be confirmed in the primary source, it either leaves the text or enters flagged as uncertain. You will find sourced numbers, and you will find no number where no source showed up.'
      ]
    }
  },
  {
    id: 'faculdade',
    q: { pt: 'Substitui a faculdade? Serve para entrevista?', en: 'Does it replace college? Is it useful for interviews?' },
    a: {
      pt: [
        'Para entrevista, serve de base, e não de cursinho de macete. Estruturas de dados, complexidade, sistemas, redes, banco de dados, distribuídos e desenho de sistemas estão todos no mapa, e é exatamente isso que as entrevistas técnicas cobram.',
        'Para faculdade, não substitui: diploma, estágio, laboratório e trabalho em equipe só se ganham lá. Aqui você ganha a base que faz essas quatro coisas renderem, e o mapa para saber o que você ainda não sabe.'
      ],
      en: [
        'For interviews it gives you the foundation, not a trick sheet. Data structures, complexity, systems, networking, databases, distributed systems and system design are all on the map, and that is exactly what technical interviews probe.',
        'It does not replace college: degree, internship, labs and teamwork are only earned there. What you get here is the foundation that makes those four pay off, plus the map that shows what you do not know yet.'
      ]
    }
  },
  {
    id: 'idiomas',
    q: { pt: 'Em que idiomas o site está?', en: 'Which languages is the site in?' },
    a: {
      pt: [
        'Português e inglês, com paridade rígida: os mesmos blocos, os mesmos quizzes, na mesma ordem e com as mesmas respostas certas, o que muda são os textos, **traduzidos** e não copiados, e a curadoria de vídeos e leituras.',
        'O idioma fica salvo no navegador, e dá para trocar a qualquer momento pelo botão no topo (ou no menu ⚙ no celular). Trocar de idioma não perde progresso: o que conta é o bloco, não a língua.'
      ],
      en: [
        'Portuguese and English, under strict parity: same blocks, same quizzes, in the same order and with the same correct answers, what changes are the texts, **translated** rather than copied, and the video and reading curation.',
        'Your language is stored in the browser and can be switched anytime from the top bar (or the ⚙ menu on mobile). Switching does not cost progress: what counts is the block, not the language.'
      ]
    }
  },
  {
    id: 'nome',
    q: { pt: 'Por que o nome "Know Your CS"?', en: 'Why the name "Know Your CS"?' },
    a: {
      pt: [
        '"Conheça sua ciência da computação". A ideia é a de um inventário: saber o que você sabe, o que não sabe e onde está o buraco, antes que a entrevista, a prova ou o bug em produção descubram por você.',
        'Autoexame constante, sem autoengano: é por isso que todo bloco fecha com uma auto-checagem e um quiz de 100%, e não com um "eu acho que entendi".'
      ],
      en: [
        '"Know your computer science." The idea is an inventory: knowing what you know, what you do not, and where the hole is, before an interview, an exam or a production bug finds out for you.',
        'Constant self-examination, no self-deception: that is why every block closes with a self-check and a 100% quiz instead of a vague "I think I got it".'
      ]
    }
  },
  {
    id: 'app',
    q: { pt: 'Tem app? Funciona offline?', en: 'Is there an app? Does it work offline?' },
    a: {
      pt: [
        'Você pode instalar o site direto do navegador (PWA) no computador ou no celular. Um service worker faz cache do aplicativo e dos blocos que você já abriu para leitura offline (apenas vídeos externos do YouTube dependem de rede).',
        'A página **Meu progresso** também traz **trilhas por objetivo** (Entrevista técnica, Backend & sistemas, Engenharia de dados e IA aplicada) para acompanhar sua evolução por foco de carreira seguindo a ordem sequencial da Jornada.'
      ],
      en: [
        'You can install the site directly from your browser as a PWA on desktop or phone. A service worker caches the app shell and blocks you have opened for offline reading (only external YouTube videos require a connection).',
        'The **My progress** page also includes **tracks by goal** (Technical interviews, Backend & systems, Data engineering and Applied AI) to track career-focused milestones while following the sequential Journey.'
      ]
    }
  }
];
