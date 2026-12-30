<script lang="ts">
  import { page } from '$app/stores';
  import { locale } from '$lib/i18n';

  $: status = $page.status;
  $: is404 = status === 404;
</script>

<svelte:head>
  <title>{is404 ? ($locale === 'pt' ? 'Página não encontrada' : 'Page not found') : ($locale === 'pt' ? 'Algo deu errado' : 'Something went wrong')} · Know Your CS</title>
  <meta name="robots" content="noindex" />
</svelte:head>

<div class="max-w-xl mx-auto px-4 py-16 text-center">
  <p class="mono text-[0.6875rem] uppercase tracking-[0.24em] text-amber-700 dark:text-amber-200">{status}</p>
  <h1 class="serif mt-2 text-3xl sm:text-4xl font-bold leading-tight">
    {is404
      ? ($locale === 'pt' ? 'Esta página não existe.' : 'This page does not exist.')
      : ($locale === 'pt' ? 'Algo deu errado.' : 'Something went wrong.')}
  </h1>
  <p class="mx-auto mt-2 max-w-md text-[0.875rem] leading-relaxed text-stone-600 dark:text-stone-400">
    {is404
      ? ($locale === 'pt'
          ? 'O endereço pode ter mudado ou o link está errado. O caminho continua no mapa da Jornada.'
          : 'The address may have moved or the link is wrong. The path is still on the Journey map.')
      : ($locale === 'pt'
          ? 'Tente recarregar a página. Se continuar, volte ao mapa e siga do seu próximo passo.'
          : 'Try reloading the page. If it persists, go back to the map and continue from your next step.')}
  </p>
  <div class="mt-6 flex flex-wrap justify-center gap-2">
    <a
      href="/"
      class="rounded-xl bg-stone-900 px-5 py-2.5 text-sm font-semibold text-white transition-opacity hover:opacity-90 dark:bg-stone-100 dark:text-stone-900"
    >
      ← {$locale === 'pt' ? 'Voltar ao início' : 'Back home'}
    </a>
    <a
      href="/campos"
      class="rounded-xl border border-stone-300 px-5 py-2.5 text-sm font-semibold transition-colors hover:bg-stone-100/70 dark:border-stone-700 dark:hover:bg-white/5"
    >
      {$locale === 'pt' ? 'Ver a Jornada' : 'See the Journey'} →
    </a>
  </div>
</div>
