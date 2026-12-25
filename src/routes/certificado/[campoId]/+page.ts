import { allFieldIds } from '$lib/fields';

export function entries() {
  return allFieldIds().map((id) => ({ campoId: id }));
}
