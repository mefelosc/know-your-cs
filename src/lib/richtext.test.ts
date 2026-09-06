import { describe, it, expect } from 'vitest';
import { escapeHtml, renderInline } from '$lib/richtext';

describe('richtext (links wiki nos verbetes)', () => {
  it('escapa HTML', () => {
    expect(escapeHtml('<b>&"')).toBe('&lt;b&gt;&amp;&quot;');
  });

  it('texto puro passa intacto (escapado)', () => {
    expect(renderInline('Alan Turing & Cia')).toBe('Alan Turing &amp; Cia');
  });

  it('linkifica [rótulo](https://...)', () => {
    expect(renderInline('[Ada](https://pt.wikipedia.org/wiki/Ada_Lovelace)')).toBe(
      '<a href="https://pt.wikipedia.org/wiki/Ada_Lovelace" target="_blank" rel="noreferrer" class="underline underline-offset-2">Ada</a>'
    );
  });

  it('múltiplos links no mesmo texto', () => {
    const out = renderInline('[A](https://a.local/x) e [B](https://b.local/y)');
    expect(out).toContain('href="https://a.local/x"');
    expect(out).toContain('href="https://b.local/y"');
    expect(out).toContain(' e ');
  });

  it('não-http não vira link', () => {
    const raw = '[X](javascript:alert(1))';
    expect(renderInline(raw)).toBe('[X](javascript:alert(1))');
  });

  it('colchetes sem URL ficam literais', () => {
    expect(renderInline('tecido [programado] aqui')).toBe('tecido [programado] aqui');
  });

  it('rótulo com HTML é escapado dentro do link', () => {
    expect(renderInline('[<b>](https://a.local)')).toContain('&lt;b&gt;');
  });

  it('URL com parênteses não trunca', () => {
    expect(renderInline('[Enigma](https://pt.wikipedia.org/wiki/Enigma_(máquina))')).toBe(
      '<a href="https://pt.wikipedia.org/wiki/Enigma_(máquina)" target="_blank" rel="noreferrer" class="underline underline-offset-2">Enigma</a>'
    );
  });
});
