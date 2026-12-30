<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { locale } from '$lib/i18n';
  import { FIELDS, fieldLabel } from '$lib/fields';
  import { resourceCounts } from '$lib/curriculum';
  import { progress, resetProgress } from '$lib/progress';
  import { BLOCK_KINDS, LAYERS, kindLabel, partLabel, partsInBlocks } from '$lib/layers';
  import {
    DEV_AVAILABLE,
    devUnlocked,
    devBypass,
    tryUnlockDevFromSearch,
    setDevBypass,
    toggleDevBypass,
    devMarkBlock,
    devMarkField
  } from '$lib/devMode';
  import {
    buildDevRows,
    filterDevRows,
    groupDevRowsByField,
    type DevFilterState
  } from '$lib/devExplorer';
  import type { BlockKind } from '$lib/types';

  let mounted = false;
  onMount(() => {
    mounted = true;
    if (DEV_AVAILABLE && typeof window !== 'undefined') {
      const ok = tryUnlockDevFromSearch(window.location.search);
      if (ok && window.location.search.includes('key=')) {
        const cleanUrl = window.location.pathname + window.location.hash;
        window.history.replaceState({}, '', cleanUrl);
      }
    }
  });

  let viewMode: 'fields' | 'table' = 'fields';
  let query = '';
  let partFilter: number | 'all' = 'all';
  let fieldFilter: string | 'all' = 'all';
  let kindFilter: BlockKind | 'all' = 'all';
  let layerFilter: number | 'all' = 'all';
  let statusFilter: DevFilterState['status'] = 'all';
  let expandAll = false;
  let expandedFields: Record<string, boolean> = {};

  $: counts = resourceCounts($locale);
  $: allRows = DEV_AVAILABLE ? buildDevRows($locale, $progress, counts) : [];
  $: filterState = {
    query,
    part: partFilter,
    fieldId: fieldFilter,
    kind: kindFilter,
    layer: layerFilter,
    status: statusFilter
  } satisfies DevFilterState;
  $: filteredRows = DEV_AVAILABLE ? filterDevRows(allRows, filterState) : [];
  $: fieldGroups = DEV_AVAILABLE ? groupDevRowsByField(filteredRows, $progress, counts, $locale) : [];

  $: totalDone = allRows.filter((r) => r.done).length;
  $: totalQuestions = allRows.reduce((acc, r) => acc + r.block.nq, 0);
  $: partsList = partsInBlocks(FIELDS);
  $: hasActiveFilter =
    query.trim().length > 0 ||
    partFilter !== 'all' ||
    fieldFilter !== 'all' ||
    kindFilter !== 'all' ||
    layerFilter !== 'all' ||
    statusFilter !== 'all';

  function resetFilters() {
    query = '';
    partFilter = 'all';
    fieldFilter = 'all';
    kindFilter = 'all';
    layerFilter = 'all';
    statusFilter = 'all';
  }

  function setAllExpanded(open: boolean) {
    expandAll = open;
    expandedFields = Object.fromEntries(FIELDS.map((f) => [f.id, open]));
  }

  function toggleFieldOpen(fieldId: string) {
    const current = expandedFields[fieldId] ?? (expandAll || hasActiveFilter);
    expandedFields = { ...expandedFields, [fieldId]: !current };
  }

  function openWithBypass(href: string, needsBypass: boolean) {
    if (needsBypass) setDevBypass(true);
    goto(href);
  }

  function quickCompleteFirstBlock() {
    devMarkBlock('por-que-computar', counts, true);
  }

  function quickCompleteField0() {
    devMarkField('aprender-a-aprender', counts, true);
  }
</script>

<svelte:head>
  <meta name="robots" content="noindex, nofollow" />
  <title>{DEV_AVAILABLE && $devUnlocked ? 'Dev Atlas · Know Your CS' : '404 · Know Your CS'}</title>
</svelte:head>

