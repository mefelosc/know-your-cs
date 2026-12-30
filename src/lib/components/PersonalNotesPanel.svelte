<script lang="ts">
  import type { Locale } from '$lib/i18n';
  import { studyNotes, setBlockNote } from '$lib/notes';

  export let blockId: string;
  export let locale: Locale = 'pt';

  $: pt = locale === 'pt';
  $: note = $studyNotes[blockId]?.note ?? '';
  $: hasNote = note.trim().length > 0;

  function onInput(e: Event) {
    setBlockNote(blockId, (e.currentTarget as HTMLTextAreaElement).value);
  }
</script>

<details
  open={hasNote}
  class="rounded-2xl border border-stone-200 bg-white/50 dark:border-stone-800 dark:bg-white/[0.02]"
>
  <summary class="flex cursor-pointer list-none items-center gap-2.5 px-4 py-3 text-[0.84375rem] font-semibold text-stone-700 hover:bg-stone-100/60 dark:text-stone-300 dark:hover:bg-white/5 transition-colors">
    <span aria-hidden="true">✎</span>
    <span>{pt ? 'Minhas anotações deste bloco' : 'My notes for this block'}</span>
    {#if hasNote}
      <span class="mono rounded-full bg-amber-500/15 px-2 py-0.5 text-[0.625rem] font-bold uppercase tracking-[0.12em] text-amber-800 dark:text-amber-200">
        {pt ? 'Salvo' : 'Saved'}
      </span>
    {/if}
    <span class="mono ml-auto text-[0.6875rem] text-stone-400 dark:text-stone-500">▸</span>
  </summary>
  <div class="border-t border-stone-200/80 px-4 pb-4 pt-3 dark:border-stone-800">
    <label for="personal-note-{blockId}" class="sr-only">
      {pt ? 'Anotações pessoais' : 'Personal notes'}
    </label>
    <textarea
      id="personal-note-{blockId}"
      value={note}
      on:input={onInput}
      rows="4"
      placeholder={pt
        ? 'Anote dúvidas, analogias, comandos úteis ou conexões com outros blocos. Fica salvo no seu navegador e viaja no backup JSON.'
        : 'Jot down questions, mental models, commands or connections. Saved in your browser and included in JSON backup.'}
      class="w-full resize-y rounded-xl border border-stone-300 bg-white/90 px-3.5 py-2.5 text-[0.84375rem] leading-relaxed text-stone-900 placeholder:text-stone-400 focus:outline-none focus:ring-2 focus:ring-stone-500/50 dark:border-stone-700 dark:bg-stone-950/60 dark:text-stone-100 dark:placeholder:text-stone-500"
    ></textarea>
  </div>
</details>
