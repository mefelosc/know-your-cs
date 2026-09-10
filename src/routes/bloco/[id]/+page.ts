import { allBlockIds } from '$lib/curriculum';
import type { TopicBundle } from '$lib/types';

export function entries() {
  return allBlockIds().map((id) => ({ id }));
}

/**
 * Carrega o payload do bloco (verbete + quiz + recursos, pt e en) de /dados/t/<id>.json.
 *
 * Rodando na pré-renderização, isto BUSCA o arquivo em tempo de build e o conteúdo entra
 * no HTML gerado (SEO/primeira pintura). No cliente, o SvelteKit refaz o mesmo load na
 * navegação — o arquivo já vem do cache HTTP, e não há fetch manual na página.
 */
export async function load({ params, fetch }: { params: { id: string }; fetch: typeof globalThis.fetch }) {
  try {
    const res = await fetch(`/dados/t/${params.id}.json`);
    if (!res.ok) return { bundle: null as TopicBundle | null };
    return { bundle: (await res.json()) as TopicBundle };
  } catch {
    return { bundle: null as TopicBundle | null };
  }
}
