/** Thumbnails automáticos para vídeos do YouTube (sem midia nova no git). */

/** Extrai o ID de 11 chars de URLs watch/youtu.be/embed/shorts; null se não for vídeo. */
export function youtubeIdFromUrl(url: string): string | null {
  const m =
    url.match(/[?&]v=([A-Za-z0-9_-]{11})/) ??
    url.match(/youtu\.be\/([A-Za-z0-9_-]{11})/) ??
    url.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/);
  return m ? m[1] : null;
}

/** Thumb hqdefault (16:9) do vídeo; null para playlists, canais e links externos. */
export function youtubeThumb(url: string): string | null {
  const id = youtubeIdFromUrl(url);
  return id ? `https://i.ytimg.com/vi/${id}/hqdefault.jpg` : null;
}
