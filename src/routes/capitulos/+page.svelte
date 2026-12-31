<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { locale } from '$lib/i18n';
  import { canonicalUrl } from '$lib/site';

  const dest = '/campos';
  onMount(() => void goto(dest, { replaceState: true }));
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Mudamos para /campos · Know Your CS' : 'We moved to /campos · Know Your CS'}</title>
  <meta http-equiv="refresh" content="0;url=/campos" />
  <meta name="robots" content="noindex" />
  <link rel="canonical" href={canonicalUrl('/campos')} />
</svelte:head>

<div class="max-w-xl mx-auto px-4 py-16 text-center">
  <p class="text-sm text-stone-500">301 · {$locale === 'pt' ? 'esta página mudou' : 'this page moved'}</p>
  <p class="mt-3">
    <a href="/campos" class="font-semibold underline underline-offset-4">/campos →</a>
  </p>
</div>

<svelte:window on:load={() => location.replace(dest)} />
