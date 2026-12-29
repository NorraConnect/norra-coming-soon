import type { Route } from "next";

/** One item of the site menu. */
export interface NavItem {
  readonly href: Route;
  readonly label: string;
}

/** Whether a menu item is the current page, or a page below it ("/soorten-hulp/gezelschap"). */
export function isActive(item: NavItem, pathname: string): boolean {
  return pathname === item.href || pathname.startsWith(`${item.href}/`);
}

/** How to reach Norra by phone. */
export interface CallNorra {
  /** The number as shown, or the placeholder from the design. */
  readonly number: string;
  /** `tel:` link, or a page with contact details while no number is configured. */
  readonly href: string;
}
