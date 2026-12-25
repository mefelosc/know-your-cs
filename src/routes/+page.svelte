<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock, getOrderedBlocks } from '$lib/curriculum';
  import { FIELDS, fieldOrder } from '$lib/fields';
  import { nextOpenBlock } from '$lib/unlock';
  import { todayLocal } from '$lib/gamification';
  import { review, dueBlocks } from '$lib/review';
  import DailyConcept from '$lib/components/DailyConcept.svelte';
  import type { DailyItem } from '$lib/daily';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = nextOpenBlock($progress, counts);
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: startHref = nextId ? `/bloco/${nextId}` : '/campos';

  // Revisão vencida: o único atalho que não é "próximo passo" e ainda merece
  // a home (vem de concluídos, não abre campo novo).
  $: dueIds = dueBlocks($review, todayLocal());
  $: dueTitle = dueIds[0] ? getBlock($locale, dueIds[0])?.block.title ?? dueIds[0] : '';

  // Conceito de hoje: pool = blocos concluídos + o próximo passo aberto
  // (nunca um bloco travado — o aquecimento não vaza o caminho à frente).
  $: dailyItems = getOrderedBlocks($locale)
    .filter(
      (e) => e.block.id === nextId || isBlockDone($progress, e.block.id, counts[e.block.id] ?? 0)
    )
    .map<DailyItem>((e) => ({ blockId: e.block.id, title: e.block.title }));

  let heroFailed = false;
  $: fallbackCover =
    getBlock($locale, 'por-que-computar')?.block.cover?.src ??
    getBlock($locale, 'historia-da-computacao')?.block.cover?.src;
  $: heroCover = heroFailed ? fallbackCover : '/covers/blocks/home-hero.webp';

  function onHeroError(e: Event) {
    if (!heroFailed) {
      heroFailed = true;
      return;
    }
    (e.currentTarget as HTMLImageElement).style.display = 'none';
  }

  const steps = [
    {
      n: '01',
      pt: ['Ler o bloco', 'Um verbete em seis etapas — história, por dentro, na prática — com vídeos e leituras escolhidos a dedo.'],
      en: ['Read the block', 'One article in six steps — history, inside, in practice — with hand-picked videos and readings.']
    },
    {
      n: '02',
      pt: ['Marcar o que viu', 'Cada material tem um visto. Quando todos estão marcados, o quiz daquele bloco abre.'],
      en: ['Mark what you saw', 'Every resource has a check. When all are marked, that block’s quiz opens.']
    },
    {
      n: '03',
      pt: ['Passar no quiz', 'Acertar 100% (ou 80% em três tentativas) conclui o bloco e abre o próximo. Sem atalho.'],
      en: ['Pass the quiz', '100% (or 80% across three tries) completes the block and opens the next one. No shortcuts.']
    }
  ];
</script>

<svelte:head>
  <title>Know Your CS · Atlas da Computação</title>
</svelte:head>

