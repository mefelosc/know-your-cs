import { describe, it, expect } from 'vitest';
import { languageLabel, detectLanguage, codeLanguageLabel } from '$lib/code';

describe('rótulos de código', () => {
  it('traduz as linguagens do acervo e cai no nome cru quando desconhecida', () => {
    expect(languageLabel('python', 'pt')).toBe('Python');
    expect(languageLabel('text', 'pt')).toBe('Pseudocódigo');
    expect(languageLabel('text', 'en')).toBe('Pseudocode');
    expect(languageLabel('riscv', 'en')).toBe('RISC-V Assembly');
    expect(languageLabel(undefined, 'pt')).toBe('Código');
    expect(languageLabel('zig', 'en')).toBe('zig');
  });

  it('detecta linguagem só quando o sinal é inequívoco', () => {
    expect(detectLanguage('#include <stdio.h>\nint main(void) {}')).toBe('c');
    expect(detectLanguage('def soma(a, b):\n    return a + b')).toBe('python');
    expect(detectLanguage('SELECT nome FROM alunos WHERE nota > 7;')).toBe('sql');
    expect(detectLanguage('console.log("ok");')).toBe('javascript');
    expect(detectLanguage('x ← x + 1')).toBeUndefined();
  });

  it('o dado vence a detecção e o fallback vira Código', () => {
    expect(codeLanguageLabel('sql', 'def x(): pass', 'pt')).toBe('SQL');
    expect(codeLanguageLabel(undefined, 'x ← 1', 'pt')).toBe('Código');
    expect(codeLanguageLabel(undefined, '#include <stdio.h>', 'en')).toBe('C');
  });
});
