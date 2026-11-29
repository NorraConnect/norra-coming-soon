/**
 * Branded identifier types. A `BookingId` cannot be passed where a `UserId` is
 * expected, which catches a whole class of mix-ups at compile time.
 */

declare const brand: unique symbol;

/** Nominal typing helper: `Brand<string, "UserId">` is a string that only `asUserId` produces. */
export type Brand<T, Name extends string> = T & { readonly [brand]: Name };

export type UserId = Brand<string, "UserId">;
export type CareRecipientId = Brand<string, "CareRecipientId">;
export type HelpRequestId = Brand<string, "HelpRequestId">;
export type ApplicationId = Brand<string, "ApplicationId">;
export type BookingId = Brand<string, "BookingId">;
export type PaymentId = Brand<string, "PaymentId">;
export type IncidentId = Brand<string, "IncidentId">;
export type PayoutId = Brand<string, "PayoutId">;
export type RefundId = Brand<string, "RefundId">;

const UUID_PATTERN = /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i;

/** True when `value` is a syntactically valid UUID (any version). */
export function isUuid(value: string): boolean {
  return UUID_PATTERN.test(value);
}

function assertUuid(value: string, name: string): string {
  if (!isUuid(value)) {
    throw new TypeError(`Invalid ${name}: expected a UUID`);
  }
  return value;
}

/** @throws {TypeError} when `value` is not a UUID. */
export const asUserId = (value: string): UserId => assertUuid(value, "UserId") as UserId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asCareRecipientId = (value: string): CareRecipientId =>
  assertUuid(value, "CareRecipientId") as CareRecipientId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asHelpRequestId = (value: string): HelpRequestId =>
  assertUuid(value, "HelpRequestId") as HelpRequestId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asApplicationId = (value: string): ApplicationId =>
  assertUuid(value, "ApplicationId") as ApplicationId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asBookingId = (value: string): BookingId =>
  assertUuid(value, "BookingId") as BookingId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asPaymentId = (value: string): PaymentId =>
  assertUuid(value, "PaymentId") as PaymentId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asIncidentId = (value: string): IncidentId =>
  assertUuid(value, "IncidentId") as IncidentId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asPayoutId = (value: string): PayoutId => assertUuid(value, "PayoutId") as PayoutId;
/** @throws {TypeError} when `value` is not a UUID. */
export const asRefundId = (value: string): RefundId => assertUuid(value, "RefundId") as RefundId;
