<script lang="ts">
  import { onMount } from 'svelte';
  import { goto } from '$app/navigation';
  import { page } from '$app/stores';
  import { locale } from '$lib/i18n';
  import { canonicalUrl } from '$lib/site';

  // Alias legado da taxonomia antiga (Topico → Bloco). Antes esta rota tinha
  // uma copia inteira da pagina, o que publicava 273 URLs duplicadas sem
  // canonical. Agora e so um stub que aponta para o destino canonico.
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
