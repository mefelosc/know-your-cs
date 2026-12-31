<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { locale } from '$lib/i18n';
  import { canonicalUrl } from '$lib/site';

  // Alias legado: a árvore já linkava /block/:id antes da rota existir.
  // Destino canônico: /bloco/:id (template Jornada›Campo›Bloco).
  $: id = $page.params.id ?? '';
  $: dest = `/bloco/${id}`;
  onMount(() => {
    if (id) void goto(dest, { replaceState: true });
  });
</script>

<svelte:head>
  <title>{$locale === 'pt' ? 'Mudamos de endereço · Know Your CS' : 'We moved · Know Your CS'}</title>
  <meta http-equiv="refresh" content="0;url={dest}" />
  <meta name="robots" content="noindex" />
  <link rel="canonical" href={canonicalUrl(dest)} />
</svelte:head>

<div class="max-w-xl mx-auto px-4 py-16 text-center">
  <p class="text-sm text-stone-500">301 · {$locale === 'pt' ? 'esta página mudou' : 'this page moved'}</p>
  <p class="mt-3">
    <a href={dest} class="font-semibold underline underline-offset-4">{dest} →</a>
  </p>
</div>

<svelte:window on:load={() => location.replace(dest)} />
