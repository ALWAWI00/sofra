import { describe, expect, it } from "vitest";

import {
  addMoney,
  calculateEqualShares,
  calculatePercentageTip,
  formatMoney,
  money,
  parseMoneyInput,
  subtractMoney,
} from "@/domain/money";

/**
 * JOD is the case that breaks naive money code: it has three decimal places,
 * so one dinar is 1000 fils, not 100. Every test below that uses JOD exists to
 * stop a hardcoded 100 creeping back in.
 */

describe("parseMoneyInput", () => {
  it("reads a three-decimal JOD amount as fils", () => {
    expect(parseMoneyInput("24.650", "JOD")).toEqual(money(24650, "JOD"));
  });

  it("reads a two-decimal EGP amount as piastres", () => {
    expect(parseMoneyInput("640.00", "EGP")).toEqual(money(64000, "EGP"));
  });

  it("pads amounts that give fewer decimals than the currency allows", () => {
    expect(parseMoneyInput("5", "JOD")).toEqual(money(5000, "JOD"));
    expect(parseMoneyInput("5.5", "JOD")).toEqual(money(5500, "JOD"));
    expect(parseMoneyInput("5.5", "EGP")).toEqual(money(550, "EGP"));
  });

  it("rejects more decimals than the currency allows rather than rounding", () => {
    expect(() => parseMoneyInput("1.2345", "JOD")).toThrow(/3 decimal/);
    expect(() => parseMoneyInput("1.234", "EGP")).toThrow(/2 decimal/);
  });

  it("rejects input that is not a plain decimal number", () => {
    for (const input of ["", " ", "abc", "1.2.3", "1,250", "1e3", "--1", "٤.٥"]) {
      expect(() => parseMoneyInput(input, "JOD")).toThrow();
    }
  });

  it("rejects negative amounts", () => {
    expect(() => parseMoneyInput("-1.000", "JOD")).toThrow();
  });

  it("does not lose precision the way floating point would", () => {
    // 0.1 + 0.2 !== 0.3 in binary floating point; minor units sidestep it.
    const total = addMoney(parseMoneyInput("0.100", "JOD"), parseMoneyInput("0.200", "JOD"));
    expect(total).toEqual(money(300, "JOD"));
    expect(formatMoney(total)).toBe("JOD 0.300");
  });
});

describe("money", () => {
  it("rejects a non-integer amount", () => {
    expect(() => money(10.5, "JOD")).toThrow();
  });

  it("rejects an amount beyond safe integer precision", () => {
    expect(() => money(Number.MAX_SAFE_INTEGER + 1, "JOD")).toThrow();
  });
});

describe("addMoney / subtractMoney", () => {
  it("adds amounts in the same currency", () => {
    expect(addMoney(money(1500, "JOD"), money(2750, "JOD"))).toEqual(money(4250, "JOD"));
  });

  it("subtracts amounts in the same currency", () => {
    expect(subtractMoney(money(4250, "JOD"), money(2750, "JOD"))).toEqual(money(1500, "JOD"));
  });

  it("refuses to mix currencies", () => {
    expect(() => addMoney(money(100, "JOD"), money(100, "EGP"))).toThrow(/currenc/i);
  });

  it("refuses to produce a negative amount", () => {
    expect(() => subtractMoney(money(100, "JOD"), money(200, "JOD"))).toThrow();
  });
});

describe("calculatePercentageTip", () => {
  it("calculates a tip in basis points, rounding down", () => {
    // 10% of JOD 24.650 is 2.465 exactly.
    expect(calculatePercentageTip(money(24650, "JOD"), 1000)).toEqual(money(2465, "JOD"));
  });

  it("never rounds a tip up past the guest's intent", () => {
    // 15% of 10 fils is 1.5 fils, which must not become 2.
    expect(calculatePercentageTip(money(10, "JOD"), 1500)).toEqual(money(1, "JOD"));
  });

  it("rejects a negative or non-integer basis-point value", () => {
    expect(() => calculatePercentageTip(money(1000, "JOD"), -1)).toThrow();
    expect(() => calculatePercentageTip(money(1000, "JOD"), 10.5)).toThrow();
  });
});

describe("calculateEqualShares", () => {
  it("splits an amount that divides evenly", () => {
    expect(calculateEqualShares(money(9000, "JOD"), 3)).toEqual([
      money(3000, "JOD"),
      money(3000, "JOD"),
      money(3000, "JOD"),
    ]);
  });

  it("gives the remainder to the final share, as the spec requires", () => {
    // JOD 10.000 / 3 → 3.333, 3.333, 3.334
    expect(calculateEqualShares(money(10000, "JOD"), 3)).toEqual([
      money(3333, "JOD"),
      money(3333, "JOD"),
      money(3334, "JOD"),
    ]);
  });

  it("never over-reserves: the shares always sum to the original amount", () => {
    for (const amount of [1, 7, 999, 10000, 24650, 100003]) {
      for (const people of [2, 3, 4, 5, 7, 11]) {
        const shares = calculateEqualShares(money(amount, "JOD"), people);
        const total = shares.reduce((sum, share) => sum + share.amountMinor, 0);
        expect(total).toBe(amount);
        expect(shares).toHaveLength(people);
      }
    }
  });

  it("rejects a party size below one", () => {
    expect(() => calculateEqualShares(money(1000, "JOD"), 0)).toThrow();
    expect(() => calculateEqualShares(money(1000, "JOD"), -2)).toThrow();
  });
});

describe("formatMoney", () => {
  it("always shows the currency's full precision", () => {
    expect(formatMoney(money(24650, "JOD"))).toBe("JOD 24.650");
    // Trailing zeros must survive: 24.600, never 24.6.
    expect(formatMoney(money(24600, "JOD"))).toBe("JOD 24.600");
    expect(formatMoney(money(64000, "EGP"))).toBe("EGP 640.00");
  });

  it("formats zero", () => {
    expect(formatMoney(money(0, "JOD"))).toBe("JOD 0.000");
  });
});
