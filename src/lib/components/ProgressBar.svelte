<script lang="ts">
  export let value: number; // 0..100
  $: clamped = Math.max(0, Math.min(100, value));
</script>

<div
  class="h-1.5 w-full rounded-full bg-stone-300 dark:bg-stone-700 overflow-hidden"
  role="progressbar"
  aria-valuemin={0}
  aria-valuemax={100}
  aria-valuenow={Math.round(clamped)}
>
  <div
    class="h-full rounded-full bg-stone-900 dark:bg-stone-100 transition-all duration-500"
    style="width: {clamped}%"
  ></div>
</div>
