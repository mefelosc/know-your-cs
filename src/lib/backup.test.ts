import { describe, it, expect } from 'vitest';
import {
  BACKUP_KEYS,
  BACKUP_VERSION,
  applyBackupEntries,
  buildBackupPayload,
  parseBackupPayload,
  type BackupStorageLike
} from '$lib/backup';

/** Storage em memória: as funções puras aceitam qualquer StorageLike. */
function memoryStorage(initial: Record<string, string> = {}) {
  const data = { ...initial };
  const storage: BackupStorageLike = {
    getItem: (key) => (key in data ? data[key] : null),
    setItem: (key, value) => {
      data[key] = value;
    },
    removeItem: (key) => {
      delete data[key];
    }
  };
  return { storage, data };
}

describe('backup JSON', () => {
  it('coleta só as chaves reais existentes, com versão e data', () => {
    const { storage } = memoryStorage({
      'kyc-progress-v2': JSON.stringify({ quizBest: { 'por-que-computar': 100 }, viewed: {} }),
      'kyc-lang': 'en',
      'chave-estrangeira': '{"segredo":true}'
    });
    const payload = buildBackupPayload(storage, '2026-12-10T12:00:00.000Z');
    expect(payload.version).toBe(BACKUP_VERSION);
    expect(payload.app).toBe('know-your-cs');
    expect(payload.exportedAt).toBe('2026-12-10T12:00:00.000Z');
    expect(Object.keys(payload.entries).sort()).toEqual(['kyc-lang', 'kyc-progress-v2']);
    // JSON guardado volta como objeto; texto cru (idioma) volta cru.
    expect(payload.entries['kyc-progress-v2']).toEqual({
      quizBest: { 'por-que-computar': 100 },
      viewed: {}
    });
    expect(payload.entries['kyc-lang']).toBe('en');
  });

  it('storage vazio gera entries vazias (nada inventado)', () => {
    const { storage } = memoryStorage();
    expect(buildBackupPayload(storage).entries).toEqual({});
    expect(buildBackupPayload(null).entries).toEqual({});
  });

  it('round-trip: exportar e importar restaura as chaves', () => {
    const src = memoryStorage({
      'kyc-progress-v2': JSON.stringify({ quizBest: { a: 100 } }),
      'kyc-theme': 'dark',
      'kyc-celebrated-v1': JSON.stringify(['c5'])
    });
    const raw = JSON.stringify(buildBackupPayload(src.storage));
    const parsed = parseBackupPayload(raw);
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const dst = memoryStorage();
    expect(applyBackupEntries(parsed.entries, dst.storage)).toBe(true);
    expect(dst.data['kyc-progress-v2']).toBe(JSON.stringify({ quizBest: { a: 100 } }));
    expect(dst.data['kyc-theme']).toBe('dark');
    expect(dst.data['kyc-celebrated-v1']).toBe(JSON.stringify(['c5']));
    for (const key of Object.keys(dst.data)) {
      expect(BACKUP_KEYS).toContain(key as (typeof BACKUP_KEYS)[number]);
    }
  });

  it('rejeita JSON inválido, não-objeto e versão errada', () => {
    expect(parseBackupPayload('não é json').ok).toBe(false);
    expect(parseBackupPayload('[1,2]').ok).toBe(false);
    expect(parseBackupPayload('"texto"').ok).toBe(false);
    const wrongVersion = JSON.stringify({ app: 'know-your-cs', version: 99, entries: {} });
    const r = parseBackupPayload(wrongVersion);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/versão/i);
  });

  it('rejeita entries ausente, app estrangeiro e chave não permitida', () => {
    expect(parseBackupPayload(JSON.stringify({ version: 1 })).ok).toBe(false);
    expect(
      parseBackupPayload(JSON.stringify({ app: 'outro-app', version: 1, entries: {} })).ok
    ).toBe(false);
    const sneaky = JSON.stringify({
      app: 'know-your-cs',
      version: 1,
      entries: { 'kyc-lang': 'pt', 'localStorage-injetado': 'x' }
    });
    const r = parseBackupPayload(sneaky);
    expect(r.ok).toBe(false);
    if (!r.ok) expect(r.error).toMatch(/não permitida/i);
  });

  it('a margem viva viaja no backup (kyc-marginalia-v1)', () => {
    expect(BACKUP_KEYS).toContain('kyc-marginalia-v1');
    const src = memoryStorage({
      'kyc-marginalia-v1': JSON.stringify({ 'so-processos': { proofDone: true, expDone: false } }),
      'kyc-progress-v2': JSON.stringify({ quizBest: { 'so-processos': 100 }, viewed: {} })
    });
    const payload = buildBackupPayload(src.storage, '2026-12-10T12:00:00.000Z');
    expect(payload.entries['kyc-marginalia-v1']).toEqual({
      'so-processos': { proofDone: true, expDone: false }
    });
    const parsed = parseBackupPayload(JSON.stringify(payload));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const dst = memoryStorage();
    expect(applyBackupEntries(parsed.entries, dst.storage)).toBe(true);
    expect(dst.data['kyc-marginalia-v1']).toBe(
      JSON.stringify({ 'so-processos': { proofDone: true, expDone: false } })
    );
  });

  it('aceita payload mínimo válido (version 1, entries vazio)', () => {
    const r = parseBackupPayload(JSON.stringify({ version: 1, entries: {} }));
    expect(r.ok).toBe(true);
    if (r.ok) expect(r.entries).toEqual({});
  });

  it('modo de leitura, projetos e chaves legadas preservam compatibilidade', () => {
    const src = memoryStorage({
      'kyc-reading-mode': 'continuous',
      'kyc-nav-mode': 'free',
      'kyc-projects-v1': JSON.stringify({ 'c1#0': true }),
      'kyc-fundamentals-v1': JSON.stringify({ 'c1#0': true })
    });
    const payload = buildBackupPayload(src.storage);
    expect(payload.entries['kyc-reading-mode']).toBe('continuous');
    expect(payload.entries['kyc-nav-mode']).toBe('free');
    expect(payload.entries['kyc-projects-v1']).toEqual({ 'c1#0': true });
    expect(payload.entries['kyc-fundamentals-v1']).toEqual({ 'c1#0': true });
    const parsed = parseBackupPayload(JSON.stringify(payload));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const dst = memoryStorage();
    expect(applyBackupEntries(parsed.entries, dst.storage)).toBe(true);
    expect(dst.data['kyc-reading-mode']).toBe('continuous');
    expect(dst.data['kyc-nav-mode']).toBe('free');
    expect(dst.data['kyc-projects-v1']).toBe(JSON.stringify({ 'c1#0': true }));
    expect(dst.data['kyc-fundamentals-v1']).toBe(JSON.stringify({ 'c1#0': true }));
  });

  it('inclui kyc-level, remove chaves ausentes ao restaurar e valida tipos/JSON em parseBackupPayload', () => {
    expect(BACKUP_KEYS).toContain('kyc-level');
    const src = memoryStorage({
      'kyc-lang': 'pt',
      'kyc-level': '3'
    });
    const payload = buildBackupPayload(src.storage);
    expect(payload.entries['kyc-level']).toBe(3);
    const parsed = parseBackupPayload(JSON.stringify(payload));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;

    // Destino tinha flag obsoleta kyc-free-nav que não está no backup: deve ser removida
    const dst = memoryStorage({ 'kyc-free-nav': '1', 'kyc-theme': 'dark' });
    expect(applyBackupEntries(parsed.entries, dst.storage)).toBe(true);
    expect(dst.data['kyc-free-nav']).toBeUndefined();
    expect(dst.data['kyc-theme']).toBeUndefined();
    expect(dst.data['kyc-level']).toBe('3');

    // Validação de tipos e JSON malformado
    expect(
      parseBackupPayload(JSON.stringify({ app: 'know-your-cs', version: 1, entries: { 'kyc-lang': 123 } })).ok
    ).toBe(false);
    expect(
      parseBackupPayload(JSON.stringify({ app: 'know-your-cs', version: 1, entries: { 'kyc-progress-v2': '{quebrado' } })).ok
    ).toBe(false);
    expect(
      parseBackupPayload(JSON.stringify({ app: 'know-your-cs', version: 1, entries: { 'kyc-celebrated-v1': { naoArray: true } } })).ok
    ).toBe(false);
  });

  it('inclui kyc-path-mode e kyc-book-status-v1 no round-trip do backup', () => {
    expect(BACKUP_KEYS).toContain('kyc-path-mode');
    expect(BACKUP_KEYS).toContain('kyc-book-status-v1');
    const src = memoryStorage({
      'kyc-path-mode': 'full',
      'kyc-book-status-v1': JSON.stringify({ 'c5::0': 'reading', 'c13::0': 'done' })
    });
    const payload = buildBackupPayload(src.storage);
    expect(payload.entries['kyc-path-mode']).toBe('full');
    expect(payload.entries['kyc-book-status-v1']).toEqual({ 'c5::0': 'reading', 'c13::0': 'done' });
    const parsed = parseBackupPayload(JSON.stringify(payload));
    expect(parsed.ok).toBe(true);
    if (!parsed.ok) return;
    const dst = memoryStorage();
    expect(applyBackupEntries(parsed.entries, dst.storage)).toBe(true);
    expect(dst.data['kyc-path-mode']).toBe('full');
    expect(dst.data['kyc-book-status-v1']).toBe(JSON.stringify({ 'c5::0': 'reading', 'c13::0': 'done' }));
  });
});
