<script lang="ts">
  import { locale } from '$lib/i18n';
  import { progress, isTopicDone, viewedCount } from '$lib/progress';
  import { getOrderedTopics, resourceCounts, LEVELS, areasByLevel } from '$lib/curriculum';
  import { level, DEPTHS } from '$lib/depth';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: ordered = getOrderedTopics($locale);
  $: counts = resourceCounts($locale);
  $: ids = ordered.map((o) => o.topic.id);
  $: totalQuiz = ordered.reduce((n, o) => n + o.topic.quiz.length, 0);

  let q = '';
  let f: 'all' | 'todo' | 'done' = 'all';

  // IDs visíveis (busca + filtro + conclusão), recalculados por $:.
  // O template só lê `visibleIds.has(...)` — referência direta (Svelte 5).
  $: visibleIds = ((): Set<string> => {
    const needle = q.trim().toLowerCase();
    const out = new Set<string>();
    for (const o of ordered) {
      const t = o.topic;
      if (
        needle &&
        !(t.title.toLowerCase().includes(needle) || (t.why ?? '').toLowerCase().includes(needle))
      )
        continue;
      const done = isTopicDone($progress, t.id, counts[t.id] ?? 0);
      if (f === 'done' && !done) continue;
      if (f === 'todo' && done) continue;
      out.add(t.id);
    }
    return out;
  })();

  $: shownCount = ids.filter((id) => visibleIds.has(id)).length;
</script>

