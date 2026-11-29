import company from "@messages/site/company.json";

/**
 * Norra's own company details in one place: every page and footer reads them
 * from `messages/site/company.json`. Without a real phone number the
 * placeholder is shown and nothing dials it.
 */
export interface CompanyDetails {
  readonly name: string;
  readonly phone: {
    /** The number as shown. */
    readonly number: string;
    /** `tel:` link, or null for the placeholder (nobody dials a made-up number). */
    readonly href: string | null;
  };
  readonly email: string;
  readonly kvk: string;
  readonly vat: string;
  readonly postalAddress: {
    readonly name: string;
    readonly street: string;
    readonly postcodeCity: string;
  };
  readonly printLine: string;
  /** Texts of the payment method logos on /kosten until the logos themselves arrive. */
  readonly paymentLogos: readonly string[];
}

/** Norra's company details. */
export function companyDetails(): CompanyDetails {
  const phone: string = company.phone;
  return {
    name: company.name,
    phone: phone
      ? { number: phone, href: `tel:${phone.replace(/[^0-9+]/g, "")}` }
      : { number: company.phonePlaceholder, href: null },
    email: company.email,
    kvk: company.kvk,
    vat: company.vat,
    postalAddress: company.postalAddress,
    printLine: company.printLine,
    paymentLogos: company.paymentLogos,
  };
}
