/** Playground de bits do hero: lógica pura, testável. */

/** Converte 8 bits (MSB primeiro) em decimal 0–255. */
export function bitsToDecimal(bits: boolean[]): number {
  return bits.reduce((acc, b) => acc * 2 + (b ? 1 : 0), 0);
}

/** Decimal 0–255 em 8 bits (MSB primeiro). Fora da faixa: fixa nos limites. */
export function decimalToBits(n: number): boolean[] {
  const v = Math.max(0, Math.min(255, Math.round(n)));
  return Array.from({ length: 8 }, (_, i) => ((v >> (7 - i)) & 1) === 1);
}

/** Decimal em hexadecimal `0x00`–`0xFF`. */
export function toHex(n: number): string {
  return '0x' + Math.max(0, Math.min(255, Math.round(n))).toString(16).toUpperCase().padStart(2, '0');
}

/** Caractere ASCII imprimível ou null (fora de 32–126). */
export function toAscii(n: number): string | null {
  const v = Math.round(n);
  if (v < 32 || v > 126) return null;
  return String.fromCharCode(v);
}
