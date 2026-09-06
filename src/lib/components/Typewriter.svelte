<script lang="ts">
  import { onMount } from 'svelte';

  /** Palavras que se revezam (ex.: ["fluência.", "maestria."]). Estático com reduced-motion. */
  export let words: string[] = [];
  export let typeMs = 92;
  export let deleteMs = 42;
  export let holdMs = 1900;

  let text = words[0] ?? '';

  onMount(() => {
    if (!words.length) return;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let w = 0;
    let i = words[0].length;
    let del = false;
    let timer: ReturnType<typeof setTimeout>;
    const tick = () => {
      const cur = words[w];
      if (!del) {
        i++;
        if (i >= cur.length) {
          i = cur.length;
          text = cur;
          del = true;
          timer = setTimeout(tick, holdMs);
          return;
        }
      } else {
        i--;
        if (i <= 0) {
          i = 0;
          w = (w + 1) % words.length;
          del = false;
          text = '';
          timer = setTimeout(tick, 350);
          return;
        }
      }
      text = words[w].slice(0, i);
      timer = setTimeout(tick, del ? deleteMs : typeMs);
    };
    timer = setTimeout(tick, holdMs);
    return () => clearTimeout(timer);
  });
</script>

<span class="whitespace-nowrap">{text}</span><span
  class="tw-caret"
  aria-hidden="true"
></span>

<style>
  .tw-caret {
    display: inline-block;
    width: 3px;
    height: 0.95em;
    background: currentColor;
    vertical-align: -0.12em;
    margin-left: 3px;
    animation: tw-blink 1.05s steps(1) infinite;
  }
  @keyframes tw-blink {
    50% {
      opacity: 0;
    }
  }
  @media (prefers-reduced-motion: reduce) {
    .tw-caret {
      animation: none;
    }
  }
</style>
