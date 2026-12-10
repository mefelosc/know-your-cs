import { describe, it, expect } from 'vitest';
import {
  isYoutubeUrl,
  youtubeIdFromUrl,
  youtubeThumb,
  faviconFor,
  coverFit,
  resourceHost,
  resourceVisualKind,
  resourceInitials,
  splitBookTitle,
  videoChannel,
  videoDuration
} from '$lib/media';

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

  it('isYoutubeUrl separa vídeo de página (o rótulo do card segue o host)', () => {
    expect(isYoutubeUrl('https://www.youtube.com/watch?v=r2SCpzXqmP8')).toBe(true);
    expect(isYoutubeUrl('https://youtu.be/r2SCpzXqmP8')).toBe(true);
    expect(isYoutubeUrl('https://www.cloudflare.com/learning/network-layer/how-does-the-internet-work/')).toBe(false);
    expect(isYoutubeUrl('https://docs.github.com/pt/get-started/exploring-projects-on-github')).toBe(false);
    expect(isYoutubeUrl('https://www.8bitworkshop.com/')).toBe(false);
    expect(isYoutubeUrl('')).toBe(false);
  });
});

describe('coverFit (B3: moldura inteligente)', () => {
  it('fit explícito manda, nos dois sentidos', () => {
    expect(coverFit({ src: 'https://x/foto.jpg', fit: 'contain' })).toBe('contain');
    expect(coverFit({ src: 'https://x/diagram.svg', fit: 'cover' })).toBe('cover');
  });

  it('SVG e thumb .svg.png do Wikimedia são diagrama → contain', () => {
    expect(coverFit({ src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Huffman_tree_2.svg/960px-Huffman_tree_2.svg.png' })).toBe('contain');
    expect(coverFit({ src: 'https://upload.wikimedia.org/wikipedia/commons/x/USASCII_code_chart.svg' })).toBe('contain');
  });

  it('filename de diagrama esquemático (png/jpg) → contain', () => {
    expect(coverFit({ src: 'https://upload.wikimedia.org/commons/Apollo_Guidance_Computer_block_diagram.png' })).toBe('contain');
    expect(coverFit({ src: 'https://upload.wikimedia.org/commons/Entity_Relationship_Diagram_Examples.png' })).toBe('contain');
  });

  it('fotografia e ausência de capa → cover', () => {
    expect(coverFit({ src: 'https://thumb.wikimedia.org/wikipedia/commons/thumb/4/49/Abacus_MET.jpg/1920px-Abacus_MET.jpg' })).toBe('cover');
    expect(coverFit(null)).toBe('cover');
    expect(coverFit(undefined)).toBe('cover');
    expect(coverFit({})).toBe('cover');
  });
});

describe('resource helpers (C1: cards de recurso)', () => {
  it('resourceHost limpa www. e normaliza a Wikipédia', () => {
    expect(resourceHost('https://www.mit.edu/foo')).toBe('mit.edu');
    expect(resourceHost('https://docs.python.org/3/tutorial/')).toBe('docs.python.org');
    expect(resourceHost('https://pt.wikipedia.org/wiki/Cibern%C3%A9tica')).toBe('wikipedia.org');
    expect(resourceHost('https://en.wikipedia.org/wiki/Quantum_gate')).toBe('wikipedia.org');
    expect(resourceHost('notaurl')).toBe('');
    expect(resourceHost(undefined)).toBe('');
    expect(resourceHost(null)).toBe('');
  });

  it('resourceVisualKind detecta o tipo pelo domínio', () => {
    expect(resourceVisualKind('book', 'https://novatec.example/livro', 'Pense em Python')).toBe('book');
    expect(resourceVisualKind('video', 'https://www.youtube.com/watch?v=xajcV4lwY3Q', 'Aula')).toBe('video');
    expect(resourceVisualKind('reading', 'https://docs.python.org/pt-br/3/tutorial/', 'Tutorial')).toBe('docs');
    expect(resourceVisualKind('reading', 'https://developer.mozilla.org/pt-BR/docs/Web/HTML', 'HTML')).toBe('docs');
    expect(resourceVisualKind('reading', 'https://pt.wikipedia.org/wiki/Operador_unit%C3%A1rio', 'Operador')).toBe('encyclopedia');
    expect(resourceVisualKind('reading', 'https://arxiv.org/abs/1706.03762', 'Attention')).toBe('paper');
    expect(resourceVisualKind('reading', 'https://www.8bitworkshop.com/', 'Workshop')).toBe('site');
    expect(resourceVisualKind('reading', 'https://teachyourselfcs.com/#architecture', 'TeachYourselfCS')).toBe('article');
  });

  it('resourceVisualKind: título de documentação vence o fallback genérico', () => {
    expect(resourceVisualKind('reading', 'https://example.com/guia', 'Documentação oficial')).toBe('docs');
  });

  it('resourceInitials: monograma da palavra com peso', () => {
    expect(resourceInitials('OSSU — por que computar')).toBe('OS');
    expect(resourceInitials('Code Complete')).toBe('CO');
    expect(resourceInitials('')).toBe('·');
  });

  it('splitBookTitle separa título e autor montados como "Título · Autor"', () => {
    expect(splitBookTitle('Pense em Python · Allen B. Downey')).toEqual({
      bookTitle: 'Pense em Python',
      author: 'Allen B. Downey'
    });
    expect(splitBookTitle('Sem autor aqui')).toEqual({ bookTitle: 'Sem autor aqui', author: '' });
  });

  it('videoChannel/videoDuration leem o meta do vídeo', () => {
    expect(videoChannel('UNIVESP · Sistemas Computacionais')).toBe('UNIVESP');
    expect(videoChannel('Gabriel Batista Vilaça')).toBe('Gabriel Batista Vilaça');
    expect(videoChannel(undefined)).toBe('');
    expect(videoChannel('')).toBe('');
    expect(videoDuration('Canal · 18:42')).toBe('18:42');
    expect(videoDuration('Curso · 45 min')).toBe('45 min');
    expect(videoDuration('UNIVESP · Sistemas')).toBeNull();
    expect(videoDuration(undefined)).toBeNull();
  });
});
