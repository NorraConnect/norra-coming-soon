import type { BasisPoints, Cents } from "@/lib/money";

/** Rates from `public.platform_fees` (03-payments §2); never hard-coded. */
export interface FeeConfig {
  readonly requesterFeeBps: BasisPoints;
  readonly providerFeeBps: BasisPoints;
  readonly vatBps: BasisPoints;
}

/** Every component of one booking's price, stored on `payments.payment`. */
export interface FeeBreakdown {
  readonly servicePrice: Cents;
  readonly requesterFeeExcl: Cents;
  readonly requesterFeeVat: Cents;
  /** What the requester pays. */
  readonly requesterTotal: Cents;
  readonly providerFeeExcl: Cents;
  readonly providerFeeVat: Cents;
  /** What the provider receives. */
  readonly providerPayout: Cents;
  readonly platformRevenueExcl: Cents;
  readonly vatPayable: Cents;
  /** Norra's share including VAT (revenue + VAT). */
  readonly platformTotal: Cents;
}

export type PaymentStatus =
  | "requires_payment"
  | "processing"
  | "held"
  | "released"
  | "partially_refunded"
  | "refunded"
  | "failed"
  | "disputed";

export type PayoutStatus = "pending" | "blocked" | "scheduled" | "paid" | "failed";

/** What the requester sees on the pay screen (TR-04 1); own amounts only. */
export interface PaymentView {
  readonly bookingId: string;
  readonly bookingStatus: string;
  readonly categoryName: string;
  /** service_categories.code, for the colour of the kind of help ("other" when unknown). */
  readonly categoryCode: string;
  /** First name + initial (01 §4). */
  readonly providerName: string;
  readonly paymentStatus: PaymentStatus;
  readonly servicePrice: Cents;
  readonly requesterFeeExcl: Cents;
  readonly requesterFeeVat: Cents;
  readonly requesterTotal: Cents;
  readonly paymentDeadlineAt: string | null;
  readonly scheduledAt: string | null;
}

/** Support queue "Betalingen" (07). */
export interface PaymentQueueRow {
  readonly bookingId: string;
  /** NR-YYYY-NNNN: the number a caller quotes to support. */
  readonly bookingReference: string;
  readonly bookingStatus: string;
  /** Kind of help (S24 "Hulp"); `null` when unknown. */
  readonly categoryName: string | null;
  readonly categoryCode: string | null;
  /** "Voornaam A." (PRIVACY: staff only, never phone, address or e-mail in the list). */
  readonly requesterName: string;
  readonly providerName: string;
  readonly paymentStatus: PaymentStatus;
  readonly payoutStatus: PayoutStatus | null;
  readonly blockedReason: string | null;
  readonly requesterTotal: Cents;
  readonly refunded: Cents;
  readonly paymentDeadlineAt: string | null;
  readonly openIssues: number;
  /** PSP events of this booking that failed 10 times in the queue (#12, "Verwerking mislukt"). */
  readonly failedEvents: number;
  /** #101: PSP outcomes amount_mismatch/booking_not_payable still waiting for a refund. */
  readonly pspAlerts: number;
  readonly updatedAt: string;
}

export interface PaymentDetail extends Omit<
  PaymentQueueRow,
  "categoryName" | "categoryCode" | "requesterName" | "providerName"
> {
  readonly servicePrice: Cents;
  readonly requesterFeeExcl: Cents;
  readonly requesterFeeVat: Cents;
  readonly providerFeeExcl: Cents;
  readonly providerFeeVat: Cents;
  readonly providerPayout: Cents;
  readonly platformRevenueExcl: Cents;
  readonly vatPayable: Cents;
  readonly attempt: number;
  readonly incidentId: string | null;
  /** When the reconciliation last compared this payment (#51); null when never. */
  readonly reconciledAt: string | null;
  /** The failed queue entries of this booking (#3, #12); codes only. */
  readonly queueFailures: readonly FailedPaymentEvent[];
  /** #101: the PSP outcomes of this booking that still need a refund; codes only. */
  readonly pspOutcomes: readonly PspOutcomeAlert[];
  /** #102: the payout failed at the PSP and a beheerder may send it again. */
  readonly payoutRetryable: boolean;
  readonly history: readonly {
    readonly entity: string;
    readonly from: string | null;
    readonly to: string;
    readonly at: string;
  }[];
  readonly refunds: readonly {
    readonly id: string;
    readonly amount: Cents;
    readonly reason: string;
    readonly status: string;
    readonly at: string;
  }[];
  readonly ledger: readonly {
    readonly key: string;
    readonly account: string;
    readonly amount: number;
    readonly at: string;
  }[];
  readonly issues: readonly {
    readonly kind: string;
    readonly expected: number;
    readonly actual: number;
    readonly resolved: boolean;
  }[];
}

/** A PSP event that failed 10 times in `payments.event_queue` (#3, #12). */
export interface FailedPaymentEvent {
  readonly queueId: number;
  /** Normalized event type, e.g. "payment.held". */
  readonly type: string;
  readonly attempts: number;
  /** Error code of the last attempt (ids and statuses only). */
  readonly lastError: string | null;
  readonly receivedAt: string;
}

/** A PSP event whose outcome left money at the PSP (#101, `payments.psp_outcome_alerts()`). */
export interface PspOutcomeAlert {
  /** Normalized event type, e.g. "payment.held". */
  readonly type: string;
  readonly outcome: "amount_mismatch" | "booking_not_payable";
  readonly processedAt: string | null;
}

export const PAYMENT_QUEUE_FILTERS = [
  "all",
  "failed",
  "processing_failed",
  "psp_outcome",
  "held",
  "blocked",
  "payout_failed",
  "completion_issue",
  "reconciliation",
] as const;
export type PaymentQueueFilter = (typeof PAYMENT_QUEUE_FILTERS)[number];

export const REFUND_REASONS = [
  "cancellation",
  "completion_issue",
  "not_delivered",
  "goodwill",
  "duplicate",
  "other",
] as const;
export type RefundReason = (typeof REFUND_REASONS)[number];
