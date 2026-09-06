<script lang="ts">
  import { locale } from '$lib/i18n';
  import { progress, isTopicDone } from '$lib/progress';
  import { orderedTopicIds, resourceCounts } from '$lib/curriculum';
  import {
    gamification,
    levelForXp,
    last7Dots,
    todayLocal,
    BADGES,
    LEVELS_XP
  } from '$lib/gamification';
  import { review, dueTopics } from '$lib/review';
  import { reveal } from '$lib/reveal';
  import ProgressBar from '$lib/components/ProgressBar.svelte';

  $: ids = orderedTopicIds($locale);
  $: counts = resourceCounts($locale);
  $: doneCount = ids.filter((id) => isTopicDone($progress, id, counts[id] ?? 0)).length;
  $: lvl = levelForXp($gamification.xp);
  $: lvlNeed = [...LEVELS_XP].reverse().find((l) => $gamification.xp >= l.xp)?.xp ?? 0;
  $: lvlPct = lvl.nextAt ? Math.round((($gamification.xp - lvlNeed) / (lvl.nextAt - lvlNeed)) * 100) : 100;
  $: today = todayLocal();
  $: dots = last7Dots($gamification.streak, $gamification.lastActiveDay, today);
  $: dueCount = dueTopics($review, today).length;

  const RULES: { pt: string; en: string; xp: string }[] = [
    { pt: 'Marcar recurso como visto', en: 'Mark a resource as seen', xp: '+5' },
    { pt: 'Quiz 100% de primeira', en: 'First-try 100% quiz', xp: '+50' },
    { pt: 'Refazer um quiz', en: 'Retake a quiz', xp: '+10' },
    { pt: 'Autoavaliação “Sei explicar”', en: '“I can explain” self-check', xp: '+5' },
    { pt: 'Acertar questão de revisão', en: 'Correct review question', xp: '+2' },
    { pt: 'Estudar todo dia (bônus)', en: 'Study every day (bonus)', xp: '+10' },
    { pt: '7 dias seguidos (bônus)', en: '7-day streak (bonus)', xp: '+25' }
  ];
</script>

<section class="bg-stone-950 text-stone-50">
  <div class="max-w-4xl mx-auto px-4 pt-16 pb-12 sm:pt-20 sm:pb-14">
    <p class="mono text-[11px] uppercase tracking-[0.25em] text-stone-300 mb-4">{$locale === 'pt' ? 'Seu progresso' : 'Your progress'}</p>
    <h1 class="serif text-5xl sm:text-6xl font-bold leading-[1.02]">{$locale === 'pt' ? 'Nível' : 'Level'}</h1>
    <p class="mt-4 text-stone-300 text-base sm:text-lg max-w-2xl leading-relaxed">
      {$locale === 'pt'
        ? 'XP por estudar de verdade: sem pressa, sem cadeado. Volte todo dia e a sequência cresce.'
        : 'XP for truly studying: no rush, no locks. Come back daily and the streak grows.'}
    </p>
    <div class="mono mt-6 flex flex-wrap gap-x-8 gap-y-2 text-xs text-stone-300 tabular-nums">
      <span><strong class="text-stone-50 text-base">{doneCount}</strong>/{ids.length} {$locale === 'pt' ? 'tópicos' : 'topics'}</span>
      <span><strong class="text-stone-50 text-base">{$gamification.xp}</strong> XP</span>
      <span><strong class="text-stone-50 text-base">{dueCount}</strong> {$locale === 'pt' ? 'revisões vencidas' : 'due reviews'}</span>
    </div>
  </div>
</section>

<div class="max-w-4xl mx-auto px-4 py-10 grid gap-3">
  <div use:reveal class="reveal grid sm:grid-cols-2 gap-3">
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{$locale === 'pt' ? 'Seu nível' : 'Your level'}</p>
      <p class="font-bold text-xl">Nv {lvl.level} · {$locale === 'pt' ? lvl.pt : lvl.en}</p>
      <p class="mono text-xs text-stone-500 dark:text-stone-400 tabular-nums mt-1">
        {$gamification.xp} XP{#if lvl.nextAt} · {lvl.nextAt - $gamification.xp} {$locale === 'pt' ? 'p/ Nv' : 'to Lv'} {lvl.level + 1}{/if}
      </p>
      <div class="mt-3"><ProgressBar value={lvlPct} /></div>
    </div>
    <div class="rounded-xl border border-stone-200 dark:border-stone-800 p-5">
      <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-1">{$locale === 'pt' ? 'Sequência' : 'Streak'}</p>
      <p class="font-bold text-xl tabular-nums">🔥 {$gamification.streak}</p>
      <div class="flex gap-1.5 mt-3" aria-hidden="true">
        {#each dots as on}
          <span class="w-3 h-3 rounded-full {on ? 'bg-stone-900 dark:bg-stone-100' : 'bg-stone-200 dark:bg-stone-800'}"></span>
        {/each}
      </div>
    </div>
  </div>

  <div use:reveal class="reveal rounded-xl border border-stone-200 dark:border-stone-800 p-5">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{$locale === 'pt' ? 'Conquistas' : 'Achievements'}</p>
    <div class="flex flex-wrap gap-2">
      {#each BADGES as b}
        {@const has = $gamification.badges.includes(b.id)}
        <span
          title={$locale === 'pt' ? b.pt : b.en}
          class="mono text-xs px-2.5 py-1.5 rounded-lg border tabular-nums {has ? 'border-stone-900 dark:border-stone-100 font-bold' : 'border-stone-200 dark:border-stone-800 opacity-40 grayscale'}"
        >{b.emoji} {$locale === 'pt' ? b.pt : b.en}</span>
      {/each}
    </div>
  </div>

  <div use:reveal class="reveal rounded-xl border border-stone-200 dark:border-stone-800 p-5">
    <p class="mono text-[11px] uppercase tracking-[0.2em] text-stone-500 dark:text-stone-400 mb-3">{$locale === 'pt' ? 'Como ganhar XP' : 'How to earn XP'}</p>
    <ul class="grid gap-2">
      {#each RULES as r}
        <li class="flex items-baseline gap-3 text-sm">
          <span class="mono ml-auto order-2 font-bold tabular-nums">{r.xp} XP</span>
          <span class="text-stone-700 dark:text-stone-300">{$locale === 'pt' ? r.pt : r.en}</span>
        </li>
      {/each}
    </ul>
    <div class="mt-4 flex flex-wrap gap-2">
      <a href="/curriculo" class="rounded-lg bg-stone-900 text-white dark:bg-stone-100 dark:text-stone-900 font-semibold text-sm px-5 py-2.5 hover:opacity-90 transition-opacity">
        {$locale === 'pt' ? 'Abrir o currículo →' : 'Open the curriculum →'}
      </a>
      <a href="/" class="rounded-lg border border-stone-300 dark:border-stone-700 font-semibold text-sm px-5 py-2.5 hover:border-stone-500 transition-colors">
        {$locale === 'pt' ? 'Revisar hoje' : 'Review today'}
      </a>
    </div>
  </div>
</div>
