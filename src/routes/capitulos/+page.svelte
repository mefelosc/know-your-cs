<script lang="ts">
  import { locale } from '$lib/i18n';

  const dest = '/campos';
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Mudamos para /campos · know-your-cs' : 'We moved to /campos · know-your-cs'}</title>
  <meta http-equiv="refresh" content="0;url=/campos" />
  <link rel="canonical" href="/campos" />
</svelte:head>

<div class="max-w-xl mx-auto px-4 py-16 text-center">
  <p class="text-sm text-stone-500">301 · {$locale === 'pt' ? 'esta página mudou' : 'this page moved'}</p>
  <p class="mt-3">
    <a href="/campos" class="font-semibold underline underline-offset-4">/campos →</a>
  </p>
</div>

<svelte:window on:load={() => location.replace(dest)} />
