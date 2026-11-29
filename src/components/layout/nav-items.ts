/** Names of the icons a navigation item can show (see `@/components/icons`). */
export type NavIconName =
  | "overview"
  | "calendar"
  | "chat"
  | "menu"
  | "search"
  | "list"
  | "euro"
  | "person"
  | "phone"
  | "home";

/** One item of a header or tab bar: a short word, always with its icon. */
export interface NavItem {
  readonly href: string;
  readonly label: string;
  readonly icon: NavIconName;
  /**
   * Path prefixes that make this item active. Without it the item is active on
   * `href` and below; `href` itself always counts.
   */
  readonly match?: readonly string[];
}

/**
 * Whether `pathname` is `pattern` or lies below it. A `*` segment in the
 * pattern matches exactly one path segment ("/hulpvrager/hulpvraag/*\/prijs").
 */
export function matchesPath(pattern: string, pathname: string): boolean {
  if (pattern === "/") return pathname === "/";
  const want = pattern.split("/");
  const have = pathname.split("/");
  if (have.length < want.length) return false;
  return want.every((segment, index) => segment === "*" || segment === have[index]);
}

/** Whether a navigation item is the current page. */
export function isActive(item: NavItem, pathname: string): boolean {
  if (pathname === item.href) return true;
  return (item.match ?? [item.href]).some((pattern) => matchesPath(pattern, pathname));
}

/** How to reach Norra by phone: a `tel:` link when the real number is configured. */
export interface CallNorra {
  readonly label: string;
  /** "Bel", under the phone icon on small screens. */
  readonly shortLabel: string;
  /** The number as shown, or the placeholder from the design. */
  readonly number: string;
  /** `tel:` link, or a page with contact details while no number is configured. */
  readonly href: string;
}
