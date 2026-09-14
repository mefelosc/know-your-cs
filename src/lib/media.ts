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
