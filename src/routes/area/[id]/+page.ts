import { allAreaIds } from '$lib/curriculum';

export function entries() {
  return allAreaIds().map((id) => ({ id }));
}