<div class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4">
  <header class="pt-6 sm:pt-8">
    <div class="billboard-in relative overflow-hidden rounded-3xl bg-stone-950 text-stone-50 min-h-[320px] sm:min-h-[380px] flex">
      {#if heroCover}
        <img
          src={heroCover}
          alt=""
          aria-hidden="true"
          on:error={onHeroError}
          class="absolute inset-0 h-full w-full object-cover opacity-[0.62] transition-opacity duration-500"
        />
      {/if}
      <div class="absolute inset-0 bg-gradient-to-t from-stone-950/95 via-stone-950/45 to-stone-950/55"></div>
      <div class="absolute inset-0 bg-gradient-to-r from-stone-950/90 via-stone-950/70 to-stone-950/25"></div>

      <div class="relative mt-auto w-full p-6 sm:p-10">
        <p class="mono text-[11px] uppercase tracking-[0.25em] opacity-70">{$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}</p>
        <h1 class="serif text-4xl sm:text-6xl leading-[1.02] mt-2 font-bold max-w-5xl">
          {$t('circuit_title_a')}<br />{$t('circuit_title_b')}
          {$locale === 'pt' ? 'fluência.' : 'fluency.'}
        </h1>
        <p class="mt-3 text-sm sm:text-base opacity-80 leading-relaxed max-w-2xl">{$t('circuit_lede')}</p>
        <div class="mt-5 flex flex-wrap items-center gap-3">
          {#if nextId && nextBlock}
            <a
              href={startHref}
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {doneCount > 0 ? `${$t('continue_cta')} · ${nextBlock.title}` : $t('start_circuit')}
            </a>
          {:else}
            <a
              href="/campos"
              class="rounded-xl bg-stone-50 text-stone-950 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
            >
              {$locale === 'pt' ? 'Ver a jornada concluída' : 'See the finished journey'}
            </a>
          {/if}
          <a href="#como-funciona" class="text-sm font-semibold underline underline-offset-4 opacity-80 hover:opacity-100">
            {$locale === 'pt' ? 'Como funciona' : 'How it works'}
          </a>
        </div>
        {#if dueIds.length && dueIds[0]}
          <p class="mt-2 text-[12px] text-amber-200/90">
            {$locale === 'pt' ? 'Revisão de hoje:' : 'Due for review today:'}
            <a href={`/bloco/${dueIds[0]}`} class="font-semibold underline underline-offset-4 hover:opacity-80">{dueTitle} →</a>
            {#if dueIds.length > 1}<span class="tabular-nums"> (+{dueIds.length - 1})</span>{/if}
          </p>
        {/if}
      </div>
    </div>
  </header>

  <DailyConcept locale={$locale} items={dailyItems} />

  <!-- O QUE É -->
  <section class="mt-14 sm:mt-20 max-w-3xl" aria-label={$locale === 'pt' ? 'O que é' : 'What it is'}>
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'O projeto' : 'The project'}</p>
    <h2 class="serif mt-1.5 text-2xl sm:text-3xl font-bold">{$locale === 'pt' ? 'Um atlas, não uma playlist.' : 'An atlas, not a playlist.'}</h2>
    <div class="mt-3 space-y-3 text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
      <p>
        {$locale === 'pt'
          ? 'O Know Your CS é um curso de ciência da computação de baixo para cima: história, hardware, bits, matemática, código, sistemas, redes, teoria. A ordem não é decorativa — cada bloco conta com o que veio antes.'
          : 'Know Your CS is a bottom-up computer science course: history, hardware, bits, math, code, systems, networks, theory. The order is not decorative — every block counts on what came before.'}
      </p>
      <p>
        {$locale === 'pt'
          ? `São ${FIELDS.length} campos e ${allIds.length} blocos. Você vê o mapa inteiro, mas estuda um passo por vez: o próximo bloco é o único aberto, e ele só passa a vez quando você conclui o atual. É assim que o atlas deixa de ser um índice bonito e vira um caminho.`
          : `There are ${FIELDS.length} fields and ${allIds.length} blocks. You see the whole map, but you study one step at a time: the next block is the only one open, and it only gives way when you complete the current one. That is how the atlas stops being a pretty index and becomes a path.`}
      </p>
    </div>
  </section>

  <!-- COMO FUNCIONA -->
  <section id="como-funciona" class="mt-14 sm:mt-20 scroll-mt-24" aria-label={$locale === 'pt' ? 'Como funciona' : 'How it works'}>
    <div class="flex flex-wrap items-baseline justify-between gap-x-3 gap-y-1">
      <div>
        <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'O método' : 'The method'}</p>
        <h2 class="serif mt-1.5 text-2xl sm:text-3xl font-bold">{$locale === 'pt' ? 'Como um bloco funciona' : 'How a block works'}</h2>
      </div>
      <p class="mono text-[11px] text-stone-500 dark:text-stone-400">{$locale === 'pt' ? 'um passo por vez' : 'one step at a time'}</p>
    </div>
    <ol class="mt-4 border-t border-stone-200 dark:border-stone-800">
      {#each steps as step (step.n)}
        <li class="grid grid-cols-[3.25rem_minmax(0,1fr)] gap-x-3 sm:gap-x-6 items-baseline border-b border-stone-200 dark:border-stone-800 py-4 sm:py-5">
          <span class="serif text-2xl sm:text-[2rem] font-bold leading-none tabular-nums text-amber-700 dark:text-amber-200" aria-hidden="true">{step.n}</span>
          <span class="min-w-0">
            <span class="block text-[15px] sm:text-base font-semibold">{step[$locale][0]}</span>
            <span class="mt-1 block text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">{step[$locale][1]}</span>
          </span>
        </li>
      {/each}
    </ol>
    <p class="mt-4 max-w-2xl text-[13px] leading-relaxed text-stone-600 dark:text-stone-400">
      {$locale === 'pt'
        ? 'Conclusão é domínio: 100% no quiz e todos os materiais vistos. Três tentativas com 80% avançam em modo parcial (◐), sem o carimbo de dominado.'
        : 'Completion means mastery: 100% on the quiz and every resource seen. Three tries at 80% advance in partial mode (◐), without the mastered stamp.'}
    </p>
  </section>

  <!-- POR QUE ASSIM -->
  <section class="mt-14 sm:mt-20 mb-16 sm:mb-24 max-w-3xl" aria-label={$locale === 'pt' ? 'Por que assim' : 'Why this way'}>
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">{$locale === 'pt' ? 'A promessa' : 'The promise'}</p>
    <h2 class="serif mt-1.5 text-2xl sm:text-3xl font-bold">{$locale === 'pt' ? 'Nada de atalho, nada de porta fechada sem motivo.' : 'No shortcuts, no locked door without a reason.'}</h2>
    <p class="mt-3 text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
      {$locale === 'pt'
        ? `O bloqueio não é castigo: é foco. Em vez de escolher entre ${allIds.length} blocos, você tem uma decisão por vez — continuar. O mapa continua visível para você saber onde está; o que muda é que só o próximo passo se abre.`
        : `The lock is not punishment: it is focus. Instead of choosing among ${allIds.length} blocks, you make one decision at a time — continue. The map stays visible so you know where you are; what changes is that only the next step opens.`}
    </p>
    <div class="mt-6">
      {#if nextId && nextBlock}
        <a
          href={startHref}
          class="inline-block rounded-xl bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-bold text-sm px-6 py-3 hover:opacity-90 transition-opacity"
        >
          {doneCount > 0 ? `${$t('continue_cta')} · ${nextBlock.title} →` : $t('start_circuit')}
        </a>
      {/if}
    </div>
  </section>
</div>
