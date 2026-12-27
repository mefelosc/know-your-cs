import { browser } from '$app/environment';

/**
 * Proteção do progresso salvo no navegador (sem backend).
 * - Solicita `navigator.storage.persist()` silenciosamente uma vez por sessão
 *   para reduzir o risco de limpeza automática (ex.: Safari ITP após 7 dias).
 * - Controla o lembrete discreto de backup JSON (`kyc-last-backup-v1`) quando
 *   o aluno já tem >= 5 blocos concluídos e passou >= 7 dias sem exportar.
 */

export const LAST_BACKUP_KEY = 'kyc-last-backup-v1';
export const BACKUP_REMIND_MIN_BLOCKS = 5;
export const BACKUP_REMIND_DAYS = 7;

let persistRequested = false;

export async function requestPersistentStorage(): Promise<boolean> {
  if (!browser || persistRequested) return false;
  persistRequested = true;
  try {
    const storage = navigator?.storage;
    if (!storage || typeof storage.persist !== 'function') return false;
    if (typeof storage.persisted === 'function') {
      const already = await storage.persisted();
      if (already) return true;
    }
    return await storage.persist();
  } catch {
    return false;
  }
}

export function loadLastBackup(
  storage: Pick<Storage, 'getItem'> | null = browser ? localStorage : null
): string | null {
  if (!storage) return null;
  try {
    const raw = storage.getItem(LAST_BACKUP_KEY);
    return raw && raw.length >= 10 ? raw : null;
  } catch {
    return null;
  }
}

export function recordBackupExport(
  nowIso: string = new Date().toISOString(),
  storage: Pick<Storage, 'setItem'> | null = browser ? localStorage : null
): string {
  if (storage) {
    try {
      storage.setItem(LAST_BACKUP_KEY, nowIso);
    } catch {
      // storage cheio/bloqueado
    }
  }
  return nowIso;
}

/** Retorna true quando já vale sugerir um backup JSON discreto no menu ⚙. */
export function shouldRemindBackup(
  doneCount: number,
  lastBackupIso: string | null,
  nowMs: number = Date.now()
): boolean {
  if (doneCount < BACKUP_REMIND_MIN_BLOCKS) return false;
  if (!lastBackupIso) return true;
  const lastMs = Date.parse(lastBackupIso);
  if (!Number.isFinite(lastMs)) return true;
  const elapsedDays = (nowMs - lastMs) / 86_400_000;
  return elapsedDays >= BACKUP_REMIND_DAYS;
}
