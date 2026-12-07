<!-- Destrave do dono: só existe em dev (`npm run dev`) ou com `?dev=1` no site publicado. -->
<script lang="ts">
  import { t } from '$lib/i18n';
  import { devControlsVisible, reviewUnlock } from '$lib/unlock';
</script>

{#if $devControlsVisible}
  <label
    class="inline-flex max-w-full items-center gap-2 rounded-xl border border-dashed border-stone-400 dark:border-stone-600 px-3 py-2 text-xs text-stone-600 dark:text-stone-400 cursor-pointer select-none"
    title={$t('dev_unlock_hint')}
    data-dev-unlock
  >
    <input type="checkbox" bind:checked={$reviewUnlock} class="accent-stone-900 dark:accent-stone-100 w-4 h-4 shrink-0" />
    <span class="font-semibold leading-snug">🔓 {$t('dev_unlock_label')}</span>
  </label>
{/if}
