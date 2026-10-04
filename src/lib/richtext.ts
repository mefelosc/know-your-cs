/**
 * Texto rico dos verbetes: escapa HTML, linkifica `[rótulo](https://…)`,
 * renderiza `código` e **ênfase**.
 *
 * Regras (o texto é sempre escapado, então nada de XSS):
 * - só URLs https viram link; o resto fica literal;
 * - a URL aceita um nível de parênteses (ex.: .../wiki/Enigma_(máquina));
 * - a crase casa ANTES do negrito, e protege o conteúdo: `` `a **b**` `` vira
 *   código exibindo os asteriscos, nunca negrito — que é o que se espera de
 *   código como `d_k ** 0.5`.
 */
const LINK_RE = /\[([^[\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))*)\)/g;
/**
 * Trechos de crase. O teto é generoso de propósito: o acervo tem comandos de
 * shell inline de até 179 chars (curl do openssl, upgrade de WebSocket) e eles
 * são justamente os que mais precisam virar código. p50 = 6, p99 = 58.
 */
const CODE_RE = /`([^`\n]{1,400})`/g;
const BOLD_RE = /\*\*([^*\n]+)\*\*/g;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

const CODE_CLS = 'mono text-[0.92em] bg-stone-100 dark:bg-white/10 rounded px-1 py-0.5';
const BOLD_CLS = 'font-semibold';

/** Recorta o texto em trechos com crase (protegidos) e sem crase. */
function segments(text: string): { text: string; code: boolean }[] {
  const out: { text: string; code: boolean }[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  CODE_RE.lastIndex = 0;
  while ((m = CODE_RE.exec(text)) !== null) {
    if (m.index > last) out.push({ text: text.slice(last, m.index), code: false });
    out.push({ text: m[1], code: true });
    last = m.index + m[0].length;
  }
  if (last < text.length) out.push({ text: text.slice(last), code: false });
  return out;
}

/** Trecho sem link: crase vira <code>, **vira <strong>, resto fica escapado. */
function renderPlain(s: string): string {
  return segments(s)
    .map((seg) => (seg.code ? `<code class="${CODE_CLS}">${escapeHtml(seg.text)}</code>` : renderBold(seg.text)))
    .join('');
}

/** **ênfase** dentro de um trecho já sem crase e sem link. */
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
  LINK_RE.lastIndex = 0;
  const parts: string[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = LINK_RE.exec(text)) !== null) {
    parts.push(renderPlain(text.slice(last, m.index)));
    parts.push(
      `<a href="${m[2]}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${escapeHtml(m[1])}</a>`
    );
    last = m.index + m[0].length;
  }
  parts.push(renderPlain(text.slice(last)));
  return parts.join('');
}
