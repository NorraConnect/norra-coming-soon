/**
 * The parts of Norra that need an account (sign-in, registration, the list of
 * help requests) do not exist on this website yet. Their links stay, so the
 * pages read as they will at launch, but each one lands on a "binnenkort" page
 * and carries a "Binnenkort" label.
 */
const COMING_SOON_PREFIXES = ["/inloggen", "/registreren", "/hulpvragen", "/hulpvrager"] as const;

/** True for a link into a part of Norra that is not live yet. */
export function isComingSoon(href: string): boolean {
  const path = href.split(/[?#]/)[0] ?? "";
  return COMING_SOON_PREFIXES.some((prefix) => path === prefix || path.startsWith(`${prefix}/`));
}
