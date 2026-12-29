import type { CallNorra } from "@/components/layout/nav-items";
import { companyDetails } from "@/lib/company";

/**
 * The phone number in the text of a page: a `tel:` link once there is a real
 * number in the company details; otherwise the link goes to `fallbackHref`, so
 * nobody dials a made-up number.
 */
export function callNorra(fallbackHref: string): CallNorra {
  const { phone } = companyDetails();
  return { number: phone.number, href: phone.href ?? fallbackHref };
}

/**
 * The phone number for the middle of a sentence. A word joiner after the hyphen
 * keeps it on one line; without it, "06-" can end a line.
 */
export function phoneInText(): string {
  return companyDetails().phone.number.replaceAll("-", "-\u2060");
}
