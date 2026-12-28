/**
 * Texto rico dos verbetes: escapa HTML, linkifica `[rótulo](https://…)`,
 * renderiza `código`, **ênfase** e fórmulas matemáticas com KaTeX.
 *
 * Regras (o texto é sempre escapado, então nada de XSS):
 * - só URLs https viram link; o resto fica literal;
 * - a URL aceita um nível de parênteses (ex.: .../wiki/Enigma_(máquina));
 * - a crase casa ANTES de tudo e protege o conteúdo: `` `$HOME` `` vira código,
 *   nunca matemática; `` `a **b**` `` exibe os asteriscos, nunca negrito;
 * - `$$…$$` é fórmula display e `$…$` é inline. A inline tem guarda anti-moeda:
 *   não abre depois de letra/dígito (`R$`, `US$`), não abre com espaço,
 *   não fecha com espaço antes nem com dígito depois (`$50 e $60`);
 * - fórmulas são renderizadas com `throwOnError: false`: entrada inválida vira
 *   erro do KaTeX, sem derrubar a página.
 */
import katex from 'katex';

const LINK_RE = /\[([^[\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))*)\)/y;
/**
 * Trechos de crase. O teto é generoso de propósito: o acervo tem comandos de
 * shell inline de até 179 chars (curl do openssl, upgrade de WebSocket) e eles
 * são justamente os que mais precisam virar código. p50 = 6, p99 = 58.
 */
const CODE_RE = /`([^`\n]{1,400})`/y;
const BOLD_RE = /\*\*([^*\n]+)\*\*/g;
/**
 * `$…$` inline: abre com caractere não espaço, fecha sem espaço antes e sem
 * dígito depois. `$` não aparece dentro (moeda solta não fecha fórmula).
 */
const INLINE_MATH_RE = /\$([^\s$](?:[^$\n]*[^\s$])?)\$(?!\d)/y;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

const CODE_CLS = 'mono text-[0.92em] bg-stone-100 dark:bg-white/10 rounded px-1 py-0.5 break-words';
const BOLD_CLS = 'font-semibold';

/** Casa uma regex sticky exatamente na posição `i` (sem buscar adiante). */
function matchAt(re: RegExp, text: string, i: number): RegExpExecArray | null {
  re.lastIndex = i;
  const m = re.exec(text);
  return m && m.index === i ? m : null;
}

/** `$$…$$` na posição, se houver um fechamento na mesma linha. */
function matchDisplayMath(text: string, i: number): { expr: string; end: number } | null {
  if (text[i] !== '$' || text[i + 1] !== '$') return null;
  const close = text.indexOf('$$', i + 2);
  if (close < 0) return null;
  const expr = text.slice(i + 2, close);
  if (!expr.trim() || expr.includes('\n')) return null;
  return { expr, end: close + 2 };
}

/** `$…$` na posição, com as guardas anti-moeda e anti-`$HOME`. */
function matchInlineMath(text: string, i: number): RegExpExecArray | null {
  if (text[i] !== '$') return null;
  // `R$`, `US$`, `$1` em código (já protegido) e `\$` escapado não abrem fórmula.
  const prev = i > 0 ? text[i - 1] : '';
  if (prev === '\\' || /[A-Za-z0-9$]/.test(prev)) return null;
  return matchAt(INLINE_MATH_RE, text, i);
}

/** Fórmula → HTML do KaTeX (entrada inválida vira erro visível, não exceção). */
function renderMath(expr: string, displayMode: boolean): string {
  return katex.renderToString(expr, { throwOnError: false, strict: false, displayMode });
}

/** **ênfase** dentro de um trecho já sem código, fórmula e link. */
function renderBold(s: string): string {
  BOLD_RE.lastIndex = 0;
  const out: string[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = BOLD_RE.exec(s)) !== null) {
    if (m.index > last) out.push(escapeHtml(s.slice(last, m.index)));
    out.push(`<strong class="${BOLD_CLS}">${escapeHtml(m[1])}</strong>`);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(escapeHtml(s.slice(last)));
  return out.join('');
}

export function renderInline(text: string): string {
  const out: string[] = [];
  let plainStart = 0;
  let i = 0;
  const flush = (end: number) => {
    if (end > plainStart) out.push(renderBold(text.slice(plainStart, end)));
  };

  while (i < text.length) {
    // Crase primeiro: código nunca vira fórmula nem link.
    const code = matchAt(CODE_RE, text, i);
    if (code) {
      flush(i);
      out.push(`<code class="${CODE_CLS}">${escapeHtml(code[1])}</code>`);
      i += code[0].length;
      plainStart = i;
      continue;
    }

    const display = matchDisplayMath(text, i);
    if (display) {
      flush(i);
      out.push(renderMath(display.expr, true));
      i = display.end;
      plainStart = i;
      continue;
    }

    const inline = matchInlineMath(text, i);
    if (inline) {
      flush(i);
      out.push(renderMath(inline[1], false));
      i += inline[0].length;
      plainStart = i;
      continue;
    }

    const link = matchAt(LINK_RE, text, i);
    if (link) {
      flush(i);
      out.push(
        `<a href="${escapeHtml(link[2])}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${escapeHtml(link[1])}</a>`
      );
      i += link[0].length;
      plainStart = i;
      continue;
    }

    i += 1;
  }

  flush(text.length);
  return out.join('');
}
