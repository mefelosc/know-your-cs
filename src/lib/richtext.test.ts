import { describe, it, expect } from 'vitest';
import { escapeHtml, renderInline } from '$lib/richtext';

describe('richtext (links wiki, crase e enfase nos verbetes)', () => {
  it('escapa HTML incluindo aspas simples', () => {
    expect(escapeHtml(`<b>&"'`)).toBe('&lt;b&gt;&amp;&quot;&#39;');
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

  // --- crase: a convenção do atlas inteiro (4.700+ trechos) que nao renderizava ---

  it('crase vira <code> e some do texto', () => {
    const out = renderInline('roda `print("Olá!")` e imprime');
    expect(out).toContain('<code');
    expect(out).toContain('print(&quot;Olá!&quot;)');
    expect(out).not.toContain('`');
    expect(out).toContain(' e imprime');
  });

  it('crase com HTML dentro é escapado', () => {
    expect(renderInline('`<script>alert(1)</script>`')).toContain('&lt;script&gt;');
  });

  it('crase ímpar fica literal (não inventa tag)', () => {
    expect(renderInline('abre `crase e fecha')).toBe('abre `crase e fecha');
  });

  it('código com ** dentro NÃO vira negrito', () => {
    // `d_k ** 0.5` é potencia em Python: os asteriscos fazem parte do código.
    const out = renderInline('tire o `d_k ** 0.5` e rode');
    expect(out).toContain('<code');
    expect(out).toContain('d_k ** 0.5');
    expect(out).not.toContain('<strong');
  });

  it('** vira negrito fora da crase', () => {
    const out = renderInline('a **semântica** importa');
    expect(out).toContain('<strong');
    expect(out).toContain('semântica');
    expect(out).not.toContain('**');
  });

  it('ênfase com HTML dentro é escapada', () => {
    expect(renderInline('**<b>**')).toContain('&lt;b&gt;');
  });

  it('crase e negrito convivem na mesma frase', () => {
    const out = renderInline('**Primeiro**: rode `npm test` e leia o **erro**.');
    expect(out).toContain('<strong');
    expect(out).toContain('<code');
    expect(out).toContain('npm test');
    expect(out).not.toContain('**');
    expect(out).not.toContain('`');
  });

  it('link com crase e negrito no rótulo', () => {
    const out = renderInline('[**Ada**](https://a.local) e `code`');
    // o rótulo do link é escapado inteiro: o ** dentro dele é só texto
    expect(out).toContain('href="https://a.local"');
    expect(out).toContain('<code');
  });

  it('markdown de código (```) não vira tag', () => {
    // blocos code do atlas vão no campo `code`, não no texto; crase dupla fica literal
    expect(renderInline('```py')).not.toContain('<code');
  });

  it('escapeHtml continua sendo a base (ordem correta)', () => {
    // se alguém inverter a ordem, o <script> escapa DENTRO do code
    const out = renderInline('`<img src=x onerror=alert(1)>`');
    expect(out).not.toContain('<img');
    expect(out).toContain('&lt;img');
  });

  // --- KaTeX: matemática leve nos verbetes (display, inline e anti-moeda) ---

  it('inline math $…$ vira KaTeX', () => {
    const out = renderInline('a soma $x^2 + y^2$ aparece');
    expect(out).toContain('class="katex"');
    expect(out).not.toContain('$x^2');
    expect(out).toContain(' aparece');
  });

  it('display math $$…$$ vira KaTeX em bloco', () => {
    const out = renderInline('antes $$\\sum_{i=1}^{n} i$$ depois');
    expect(out).toContain('katex-display');
    expect(out).not.toContain('$$');
    expect(out).toContain('antes ');
    expect(out).toContain(' depois');
  });

  it('crase protege $HOME, $1 e $(cmd) da matemática', () => {
    const out = renderInline('rode `$HOME` e `$1` com `$(cmd)`');
    expect(out).not.toContain('class="katex"');
    expect(out).toContain('$HOME');
    expect(out).toContain('$1');
    expect(out).toContain('$(cmd)');
  });

  it('moeda não vira fórmula: R$, US$ e $50 e $60', () => {
    for (const raw of ['custa R$ 10 no total', 'US$ 20 por ação', '$50 e $60 separados', 'R$10 e R$20']) {
      const out = renderInline(raw);
      expect(out, raw).not.toContain('class="katex"');
      expect(out, raw).toContain('$');
    }
  });

  it('$ solto (PATH, variável) não abre fórmula', () => {
    const out = renderInline('o $PATH tem $HOME dentro');
    expect(out).not.toContain('class="katex"');
    expect(out).toContain('$PATH');
    expect(out).toContain('$HOME');
  });

  it('links, negrito e matemática convivem', () => {
    const out = renderInline('**veja** [Ada](https://a.local) sobre $e^{i\\pi}+1=0$');
    expect(out).toContain('<strong');
    expect(out).toContain('href="https://a.local"');
    expect(out).toContain('class="katex"');
    expect(out).not.toContain('$e^');
  });

  it('XSS segue bloqueado com matemática no meio', () => {
    const out = renderInline('<img src=x onerror=alert(1)> $<script>alert(1)</script>$');
    expect(out).not.toContain('<img');
    expect(out).not.toContain('<script>');
    expect(out).toContain('&lt;img');
  });
});