{#if !DEV_AVAILABLE || (mounted && !$devUnlocked)}
  <!-- Em produção pública, não expõe existência do painel dev. -->
  <div class="max-w-xl mx-auto px-4 py-24 text-center">
    <p class="mono text-xs uppercase tracking-[0.25em] text-stone-400">404</p>
    <h1 class="serif mt-2 text-4xl font-bold">
      {$locale === 'pt' ? 'Página não encontrada' : 'Page not found'}
    </h1>
    <p class="mt-3 text-sm text-stone-600 dark:text-stone-400">
      {$locale === 'pt' ? 'Esse endereço não existe no atlas.' : 'This address does not exist in the atlas.'}
    </p>
    <a
      href="/"
      class="mt-6 inline-block rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
    >
      {$locale === 'pt' ? 'Voltar ao início' : 'Back home'}
    </a>
  </div>
{:else if $devUnlocked}
  <div class="max-w-7xl mx-auto px-4 sm:px-6 pb-20 pt-6">
    <!-- CABEÇALHO DEV + CONTROLES DE SESSÃO -->
    <header class="rounded-3xl border border-amber-500/35 bg-[#faf6ee] p-5 sm:p-7 dark:border-amber-500/30 dark:bg-stone-900/60">
      <div class="flex flex-wrap items-start justify-between gap-4">
        <div>
          <div class="flex flex-wrap items-center gap-2">
            <span class="mono rounded-full bg-amber-500 px-2.5 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.16em] text-stone-950">
              DEV MODE
            </span>
            <span class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400">
              {import.meta.env.DEV ? 'vite dev (local)' : 'local key preview'} · {$locale === 'pt' ? 'ausente no build público' : 'stripped from production build'}
            </span>
          </div>
          <h1 class="serif mt-2 text-3xl sm:text-4xl leading-tight">
            {$locale === 'pt' ? 'Atlas Explorer · Visão do Desenvolvedor' : 'Atlas Explorer · Developer View'}
          </h1>
          <p class="mono mt-1.5 text-[0.75rem] text-stone-600 dark:text-stone-400 tabular-nums">
            {#if $locale === 'pt'}
              {FIELDS.length} campos · {allRows.length} blocos · {totalQuestions.toLocaleString('pt-BR')} questões · {totalDone}/{allRows.length} concluídos localmente
            {:else}
              {FIELDS.length} fields · {allRows.length} blocks · {totalQuestions.toLocaleString('en-US')} questions · {totalDone}/{allRows.length} completed locally
            {/if}
          </p>
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <button
            type="button"
            on:click={toggleDevBypass}
            aria-pressed={$devBypass}
            class="mono inline-flex items-center gap-2 rounded-xl px-3.5 py-2 text-[0.75rem] font-bold transition-colors {$devBypass
              ? 'bg-amber-500 text-stone-950 hover:bg-amber-400'
              : 'border border-stone-300 bg-white text-stone-800 hover:border-stone-500 dark:border-stone-700 dark:bg-stone-950 dark:text-stone-200'}"
          >
            <span>{$devBypass ? '🔓' : '🔒'}</span>
            <span>
              {#if $devBypass}
                {$locale === 'pt' ? 'Bypass ON (tudo aberto)' : 'Bypass ON (all unlocked)'}
              {:else}
                {$locale === 'pt' ? 'Bypass OFF (visão de aluno)' : 'Bypass OFF (learner view)'}
              {/if}
            </span>
          </button>

          <a
            href="/campos"
            class="mono rounded-xl border border-stone-300 px-3 py-2 text-[0.75rem] font-semibold hover:bg-stone-200/60 dark:border-stone-700 dark:hover:bg-white/5"
          >/campos</a>
          <a
            href="/progresso"
            class="mono rounded-xl border border-stone-300 px-3 py-2 text-[0.75rem] font-semibold hover:bg-stone-200/60 dark:border-stone-700 dark:hover:bg-white/5"
          >/progresso</a>
        </div>
      </div>

      <!-- AÇÕES RÁPIDAS DE SIMULAÇÃO -->
      <div class="mt-4 flex flex-wrap items-center gap-2 border-t border-stone-200/80 pt-3.5 dark:border-stone-800">
        <span class="mono text-[0.65625rem] uppercase tracking-[0.18em] text-stone-500 dark:text-stone-400 mr-1">
          {$locale === 'pt' ? 'Simular progresso:' : 'Simulate progress:'}
        </span>
        <button
          type="button"
          on:click={quickCompleteFirstBlock}
          class="mono rounded-lg border border-stone-300 bg-white/80 px-2.5 py-1 text-[0.71875rem] font-medium hover:border-stone-500 dark:border-stone-700 dark:bg-stone-950"
        >{$locale === 'pt' ? '+1 bloco (abre /progresso)' : '+1 block (opens /progresso)'}</button>
        <button
          type="button"
          on:click={quickCompleteField0}
          class="mono rounded-lg border border-stone-300 bg-white/80 px-2.5 py-1 text-[0.71875rem] font-medium hover:border-stone-500 dark:border-stone-700 dark:bg-stone-950"
        >{$locale === 'pt' ? 'Completar Campo 0' : 'Complete Field 0'}</button>
        <button
          type="button"
          on:click={() => resetProgress()}
          class="mono rounded-lg border border-red-300/80 bg-white/80 px-2.5 py-1 text-[0.71875rem] font-medium text-red-700 hover:bg-red-50 dark:border-red-900/60 dark:bg-stone-950 dark:text-red-300 dark:hover:bg-red-950/40"
        >{$locale === 'pt' ? 'Zerar localStorage' : 'Clear localStorage'}</button>
      </div>
    </header>

    <!-- FILTROS E CONTROLES DE VISUALIZAÇÃO -->
    <section class="mt-6 rounded-2xl border border-stone-200 bg-white/75 p-4 dark:border-stone-800 dark:bg-stone-900/40" aria-label={$locale === 'pt' ? 'Filtros do Atlas Dev' : 'Atlas Dev filters'}>
      <div class="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-6">
        <input
          type="search"
          bind:value={query}
          placeholder={$locale === 'pt' ? 'Buscar slug, título, campo ou req...' : 'Search slug, title, field or req...'}
          class="lg:col-span-2 rounded-xl border border-stone-300 bg-white px-3.5 py-2 text-[0.8125rem] placeholder:text-stone-400 dark:border-stone-700 dark:bg-stone-950"
        />

        <select
          bind:value={partFilter}
          aria-label={$locale === 'pt' ? 'Filtrar por Parte' : 'Filter by Part'}
          class="rounded-xl border border-stone-300 bg-white px-3 py-2 text-[0.78125rem] dark:border-stone-700 dark:bg-stone-950"
        >
          <option value="all">{$locale === 'pt' ? 'Todas as Partes (0–6)' : 'All Parts (0–6)'}</option>
          {#each partsList as p (p)}
            <option value={p}>{partLabel(p, $locale)}</option>
          {/each}
        </select>

        <select
          bind:value={fieldFilter}
          aria-label={$locale === 'pt' ? 'Filtrar por Campo' : 'Filter by Field'}
          class="rounded-xl border border-stone-300 bg-white px-3 py-2 text-[0.78125rem] dark:border-stone-700 dark:bg-stone-950"
        >
          <option value="all">{$locale === 'pt' ? `Todos os Campos (${FIELDS.length})` : `All Fields (${FIELDS.length})`}</option>
          {#each FIELDS as f (f.id)}
            {@const lbl = fieldLabel(f, $locale)}
            <option value={f.id}>{lbl.num} · {lbl.title} ({f.id})</option>
          {/each}
        </select>

        <select
          bind:value={kindFilter}
          aria-label={$locale === 'pt' ? 'Filtrar por Tipo' : 'Filter by Kind'}
          class="rounded-xl border border-stone-300 bg-white px-3 py-2 text-[0.78125rem] dark:border-stone-700 dark:bg-stone-950"
        >
          <option value="all">{$locale === 'pt' ? 'Todos os Tipos' : 'All Kinds'}</option>
          {#each BLOCK_KINDS as k (k)}
            <option value={k}>{kindLabel(k, $locale)} ({k})</option>
          {/each}
        </select>

        <select
          bind:value={layerFilter}
          aria-label={$locale === 'pt' ? 'Filtrar por Camada' : 'Filter by Layer'}
          class="rounded-xl border border-stone-300 bg-white px-3 py-2 text-[0.78125rem] dark:border-stone-700 dark:bg-stone-950"
        >
          <option value="all">{$locale === 'pt' ? 'Camadas (L0–L7)' : 'Layers (L0–L7)'}</option>
          {#each LAYERS as l (l.layer)}
            <option value={l.layer}>L{l.layer} · {l[$locale].name}</option>
          {/each}
        </select>
      </div>

      <div class="mt-3 flex flex-wrap items-center justify-between gap-2.5">
        <div class="flex flex-wrap items-center gap-1.5">
          {#each [
            ['all', $locale === 'pt' ? 'Todos' : 'All'],
            ['done', $locale === 'pt' ? 'Concluídos' : 'Done'],
            ['pending', $locale === 'pt' ? 'Pendentes' : 'Pending'],
            ['math', 'Math JIT'],
            ['blackbox', $locale === 'pt' ? 'Caixas-pretas' : 'Black boxes']
          ] as [val, label] (val)}
            <button
              type="button"
              on:click={() => (statusFilter = val as DevFilterState['status'])}
              class="mono rounded-full px-2.5 py-1 text-[0.6875rem] font-semibold transition-colors {statusFilter === val
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
                : 'border border-stone-200 text-stone-600 hover:border-stone-400 dark:border-stone-700 dark:text-stone-400'}"
            >{label}</button>
          {/each}
          {#if hasActiveFilter}
            <button
              type="button"
              on:click={resetFilters}
              class="mono ml-1 text-[0.6875rem] underline underline-offset-4 text-amber-800 dark:text-amber-200"
            >{$locale === 'pt' ? 'Limpar filtros' : 'Clear filters'}</button>
          {/if}
        </div>

        <div class="flex flex-wrap items-center gap-2">
          <span class="mono text-[0.71875rem] tabular-nums text-stone-500 dark:text-stone-400">
            {$locale === 'pt'
              ? `${filteredRows.length}/${allRows.length} blocos · ${fieldGroups.length} campos`
              : `${filteredRows.length}/${allRows.length} blocks · ${fieldGroups.length} fields`}
          </span>

          {#if viewMode === 'fields'}
            <button
              type="button"
              on:click={() => setAllExpanded(true)}
              class="mono rounded-lg border border-stone-200 px-2 py-1 text-[0.6875rem] hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-white/5"
            >{$locale === 'pt' ? 'Expandir' : 'Expand'}</button>
            <button
              type="button"
              on:click={() => setAllExpanded(false)}
              class="mono rounded-lg border border-stone-200 px-2 py-1 text-[0.6875rem] hover:bg-stone-100 dark:border-stone-700 dark:hover:bg-white/5"
            >{$locale === 'pt' ? 'Recolher' : 'Collapse'}</button>
          {/if}

          <div class="inline-flex rounded-lg border border-stone-300 p-0.5 text-[0.71875rem] font-semibold dark:border-stone-700" role="group" aria-label={$locale === 'pt' ? 'Modo de visualização' : 'View mode'}>
            <button
              type="button"
              on:click={() => (viewMode = 'fields')}
              aria-pressed={viewMode === 'fields'}
              class="rounded-md px-2.5 py-1 transition-colors {viewMode === 'fields'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'}"
            >{$locale === 'pt' ? 'Por Campo' : 'By Field'}</button>
            <button
              type="button"
              on:click={() => (viewMode = 'table')}
              aria-pressed={viewMode === 'table'}
              class="rounded-md px-2.5 py-1 transition-colors {viewMode === 'table'
                ? 'bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-950'
                : 'text-stone-600 dark:text-stone-400'}"
            >{$locale === 'pt' ? `Tabela (${allRows.length})` : `Table (${allRows.length})`}</button>
          </div>
        </div>
      </div>
    </section>

    <!-- RESULTADOS -->
    {#if filteredRows.length === 0}
      <p class="mt-10 text-center text-sm text-stone-500 dark:text-stone-400">
        {$locale === 'pt'
          ? 'Nenhum bloco encontrado para os filtros ativos.'
          : 'No blocks match the active filters.'}
      </p>
    {:else if viewMode === 'fields'}
      <div class="mt-6 space-y-4">
        {#each fieldGroups as group (group.field.id)}
          {@const isOpen = expandedFields[group.field.id] ?? (expandAll || hasActiveFilter)}
          {@const allDoneInField = group.doneCount === group.totalCount && group.totalCount > 0}
          <section class="overflow-hidden rounded-2xl border border-stone-200 bg-[#faf6ee]/80 dark:border-stone-800 dark:bg-stone-900/40">
            <div class="flex flex-wrap items-center gap-3 px-4 py-3 border-b border-stone-200/70 dark:border-stone-800/80">
              <button
                type="button"
                on:click={() => toggleFieldOpen(group.field.id)}
                class="flex min-w-0 flex-1 items-center gap-3 text-left"
                aria-expanded={isOpen}
              >
                <span class="mono w-4 text-[0.6875rem] text-stone-400 transition-transform {isOpen ? 'rotate-90' : ''}" aria-hidden="true">▸</span>
                <img
                  src={group.field.cover.src}
                  alt=""
                  loading="lazy"
                  class="hidden sm:block h-9 w-14 shrink-0 rounded-lg object-cover bg-stone-800"
                />
                <span class="min-w-0 flex-1">
                  <span class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                    <span class="mono text-[0.6875rem] font-bold text-amber-800 dark:text-amber-200 tabular-nums">
                      P{group.field.part} · C{group.fieldNum}
                    </span>
                    <span class="serif text-[1.3125rem] leading-tight text-stone-950 dark:text-stone-50">
                      {group.fieldTitle}
                    </span>
                    <code class="mono rounded bg-stone-200/80 px-1.5 py-0.5 text-[0.65625rem] text-stone-700 dark:bg-stone-800 dark:text-stone-300">
                      {group.field.id}
                    </code>
                  </span>
                  <span class="mono mt-0.5 flex flex-wrap items-center gap-x-2 text-[0.65625rem] text-stone-500 dark:text-stone-400">
                    <span>{group.rows.length}/{group.totalCount} {$locale === 'pt' ? 'blocos' : 'blocks'}</span>
                    <span>·</span>
                    <span>{$locale === 'pt' ? 'concluídos' : 'done'} {group.doneCount}/{group.totalCount}</span>
                    {#if (group.field.unlockAfter?.length ?? 0) > 0}
                      <span>· unlockAfter: [{group.field.unlockAfter?.join(', ')}]</span>
                    {:else}
                      <span>· {$locale === 'pt' ? 'raiz' : 'root'}</span>
                    {/if}
                    {#if group.onDemand}
                      <span class="text-amber-700 dark:text-amber-200">· {$locale === 'pt' ? 'sob demanda' : 'on demand'}</span>
                    {/if}
                  </span>
                </span>
              </button>

              <div class="flex items-center gap-1.5 shrink-0">
                <button
                  type="button"
                  on:click={() => devMarkField(group.field.id, counts, !allDoneInField)}
                  class="mono rounded-lg border px-2.5 py-1 text-[0.6875rem] font-semibold transition-colors {allDoneInField
                    ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                    : 'border-stone-300 hover:border-stone-500 dark:border-stone-700'}"
                  title={allDoneInField
                    ? ($locale === 'pt' ? 'Desmarcar campo inteiro' : 'Unmark entire field')
                    : ($locale === 'pt' ? 'Marcar campo inteiro como concluído' : 'Mark entire field done')}
                >{allDoneInField ? ($locale === 'pt' ? '✓ Campo' : '✓ Field') : ($locale === 'pt' ? '○ Campo' : '○ Field')}</button>

                <button
                  type="button"
                  on:click={() => openWithBypass(`/campo/${group.field.id}`, !group.openNormally)}
                  class="mono rounded-lg border border-stone-300 px-2.5 py-1 text-[0.6875rem] font-semibold hover:bg-stone-200/70 dark:border-stone-700 dark:hover:bg-white/5"
                >{$locale === 'pt' ? 'Abrir campo →' : 'Open field →'}</button>
              </div>
            </div>

            {#if isOpen}
              <ol class="divide-y divide-stone-200/60 dark:divide-stone-800/70">
                {#each group.rows as row (row.block.id)}
                  <li class="flex flex-wrap items-center gap-x-3 gap-y-2 px-4 py-2.5 hover:bg-white/70 dark:hover:bg-white/[0.03] transition-colors">
                    <button
                      type="button"
                      on:click={() => devMarkBlock(row.block.id, counts, !row.done)}
                      title={row.done
                        ? ($locale === 'pt' ? 'Desmarcar bloco' : 'Unmark block')
                        : ($locale === 'pt' ? 'Marcar bloco concluído' : 'Mark block done')}
                      class="mono grid h-6 w-6 shrink-0 place-items-center rounded-md border text-[0.6875rem] font-bold transition-colors {row.done
                        ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                        : 'border-stone-300 text-stone-400 hover:border-stone-500 dark:border-stone-700'}"
                    >{row.done ? '✓' : String(row.blockIndexInField + 1).padStart(2, '0')}</button>

                    <div class="min-w-0 flex-1">
                      <div class="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
                        <button
                          type="button"
                          on:click={() => openWithBypass(`/bloco/${row.block.id}`, !row.openNormally)}
                          class="text-left text-[0.875rem] font-semibold text-stone-900 hover:text-amber-800 hover:underline underline-offset-4 dark:text-stone-100 dark:hover:text-amber-200"
                        >{row.block.title}</button>
                        <code class="mono text-[0.6875rem] text-stone-500 dark:text-stone-400">{row.block.id}</code>
                      </div>

                      <div class="mono mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[0.65625rem] text-stone-500 dark:text-stone-400">
                        {#if row.block.layer !== undefined}
                          <span>L{row.block.layer}</span>
                        {/if}
                        {#if row.block.kind}
                          <span>· {row.block.kind}</span>
                        {/if}
                        {#if row.block.era}
                          <span>· {row.block.era}</span>
                        {/if}
                        <span>· v:{row.block.nv} r:{row.block.nr} b:{row.block.nb} q:{row.block.nq}</span>
                        {#if row.hasMathJit}
                          <span class="text-amber-700 dark:text-amber-200">· math[{row.block.mathJustInTime?.join(',')}]</span>
                        {/if}
                        {#if row.hasBlackBoxes}
                          <span class="text-amber-700 dark:text-amber-200">· bb</span>
                        {/if}
                        {#if !row.openNormally && !row.done}
                          <span>· 🔒 {$locale === 'pt' ? 'aluno' : 'learner'}</span>
                        {/if}
                      </div>
                    </div>

                    <div class="flex items-center gap-1.5 shrink-0">
                      <button
                        type="button"
                        on:click={() => openWithBypass(`/bloco/${row.block.id}`, !row.openNormally)}
                        class="mono rounded-lg border border-stone-300 px-2.5 py-1 text-[0.6875rem] font-semibold hover:bg-stone-200/70 dark:border-stone-700 dark:hover:bg-white/5"
                      >{$locale === 'pt' ? 'Verbete' : 'Lesson'}</button>
                      <button
                        type="button"
                        on:click={() => openWithBypass(`/bloco/${row.block.id}?tab=quiz`, true)}
                        class="mono rounded-lg border border-amber-500/50 bg-amber-500/10 px-2.5 py-1 text-[0.6875rem] font-semibold text-amber-900 hover:bg-amber-500/20 dark:text-amber-200"
                      >Quiz</button>
                    </div>
                  </li>
                {/each}
              </ol>
            {/if}
          </section>
        {/each}
      </div>
    {:else}
      <!-- TABELA PLANA DOS BLOCOS -->
      <div class="mt-6 overflow-x-auto rounded-2xl border border-stone-200 bg-white/80 dark:border-stone-800 dark:bg-stone-900/40">
        <table class="w-full border-collapse text-left text-[0.78125rem]">
          <thead class="mono border-b border-stone-200 bg-stone-100/70 text-[0.65625rem] uppercase tracking-[0.14em] text-stone-500 dark:border-stone-800 dark:bg-stone-900 dark:text-stone-400">
            <tr>
              <th class="px-3 py-2.5">#</th>
              <th class="px-3 py-2.5">{$locale === 'pt' ? 'Campo' : 'Field'}</th>
              <th class="px-3 py-2.5">{$locale === 'pt' ? 'Bloco / Slug' : 'Block / Slug'}</th>
              <th class="px-3 py-2.5">{$locale === 'pt' ? 'L / Tipo' : 'L / Kind'}</th>
              <th class="px-3 py-2.5">{$locale === 'pt' ? 'Mídia / Q' : 'Media / Q'}</th>
              <th class="px-3 py-2.5">Requires</th>
              <th class="px-3 py-2.5 text-right">{$locale === 'pt' ? 'Ações' : 'Actions'}</th>
            </tr>
          </thead>
          <tbody class="divide-y divide-stone-200/70 dark:divide-stone-800/70">
            {#each filteredRows as row (row.block.id)}
              <tr class="hover:bg-stone-100/60 dark:hover:bg-white/[0.03]">
                <td class="mono px-3 py-2 tabular-nums text-stone-400">{row.globalIndex + 1}</td>
                <td class="px-3 py-2 whitespace-nowrap">
                  <span class="mono text-[0.6875rem] text-amber-800 dark:text-amber-200">C{row.fieldNum}</span>
                  <span class="ml-1 text-stone-700 dark:text-stone-300">{row.fieldTitle}</span>
                </td>
                <td class="px-3 py-2">
                  <button
                    type="button"
                    on:click={() => openWithBypass(`/bloco/${row.block.id}`, !row.openNormally)}
                    class="block text-left font-semibold hover:underline underline-offset-4"
                  >{row.block.title}</button>
                  <code class="mono text-[0.65625rem] text-stone-500 dark:text-stone-400">{row.block.id}</code>
                </td>
                <td class="mono px-3 py-2 whitespace-nowrap text-[0.6875rem] text-stone-600 dark:text-stone-400">
                  L{row.block.layer ?? '?'} · {row.block.kind ?? '-'}
                </td>
                <td class="mono px-3 py-2 whitespace-nowrap text-[0.6875rem] tabular-nums text-stone-600 dark:text-stone-400">
                  {row.block.nv}v {row.block.nr}r {row.block.nb}b · {row.block.nq}q
                </td>
                <td class="mono px-3 py-2 text-[0.65625rem] text-stone-500 dark:text-stone-400 max-w-[220px] truncate" title={(row.block.requires ?? []).join(', ')}>
                  {(row.block.requires ?? []).join(', ') || '—'}
                </td>
                <td class="px-3 py-2 whitespace-nowrap text-right">
                  <div class="inline-flex items-center gap-1">
                    <button
                      type="button"
                      on:click={() => devMarkBlock(row.block.id, counts, !row.done)}
                      class="mono rounded border px-2 py-0.5 text-[0.65625rem] {row.done
                        ? 'border-stone-900 bg-stone-900 text-white dark:border-stone-100 dark:bg-stone-100 dark:text-stone-950'
                        : 'border-stone-300 dark:border-stone-700'}"
                    >{row.done ? '✓' : '○'}</button>
                    <button
                      type="button"
                      on:click={() => openWithBypass(`/bloco/${row.block.id}`, !row.openNormally)}
                      class="mono rounded border border-stone-300 px-2 py-0.5 text-[0.65625rem] hover:bg-stone-200/70 dark:border-stone-700"
                    >{$locale === 'pt' ? 'Ver' : 'Open'}</button>
                    <button
                      type="button"
                      on:click={() => openWithBypass(`/bloco/${row.block.id}?tab=quiz`, true)}
                      class="mono rounded border border-amber-500/50 bg-amber-500/10 px-2 py-0.5 text-[0.65625rem] text-amber-900 dark:text-amber-200"
                    >Quiz</button>
                  </div>
                </td>
              </tr>
            {/each}
          </tbody>
        </table>
      </div>
    {/if}
  </div>
{/if}
