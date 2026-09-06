<script lang="ts">
  import { locale, t, type DictKey } from '$lib/i18n';
  import { progress, globalScore, isTopicDone } from '$lib/progress';
  import { getOrderedTopics, orderedTopicIds, resourceCounts, LEVELS, areasByLevel } from '$lib/curriculum';
  import {
    gamification,
    applyActivity,
    todayLocal
  } from '$lib/gamification';
  import { review, dueTopics, pickReviewQuestions, gradeReview } from '$lib/review';
  import QuizPlayer from '$lib/components/QuizPlayer.svelte';
  import ProgressBar from '$lib/components/ProgressBar.svelte';
  import EvolutionHero from '$lib/components/EvolutionHero.svelte';
  import { reveal } from '$lib/reveal';

  $: ordered = getOrderedTopics($locale);
  $: ids = orderedTopicIds($locale);
  $: counts = resourceCounts($locale);
  $: gScore = globalScore($progress, ids, counts);
  $: doneCount = ids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: nextTopic = ordered.find((o) => !isTopicDone($progress, o.topic.id, counts[o.topic.id] ?? 0));
  $: allComplete = doneCount === ids.length && ids.length > 0;
  $: today = todayLocal();
  $: dueIds = dueTopics($review, today);
  let reviewed = false;
  // timeline da home: foto expande no hover (desktop) ou toque (mobile)
  let expanded: number | null = null;
  $: quizzesByTopic = Object.fromEntries(ordered.map((o) => [o.topic.id, o.topic.quiz]));
  $: picks = pickReviewQuestions(quizzesByTopic, dueIds, today);

  function onReviewFinish(e: CustomEvent<{ results: boolean[] }>) {
    const day = todayLocal();
    picks.forEach((p, i) => {
      const ok = e.detail.results[i] ?? false;
      review.update((r) => gradeReview(r, p.topicId, ok, day));
      if (ok) gamification.update((g) => applyActivity(g, { type: 'review-ok' }, day));
    });
    reviewed = true;
  }
  const TIPS: { t: DictKey; d: DictKey }[] = [
    { t: 'tips_1_t', d: 'tips_1_d' },
    { t: 'tips_2_t', d: 'tips_2_d' },
    { t: 'tips_3_t', d: 'tips_3_d' },
    { t: 'tips_4_t', d: 'tips_4_d' }
  ];
  $: hasStarted = Object.keys($progress.quizBest).length > 0 || Object.keys($progress.viewed).length > 0;
  $: totalQuiz = ordered.reduce((n, o) => n + o.topic.quiz.length, 0);
</script>

