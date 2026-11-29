import type { Brand } from "@/lib/ids";

/**
 * Money is always an integer amount of euro cents. Floating point never touches
 * an amount; formatting happens at the very edge (UI, e-mail).
 * BUSINESS RULE: fee percentages are expressed in basis points (bps, 1/100 of a percent).
 */
export type Cents = Brand<number, "Cents">;

/** Basis points: 1000 bps = 10%. */
export type BasisPoints = Brand<number, "BasisPoints">;

/** @throws {RangeError} when `value` is not a safe integer. */
export function cents(value: number): Cents {
  if (!Number.isSafeInteger(value)) {
    throw new RangeError(`Cents must be a safe integer, got ${String(value)}`);
  }
  return value as Cents;
}

/** @throws {RangeError} when `value` is not an integer between 0 and 10000. */
export function basisPoints(value: number): BasisPoints {
  if (!Number.isInteger(value) || value < 0 || value > 10_000) {
    throw new RangeError(`Basis points must be an integer in [0, 10000], got ${String(value)}`);
  }
  return value as BasisPoints;
}

/** Sum of two amounts in cents. @throws {RangeError} when the result is not a safe integer. */
export function addCents(a: Cents, b: Cents): Cents {
  return cents(a + b);
}

/**
 * `a - b` in cents; the result may be negative. @throws {RangeError} when it is not a safe integer.
 */
export function subtractCents(a: Cents, b: Cents): Cents {
  return cents(a - b);
}

/**
 * Rounds half up (0.5 → 1), the convention agreed for all fee components.
 * `Math.round` already rounds half away from zero for positive numbers; amounts
 * handled here are never negative, so a dedicated implementation keeps that explicit.
 */
export function roundHalfUp(value: number): number {
  if (value < 0) {
    throw new RangeError("roundHalfUp only supports non-negative values");
  }
  return Math.floor(value + 0.5);
}

/**
 * Applies a percentage in basis points to an amount, rounding half up per component.
 * Example: 2000 cents × 1000 bps = 200 cents.
 */
export function applyBasisPoints(amount: Cents, bps: BasisPoints): Cents {
  if (amount < 0) {
    throw new RangeError("applyBasisPoints only supports non-negative amounts");
  }
  return cents(roundHalfUp((amount * bps) / 10_000));
}

const euroFormatter = new Intl.NumberFormat("nl-NL", {
  style: "currency",
  currency: "EUR",
});

/** The euro sign as Intl writes it for nl-NL, e.g. before an amount field (#35). */
export const EURO_SIGN: string =
  euroFormatter.formatToParts(0).find((part) => part.type === "currency")?.value ?? "EUR";

/**
 * Formats cents as a Dutch euro string, e.g. 2242 → "€ 22,42" (Intl puts a
 * non-breaking space after the sign). The one formatter for amounts in the UI
 * and mails; the privacy export has its own plain-text variant.
 */
export function formatEuro(amount: Cents | number): string {
  return euroFormatter.format(amount / 100);
}

/** Cents as the value of a Dutch amount field, e.g. 2500 → "25,00" (no sign, no thousands). */
export function formatEuroInput(amount: Cents | number): string {
  return (amount / 100).toFixed(2).replace(".", ",");
}
