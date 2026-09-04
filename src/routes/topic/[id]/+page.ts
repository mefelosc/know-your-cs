import { allTopicIds } from '$lib/curriculum';

export function entries() {
  return allTopicIds().map((id) => ({ id }));
}
