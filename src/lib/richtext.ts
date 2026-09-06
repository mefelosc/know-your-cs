/**
 * Texto rico mínimo dos verbetes: escapa HTML e linkifica `[rótulo](https://...)`.
 * Só URLs https viram link — resto aparece como texto literal (sem XSS).
 * A URL aceita um nível de parênteses (ex.: .../wiki/Enigma_(máquina)).
 */
const LINK_RE = /\[([^\[\]]+)\]\((https:\/\/(?:[^()\s]|\([^()\s]*\))*)\)/g;

export function escapeHtml(s: string): string {
  return s
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function renderInline(text: string): string {
  LINK_RE.lastIndex = 0;
  const parts: string[] = [];
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = LINK_RE.exec(text)) !== null) {
    parts.push(escapeHtml(text.slice(last, m.index)));
    parts.push(
      `<a href="${m[2]}" target="_blank" rel="noreferrer" class="underline underline-offset-2">${escapeHtml(m[1])}</a>`
    );
    last = m.index + m[0].length;
  }
  parts.push(escapeHtml(text.slice(last)));
  return parts.join('');
}
