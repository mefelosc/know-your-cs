import { describe, it, expect } from 'vitest';
import {
  emptyRebuildProgress,
  migrateRebuildProgress,
  recordRebuildDone,
  isRebuildDone,
  completedRebuildCount
} from '$lib/rebuildProgress';
import { emptyStudyNotes, migrateStudyNotes, updateBlockStudyNote } from '$lib/notes';

describe('rebuildProgress', () => {
  it('registra conclusão uma vez e migra aliases v3', () => {
    let s = emptyRebuildProgress();
    s = recordRebuildDone(s, 'big-o', '2026-12-27');
    expect(isRebuildDone(s, 'big-o')).toBe(true);
    expect(completedRebuildCount(s)).toBe(1);
    // idempotente: preserva data original
    expect(recordRebuildDone(s, 'big-o', '2026-12-30')).toBe(s);
    const mig = migrateRebuildProgress({ 'anatomia-do-computador': '2026-12-20', lixo: 123 });
    expect(mig).toEqual({ 'da-tecla-ao-pixel': '2026-12-20' });
  });
});

describe('studyNotes', () => {
  it('salva explicação e nota pessoal por bloco e remove quando vazio', () => {
    let s = emptyStudyNotes();
    s = updateBlockStudyNote(s, 'big-o', { explain: 'Mede crescimento no pior caso.' }, '2026-12-27');
    s = updateBlockStudyNote(s, 'big-o', { note: 'Revisar O(n log n)' }, '2026-12-27');
    expect(s['big-o']).toEqual({
      explain: 'Mede crescimento no pior caso.',
      note: 'Revisar O(n log n)',
      updatedAt: '2026-12-27'
    });
    // limpar os dois campos apaga entrada
    s = updateBlockStudyNote(s, 'big-o', { explain: '', note: '   ' }, '2026-12-27');
    expect(s['big-o']).toBeUndefined();
    const mig = migrateStudyNotes({ 'anatomia-do-computador': { note: 'ok' }, bad: null });
    expect(mig).toEqual({ 'da-tecla-ao-pixel': { note: 'ok' } });
  });
});
