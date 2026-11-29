/**
 * The Dutch URL slugs of the six kinds of help on the website
 * (`/soorten-hulp/[soort]`, norra-design W8) and their database codes
 * (`service_categories.code`). The photo per kind is decoration only.
 */
export const KIND_SLUGS = {
  "hulp-in-en-om-het-huis": "home_help",
  gezelschap: "companionship",
  "ondersteuning-buitenshuis": "outside_support",
  "digitale-hulp": "digital_help",
  "administratieve-hulp": "admin_help",
  "andere-hulpvraag": "other",
} as const;

export type KindSlug = keyof typeof KIND_SLUGS;
export type KindCode = (typeof KIND_SLUGS)[KindSlug];

/** The database code for a slug, or null for an unknown slug (the page then 404s). */
export function kindCodeFor(slug: string): KindCode | null {
  return Object.hasOwn(KIND_SLUGS, slug) ? KIND_SLUGS[slug as KindSlug] : null;
}

/** The slug for a database code. */
export function kindSlugFor(code: KindCode): KindSlug {
  const entry = Object.entries(KIND_SLUGS).find(([, value]) => value === code);
  if (!entry) throw new Error(`No slug for kind ${code}`);
  return entry[0] as KindSlug;
}

/** All kinds in the order of the design (same as `service_categories.sort_order`). */
export const KIND_CODES: readonly KindCode[] = Object.values(KIND_SLUGS);
