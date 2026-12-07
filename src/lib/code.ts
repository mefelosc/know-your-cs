import type { Locale } from './i18n';

/** Rótulos legíveis para as linguagens que aparecem no acervo. */
const LABELS: Record<string, { pt: string; en: string }> = {
  text: { pt: 'Pseudocódigo', en: 'Pseudocode' },
  pseudo: { pt: 'Pseudocódigo', en: 'Pseudocode' },
  python: { pt: 'Python', en: 'Python' },
  py: { pt: 'Python', en: 'Python' },
  c: { pt: 'C', en: 'C' },
  cpp: { pt: 'C++', en: 'C++' },
  javascript: { pt: 'JavaScript', en: 'JavaScript' },
  js: { pt: 'JavaScript', en: 'JavaScript' },
  typescript: { pt: 'TypeScript', en: 'TypeScript' },
  ts: { pt: 'TypeScript', en: 'TypeScript' },
  sql: { pt: 'SQL', en: 'SQL' },
  bash: { pt: 'Bash', en: 'Bash' },
  sh: { pt: 'Shell', en: 'Shell' },
  shell: { pt: 'Shell', en: 'Shell' },
  riscv: { pt: 'Assembly RISC-V', en: 'RISC-V Assembly' },
  asm: { pt: 'Assembly', en: 'Assembly' },
  assembly: { pt: 'Assembly', en: 'Assembly' },
  html: { pt: 'HTML', en: 'HTML' },
  css: { pt: 'CSS', en: 'CSS' },
  json: { pt: 'JSON', en: 'JSON' },
  makefile: { pt: 'Makefile', en: 'Makefile' },
  make: { pt: 'Makefile', en: 'Makefile' },
  java: { pt: 'Java', en: 'Java' },
  rust: { pt: 'Rust', en: 'Rust' },
  go: { pt: 'Go', en: 'Go' },
  golang: { pt: 'Go', en: 'Go' },
  haskell: { pt: 'Haskell', en: 'Haskell' },
  prolog: { pt: 'Prolog', en: 'Prolog' },
  lisp: { pt: 'Lisp', en: 'Lisp' }
};

const GENERIC = { pt: 'Código', en: 'Code' };

export function languageLabel(language: string | undefined, locale: Locale): string {
  if (!language) return GENERIC[locale];
  const key = language.trim().toLowerCase();
  return (LABELS[key] ?? { pt: language, en: language })[locale];
}

/**
 * Detecção discreta só para blocos antigos sem `language`: heurística curta e
 * conservadora. Na dúvida, devolve undefined e a UI mostra "Código".
 */
export function detectLanguage(code: string): string | undefined {
  if (!code.trim()) return undefined;
  if (/#include\s*[<"]/.test(code) || /\b(printf|scanf|malloc)\s*\(/.test(code)) return 'c';
  if (/^\s*def\s+\w+\s*\(/m.test(code) || /^\s*(from|import)\s+\w+/m.test(code)) return 'python';
  if (/\b(SELECT|INSERT|UPDATE|DELETE|CREATE\s+TABLE)\b/i.test(code)) return 'sql';
  if (/^\s*(#!.*\b(?:ba)?sh\b|\$\s+\w)/m.test(code)) return 'bash';
  if (/\b(console\.log|function\s+\w+\s*\(|const\s+\w+\s*=)/.test(code)) return 'javascript';
  return undefined;
}

/** Rótulo efetivo: o dado manda; sem dado, tenta a detecção. */
export function codeLanguageLabel(language: string | undefined, code: string, locale: Locale): string {
  return languageLabel(language ?? detectLanguage(code), locale);
}
