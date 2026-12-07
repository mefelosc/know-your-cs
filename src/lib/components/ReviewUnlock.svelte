<!-- TEMPORÁRIO — toggle de revisão do dono. Só existe em desenvolvimento (ver unlock.ts). -->
<script lang="ts">
  import { locale } from '$lib/i18n';
  import { reviewUnlock } from '$lib/unlock';

  const dev = import.meta.env.DEV;
</script>

{#if dev}
  <label
    class="inline-flex items-center gap-2 rounded-xl border border-dashed border-stone-400 dark:border-stone-600 px-3 py-2 text-xs text-stone-600 dark:text-stone-400 cursor-pointer select-none"
    title={$locale === 'pt' ? 'Temporário: destrava campos só para revisão (dev)' : 'Temporary: unlocks fields for review only (dev)'}
  >
    <input type="checkbox" bind:checked={$reviewUnlock} class="accent-stone-900 dark:accent-stone-100 w-4 h-4" />
    <span class="font-semibold">🔓 {$locale === 'pt' ? 'Revisão: destravar campos' : 'Review: unlock fields'}</span>
  </label>
{/if}
