import { describe, it, expect } from 'vitest';
import { isYoutubeUrl, youtubeIdFromUrl, youtubeThumb, faviconFor } from './media';

describe('media', () => {
  it('isYoutubeUrl reconhece só o host de vídeo do projeto', () => {
    expect(isYoutubeUrl('https://www.youtube.com/watch?v=r2SCpzXqmP8')).toBe(true);
    expect(isYoutubeUrl('https://youtu.be/r2SCpzXqmP8')).toBe(true);
    expect(isYoutubeUrl('https://www.cloudflare.com/learning/network-layer/how-does-the-internet-work/')).toBe(false);
    expect(isYoutubeUrl('https://docs.github.com/pt/get-started/exploring-projects-on-github')).toBe(false);
    expect(isYoutubeUrl('')).toBe(false);
  });

  it('youtubeIdFromUrl extrai o id de watch/youtu.be/embed/shorts', () => {
    expect(youtubeIdFromUrl('https://www.youtube.com/watch?v=r2SCpzXqmP8')).toBe('r2SCpzXqmP8');
    expect(youtubeIdFromUrl('https://youtu.be/r2SCpzXqmP8')).toBe('r2SCpzXqmP8');
    expect(youtubeIdFromUrl('https://www.youtube.com/embed/r2SCpzXqmP8')).toBe('r2SCpzXqmP8');
    expect(youtubeIdFromUrl('https://www.youtube.com/playlist?list=PL123')).toBeNull();
  });

  it('thumb só existe com id; favicon só com URL válida', () => {
    expect(youtubeThumb('https://www.youtube.com/playlist?list=PL123')).toBeNull();
    expect(youtubeThumb('https://youtu.be/r2SCpzXqmP8')).toContain('i.ytimg.com/vi/r2SCpzXqmP8/');
    expect(faviconFor('não é url')).toBeNull();
    expect(faviconFor('https://docs.github.com/x')).toContain('docs.github.com');
  });
});
