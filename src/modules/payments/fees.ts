import { addCents, applyBasisPoints, cents, subtractCents, type Cents } from "@/lib/money";

import type { FeeBreakdown, FeeConfig } from "./types";

/** Same bounds as create_application: 1 cent to €1000. */
const MIN_PRICE = 1;
const MAX_PRICE = 100_000;

/**
 * Fee components of a service price (docs/spec/03-payments.md §2, ADR-016).
 * BUSINESS RULE: a fee per party exclusive of VAT, VAT on each fee, every
 * component rounded half up to whole cents. The requester pays price + fee +
 * VAT; the provider receives price − fee − VAT. The SQL mirror
 * `payments.calculate_fees()` must give the same result (integration test).
 * @throws {RangeError} for a price outside 1 cent to €1000 or not whole cents.
 */
export function calculateFees(servicePriceCents: Cents, config: FeeConfig): FeeBreakdown {
  if (
    !Number.isSafeInteger(servicePriceCents) ||
    servicePriceCents < MIN_PRICE ||
    servicePriceCents > MAX_PRICE
  ) {
    throw new RangeError(
      `Service price must be between ${String(MIN_PRICE)} and ${String(MAX_PRICE)} cents`,
    );
  }
  const price = cents(servicePriceCents);
  const requesterFeeExcl = applyBasisPoints(price, config.requesterFeeBps);
  const requesterFeeVat = applyBasisPoints(requesterFeeExcl, config.vatBps);
  const providerFeeExcl = applyBasisPoints(price, config.providerFeeBps);
  const providerFeeVat = applyBasisPoints(providerFeeExcl, config.vatBps);
  if (providerFeeExcl + providerFeeVat > price) {
    // INVARIANT: a provider never pays to work; a configuration that would do so is refused.
    throw new RangeError("Provider fee and VAT exceed the service price");
  }
  const platformRevenueExcl = addCents(requesterFeeExcl, providerFeeExcl);
  const vatPayable = addCents(requesterFeeVat, providerFeeVat);
  return {
    servicePrice: price,
    requesterFeeExcl,
    requesterFeeVat,
    requesterTotal: addCents(addCents(price, requesterFeeExcl), requesterFeeVat),
    providerFeeExcl,
    providerFeeVat,
    providerPayout: subtractCents(subtractCents(price, providerFeeExcl), providerFeeVat),
    platformRevenueExcl,
    vatPayable,
    platformTotal: addCents(platformRevenueExcl, vatPayable),
  };
}
