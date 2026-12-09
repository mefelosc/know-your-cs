import { allFieldIds, LEGACY_FIELD_REDIRECTS } from '$lib/fields';

/**
 * Prerender de todos os campos + dos ids aposentados na v3 (c0, c4, c4b):
 * o id antigo continua publicando uma página, que só redireciona (adapter-static
 * não faz 301 de servidor — é meta refresh + location.replace + link).
 */
export function entries() {
  return [...allFieldIds(), ...Object.keys(LEGACY_FIELD_REDIRECTS)].map((id) => ({ id }));
}