<!-- HERO -->
<section class="bg-stone-950 text-stone-50">
  <div class="max-w-5xl mx-auto px-4 pt-20 pb-16 sm:pt-28 sm:pb-24 grid gap-10 md:grid-cols-[1.05fr_0.95fr] md:items-center">
    <div>
      <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-5">{$t('hero_badge')} · {ids.length} {$t('topics')}</p>
      <h1 class="serif text-5xl sm:text-7xl font-bold leading-[1.02] max-w-3xl">
        {$t('hero_title_a')}<br />{$t('hero_title_b')}
      </h1>
      <p class="mt-5 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">{$t('hero_sub')}</p>

      <div class="mt-8 flex flex-wrap items-center gap-3">
        {#if !allComplete && nextTopic}
          <a href="/topic/{nextTopic.topic.id}" class="group rounded-lg bg-stone-50 text-stone-950 font-semibold text-[15px] pl-6 pr-5 py-3.5 hover:bg-white transition-colors inline-flex items-center gap-2">
            {hasStarted ? `${$t('cta_continue')}: ${nextTopic.topic.title}` : $t('cta_start')}
            <span class="group-hover:translate-x-1 transition-transform">→</span>
          </a>
          <a href="/curriculo" class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5 hover:border-white/70 hover:bg-white/5 transition-colors">
            {$locale === 'pt' ? 'Ver o currículo ↓' : 'See the curriculum ↓'}
          </a>
        {:else}
          <span class="rounded-lg border border-white/30 font-semibold text-sm px-5 py-3.5">{$t('all_done')}</span>
        {/if}
      </div>
      <div class="mono mt-8 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
        <span><strong class="text-stone-50 text-base">{ids.length}</strong> {$t('topics')}</span>
        <span><strong class="text-stone-50 text-base">{totalQuiz}</strong> {$locale === 'pt' ? 'questões' : 'questions'}</span>
        <span><strong class="text-stone-50 text-base">100%</strong> {$locale === 'pt' ? 'para passar' : 'to pass'}</span>
      </div>
      <div class="mt-6 max-w-xl"><ProgressBar value={gScore} /></div>
      <p class="text-xs text-stone-500 dark:text-stone-400 mt-2">{doneCount}/{ids.length} {$t('topics')} · {gScore}%</p>
    </div>
    <figure class="overflow-hidden rounded-2xl border border-white/15 bg-white/5">
      <div class="bg-black px-4 pt-6 pb-2 flex items-center justify-center">
        <EvolutionHero locale={$locale} />
      </div>
      <figcaption class="px-4 py-2.5 text-[13px] text-stone-400">
        {$locale === 'pt'
          ? 'Do ábaco à IA em loop — 9 marcos.'
          : 'From the abacus to AI on loop — 9 milestones.'}
      </figcaption>
    </figure>
  </div>
</section>

<!-- BREVE HISTÓRIA (resumo — a versão completa mora em /historia) -->
<section class="max-w-4xl mx-auto px-4 py-10">
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">{$t('brief_kicker')}</p>
  <div class="max-w-3xl grid gap-3 text-[15px] text-stone-700 dark:text-stone-300 leading-relaxed">
    <p>{$t('brief_p1')}</p>
    <p>{$t('brief_p2')}</p>
    <p>{$t('brief_p3')}</p>
  </div>
  <a href="/historia" class="inline-block mt-4 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$t('read_full_history')}
  </a>
</section>

<!-- O QUE É CIÊNCIA DA COMPUTAÇÃO (resumo da Britannica) -->
<section class="max-w-4xl mx-auto px-4 py-10">
  <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 mb-2">{$locale === 'pt' ? 'O que é isso, afinal' : 'What is this, anyway'}</p>
  <h2 class="serif text-3xl font-bold leading-tight">{$locale === 'pt' ? 'Ciência da computação' : 'Computer science'}</h2>
  <p class="text-lg text-stone-700 dark:text-stone-300 mt-3 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'O estudo dos computadores e da computação: fundamentos, hardware, software — e o uso de tudo isso para processar informação.'
      : 'The study of computers and computing: foundations, hardware, software — and using all of it to process information.'}
  </p>
  <ol use:reveal class="reveal mt-8 grid sm:grid-cols-2 lg:grid-cols-3 gap-3">
    {#each [
      { y: $locale === 'pt' ? '≈3000 a.C.' : '≈3000 BC', t: $locale === 'pt' ? 'Ábaco' : 'Abacus',
        d: $locale === 'pt' ? 'Contar com contas: o primeiro hardware.' : 'Counting with beads: the first hardware.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Red_Bead_Abacus_Display.jpg/960px-Red_Bead_Abacus_Display.jpg',
        alt: $locale === 'pt' ? 'Ábaco de contas vermelhas' : 'Red-bead abacus',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:Red_Bead_Abacus_Display.jpg' },
      { y: '1837', t: $locale === 'pt' ? 'Motor Analítico' : 'Analytical Engine',
        d: $locale === 'pt' ? 'Babbage desenha o computador mecânico.' : 'Babbage designs the mechanical computer.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1d/Charles_Babbage_Difference_Engine_No1.jpg/960px-Charles_Babbage_Difference_Engine_No1.jpg',
        alt: $locale === 'pt' ? 'Motor Diferencial de Babbage' : "Babbage's Difference Engine",
        credit: 'Marcin Wichary, CC BY 2.0', curl: 'https://commons.wikimedia.org/wiki/File:Charles_Babbage_Difference_Engine_No1.jpg' },
      { y: '1843', t: 'Ada Lovelace',
        d: $locale === 'pt' ? 'O primeiro algoritmo da história.' : 'History’s first algorithm.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a4/Ada_Lovelace_portrait.jpg/960px-Ada_Lovelace_portrait.jpg',
        alt: 'Ada Lovelace',
        credit: 'A. E. Chalon, domínio público', curl: 'https://commons.wikimedia.org/wiki/File:Ada_Lovelace_portrait.jpg' },
      { y: '1936', t: $locale === 'pt' ? 'Máquina de Turing' : 'Turing machine',
        d: $locale === 'pt' ? 'O que pode ser computado?' : 'What can be computed?',
        src: 'https://upload.wikimedia.org/wikipedia/commons/f/f8/Alan_Turing_%281951%29.jpg',
        alt: $locale === 'pt' ? 'Alan Turing em 1951' : 'Alan Turing in 1951',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:Alan_Turing_(1951).jpg' },
      { y: '1937', t: 'Shannon',
        d: $locale === 'pt' ? 'Circuitos pensam em bits.' : 'Circuits thinking in bits.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/C.E._Shannon._Tekniska_museet_43069.jpg/960px-C.E._Shannon._Tekniska_museet_43069.jpg',
        alt: 'Claude Shannon',
        credit: 'Tekniska museet, CC BY 2.0', curl: 'https://commons.wikimedia.org/wiki/File:C.E._Shannon._Tekniska_museet_43069.jpg' },
      { y: '1945', t: 'ENIAC',
        d: $locale === 'pt' ? 'Uma sala inteira para computar.' : 'A whole room to compute.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6c/ENIAC_Penn1.jpg/960px-ENIAC_Penn1.jpg',
        alt: $locale === 'pt' ? 'Computador ENIAC' : 'ENIAC computer',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:ENIAC_Penn1.jpg' },
      { y: '1947', t: 'Transistor',
        d: $locale === 'pt' ? 'A chave que encolheu tudo.' : 'The switch that shrank everything.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e5/The_First_Transistor_ever_made%2C_built_in_1947_-_Bell_Labs.jpg/960px-The_First_Transistor_ever_made%2C_built_in_1947_-_Bell_Labs.jpg',
        alt: $locale === 'pt' ? 'Primeiro transistor, Bell Labs' : 'First transistor, Bell Labs',
        credit: 'Windell Oskay, CC BY 2.0', curl: 'https://commons.wikimedia.org/wiki/File:The_First_Transistor_ever_made,_built_in_1947_-_Bell_Labs.jpg' },
      { y: '1958', t: $locale === 'pt' ? 'Circuito integrado' : 'Integrated circuit',
        d: $locale === 'pt' ? 'Kilby: tudo num grão.' : 'Kilby: everything in one grain.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/%D0%A1%D1%80%D0%B0%D0%B2%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5_%D0%98%D0%A1_%D0%94%D0%B6%D0%BE%D0%BD%D1%81%D0%BE%D0%BD%D0%B0_1953_%D0%B8_%D0%9A%D0%B8%D0%BB%D0%B1%D0%B8_1958.png/960px-%D0%A1%D1%80%D0%B0%D0%B2%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5_%D0%98%D0%A1_%D0%94%D0%B6%D0%BE%D0%BD%D1%81%D0%BE%D0%BD%D0%B0_1953_%D0%B8_%D0%9A%D0%B8%D0%BB%D0%B1%D0%B8_1958.png',
        alt: $locale === 'pt' ? 'Circuitos integrados de Johnson e Kilby' : 'Johnson and Kilby integrated circuits',
        credit: 'Domínio público', curl: 'https://commons.wikimedia.org/wiki/File:%D0%A1%D1%80%D0%B0%D0%B2%D0%BD%D0%B5%D0%BD%D0%B8%D0%B5_%D0%98%D0%A1_%D0%94%D0%B6%D0%BE%D0%BD%D1%81%D0%BE%D0%BD%D0%B0_1953_%D0%B8_%D0%9A%D0%B8%D0%BB%D0%B1%D0%B8_1958.png' },
      { y: '1969', t: $locale === 'pt' ? 'Lua: Apollo 11' : 'Moon: Apollo 11',
        d: $locale === 'pt' ? 'Software voa junto (AGC).' : 'Software flies along (AGC).',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/89/Apollo_11_bootprint.jpg/960px-Apollo_11_bootprint.jpg',
        alt: $locale === 'pt' ? 'Pegada na Lua, Apollo 11' : 'Moon bootprint, Apollo 11',
        credit: 'NASA, domínio público', curl: 'https://commons.wikimedia.org/wiki/File:Apollo_11_bootprint.jpg' },
      { y: '1971', t: $locale === 'pt' ? 'Microprocessador' : 'Microprocessor',
        d: $locale === 'pt' ? 'Intel 4004: CPU num chip.' : 'Intel 4004: CPU on a chip.',
        src: 'https://upload.wikimedia.org/wikipedia/commons/3/30/Intel_4004_open.jpg',
        alt: 'Intel 4004',
        credit: 'Science Museum, CC BY 4.0', curl: 'https://commons.wikimedia.org/wiki/File:Intel_4004_open.jpg' },
      { y: '1975', t: 'Altair 8800',
        d: $locale === 'pt' ? 'O computador na mesa.' : 'The computer on the desk.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/86/2019-08-04_Altair_8800_Computer.jpg/960px-2019-08-04_Altair_8800_Computer.jpg',
        alt: 'Altair 8800',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:2019-08-04_Altair_8800_Computer.jpg' },
      { y: '1989', t: $locale === 'pt' ? 'Web' : 'Web',
        d: $locale === 'pt' ? 'Berners-Lee liga o mundo.' : 'Berners-Lee wires the world.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c8/Tim_Berners-Lee_April_2009.jpg/960px-Tim_Berners-Lee_April_2009.jpg',
        alt: 'Tim Berners-Lee',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:Tim_Berners-Lee_April_2009.jpg' },
      { y: '2007', t: 'Mobile',
        d: $locale === 'pt' ? 'Internet no bolso.' : 'Internet in the pocket.',
        src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/9/9d/OnePlus_Nord_smartphone_displaying_Android_home_screen.jpg/960px-OnePlus_Nord_smartphone_displaying_Android_home_screen.jpg',
        alt: $locale === 'pt' ? 'Celular com aplicativos' : 'Phone full of apps',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:OnePlus_Nord_smartphone_displaying_Android_home_screen.jpg' },
      { y: $locale === 'pt' ? 'Hoje' : 'Today', t: $locale === 'pt' ? 'IA' : 'AI',
        d: $locale === 'pt' ? 'Máquinas que aprendem.' : 'Machines that learn.',
        src: 'https://upload.wikimedia.org/wikipedia/commons/5/52/John_McCarthy.jpg',
        alt: 'John McCarthy',
        credit: 'Via Wikimedia Commons', curl: 'https://commons.wikimedia.org/wiki/File:John_McCarthy.jpg' }
    ] as e, k}
      <li class="group rounded-2xl border border-stone-200 dark:border-stone-800 overflow-hidden hover:border-stone-400 dark:hover:border-stone-600 transition-colors">
        <button on:click={() => (expanded = expanded === k ? null : k)} aria-expanded={expanded === k} class="block w-full text-left p-4">
          <p class="mono text-xl font-bold tabular-nums">{e.y}</p>
          <p class="font-semibold text-sm mt-0.5">{e.t}</p>
          <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-0.5 leading-snug">{e.d}</p>
        </button>
        <div class="overflow-hidden transition-all duration-300 {expanded === k ? 'max-h-72 opacity-100' : 'max-h-0 opacity-0 lg:group-hover:max-h-72 lg:group-hover:opacity-100'}">
          <img src={e.src} alt={e.alt} loading="lazy" decoding="async" class="w-full h-44 object-cover" />
          <p class="px-4 py-2 text-[11px] text-stone-500">
            <a href={e.curl} target="_blank" rel="noreferrer" class="underline underline-offset-2">{e.credit}</a>
          </p>
        </div>
      </li>
    {/each}
  </ol>
  <div class="mt-10 grid gap-8 max-w-3xl">
    <section>
      <h3 class="serif text-2xl font-bold">{$locale === 'pt' ? 'Por que isso importa' : 'Why it matters'}</h3>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
        {$locale === 'pt'
          ? 'Quase todo avanço moderno passa por software: do exame médico ao plantio, do banco ao foguete. Três motivos explicam o peso. Primeiro, alavancagem: escreve-se uma vez, executa-se bilhões de vezes — nenhum outro engenho multiplica trabalho assim. Segundo, abstração em camadas: cada geração esconde a complexidade da anterior (transistor, chip, linguagem, app), então quem programa hoje trabalha no ombro de setenta anos de engenharia. Terceiro, ensaio barato: simular antes de construir — a ponte, o remédio, a rota — barateou o erro e acelerou a ciência inteira. Entender computação não é aprender uma ferramenta: é aprender a matéria-prima do século.'
          : 'Almost every modern advance runs through software: from medical scans to crops, banks to rockets. Three reasons explain the weight. First, leverage: written once, executed billions of times — no other craft multiplies work like this. Second, layered abstraction: each generation hides the previous one’s complexity (transistor, chip, language, app), so today’s programmers stand on seventy years of engineering. Third, cheap rehearsal: simulating before building — bridges, drugs, routes — made error cheap and all of science faster. Grasping computing isn’t learning a tool: it’s learning the century’s raw material.'}
      </p>
    </section>
    <section>
      <h3 class="serif text-2xl font-bold">{$locale === 'pt' ? 'O que ela estuda' : 'What it studies'}</h3>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
        {$locale === 'pt'
          ? 'Além da definição curta: a área cobre algoritmos e estruturas de dados, arquitetura e redes, modelagem da informação, inteligência artificial — e bebe de matemática (lógica, combinatória, grafos, probabilidade) e engenharia (circuitos, sistemas). Hipótese e experimento decidem o resto: algoritmos, estruturas e arquiteturas novos se provam medindo.'
          : 'Beyond the short definition: the field covers algorithms and data structures, architecture and networks, information modeling, artificial intelligence — drinking from mathematics (logic, combinatorics, graphs, probability) and engineering (circuits, systems). Hypothesis and experiment settle the rest: new algorithms, structures and architectures prove themselves by measuring.'}
      </p>
    </section>
    <section>
      <h3 class="serif text-2xl font-bold">{$locale === 'pt' ? 'As cinco irmãs' : 'The five siblings'}</h3>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
        {$locale === 'pt'
          ? 'Computação é a família: engenharia de computação, ciência da computação, sistemas de informação, tecnologia da informação e engenharia de software. Mesmo objeto de estudo, olhares diferentes — e desde 1991 ACM, IEEE e AIS mantêm juntas a taxonomia que as universidades do mundo usam.'
          : 'Computing is the family: computer engineering, computer science, information systems, information technology and software engineering. Same object of study, different lenses — and since 1991 the ACM, IEEE and AIS jointly keep the taxonomy universities worldwide use.'}
      </p>
      <figure class="mt-4 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 max-w-md">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/5/55/Grace_Hopper.jpg"
          alt="Grace Hopper"
          loading="lazy"
          decoding="async"
          class="w-full h-64 object-cover object-top"
        />
        <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
          {$locale === 'pt' ? 'Grace Hopper: compiladores, COBOL — e a mariposa mais famosa da história.' : 'Grace Hopper: compilers, COBOL — and history’s most famous moth.'}
          <span class="opacity-80">
            · <a href="https://commons.wikimedia.org/wiki/File:Grace_Hopper.jpg" target="_blank" rel="noreferrer" class="underline underline-offset-2">{$locale === 'pt' ? 'Domínio público (US Navy)' : 'Public domain (US Navy)'}</a>
          </span>
        </figcaption>
      </figure>
    </section>
    <section>
      <h3 class="serif text-2xl font-bold">{$locale === 'pt' ? 'Quinze subcampos' : 'Fifteen subfields'}</h3>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
        {$locale === 'pt'
          ? 'A Britannica lista quinze: algoritmos e complexidade, arquitetura, ciência computacional, gráficos, interação humano-computador, gestão da informação, sistemas inteligentes, redes, sistemas operacionais, computação paralela e distribuída, plataformas móveis, linguagens, segurança, engenharia de software — e os impactos sociais e profissionais, que atravessam todos os outros.'
          : 'Britannica lists fifteen: algorithms and complexity, architecture, computational science, graphics, human-computer interaction, information management, intelligent systems, networks, operating systems, parallel and distributed computing, mobile platforms, languages, security, software engineering — plus social and professional issues, crossing all the others.'}
      </p>
    </section>
    <section>
      <h3 class="serif text-2xl font-bold">{$locale === 'pt' ? 'História completa' : 'Full history'}</h3>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
        {$locale === 'pt'
          ? 'Tudo começa na lógica: no fim do século XIX, Frege e Russell tentam fundar a matemática em regras formais — e Gödel mostra os limites desse sonho. Nos anos 1930, Turing e Church respondem do outro lado: definem com precisão o que significa “calcular” e provam que há problemas que cálculo nenhum resolve. A teoria vem antes da máquina — e dita até hoje o que é possível.'
          : 'It starts with logic: in the late 19th century Frege and Russell try grounding mathematics in formal rules — and Gödel shows that dream’s limits. In the 1930s Turing and Church answer from the other side: they pin down what “computing” means and prove some problems no computation solves. Theory comes before machines — and still dictates what is possible.'}
      </p>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">
        {$locale === 'pt'
          ? 'A guerra acelera tudo: Bletchley Park quebra códigos com máquinas, o ENIAC calcula trajetórias com 18 mil válvulas. Em 1945, von Neumann descreve o programa armazenado — dados e instruções na mesma memória — e a arquitetura que ainda mora no seu bolso. Em 1947, o transistor troca a válvula: menor, frio, confiável. Computar deixa de ser prédio e vira componente.'
          : 'War accelerates everything: Bletchley Park breaks codes with machines, ENIAC computes trajectories on 18 thousand valves. In 1945 von Neumann describes the stored program — data and instructions in one memory — the architecture still living in your pocket. In 1947 the transistor replaces valves: smaller, cool, reliable. Computing stops being a building and becomes a component.'}
      </p>
      <figure class="mt-4 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 max-w-md">
        <img
          src="https://upload.wikimedia.org/wikipedia/commons/2/22/EDSAC_%2819%29.jpg"
          alt="EDSAC"
          loading="lazy"
          decoding="async"
          class="w-full h-64 object-cover"
        />
        <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
          {$locale === 'pt' ? 'EDSAC (Cambridge, 1949): programa armazenado rodando de verdade.' : 'EDSAC (Cambridge, 1949): stored programs truly running.'}
          <span class="opacity-80">
            · <a href="https://commons.wikimedia.org/wiki/File:EDSAC_(19).jpg" target="_blank" rel="noreferrer" class="underline underline-offset-2">Via Wikimedia Commons</a>
          </span>
        </figcaption>
      </figure>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-4 leading-relaxed">
        {$locale === 'pt'
          ? '1950: programar em binário é desumano — nascem assembly, bibliotecas reutilizáveis, FORTRAN para a ciência e COBOL para as empresas, com Hopper mostrando o caminho dos compiladores. O computador sai do laboratório para a folha de pagamento. Nos anos 60, um computador passa a servir vários usuários ao mesmo tempo (tempo compartilhado) e ganha um gerente: o sistema operacional. O OS/360 estoura prazo e orçamento — e Brooks escreve o aviso que vale até hoje: gente e código se espelham, e prazo não se compra com gente.'
          : '1950s: binary programming is inhumane — assembly, reusable libraries, FORTRAN for science and COBOL for business are born, with Hopper pioneering compilers. Computers leave labs for payrolls. In the 60s one machine serves many users at once (time-sharing) and gains a manager: the operating system. OS/360 blows schedule and budget — and Brooks writes the warning still valid: people mirror code, and schedules can’t be bought with people.'}
      </p>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-3 leading-relaxed">
        {$locale === 'pt'
          ? '1968: programar virou crise — a OTAN batiza a “engenharia de software”. Em 1969, quatro nós conversam pela ARPANET. Nos 70, C e Unix nascem juntos no Bell Labs (um feito para reescrever o outro); o Xerox Alto mostra mouse, janelas e ícones; Apple e Microsoft levam isso às massas. Cada camada nova esconde a anterior — e multiplica quem pode programar.'
          : '1968: programming becomes a crisis — NATO names “software engineering”. In 1969 four nodes talk over ARPANET. In the 70s C and Unix are born together at Bell Labs (each made to rewrite the other); the Xerox Alto shows mice, windows and icons; Apple and Microsoft take it to the masses. Each new layer hides the previous — multiplying who can program.'}
      </p>
      <figure class="mt-4 overflow-hidden rounded-2xl border border-stone-200 dark:border-stone-800 max-w-md">
        <img
          src="https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/First_Computer_Bug%2C_1947.jpg/960px-First_Computer_Bug%2C_1947.jpg"
          alt={$locale === 'pt' ? 'Diário de bordo com a mariposa de 1947' : 'Logbook with the 1947 moth'}
          loading="lazy"
          decoding="async"
          class="w-full h-64 object-cover"
        />
        <figcaption class="px-4 py-2.5 text-[13px] text-stone-500 bg-stone-100/70 dark:bg-white/[0.03]">
          {$locale === 'pt' ? '1947: a mariposa colada no diário — quanto mais código, mais depuração.' : '1947: the moth taped in the log — the more code, the more debugging.'}
          <span class="opacity-80">
            · <a href="https://commons.wikimedia.org/wiki/File:First_Computer_Bug,_1947.jpg" target="_blank" rel="noreferrer" class="underline underline-offset-2">{$locale === 'pt' ? 'Domínio público (US Navy)' : 'Public domain (US Navy)'}</a>
          </span>
        </figcaption>
      </figure>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-4 leading-relaxed">
        {$locale === 'pt'
          ? '1980: o PC entra em casa (Altair, Apple II, IBM PC); 1989–93: Berners-Lee entrega URL, HTTP e HTML de graça — nasce a Web, e com ela o software livre e o Linux. 2000 em diante: internet no bolso, nuvem alugando pico, redes sociais conectando bilhões — e dados demais para intuição, pouco para desperdiçar: o aprendizado de máquina, gestado desde os anos 50, encontra dado e GPU. Cada salto repete o roteiro: baratear, esconder complexidade, entregar a mais gente — e cobrar privacidade, segurança e licenças no caminho.'
          : '1980s: PCs enter homes (Altair, Apple II, IBM PC); 1989–93: Berners-Lee gives away URL, HTTP and HTML — the Web is born, with free software and Linux. 2000s on: internet in pockets, clouds renting peaks, social nets wiring billions — and too much data for intuition, too precious to waste: machine learning, gestated since the 50s, meets data and GPUs. Every leap repeats the script: cheaper, hidden complexity, more people served — charging privacy, security and licenses along the way.'}
      </p>
    </section>
    <section>
      <h3 class="serif text-2xl font-bold">{$locale === 'pt' ? 'Para que serve, como aprender' : 'What for, how to learn'}</h3>
      <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 leading-relaxed">
        {$locale === 'pt'
          ? 'Simular o clima e epidemias, renderizar jogos e filmes, entender linguagem e imagens com IA — e formar gente: o mundo todo oferece graduação, mestrado e doutorado, e a internet abriu a via autodidata do código aos apps. Este site é essa via, em português e inglês.'
          : 'Simulating climates and epidemics, rendering games and films, understanding language and images with AI — and schooling people: the whole world offers degrees, and the internet opened the self-taught road from code to apps. This site is that road, in Portuguese and English.'}
      </p>
    </section>
  </div>
  <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-6 leading-relaxed max-w-3xl">
    {$locale === 'pt'
      ? 'O mapa abaixo cobre esse território em 3 níveis: a ordem é sugestão, e cada tópico termina num quiz que exige 100%.'
      : 'The map below covers this territory in 3 levels: order is a suggestion, and each topic ends in a quiz requiring 100%.'}
  </p>
  <a href="/curriculo" class="inline-block mt-4 text-sm font-semibold underline underline-offset-4 hover:opacity-80">
    {$locale === 'pt' ? 'Ver o currículo ↓' : 'See the curriculum ↓'}
  </a>
</section>

<!-- COMO FUNCIONA -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <div class="grid sm:grid-cols-3 gap-px rounded-xl overflow-hidden border border-stone-200 dark:border-stone-800 bg-stone-200 dark:bg-stone-800">
    {#each [1, 2, 3] as n}
      <div class="bg-stone-50 dark:bg-stone-950 p-5">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 mb-2">0{n}</p>
        <h3 class="font-semibold text-sm mb-1">{$t(n === 1 ? 'how_1_t' : n === 2 ? 'how_2_t' : 'how_3_t')}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{$t(n === 1 ? 'how_1_d' : n === 2 ? 'how_2_d' : 'how_3_d')}</p>
      </div>
    {/each}
  </div>
</section>

<!-- ROADMAP (7 capítulos em sequência — a experiência guiada mora em /capitulos) -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <div class="rounded-2xl bg-stone-950 text-stone-50 dark:bg-white dark:text-stone-950 p-6 sm:p-8 grid gap-4 sm:grid-cols-[1fr_auto] sm:items-center">
    <div>
      <h2 class="serif text-2xl sm:text-3xl font-bold">{$t('home_roadmap_t')}</h2>
      <p class="text-sm opacity-80 mt-2 leading-relaxed max-w-xl">{$t('home_roadmap_d')}</p>
    </div>
    <div class="flex flex-col gap-2 sm:items-end">
      <a href="/capitulos" class="rounded-lg bg-stone-50 text-stone-950 dark:bg-stone-950 dark:text-stone-50 font-semibold text-sm px-6 py-3.5 hover:opacity-90 transition-opacity whitespace-nowrap">
        {$t('start_roadmap')}
      </a>
      <a href="/historia" class="text-sm font-semibold underline underline-offset-4 hover:opacity-80">
        {$t('read_full_history')}
      </a>
    </div>
  </div>
</section>

<!-- CURRÍCULO (resumo — a experiência completa mora em /curriculo) -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <h2 class="serif text-3xl font-bold">{$t('path_title')}</h2>
  <p class="text-sm text-stone-500 mt-1 mb-6">{$t('cur_teaser_sub')}</p>
  <div class="grid gap-3">
    {#each LEVELS as level, li}
      {@const levelAreas = areasByLevel($locale, level.id)}
      {@const levelTids = levelAreas.flatMap((a) => a.topics.map((t) => t.id))}
      {@const levelDone = levelTids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
      {@const meta = level[$locale]}
      <a href="/curriculo" class="group rounded-xl border border-stone-200 dark:border-stone-800 p-4 hover:border-stone-400 dark:hover:border-stone-600 transition-colors">
        <div class="flex items-baseline gap-3 flex-wrap">
          <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{String(li + 1).padStart(2, '0')}</span>
          <span class="font-bold text-base group-hover:underline underline-offset-4">{meta.name}</span>
          <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{levelDone}/{levelTids.length} {$t('topics')}</span>
        </div>
        <div class="mt-2 max-w-md"><ProgressBar value={levelTids.length ? Math.round((levelDone / levelTids.length) * 100) : 0} /></div>
      </a>
    {/each}
  </div>
  <a href="/curriculo" class="inline-block mt-5 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-3 hover:opacity-90 transition-opacity">
    {$t('cur_open')} →
  </a>
</section>

<!-- REVISAR HOJE -->
<section class="max-w-4xl mx-auto px-4 py-6">
  <h2 class="serif text-3xl font-bold">{$t('review_title')}</h2>
  <p class="text-sm text-stone-500 dark:text-stone-400 mt-1 mb-4">{$t('review_sub')}</p>
  {#if !dueIds.length}
    <p class="text-sm text-stone-600 dark:text-stone-400 rounded-xl border border-stone-200 dark:border-stone-800 p-4">{$t('review_empty')}</p>
  {:else if reviewed}
    <p class="text-sm font-semibold rounded-xl border border-stone-200 dark:border-stone-800 p-4">✓ {$t('review_thanks')}</p>
  {:else}
    <div class="rounded-2xl border border-stone-200 dark:border-stone-800 p-5 sm:p-6">
      <QuizPlayer
        questions={picks.map((p) => p.question)}
        reviewLabel={$locale === 'pt' ? 'Voltar ao tópico' : 'Back to topic'}
        on:finish={onReviewFinish}
      />
    </div>
  {/if}
</section>

<!-- DICAS DE ESTUDO -->
<section class="max-w-4xl mx-auto px-4 py-6" id="dicas">
  <h2 class="serif text-3xl font-bold">{$t('tips_title')}</h2>
  <p class="text-sm text-stone-500 mt-1 mb-4">{$t('tips_sub')}</p>
  <div class="grid sm:grid-cols-2 gap-3">
    {#each TIPS as tip, i}
      <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-4">
        <p class="mono text-xs text-stone-500 dark:text-stone-400 mb-1">0{i + 1}</p>
        <h3 class="font-semibold text-sm mb-1">{$t(tip.t)}</h3>
        <p class="text-[13px] text-stone-600 dark:text-stone-400 leading-relaxed">{$t(tip.d)}</p>
      </div>
    {/each}
  </div>
</section>
