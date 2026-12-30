import { browser } from '$app/environment';
import { recordBackupExport } from './storagePersist';

/**
 * Backup JSON do progresso local (sem backend).
 *
 * Formato (version 1):
 *   { app: 'know-your-cs', version: 1, exportedAt: ISOstring,
 *     entries: { [chave permitida]: valor } }
 *
 * Só as chaves reais do app viajam — nada de álbum de chaves genéricas
 * (a legada `kyc-fundamentals-v1` fica aceita para backups antigos).
 * Valores que já são JSON guardado (progresso, gamificação…) voltam como
 * objeto/array; valores crus (`kyc-lang`/`kyc-theme` guardam texto puro)
 * voltam crus na string, para a importação restaurar exatamente o que saiu.
 */

export const BACKUP_VERSION = 1;
export const BACKUP_APP = 'know-your-cs';

export const BACKUP_KEYS = [
  'kyc-progress-v2',
  'kyc-gamification-v1',
  'kyc-review-v1',
  'kyc-celebrated-v1',
  'kyc-lang',
  'kyc-theme',
  'kyc-reading-mode',
  'kyc-path-mode',
  'kyc-book-status-v1',
  'kyc-learner-name',
  'kyc-marginalia-v1',
  'kyc-projects-v1',
  'kyc-free-nav',
  'kyc-rebuilds-v1',
  'kyc-rebuild-drafts-v1',
  'kyc-notes-v1',
  'kyc-flashcards-v1',
  'kyc-quiz-autoadvance',
  'kyc-project-checks-v1',
  'kyc-diagnostic-v1',
  'kyc-last-backup-v1',
  'kyc-level',
  // Legados: aceitos em backups antigos.
  'kyc-nav-mode',
  'kyc-fundamentals-v1'
] as const;

export type BackupKey = (typeof BACKUP_KEYS)[number];

export interface BackupPayload {
  app: typeof BACKUP_APP;
  version: typeof BACKUP_VERSION;
  exportedAt: string;
  entries: Partial<Record<BackupKey, unknown>>;
}

export type BackupParseResult =
  | { ok: true; payload: BackupPayload; entries: BackupPayload['entries'] }
  | { ok: false; error: string };

export interface BackupStorageLike {
  getItem(key: string): string | null;
  setItem?(key: string, value: string): void;
  removeItem?(key: string): void;
}

function defaultStorage(): BackupStorageLike | null {
  if (!browser || typeof localStorage === 'undefined') return null;
  try {
    return localStorage;
  } catch {
    return null;
  }
}

function decodeStored(raw: string): unknown {
  try {
    return JSON.parse(raw) as unknown;
  } catch {
    return raw;
  }
}

/** Coleta somente as chaves permitidas que existem no storage. Puro/testável. */
export function buildBackupPayload(
  storage: BackupStorageLike | null = defaultStorage(),
  exportedAt: string = new Date().toISOString()
): BackupPayload {
  const entries: Partial<Record<BackupKey, unknown>> = {};
  if (storage) {
    for (const key of BACKUP_KEYS) {
      let raw: string | null = null;
      try {
        raw = storage.getItem(key);
      } catch {
        raw = null;
      }
      if (raw !== null) entries[key] = decodeStored(raw);
    }
  }
  return { app: BACKUP_APP, version: BACKUP_VERSION, exportedAt, entries };
}

function isPlainObject(v: unknown): v is Record<string, unknown> {
  return typeof v === 'object' && v !== null && !Array.isArray(v);
}

const STRING_BACKUP_KEYS = new Set<BackupKey>([
  'kyc-lang',
  'kyc-theme',
  'kyc-reading-mode',
  'kyc-path-mode',
  'kyc-learner-name',
  'kyc-last-backup-v1',
  'kyc-nav-mode'
]);

const FLAG_BACKUP_KEYS = new Set<BackupKey>(['kyc-free-nav', 'kyc-quiz-autoadvance']);

const JSON_ARRAY_BACKUP_KEYS = new Set<BackupKey>(['kyc-celebrated-v1']);

function tryParseJson(raw: string): { ok: true; value: unknown } | { ok: false } {
  try {
    return { ok: true, value: JSON.parse(raw) as unknown };
  } catch {
    return { ok: false };
  }
}

