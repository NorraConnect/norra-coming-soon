import { cents, formatEuro } from "@/lib/money";
import { calculateFees } from "@/modules/payments/fees";
import type { FeeConfig } from "@/modules/payments/types";

import { CATEGORIES, CANCELLATION_POLICY, FEE_CONFIG, PRICE_BAND, type ServiceCategory } from "./data";

/** A cost example on the website (W1, W4, W6), computed with the platform's fee rules. */
export interface CostExample {
  readonly price: string;
  readonly requesterFeeExcl: string;
  readonly requesterFeeVat: string;
  readonly requesterFee: string;
  readonly requesterTotal: string;
  readonly providerFee: string;
  readonly providerPayout: string;
  readonly platformTotal: string;
}

/** The fee settings of the platform (copied into ./data.ts). */
export function getCurrentFeeConfig(): Promise<FeeConfig> {
  return Promise.resolve(FEE_CONFIG);
}

/** The fee example for a price, formatted as on the pay screen of the platform. */
export async function costExample(priceCents: number): Promise<CostExample> {
  const fees = calculateFees(cents(priceCents), await getCurrentFeeConfig());
  return {
    price: formatEuro(fees.servicePrice),
    requesterFeeExcl: formatEuro(fees.requesterFeeExcl),
    requesterFeeVat: formatEuro(fees.requesterFeeVat),
    requesterFee: formatEuro(fees.requesterFeeExcl + fees.requesterFeeVat),
    requesterTotal: formatEuro(fees.requesterTotal),
    providerFee: formatEuro(fees.providerFeeExcl + fees.providerFeeVat),
    providerPayout: formatEuro(fees.providerPayout),
    platformTotal: formatEuro(fees.platformTotal),
  };
}

/** The service fees as percentages for the website texts ("Norra rekent 10% servicekosten"). */
export function feePercentages(): Promise<{ requester: number; provider: number }> {
  return Promise.resolve({
    requester: FEE_CONFIG.requesterFeeBps / 100,
    provider: FEE_CONFIG.providerFeeBps / 100,
  });
}

/** The usual price per hour, in whole euros (€ 16 tot € 22). */
export function hourlyBand(): Promise<{ min: number; max: number }> {
  return Promise.resolve({ min: PRICE_BAND.minCentsPerHour / 100, max: PRICE_BAND.maxCentsPerHour / 100 });
}

/** The six kinds of help with name, short description, minimum age and review flag. */
export function kindsOfHelp(): Promise<readonly ServiceCategory[]> {
  return Promise.resolve(CATEGORIES);
}

/** The cancellation rules as on the pay screen of the platform. */
export function cancellationHours(): Promise<{
  fullHours: number;
  lateHours: number;
  compensationPct: number;
}> {
  return Promise.resolve(CANCELLATION_POLICY);
}

/** Hours to pay after the provider confirmed, for "U betaalt binnen … uur". */
export function paymentTimeoutHours(): Promise<number> {
  return Promise.resolve(24);
}
