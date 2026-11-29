import { getTranslations } from "next-intl/server";

import type { CallNorra } from "@/components/layout/nav-items";
import { companyDetails } from "@/lib/company";

/**
 * "Bel Norra" in every header (norra-design board 4). With SUPPORT_PHONE_NUMBER
 * set it is a `tel:` link; otherwise the placeholder number from the company
 * details is shown and the link goes to `fallbackHref`, so nobody dials a
 * made-up number.
 */
export async function callNorra(fallbackHref: string): Promise<CallNorra> {
  const t = await getTranslations("Common.call");
  const { phone } = companyDetails();
  return {
    label: t("label"),
    shortLabel: t("short"),
    number: phone.number,
    href: phone.href ?? fallbackHref,
  };
}
