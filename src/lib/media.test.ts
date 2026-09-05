import { describe, it, expect } from 'vitest';
import { youtubeIdFromUrl, youtubeThumb, faviconFor } from '$lib/media';

describe('youtube helpers', () => {
  it('extracts ids from watch/youtu.be/embed/shorts', () => {
    expect(youtubeIdFromUrl('https://www.youtube.com/watch?v=xajcV4lwY3Q')).toBe('xajcV4lwY3Q');
    expect(youtubeIdFromUrl('https://www.youtube.com/watch?v=xajcV4lwY3Q&t=42s')).toBe('xajcV4lwY3Q');
    expect(youtubeIdFromUrl('https://youtu.be/r2SCpzXqmP8')).toBe('r2SCpzXqmP8');
    expect(youtubeIdFromUrl('https://www.youtube.com/embed/FZGugFqdr60')).toBe('FZGugFqdr60');
    expect(youtubeIdFromUrl('https://www.youtube.com/shorts/abcDEF123_-')).toBe('abcDEF123_-');
  });

  it('returns null for playlists, channels and plain links', () => {
    expect(youtubeIdFromUrl('https://www.youtube.com/playlist?list=PLHz_AreHm4dn1JHgN9wpbIUhzZmycYQXW')).toBeNull();
    expect(youtubeIdFromUrl('https://www.youtube.com/gabrielpato')).toBeNull();
    expect(youtubeIdFromUrl('https://cs50.harvard.edu/x/')).toBeNull();
    expect(youtubeThumb('https://www.youtube.com/playlist?list=PLHz_AreHm4dn1JHgN9wpbIUhzZmycYQXW')).toBeNull();
  });

  it('builds hqdefault thumbs', () => {
    expect(youtubeThumb('https://www.youtube.com/watch?v=xajcV4lwY3Q')).toBe(
      'https://i.ytimg.com/vi/xajcV4lwY3Q/hqdefault.jpg'
    );
  });

  it('favicons per domain, null on invalid urls', () => {
    expect(faviconFor('https://cs50.harvard.edu/x/')).toBe(
      'https://www.google.com/s2/favicons?domain=cs50.harvard.edu&sz=128'
    );
    expect(faviconFor('notaurl')).toBeNull();
  });
});
