<script lang="ts">
  import { locale, t } from '$lib/i18n';
  import { progress, isBlockDone } from '$lib/progress';
  import { resourceCounts, getBlock } from '$lib/curriculum';
  import { FIELDS, fieldOrder } from '$lib/fields';
  import { nextOpenBlock } from '$lib/unlock';
  import AtlasStackHero from '$lib/components/AtlasStackHero.svelte';
  import FieldShowcase from '$lib/components/FieldShowcase.svelte';

  $: counts = resourceCounts($locale);
  $: allIds = fieldOrder();
  $: doneCount = allIds.filter((id) => isBlockDone($progress, id, counts[id] ?? 0)).length;
  $: nextId = nextOpenBlock($progress, counts);
  $: nextBlock = nextId ? getBlock($locale, nextId)?.block : undefined;
  $: startHref = nextId ? `/bloco/${nextId}` : '/campos';
  $: totalQuestions = allIds.length * 10;

  const pillars = [
    {
      n: '01',
      pt: [
        'Ordem sem buracos',
        'Cada campo só abre quando a base fecha. Sem escolher entre 388 abas: você só decide continuar. Matemática fica aberta sob demanda quando um bloco cobra a conta.'
      ],
      en: [
        'Order with no gaps',
        'Each field opens once its base closes. No picking among 388 tabs: you only decide to continue. Mathematics stays open on demand whenever a block calls for it.'
      ]
    },
    {
      n: '02',
      pt: [
        'Domínio em 100%',
        'Leitura em modo foco (uma etapa por vez), prática concreta e quiz de 10 questões. Errou uma? Revise e refaça inteiro — sem nota média, sem atalho.'
      ],
      en: [
        '100% mastery',
        'Focus-mode reading (one step at a time), hands-on practice and a 10-question quiz. Missed one? Review and retake it whole — no averages, no shortcuts.'
      ]
    },
    {
      n: '03',
      pt: [
        'Cientista da computação na era da IA',
        'IA é alavanca, não muleta. Você aprende cada camada por dentro e como usar IA para investigar, testar e construir sistemas mais fundos — sem perder o controle.'
      ],
      en: [
        'Computer scientist in the AI era',
        'AI is leverage, not a crutch. You learn every layer from the inside and how to use AI to probe, test and build deeper systems — without losing control.'
      ]
    }
  ];
</script>

<svelte:head>
  <title>Know Your CS · Atlas da Computação</title>
</svelte:head>

<div class="pb-16 sm:pb-24">
  <!-- HERO VITRINE: leve, nativo em HTML/SVG, 1 CTA principal -->
  <header class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 pt-8 sm:pt-14">
    <div class="grid items-center gap-8 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.95fr)] lg:gap-12">
      <div>
        <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'Know Your CS · Atlas da Computação' : 'Know Your CS · Atlas of Computing'}
        </p>
        <h1 class="serif mt-2.5 text-[2.5rem] sm:text-[3.6rem] lg:text-[4rem] font-bold leading-[1.01] tracking-[-0.02em]">
          {$locale === 'pt'
            ? 'Ciência da Computação, do silício à IA.'
            : 'Computer science, from silicon to AI.'}
        </h1>
        <p class="mt-4 max-w-xl text-[15.5px] sm:text-[17px] leading-relaxed text-stone-700 dark:text-stone-300">
          {$locale === 'pt'
            ? 'Um atlas gratuito e sequencial para entender a computação de baixo para cima — e dominar como ser um cientista da computação potencializado pela IA.'
            : 'A free, sequential atlas to understand computing from the ground up — and master how to be a computer scientist supercharged by AI.'}
        </p>

        <div class="mt-6 flex flex-wrap items-center gap-4">
          {#if nextId && nextBlock}
            <a
              href={startHref}
              class="inline-flex items-center rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-bold text-stone-50 transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-950"
            >
              {doneCount > 0 ? `${$t('continue_cta')} · ${nextBlock.title} →` : $t('start_circuit')}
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

        <p class="mono mt-6 text-[11px] uppercase tracking-[0.16em] text-stone-500 dark:text-stone-400 tabular-nums">
          {FIELDS.length} {$locale === 'pt' ? 'campos' : 'fields'} · {allIds.length} {$t('topics')} · {totalQuestions.toLocaleString($locale === 'pt' ? 'pt-BR' : 'en-US')} {$t('questions')} · {$locale === 'pt' ? 'sem conta' : 'no login'}
        </p>
      </div>

      <!-- Corte vertical das 8 camadas (leve, interativo e sem foto pesada) -->
      <AtlasStackHero locale={$locale} />
    </div>
  </header>

  <!-- VITRINE HORIZONTAL INFINITA + MODAL DE PRÉVIA DOS 32 CAMPOS -->
  <FieldShowcase />

  <!-- SEÇÃO ÚNICA: O ATLAS (funde projeto, filosofia de foco e papel da IA) -->
  <section
    class="max-w-6xl 2xl:max-w-[1800px] mx-auto px-4 mt-16 sm:mt-24"
    aria-label={$locale === 'pt' ? 'Sobre o atlas' : 'About the atlas'}
  >
    <div class="grid gap-10 border-t border-stone-200 pt-12 dark:border-stone-800 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.1fr)] lg:gap-16">
      <div>
        <p class="mono text-[11px] uppercase tracking-[0.25em] text-amber-700 dark:text-amber-200">
          {$locale === 'pt' ? 'O atlas' : 'The atlas'}
        </p>
        <h2 class="serif mt-2 text-3xl sm:text-4xl font-bold leading-[1.08]">
          {$locale === 'pt'
            ? 'Um mapa inteiro, um passo por vez.'
            : 'One full map, one step at a time.'}
        </h2>
        <p class="mt-4 text-[15px] leading-relaxed text-stone-700 dark:text-stone-300">
          {$locale === 'pt'
            ? 'Material bom existe em todo lugar, mas solto vira barulho. O Know Your CS organiza a Ciência da Computação inteira em ordem de dependência real: você vê o mapa completo, mas avança camada por camada — do bit e do transistor ao sistema operacional, redes, bancos de dados, distribuídos e modelos de IA.'
            : 'Good material exists everywhere, yet scattered it becomes noise. Know Your CS arranges all of Computer Science in true dependency order: you see the whole map, yet advance layer by layer — from bits and transistors to operating systems, networks, databases, distributed systems and AI models.'}
        </p>
        <div class="mt-6 flex flex-wrap items-center gap-4 text-[13.5px]">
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
            <span class="serif text-2xl font-bold tabular-nums text-amber-700 dark:text-amber-200" aria-hidden="true">{item.n}</span>
            <div class="min-w-0">
              <p class="text-[15px] font-bold leading-snug">{item[$locale][0]}</p>
              <p class="mt-1 text-[13.5px] leading-relaxed text-stone-600 dark:text-stone-400">{item[$locale][1]}</p>
            </div>
          </li>
        {/each}
      </ol>
    </div>
  </section>
</div>
