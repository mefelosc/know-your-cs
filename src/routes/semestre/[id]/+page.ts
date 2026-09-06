import { allSemesterIds } from '$lib/semesters';

export function entries() {
  return allSemesterIds().map((id) => ({ id }));
}
