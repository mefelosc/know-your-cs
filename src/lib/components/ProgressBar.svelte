<script lang="ts">
  export let value: number; // 0..100
</script>

<div class="h-1.5 w-full rounded-full bg-stone-200 dark:bg-stone-700 ring-1 ring-inset ring-stone-900/20 dark:ring-white/10 overflow-hidden">
  <div
    class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-all duration-500"
    style="width: {Math.max(0, Math.min(100, value))}%"
  ></div>
</div>
