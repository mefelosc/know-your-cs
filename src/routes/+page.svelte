<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock, getOrderedBlocks } from '$lib/curriculum';
  import { remainingMinutes } from '$lib/tempo';
  import { fieldOrder, type FieldMeta } from '$lib/fields';
  import { nextOpenBlock } from '$lib/unlock';
  import { freeNav } from '$lib/freeNav';
  import { devBypass } from '$lib/devMode';
  import FieldShowcase from '$lib/components/FieldShowcase.svelte';
  import FieldPreviewModal from '$lib/components/FieldPreviewModal.svelte';
  import { DEFAULT_OG_IMAGE, canonicalUrl } from '$lib/site';

  const HOME_CANONICAL = canonicalUrl('/');

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: quizCounts = Object.fromEntries(getOrderedBlocks($locale).map((e) => [e.block.id, e.block.nq]));
  $: totalStudyHours = Math.round(remainingMinutes(allIds, $locale, quizCounts) / 60);
  $: nextId = nextOpenBlock($progress, counts, $freeNav || $devBypass);
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: startHref = nextId ? `/bloco/${nextId}` : '/campos';

  let previewField: FieldMeta | null = null;

  // 3 perguntas puramente tipográficas: deixam a dúvida viva sem entregar spoiler.
  const questions = [
    {
      n: 'I',
      pt: 'Como eletricidade vira pensamento?',
      en: 'How does electricity turn into thought?'
    },
    {
      n: 'II',
      pt: 'Como a internet funciona de verdade?',
      en: 'How does the internet actually work?'
    },
    {
      n: 'III',
      pt: 'Como a IA aprende?',
      en: 'How does AI learn?'
    }
  ];

  const pillars = [
    {
      n: '01',
      pt: [
        'Ordem que faz sentido',
        'Cada tema só abre quando a base está firme. Você vê o mapa inteiro, mas nunca precisa adivinhar o que estudar depois: basta continuar.'
      ],
      en: [
        'An order that makes sense',
        'Each topic opens once its foundation is solid. You see the whole map, yet never have to guess what to study next: just keep going.'
      ]
    },
    {
      n: '02',
      pt: [
        'Aprender de verdade',
        'Leitura em modo foco (uma etapa por vez), prática real e quiz para provar domínio em 100%. Errou? Revise e tente de novo, sem nota média.'
      ],
      en: [
        'Learn for real',
        'Focus-mode reading (one step at a time), hands-on practice and a quiz to prove 100% mastery. Missed one? Review and try again, no averages.'
      ]
    },
    {
      n: '03',
      pt: [
        'Potencializado pela IA',
        'A IA não substitui entender: ela multiplica quem entende. O atlas ensina a computação por dentro e como usar IA para ir ainda mais longe.'
      ],
      en: [
        'Supercharged by AI',
        'AI does not replace understanding: it multiplies those who understand. The atlas teaches computing from the inside and how to use AI to go even further.'
      ]
    }
  ];
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}</title>
  <link rel="canonical" href={HOME_CANONICAL} />
  <meta
    name="description"
    content={$locale === 'pt'
      ? 'Atlas gratuito da Ciência da Computação do zero à IA em 32 campos organizados camada por camada, sem cadastro.'
      : 'Free Computer Science atlas from zero to AI across 32 fields organized layer by layer, with no login required.'}
  />
  <meta property="og:title" content={$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'} />
  <meta
    property="og:description"
    content={$locale === 'pt'
      ? 'Atlas gratuito da Ciência da Computação do zero à IA em 32 campos organizados camada por camada, sem cadastro.'
      : 'Free Computer Science atlas from zero to AI across 32 fields organized layer by layer, with no login required.'}
  />
  <meta property="og:url" content={HOME_CANONICAL} />
  <meta property="og:image" content={DEFAULT_OG_IMAGE} />
  <meta name="twitter:title" content={$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'} />
  <meta
    name="twitter:description"
    content={$locale === 'pt'
      ? 'Atlas gratuito da Ciência da Computação do zero à IA em 32 campos organizados camada por camada, sem cadastro.'
      : 'Free Computer Science atlas from zero to AI across 32 fields organized layer by layer, with no login required.'}
  />
  <meta name="twitter:image" content={DEFAULT_OG_IMAGE} />
</svelte:head>

<div class="pb-16 sm:pb-24">
  <!-- BLOCO 1: HERO EDITORIAL CENTRALIZADO + 3 PERGUNTAS PURAMENTE TIPOGRÁFICAS -->
  <header class="max-w-4xl mx-auto px-4 pt-12 sm:pt-20 text-center">
    <p class="mono text-[0.6875rem] uppercase tracking-[0.26em] text-amber-700 dark:text-amber-200">
      {$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}
    </p>
    <h1 class="serif mt-3 text-[3.25rem] sm:text-[5rem] leading-[0.96] tracking-[-0.02em]">
      {$locale === 'pt'
        ? 'Entenda a computação, do zero à IA.'
        : 'Understand computing, from zero to AI.'}
    </h1>
    <p class="mx-auto mt-4 max-w-2xl text-[0.96875rem] sm:text-[1.0625rem] leading-relaxed text-stone-600 dark:text-stone-300">
      {$locale === 'pt'
        ? 'Um atlas gratuito que abre o computador camada por camada, na ordem certa, um passo por vez, usando a IA para aprender mais fundo.'
        : 'A free atlas that opens the computer layer by layer, in the right order, one step at a time, using AI to learn more deeply.'}
    </p>

    <div class="mt-7 flex flex-wrap items-center justify-center gap-4">
      {#if nextId && nextBlock}
        <a
          href={startHref}
          class="group inline-flex items-center gap-2 rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
        >
          <span>{doneCount > 0 ? `${$t('continue_cta')} · ${nextBlock.title}` : ($locale === 'pt' ? 'Começar a jornada' : 'Start the journey')}</span>
          <span aria-hidden="true" class="transition-transform group-hover:translate-x-0.5">→</span>
        </a>
      {:else}
        <a
          href="/certificado"
          class="inline-flex items-center rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
        >
          🏆 {$locale === 'pt' ? 'Ver certificado da Jornada →' : 'See Journey certificate →'}
        </a>
      {/if}
      {#if doneCount > 0}
        <a
          href="/progresso"
          class="text-sm font-semibold underline underline-offset-4 text-stone-700 hover:text-stone-950 dark:text-stone-300 dark:hover:text-white"
        >
          {$t('nav_progress')} →
        </a>
      {/if}
    </div>

    <p class="mt-3.5 text-[0.78125rem] text-stone-500 dark:text-stone-400">
      {$locale === 'pt' ? 'Gratuito · sem conta · no seu ritmo' : 'Free · no login · at your own pace'}
    </p>
    <p class="mt-2.5 text-[0.8125rem] text-stone-600 dark:text-stone-400">
      <a
        href="/diagnostico"
        class="underline decoration-stone-400 underline-offset-4 transition-colors hover:text-stone-950 hover:decoration-amber-600 dark:decoration-stone-600 dark:hover:text-white"
      >
        {$locale === 'pt'
          ? 'Já programo e quero mapear minhas lacunas (4 min) →'
          : 'Already code? Map my CS gaps in 4 min →'}
      </a>
    </p>
  </header>

  <!-- 3 perguntas em aberto (sem foto, sem clique, sem spoiler) -->
  <section
    class="max-w-6xl mx-auto px-4 mt-12 sm:mt-16"
    aria-label={$locale === 'pt' ? 'Perguntas que o atlas responde' : 'Questions the atlas answers'}
  >
    <ul class="grid border-y border-stone-200 dark:border-stone-800 sm:grid-cols-3 sm:divide-x divide-y sm:divide-y-0 divide-stone-200 dark:divide-stone-800">
      {#each questions as q (q.n)}
        <li class="px-2 py-5 sm:px-6 sm:py-6 text-center">
          <span class="mono block text-[0.65625rem] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200" aria-hidden="true">{q.n}</span>
          <p class="serif mt-1.5 text-[1.45rem] sm:text-[1.65rem] leading-[1.15] text-stone-800 dark:text-stone-100">
            {q[$locale]}
          </p>
        </li>
      {/each}
    </ul>
  </section>

  <!-- BLOCO 2: FITA HORIZONTAL INFINITA DOS 32 CAMPOS (PÔSTER NETFLIX + MODAL) -->
  <FieldShowcase onSelectField={(f) => (previewField = f)} />

  <!-- BLOCO 3: O ATLAS (FECHAMENTO ENXUTO EM 1 FAIXA) -->
  <section
    class="max-w-6xl mx-auto px-4 mt-16 sm:mt-24"
    aria-label={$locale === 'pt' ? 'Sobre o atlas' : 'About the atlas'}
  >
    <div class="grid gap-10 border-t border-stone-200 pt-12 dark:border-stone-800 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <div>
        <p class="mono text-[0.6875rem] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'O atlas' : 'The atlas'}
        </p>
        <h2 class="serif mt-2 text-4xl sm:text-[3.1rem] leading-[1.02]">
          {$locale === 'pt'
            ? 'Um mapa inteiro, um passo por vez.'
            : 'One full map, one step at a time.'}
        </h2>
        <p class="mt-4 text-[0.9375rem] leading-relaxed text-stone-700 dark:text-stone-300">
          {$locale === 'pt'
            ? 'Material bom existe em todo lugar, mas solto vira barulho. O Know Your CS organiza a Ciência da Computação inteira na ordem em que cada peça sustenta a próxima, da primeira ideia até construir seus próprios sistemas na era da IA.'
            : 'Good material exists everywhere, yet scattered it becomes noise. Know Your CS arranges all of Computer Science in the order where each piece supports the next, from the first idea to building your own systems in the AI era.'}
        </p>
        <p class="mt-3 text-[0.8125rem] leading-relaxed text-stone-500 dark:text-stone-400">
          {$locale === 'pt'
            ? `32 campos · 393 blocos · ~${totalStudyHours} h de leitura e quiz (mais o tempo de prática e projetos) — pensado para meses de estudo real, no seu ritmo.`
            : `32 fields · 393 blocks · ~${totalStudyHours} h of reading and quizzes (plus labs and projects) — built for months of real study, at your own pace.`}
        </p>
        <div class="mt-6 flex flex-wrap items-center gap-4 text-[0.84375rem]">
          <a
            href="/campos"
            class="font-semibold underline underline-offset-4 hover:text-amber-700 dark:hover:text-amber-200"
          >
            {$locale === 'pt' ? 'Ver a estrada completa →' : 'See the full path →'}
          </a>
          <a
            href="/faq"
            class="text-stone-600 hover:text-stone-950 underline underline-offset-4 dark:text-stone-400 dark:hover:text-white"
          >
            {$locale === 'pt' ? 'Ler o FAQ' : 'Read the FAQ'}
          </a>
        </div>
      </div>

      <ol class="border-t border-stone-200 dark:border-stone-800 lg:border-t-0">
        {#each pillars as item (item.n)}
          <li class="grid grid-cols-[2.5rem_minmax(0,1fr)] items-baseline gap-x-4 border-b border-stone-200 py-4 first:pt-4 lg:first:pt-0 dark:border-stone-800">
            <span class="serif text-3xl leading-none tabular-nums text-amber-700 dark:text-amber-200" aria-hidden="true">{item.n}</span>
            <div class="min-w-0">
              <p class="text-[0.9375rem] font-bold leading-snug">{item[$locale][0]}</p>
              <p class="mt-1 text-[0.84375rem] leading-relaxed text-stone-600 dark:text-stone-400">{item[$locale][1]}</p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
  </section>
</div>

<FieldPreviewModal field={previewField} onClose={() => (previewField = null)} />