<!-- HERO -->
<section class="bg-stone-950 text-stone-50">
  <div class="max-w-5xl mx-auto px-4 pt-16 pb-12 sm:pt-20 sm:pb-14">
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-4">{$locale === 'pt' ? 'O mapa' : 'The map'}</p>
    <h1 class="serif text-5xl sm:text-6xl font-bold leading-[1.02]">{$locale === 'pt' ? 'Currículo' : 'Curriculum'}</h1>
    <p class="mt-4 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
      {$locale === 'pt'
        ? 'Três níveis, do básico ao avançado. Aberto, sem cadeado: a ordem é sugestão, cada tópico termina num quiz de 100%.'
        : 'Three levels, basic to advanced. Open, no locks: order is a suggestion, each topic ends in a 100% quiz.'}
    </p>
    <div class="mono mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
      <span><strong class="text-stone-50 text-base">{ids.length}</strong> {$locale === 'pt' ? 'tópicos' : 'topics'}</span>
      <span><strong class="text-stone-50 text-base">{totalQuiz}</strong> {$locale === 'pt' ? 'questões' : 'questions'}</span>
      <span><strong class="text-stone-50 text-base">100%</strong> {$locale === 'pt' ? 'para passar' : 'to pass'}</span>
    </div>
    <div class="mt-8 grid gap-3 sm:grid-cols-[1fr_auto] sm:items-center max-w-2xl">
      <label class="block">
        <span class="sr-only">{$locale === 'pt' ? 'Buscar tópico' : 'Search topics'}</span>
        <input
          bind:value={q}
          type="search"
          placeholder={$locale === 'pt' ? 'Buscar tópico…' : 'Search topics…'}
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
    <div class="mt-4 flex flex-wrap items-center gap-2 max-w-2xl" role="group" aria-label={$locale === 'pt' ? 'Nível de profundidade' : 'Depth level'}>
      <span class="mono text-[11px] uppercase tracking-[0.2em] text-stone-400">{$locale === 'pt' ? 'Seu nível' : 'Your level'}</span>
      {#each DEPTHS as d}
        <button
          on:click={() => ($level = d.level)}
          aria-pressed={$level === d.level}
          title={d[$locale]}
          class="mono rounded-lg border px-3 py-1.5 text-xs font-bold transition-colors {$level === d.level ? 'bg-stone-50 text-stone-950 border-stone-50' : 'border-white/25 text-stone-300 hover:border-white/60'}"
        >{d.letter} · {d[$locale]}</button>
      {/each}
    </div>
    {#if q.trim() || f !== 'all'}
      <p class="mono mt-4 text-xs text-stone-400 tabular-nums">{shownCount}/{ids.length}</p>
    {/if}
  </div>
</section>

<!-- NÍVEIS -->
<div class="max-w-5xl mx-auto px-4 py-10">
  {#each LEVELS as level, li}
    {@const levelAreas = areasByLevel($locale, level.id)}
    {@const levelTids = levelAreas.flatMap((a) => a.topics.map((t) => t.id))}
    {@const levelDone = levelTids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length}
    {@const levelShown = levelTids.filter((id) => visibleIds.has(id)).length}
    {@const meta = level[$locale]}
    {#if levelShown > 0}
      <section class="mb-14" aria-label={meta.name}>
        <div use:reveal class="reveal">
          <div class="flex items-baseline gap-3 flex-wrap">
            <span class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums">{String(li + 1).padStart(2, '0')}</span>
            <h2 class="serif text-3xl sm:text-4xl font-bold">{meta.name}</h2>
            <span class="mono ml-auto text-xs text-stone-500 tabular-nums">{levelDone}/{levelTids.length}</span>
          </div>
          <p class="text-[15px] text-stone-600 dark:text-stone-400 mt-2 max-w-2xl">{meta.tagline}</p>
          <p class="mono text-[11px] text-stone-500 mt-1.5">✓ {meta.prereq}</p>
          <div class="mt-3 max-w-md"><ProgressBar value={levelTids.length ? Math.round((levelDone / levelTids.length) * 100) : 0} /></div>
          {#if levelDone === levelTids.length && levelTids.length > 0}
            <a href="/quiz/{level.id}" class="inline-block mt-4 rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity">
              {$locale === 'pt' ? 'Quiz final do nível' : 'Level final quiz'} →
            </a>
          {:else}
            <p class="mono text-[11px] text-stone-500 dark:text-stone-400 mt-4">{$locale === 'pt' ? 'Conclua os tópicos do nível para abrir.' : 'Complete the level topics to open.'}</p>
          {/if}
        </div>

        {#each levelAreas as area}
          {@const areaShown = area.topics.filter((t) => visibleIds.has(t.id))}
          {#if areaShown.length > 0}
            <div class="mt-8">
              <div use:reveal class="reveal flex items-baseline gap-2.5 flex-wrap">
                <span class="mono text-xs text-stone-500 dark:text-stone-400">{area.icon}</span>
                <a href="/area/{area.id}" class="font-bold text-lg hover:underline underline-offset-4">{area.title}</a>
                <span class="mono ml-auto text-xs text-stone-500 tabular-nums">
                  {area.topics.filter((t) => isTopicDone($progress, t.id, counts[t.id] ?? 0)).length}/{area.topics.length}
                </span>
              </div>
              <p class="text-[13px] text-stone-500 mt-1 ml-7">{area.tagline}</p>
              <div class="grid sm:grid-cols-2 gap-4 mt-4">
                {#each areaShown as t, ti}
                  {@const tDone = isTopicDone($progress, t.id, counts[t.id] ?? 0)}
                  {@const best = $progress.quizBest[t.id] ?? 0}
                  {@const seen = viewedCount($progress, t.id, counts[t.id] ?? 0)}
                  {@const resCount = counts[t.id] ?? 0}
                  <a
                    href="/topic/{t.id}"
                    use:reveal={{ delay: (ti % 4) * 70 }}
                    class="reveal group relative block overflow-hidden rounded-2xl border min-h-[248px] transition-colors {tDone ? 'border-stone-900 dark:border-stone-100' : 'border-stone-200 dark:border-stone-800 hover:border-stone-500 dark:hover:border-stone-500'}"
                  >
                    {#if t.cover}
                      <img
                        src={t.cover.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        class="absolute inset-0 h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    {/if}
                    <span class="absolute inset-0 bg-gradient-to-t from-stone-950/90 via-stone-950/45 to-stone-950/10" aria-hidden="true"></span>
                    <span class="relative flex h-full min-h-[248px] flex-col justify-end p-5">
                      <span class="mono mb-2 flex items-center gap-2 text-[11px] tabular-nums">
                        {#if tDone}
                          <span class="rounded bg-stone-50 px-2 py-0.5 font-bold text-stone-950">✓ {$locale === 'pt' ? 'Concluído' : 'Done'}</span>
                        {:else if best > 0}
                          <span class="rounded bg-white/15 px-2 py-0.5 text-white">quiz {best}%</span>
                        {/if}
                        <span class="ml-auto text-stone-300">{seen}/{resCount}</span>
                      </span>
                      <span class="serif block text-xl font-bold leading-snug text-white group-hover:underline underline-offset-4">{t.title}</span>
                      <span class="mt-1.5 block text-[13px] leading-relaxed text-stone-300 line-clamp-2">{t.why}</span>
                      <span class="mono mt-2 block text-[11px] tabular-nums text-stone-400">
                        {t.quiz.length} {$locale === 'pt' ? 'questões' : 'questions'}
                        {#if t.depth} · {t.depth === 1 ? 'F' : t.depth === 2 ? 'N' : t.depth === 3 ? 'D' : 'H'}{/if}
                      </span>
                    </span>
                  </a>
                {/each}
              </div>
            </div>
          {/if}
        {/each}
      </section>
    {/if}
  {/each}

  {#if shownCount === 0}
    <p class="rounded-xl border border-stone-200 dark:border-stone-800 p-6 text-sm text-stone-600 dark:text-stone-400">
      {$locale === 'pt' ? 'Nada por aqui — ajuste a busca ou o filtro.' : 'Nothing here — adjust the search or filter.'}
    </p>
  {/if}
</div>