function isValidEntryValue(key: BackupKey, value: unknown): boolean {
  if (STRING_BACKUP_KEYS.has(key)) {
    return typeof value === 'string';
  }
  if (FLAG_BACKUP_KEYS.has(key)) {
    return typeof value === 'string' || typeof value === 'number' || typeof value === 'boolean';
  }
  if (key === 'kyc-level') {
    if (typeof value === 'number') return Number.isInteger(value) && value >= 1 && value <= 4;
    if (typeof value === 'string') return /^[1-4]$/.test(value.trim());
    return false;
  }
  if (JSON_ARRAY_BACKUP_KEYS.has(key)) {
    if (Array.isArray(value)) return true;
    if (typeof value === 'string') {
      const parsed = tryParseJson(value);
      return parsed.ok && Array.isArray(parsed.value);
    }
    return false;
  }
  // Demais chaves são objetos JSON (progresso, gamificação, revisão, notas, etc.).
  if (isPlainObject(value)) return true;
  if (typeof value === 'string') {
    const parsed = tryParseJson(value);
    return parsed.ok && isPlainObject(parsed.value);
  }
  return false;
}

/**
 * Valida o texto de um backup: JSON válido, objeto, `version: 1`, chaves
 * de `entries` todas dentro da lista permitida e tipos de valor coerentes. Nunca lança.
 */
export function parseBackupPayload(rawText: string): BackupParseResult {
  let parsed: unknown;
  try {
    parsed = JSON.parse(rawText) as unknown;
  } catch {
    return { ok: false, error: 'Arquivo não é um JSON válido.' };
  }
  if (!isPlainObject(parsed)) {
    return { ok: false, error: 'Backup inválido: esperado um objeto JSON.' };
  }
  if (parsed.app !== undefined && parsed.app !== BACKUP_APP) {
    return { ok: false, error: 'Backup inválido: este arquivo não é do Know Your CS.' };
  }
  if (parsed.version !== BACKUP_VERSION) {
    return { ok: false, error: `Versão de backup não suportada (esperado ${BACKUP_VERSION}).` };
  }
  if (!isPlainObject(parsed.entries)) {
    return { ok: false, error: 'Backup inválido: campo "entries" ausente ou inválido.' };
  }
  const allowed = new Set<string>(BACKUP_KEYS);
  const entries: Partial<Record<BackupKey, unknown>> = {};
  for (const [key, value] of Object.entries(parsed.entries)) {
    if (!allowed.has(key)) {
      return { ok: false, error: `Chave não permitida no backup: ${key}.` };
    }
    if (!isValidEntryValue(key as BackupKey, value)) {
      return { ok: false, error: `Valor inválido no backup para a chave: ${key}.` };
    }
    entries[key as BackupKey] = value;
  }
  const payload: BackupPayload = {
    app: BACKUP_APP,
    version: BACKUP_VERSION,
    exportedAt: typeof parsed.exportedAt === 'string' ? parsed.exportedAt : '',
    entries
  };
  return { ok: true, payload, entries };
}

/** Grava as entradas validadas no storage e remove chaves ausentes para evitar flags obsoletas. */
export function applyBackupEntries(
  entries: BackupPayload['entries'],
  storage: BackupStorageLike | null = defaultStorage()
): boolean {
  if (!storage || typeof storage.setItem !== 'function') return false;
  try {
    for (const key of BACKUP_KEYS) {
      const value = entries[key];
      if (value === undefined) {
        storage.removeItem?.(key);
        continue;
      }
      storage.setItem(key, typeof value === 'string' ? value : JSON.stringify(value));
    }
    return true;
  } catch {
    return false;
  }
}

/** Baixa o backup atual como arquivo `.json`. No-op fora do navegador. */
export function exportBackupFile(
  storage: BackupStorageLike | null = defaultStorage()
): boolean {
  if (!browser || typeof document === 'undefined') return false;
  try {
    const payload = buildBackupPayload(storage);
    const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    const day = payload.exportedAt.slice(0, 10) || 'backup';
    a.href = url;
    a.download = `know-your-cs-backup-${day}.json`;
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    recordBackupExport(payload.exportedAt, storage && typeof storage.setItem === 'function' ? storage as Pick<Storage, 'setItem'> : null);
    return true;
  } catch {
    return false;
  }
}

/**
 * Lê um arquivo de backup, valida e grava as chaves no localStorage.
 * Quem chama recarrega a página para as stores relerem o que foi restaurado.
 */
export async function importBackupFile(
  file: File | Blob,
  storage: BackupStorageLike | null = defaultStorage()
): Promise<BackupParseResult> {
  let text: string;
  try {
    text = await file.text();
  } catch {
    return { ok: false, error: 'Não foi possível ler o arquivo.' };
  }
  const result = parseBackupPayload(text);
  if (!result.ok) return result;
  if (!applyBackupEntries(result.entries, storage)) {
    return { ok: false, error: 'Não foi possível gravar o backup neste navegador.' };
  }
  return result;
}
