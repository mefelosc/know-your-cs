import { LEVELS } from '$lib/curriculum';
import type { LevelId } from '$lib/curriculum';

export function entries() {
  return LEVELS.map((l) => ({ level: l.id }));
}

export const prerender = true;

export function load({ params }: { params: { level: string } }): { level: LevelId } {
  const ids = LEVELS.map((l) => l.id);
  const level = (ids.includes(params.level as LevelId) ? params.level : 'intro') as LevelId;
  return { level };
}
