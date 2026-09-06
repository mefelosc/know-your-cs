import { describe, it, expect } from 'vitest';
import { get } from 'svelte/store';
import { lightbox, openLightbox, closeLightbox } from '$lib/lightbox';

describe('lightbox store', () => {
  it('começa fechado, abre e fecha', () => {
    expect(get(lightbox)).toBeNull();
    openLightbox({ src: 'https://x/img.jpg', alt: 'X' });
    expect(get(lightbox)).toMatchObject({ src: 'https://x/img.jpg', alt: 'X' });
    closeLightbox();
    expect(get(lightbox)).toBeNull();
  });

  it('abrir de novo substitui (sem empilhar)', () => {
    openLightbox({ src: 'https://x/a.jpg', alt: 'A' });
    openLightbox({ src: 'https://x/b.jpg', alt: 'B', caption: 'Bee' });
    expect(get(lightbox)).toMatchObject({ src: 'https://x/b.jpg', caption: 'Bee' });
    closeLightbox();
  });
});
