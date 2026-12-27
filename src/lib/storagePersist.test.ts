import { describe, it, expect } from 'vitest';
import {
  shouldRemindBackup,
  recordBackupExport,
  loadLastBackup,
  LAST_BACKUP_KEY
} from './storagePersist';

describe('storagePersist', () => {
  const NOW = Date.parse('2026-12-27T18:00:00Z');

  it('does not remind before 5 completed blocks', () => {
    expect(shouldRemindBackup(0, null, NOW)).toBe(false);
    expect(shouldRemindBackup(4, null, NOW)).toBe(false);
  });

  it('reminds at >=5 blocks when no backup was exported yet', () => {
    expect(shouldRemindBackup(5, null, NOW)).toBe(true);
  });

  it('waits 7 days after a recent backup export', () => {
    expect(shouldRemindBackup(12, '2026-12-25T10:00:00Z', NOW)).toBe(false);
    expect(shouldRemindBackup(12, '2026-12-21T00:00:00Z', NOW)).toBe(false);
    expect(shouldRemindBackup(12, '2026-12-20T17:00:00Z', NOW)).toBe(true);
  });

  it('records and reads last backup timestamp cleanly', () => {
    const map = new Map<string, string>();
    const store = {
      getItem: (k: string) => map.get(k) ?? null,
      setItem: (k: string, v: string) => {
        map.set(k, v);
      }
    };
    expect(loadLastBackup(store)).toBeNull();
    recordBackupExport('2026-12-27T18:00:00Z', store);
    expect(map.get(LAST_BACKUP_KEY)).toBe('2026-12-27T18:00:00Z');
    expect(loadLastBackup(store)).toBe('2026-12-27T18:00:00Z');
  });
});
