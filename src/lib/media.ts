/** Thumbnails automáticos para vídeos do YouTube (sem midia nova no git). */

/** Extrai o ID de 11 chars de URLs watch/youtu.be/embed/shorts; null se não for vídeo. */
export function youtubeIdFromUrl(url: string): string | null {
  const m =
    url.match(/[?&]v=([A-Za-z0-9_-]{11})/) ??
    url.match(/youtu\.be\/([A-Za-z0-9_-]{11})/) ??
    url.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

/** É vídeo do YouTube? O projeto só embute YouTube (ID provado por oEmbed);
 *  qualquer outro link que esteja na lista de vídeos é página e vira "website"
 *  na hora de exibir — o rótulo segue o host, não a lista em que o item mora. */
export function isYoutubeUrl(url: string): boolean {
  return /(?:youtube\.com|youtu\.be)\//.test(url ?? '');
}

/** Thumb hqdefault (16:9) do vídeo; null para playlists, canais e links externos. */
export function youtubeThumb(url: string): string | null {
  const id = youtubeIdFromUrl(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}

/**
 * Moldura inteligente de capa (B3): diagrama/ilustração técnica nunca pode
 * ter as bordas cortadas por `object-cover` — vai inteiro (`contain`) sobre
 * fundo editorial. `fit` explícito manda; sem ele, a heurística lê a URL:
 * SVG (inclusive thumb `.svg.png` do Wikimedia), filename com
 * diagram/schematic/chart/map/flowchart/tree/graph/huffman/venn, ou
 * `block_diagram` contam como diagrama. Foto de verdade = `cover`.
 */
export function coverFit(cover: { src?: string; fit?: 'cover' | 'contain' } | null | undefined): 'cover' | 'contain' {
  if (!cover?.src) return 'cover';
  if (cover.fit === 'contain' || cover.fit === 'cover') return cover.fit;
  const src = decodeURIComponent(cover.src).toLowerCase();
  if (/\.svg(?:\.png)?(?:[?#]|$)/.test(src)) return 'contain';
  if (/(diagram|schematic|flowchart|huffman|venn|karnaugh|circuit[_-]?diagram|block[_-]diagram)/.test(src)) return 'contain';
  return 'cover';
}

/** Domínio legível para o selo do card: sem `www.`, e Wikipédia vira `wikipedia.org`. */
export function resourceHost(url: string | undefined | null): string {
  if (!url) return '';
  try {
    let host = new URL(url).hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'wikipedia.org' || host.endsWith('.wikipedia.org')) host = 'wikipedia.org';
    return host;
  } catch {
    return '';
  }
}

export type ResourceVisualKind = 'video' | 'docs' | 'encyclopedia' | 'paper' | 'article' | 'site' | 'book';

/**
 * Tipo visual do recurso de leitura, detectado pelo domínio (e, no fallback,
 * pelo título): `docs.`/MDN/readthedocs → documentação; wikipedia →
 * enciclopédia; arxiv/ACM/IEEE/Nature e afins → paper; o resto é artigo,
 * salvo hosts claramente interativos (`.io`/playgrounds/workshop) que viram
 * site. Vídeo e livro seguem o `kind` do card — o host não rebaixa vídeo.
 */
export function resourceVisualKind(
  kind: 'video' | 'reading' | 'book',
  url: string | undefined | null,
  title: string = ''
): ResourceVisualKind {
  if (kind === 'book') return 'book';
  if (kind === 'video') return 'video';
  const host = resourceHost(url);
  if (host === 'wikipedia.org' || host === 'wikidata.org') return 'encyclopedia';
  if (/(^|\.)(arxiv\.org|dl\.acm\.org|ieeexplore\.ieee\.org|nature\.com|science\.org|pubmed\.ncbi\.nlm\.nih\.gov|biorxiv\.org|openreview\.net|proceedings\.neurips\.cc|stackrel\.org|sci-hub\.)/.test(host)) return 'paper';
  if (/^docs\./.test(host) || /(^|\.)(readthedocs\.(org|io)|developer\.mozilla\.org|devdocs\.io|man7\.org|cppreference\.com|python\.org|gnu\.org)$/.test(host)) return 'docs';
  if (/\b(documenta[çc][ãa]o|documenta[çc][ãa]o oficial|manual|official docs?|tutorial oficial)\b/i.test(title)) return 'docs';
  if (/(\.io$|workshop|playground|simulator|editor\.)/.test(host)) return 'site';
  return 'article';
}

/** Monograma refinado do card sem imagem: 2 letras da palavra com peso do título. */
export function resourceInitials(title: string): string {
  const palavra = (title ?? '')
    .split(/[\s—–:|]+/)
    .filter((w) => w.length > 2 && !/^(the|por|que|para|com|dos|das)$/i.test(w))[0];
  return (palavra?.slice(0, 2) ?? '·').toUpperCase();
}

/**
 * Livros chegam ao `ResourceCards` como `Título · Autor` (montagem em
 * `/bloco/[id]`); a capa tipográfica separa de novo para desenhar
 * título serifado + autor sem duplicar o texto no corpo do card.
 */
export function splitBookTitle(title: string): { bookTitle: string; author: string } {
  const [first, ...rest] = (title ?? '').split(' · ');
  return { bookTitle: (first ?? title ?? '').trim(), author: rest.join(' · ').trim() };
}

/** Canal do vídeo a partir do `meta` (`Canal · assunto`); sem meta, vazio. */
export function videoChannel(meta: string | undefined | null): string {
  const first = (meta ?? '').split(' · ')[0]?.trim() ?? '';
  return first;
}

/** Duração explícita no `meta` (`18:42`, `42 min`); null quando não declarada. */
export function videoDuration(meta: string | undefined | null): string | null {
  const m = (meta ?? '').match(/\b\d{1,2}:\d{2}(?::\d{2})?\b|\b\d+\s*min\b/i);
  return m ? m[0].replace(/\s+/g, ' ').trim() : null;
}

/** Favicon do domínio (para links sem thumb); null se a URL for inválida. */
export function faviconFor(url: string): string | null {
  try {
    const host = new URL(url).hostname;
    if (!host || host === 'localhost') return null;
    return `https://www.google.com/s2/favicons?domain=${host}&sz=128`;
  } catch {
    return null;
  }
}
