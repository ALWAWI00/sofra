import { DomainError } from "@/domain/errors";
import { addMoney, compareMoney, money, type Money } from "@/domain/money";

import type { Bill } from "./types";

/**
 * Bill arithmetic.
 *
 * Two guests at the same table can reach the payment screen at the same
 * moment. Everything here is written so that the money each one can claim is
 * computed from the same three figures — total, paid, reserved — and so that
 * their sum can never exceed the bill.
 */

/** Money that has been paid or is being held by an in-flight payment. */
export function settledTotal(bill: Bill): Money {
  return addMoney(bill.paid, bill.reserved);
}

/**
 * What a guest may still claim.
 *
 * Clamped at zero: if the POS lowers a bill below what is already committed,
 * the shortfall is a reconciliation problem for staff, not a negative figure
 * for the next guest to act on.
 */
export function availableToPay(bill: Bill): Money {
  const committed = settledTotal(bill);

  if (committed.amountMinor >= bill.total.amountMinor) {
    return money(0, bill.currency);
  }

  return money(bill.total.amountMinor - committed.amountMinor, bill.currency);
}

/**
 * Whether the bill is paid off.
 *
 * Reservations deliberately do not count: money that is merely held has not
 * moved, and the table is not settled until a provider webhook confirms it.
 */
export function isFullySettled(bill: Bill): boolean {
  return bill.paid.amountMinor >= bill.total.amountMinor;
}

/**
 * Guards a requested payment amount against the bill.
 *
 * This is advisory only. It makes the guest's screen honest, but the binding
 * check happens inside the database transaction that creates the reservation,
 * because only there is the read of `available` atomic with the write.
 */
export function assertAmountIsAvailable(bill: Bill, requested: Money): void {
  if (requested.currency !== bill.currency) {
    throw new DomainError("CURRENCY_UNSUPPORTED", {
      internalMessage: `Requested ${requested.currency} against a ${bill.currency} bill`,
    });
  }

  if (requested.amountMinor <= 0) {
    throw new DomainError("INVALID_INPUT", {
      internalMessage: "Payment amount must be greater than zero",
    });
  }

  if (isFullySettled(bill)) {
    throw new DomainError("BILL_ALREADY_SETTLED");
  }

  if (compareMoney(requested, availableToPay(bill)) > 0) {
    throw new DomainError("AMOUNT_UNAVAILABLE", {
      internalMessage:
        `Requested ${requested.amountMinor} but only ` +
        `${availableToPay(bill).amountMinor} is available`,
    });
  }
}

/**
 * Rejects a payment quoted against a bill that has since changed.
 *
 * The guest must see the new total before paying: an item added while they
 * were on the split screen changes what "the whole bill" means.
 */
export function assertBillVersion(bill: Bill, expectedVersion: number): void {
  if (bill.version !== expectedVersion) {
    throw new DomainError("BILL_VERSION_MISMATCH", {
      internalMessage: `Bill is at version ${bill.version}, request quoted ${expectedVersion}`,
    });
  }
}
