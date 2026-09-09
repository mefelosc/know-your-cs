import { allBlockIds } from '$lib/curriculum';

export function entries() {
  return allBlockIds().map((id) => ({ id }));
}
