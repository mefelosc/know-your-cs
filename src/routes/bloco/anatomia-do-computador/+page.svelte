<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { locale } from '$lib/i18n';
  import { LEGACY_BLOCK_REDIRECTS } from '$lib/aliases';
  import { canonicalUrl } from '$lib/site';

  // Bloco aposentado na v3: `anatomia-do-computador` virou `da-tecla-ao-pixel`.
  // Rota estática prerenderizada (adapter-static não faz 301 de servidor):
  // meta refresh + location.replace + link, igual a /campo/c0.
  const redirect = LEGACY_BLOCK_REDIRECTS['anatomia-do-computador'];
  $: dest = `/bloco/${redirect.to}`;
  $: why = redirect.why[$locale];
  onMount(() => void goto(dest, { replaceState: true }));
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Mudamos de endereço · Know Your CS' : 'We moved · Know Your CS'}</title>
  <meta http-equiv="refresh" content="0;url={dest}" />
  <meta name="robots" content="noindex" />
  <link rel="canonical" href={canonicalUrl(dest)} />
</svelte:head>

<div class="max-w-xl mx-auto px-4 py-16 text-center">
  <p class="text-sm text-stone-500">301 · {$locale === 'pt' ? 'este bloco mudou' : 'this block moved'}</p>
  <p class="mt-3 text-stone-700 dark:text-stone-300">{why}</p>
  <p class="mt-4">
    <a href={dest} class="font-semibold underline underline-offset-4">{dest} →</a>
  </p>
</div>

<svelte:window on:load={() => location.replace(dest)} />
