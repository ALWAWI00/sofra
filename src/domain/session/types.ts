import type { CurrencyCode, Money } from "@/domain/money";

/**
 * Core domain types.
 *
 * Names here are deliberately generic: a dining session, a bill, a payment
 * session. Nothing references the product's working name, so renaming the
 * product never reaches this layer.
 */

export type DiningSessionId = string;
export type PaymentSessionId = string;

/**
 * Lifecycle of a table's bill.
 *
 * A session begins when the waiter rings the first item into the POS, not
 * when a guest scans the code. `reconciliation_required` is the state where
 * the POS and our ledger disagree — for example the POS lowered a bill below
 * what has already been paid — and a human has to resolve it.
 */
export type DiningSessionStatus =
  | "open"
  | "partially_paid"
  | "paid"
  | "reconciliation_required"
  | "closed"
  | "cancelled";

const terminalDiningStatuses = new Set<DiningSessionStatus>(["closed", "cancelled"]);

export function isDiningSessionTerminal(status: DiningSessionStatus): boolean {
  return terminalDiningStatuses.has(status);
}

/**
 * Lifecycle of one guest's attempt to pay.
 *
 * These mirror the stages a payment provider reports. Only a verified webhook
 * may move a session to `succeeded`; the browser returning from a redirect is
 * never sufficient evidence that money moved.
 */
export type PaymentSessionStatus =
  | "created"
  | "requires_payment_method"
  | "requires_action"
  | "processing"
  | "succeeded"
  | "failed"
  | "cancelled"
  | "expired";

const settledPaymentStatuses = new Set<PaymentSessionStatus>([
  "succeeded",
  "failed",
  "cancelled",
  "expired",
]);

export function isPaymentSessionSettled(status: PaymentSessionStatus): boolean {
  return settledPaymentStatuses.has(status);
}

/** A payment session holds a reservation only while it could still succeed. */
export function holdsReservation(status: PaymentSessionStatus): boolean {
  return !settledPaymentStatuses.has(status);
}

/** How a guest chose to divide the bill. */
export type PaymentAllocation =
  | { type: "full" }
  | { type: "equal_share"; people: number; shareIndex: number }
  | { type: "custom_amount" };

/** One line of the bill, as the POS reported it. */
export type BillLine = {
  id: string;
  /** Name as the POS had it when the line was snapshotted, not a live lookup. */
  name: string;
  quantity: number;
  unitPrice: Money;
  lineTotal: Money;
};

/**
 * The authoritative bill.
 *
 * `version` increments on every POS update. A payment quotes the version it
 * was based on, so a bill that changed mid-payment is detected rather than
 * silently paid at a stale total.
 */
export type Bill = {
  currency: CurrencyCode;
  version: number;
  lines: readonly BillLine[];
  subtotal: Money;
  serviceCharge: Money;
  tax: Money;
  total: Money;
  /** Confirmed by a verified provider webhook. */
  paid: Money;
  /** Held by in-flight payment sessions that have not settled. */
  reserved: Money;
};

export type DiningSession = {
  id: DiningSessionId;
  tableId: string;
  posProvider: string;
  posCheckId: string;
  status: DiningSessionStatus;
  bill: Bill;
  openedAt: Date;
  lastPosSyncAt: Date;
  paidAt?: Date;
  closedAt?: Date;
  cancelledAt?: Date;
};

export type PaymentSession = {
  id: PaymentSessionId;
  publicId: string;
  diningSessionId: DiningSessionId;
  provider: string;
  providerPaymentId?: string;
  status: PaymentSessionStatus;
  allocation: PaymentAllocation;
  /** The bill version this payment was quoted against. */
  expectedBillVersion: number;
  billAmount: Money;
  tip: Money;
  /** Always billAmount + tip. */
  chargeAmount: Money;
  idempotencyKey: string;
  reservationExpiresAt: Date;
  failureCode?: string;
  createdAt: Date;
  succeededAt?: Date;
};
