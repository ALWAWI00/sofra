import { describe, expect, it } from "vitest";

import { DomainError } from "@/domain/errors";
import { money } from "@/domain/money";
import {
  assertAmountIsAvailable,
  availableToPay,
  isFullySettled,
  settledTotal,
} from "@/domain/session/bill";
import type { Bill } from "@/domain/session/types";

function bill(overrides: Partial<Bill> = {}): Bill {
  const total = overrides.total ?? money(10000, "JOD");

  return {
    currency: "JOD",
    version: 1,
    lines: [],
    subtotal: total,
    serviceCharge: money(0, "JOD"),
    tax: money(0, "JOD"),
    total,
    paid: money(0, "JOD"),
    reserved: money(0, "JOD"),
    ...overrides,
  };
}

describe("availableToPay", () => {
  it("is the whole total when nothing is paid or reserved", () => {
    expect(availableToPay(bill())).toEqual(money(10000, "JOD"));
  });

  it("excludes amounts already paid", () => {
    expect(availableToPay(bill({ paid: money(4000, "JOD") }))).toEqual(money(6000, "JOD"));
  });

  it("excludes amounts another guest is currently reserving", () => {
    // The whole point of reservations: two phones must not pay the same money.
    expect(availableToPay(bill({ reserved: money(3000, "JOD") }))).toEqual(
      money(7000, "JOD"),
    );
  });

  it("excludes paid and reserved together", () => {
    const current = bill({ paid: money(4000, "JOD"), reserved: money(3000, "JOD") });
    expect(availableToPay(current)).toEqual(money(3000, "JOD"));
  });

  it("is zero, never negative, if the POS lowers the bill below what is committed", () => {
    // A waiter removing an item after payment must not produce a negative
    // available amount that the next guest could somehow 'pay'.
    const current = bill({
      total: money(5000, "JOD"),
      paid: money(4000, "JOD"),
      reserved: money(3000, "JOD"),
    });

    expect(availableToPay(current)).toEqual(money(0, "JOD"));
  });
});

describe("settledTotal", () => {
  it("adds paid and reserved", () => {
    const current = bill({ paid: money(4000, "JOD"), reserved: money(3000, "JOD") });
    expect(settledTotal(current)).toEqual(money(7000, "JOD"));
  });
});

describe("isFullySettled", () => {
  it("is false while money is still owed", () => {
    expect(isFullySettled(bill({ paid: money(9999, "JOD") }))).toBe(false);
  });

  it("is true once the paid amount covers the total", () => {
    expect(isFullySettled(bill({ paid: money(10000, "JOD") }))).toBe(true);
  });

  it("does not count reservations as settlement", () => {
    // Reserved money has not moved yet; the bill is not paid.
    expect(isFullySettled(bill({ reserved: money(10000, "JOD") }))).toBe(false);
  });
});

describe("assertAmountIsAvailable", () => {
  it("accepts an amount within what remains", () => {
    expect(() => assertAmountIsAvailable(bill(), money(10000, "JOD"))).not.toThrow();
  });

  it("rejects an amount larger than what remains", () => {
    expect(() => assertAmountIsAvailable(bill(), money(10001, "JOD"))).toThrow(DomainError);

    try {
      assertAmountIsAvailable(bill(), money(10001, "JOD"));
    } catch (error) {
      expect((error as DomainError).code).toBe("AMOUNT_UNAVAILABLE");
    }
  });

  it("rejects a zero amount", () => {
    expect(() => assertAmountIsAvailable(bill(), money(0, "JOD"))).toThrow(DomainError);
  });

  it("reports an already-settled bill distinctly from an unavailable amount", () => {
    const settled = bill({ paid: money(10000, "JOD") });

    try {
      assertAmountIsAvailable(settled, money(1000, "JOD"));
      throw new Error("expected a DomainError");
    } catch (error) {
      expect((error as DomainError).code).toBe("BILL_ALREADY_SETTLED");
    }
  });

  it("refuses to compare across currencies", () => {
    expect(() => assertAmountIsAvailable(bill(), money(100, "EGP"))).toThrow();
  });
});
