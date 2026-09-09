<script lang="ts">
  import { locale } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { getOrderedTopics, resourceCounts, LEVELS, areasByLevel } from '$lib/curriculum';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: ordered = getOrderedTopics($locale);
  $: counts = resourceCounts($locale);
  $: ids = ordered.map((o) => o.topic.id);
  $: totalQuiz = ordered.reduce((n, o) => n + o.topic.quiz.length, 0);

  let q = '';
  let f: 'all' | 'todo' | 'done' = 'all';

  // Áreas visíveis (busca por área, tagline ou aula + filtro de conclusão).
  $: areas = LEVELS.flatMap((l) => areasByLevel($locale, l.id).map((a) => ({ level: l, area: a })));
  $: visibleAreas = ((): typeof areas => {
    const needle = q.trim().toLowerCase();
    return areas.filter(({ area }) => {
      if (
        needle &&
        !(
          area.title.toLowerCase().includes(needle) ||
          (area.tagline ?? '').toLowerCase().includes(needle) ||
          area.topics.some(
            (t) =>
              t.title.toLowerCase().includes(needle) ||
              (t.why ?? '').toLowerCase().includes(needle)
          )
        )
      )
        return false;
      const doneCount = area.topics.filter((t) => isTopicDone($progress, t.id, counts[t.id] ?? 0)).length;
      if (f === 'done' && doneCount !== area.topics.length) return false;
      if (f === 'todo' && doneCount === area.topics.length) return false;
      return true;
    });
  })();
</script>

<!-- HERO -->
<section class="hero-bleed text-stone-50">
  <div class="max-w-5xl mx-auto px-4 pt-14 pb-10 sm:pt-16 sm:pb-12">
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-4">{$locale === 'pt' ? 'O mapa' : 'The map'}</p>
    <h1 class="serif text-5xl sm:text-6xl font-bold leading-[1.02]">{$locale === 'pt' ? 'Currículo' : 'Curriculum'}</h1>
    <p class="mt-4 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
      {$locale === 'pt'
        ? 'Escolha uma área e abra as aulas. Aberto, sem cadeado: a ordem é sugestão, cada tópico termina num quiz de 100%.'
        : 'Pick an area and open its lessons. Open, no locks: order is a suggestion, each topic ends in a 100% quiz.'}
    </p>
    <div class="mono mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
      <span><strong class="text-stone-50 text-base">{ids.length}</strong> {$locale === 'pt' ? 'tópicos' : 'topics'}</span>
      <span><strong class="text-stone-50 text-base">{totalQuiz}</strong> {$locale === 'pt' ? 'questões' : 'questions'}</span>
      <span><strong class="text-stone-50 text-base">100%</strong> {$locale === 'pt' ? 'para passar' : 'to pass'}</span>
    </div>
    <div class="mt-8 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center max-w-2xl">
      <label class="block">
        <span class="sr-only">{$locale === 'pt' ? 'Buscar área ou aula' : 'Search areas or lessons'}</span>
        <input
          bind:value={q}
          type="search"
          placeholder={$locale === 'pt' ? 'Buscar área ou aula…' : 'Search areas or lessons…'}
          class="w-full rounded-xl border border-white/20 bg-white/5 px-4 py-3 text-[15px] placeholder:text-stone-500 outline-none focus:border-white/60 transition-colors"
        />
      </label>
      <div class="flex gap-2" role="group" aria-label={$locale === 'pt' ? 'Filtro' : 'Filter'}>
        {#each [{ id: 'all', label: $locale === 'pt' ? 'Todos' : 'All' }, { id: 'todo', label: $locale === 'pt' ? 'Pendentes' : 'To do' }, { id: 'done', label: $locale === 'pt' ? 'Concluídos' : 'Done' }] as opt}
          <button
            on:click={() => (f = opt.id as typeof f)}
            aria-pressed={f === opt.id}
            class="mono rounded-lg border px-4 py-2.5 text-xs font-bold transition-colors {f === opt.id ? 'bg-stone-50 text-stone-950 border-stone-50' : 'border-white/25 text-stone-300 hover:border-white/60'}"
          >{opt.label}</button>
        {/each}
      </div>
    </div>
    {#if q.trim() || f !== 'all'}
      <p class="mono mt-4 text-xs text-stone-400 tabular-nums">{visibleAreas.length} {$locale === 'pt' ? 'áreas' : 'areas'}</p>
    {/if}
  </div>
</section>

<!-- GALERIA DE ÁREAS -->
<div class="max-w-5xl mx-auto px-4 py-10">
  {#each LEVELS as level, li}
    {@const levelAreas = areasByLevel($locale, level.id)}
    {@const shown = levelAreas.filter((a) => visibleAreas.some((v) => v.area.id === a.id))}
    {@const levelTids = levelAreas.flatMap((a) => a.topics.map((t) => t.id))}
    {@const levelDone = levelTids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
    {@const meta = level[$locale]}
    {#if shown.length > 0}
      <section class="mb-12" aria-label={meta.name}>
        <div use:reveal class="reveal flex items-baseline gap-3 flex-wrap">
          <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{String(li + 1).padStart(2, '0')}</span>
          <h2 class="serif text-2xl sm:text-3xl font-bold">{meta.name}</h2>
          <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{levelDone}/{levelTids.length}</span>
        </div>
        <div class="mt-2 max-w-xs"><ProgressBar value={levelTids.length ? Math.round((levelDone / levelTids.length) * 100) : 0} /></div>
        {#if levelDone === levelTids.length && levelTids.length > 0}
          <a href="/quiz/{level.id}" class="inline-block mt-3 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity">
            {$locale === 'pt' ? 'Quiz final do nível' : 'Level final quiz'} →
          </a>
        {/if}
        <div class="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {#each shown as area, ai}
            {@const done = area.topics.filter((t) => isTopicDone($progress, t.id, counts[t.id] ?? 0)).length}
            {@const pct = area.topics.length ? Math.round((done / area.topics.length) * 100) : 0}
            {@const complete = done === area.topics.length && area.topics.length > 0}
            <a
              href="/area/{area.id}"
              use:reveal={{ delay: (ai % 6) * 50 }}
              class="reveal group rounded-2xl border-2 p-5 transition-all bg-[#faf6ee] dark:bg-stone-900 ring-1 ring-stone-900/10 dark:ring-white/10 glass hover:-translate-y-0.5 {complete ? 'border-stone-900 dark:border-stone-100' : 'border-transparent'}"
            >
              <div class="flex items-center gap-2.5">
                <span class="mono text-sm">{area.icon}</span>
                <span class="mono ml-auto text-[11px] text-stone-500 tabular-nums">{done}/{area.topics.length} · {pct}%</span>
              </div>
              <p class="font-bold text-[17px] leading-snug mt-2 group-hover:underline underline-offset-4">
                {#if complete}<span aria-hidden="true">✓ </span>{/if}{area.title}
              </p>
              <p class="text-[13px] text-stone-600 dark:text-stone-400 mt-1 leading-relaxed line-clamp-2">{area.tagline}</p>
              <div class="mt-3"><ProgressBar value={pct} /></div>
            </a>
          {/each}
        </div>
      </section>
    {/if}
  {/each}

  {#if visibleAreas.length === 0}
    <p class="rounded-xl border border-stone-200 dark:border-stone-800 p-6 text-sm text-stone-600 dark:text-stone-400">
      {$locale === 'pt' ? 'Nada por aqui — ajuste a busca ou o filtro.' : 'Nothing here — adjust the search or filter.'}
    </p>
  {/if}
</div>
