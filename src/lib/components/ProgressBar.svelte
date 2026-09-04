<script lang="ts">
  export let value: number; // 0..100
  export let color = '#22d3ee';
</script>

<div class="h-2 w-full rounded-full bg-white/10 overflow-hidden">
  <div
    class="h-full rounded-full transition-all duration-500"
    style="width: {Math.max(0, Math.min(100, value))}%; background: linear-gradient(90deg, {color}, {color}cc)"
  ></div>
</div>
