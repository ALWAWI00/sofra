import { type CurrencyCode, getCurrencyConfig } from "./currency";

export { type CurrencyCode, type CurrencyConfig, getCurrencyConfig, isCurrencyCode } from "./currency";

/**
 * An amount of money, held as integer minor units.
 *
 * Binary floating point cannot represent most decimal fractions exactly, so it
 * is never used for authoritative amounts: `0.1 + 0.2 !== 0.3`. Every value
 * here is a whole number of fils or piastres, and the currency's exponent is
 * applied only at the edges — parsing input and formatting output.
 */
export type Money = {
  readonly currency: CurrencyCode;
  readonly amountMinor: number;
};

/** Constructs a Money value, rejecting anything that is not a safe whole amount. */
export function money(amountMinor: number, currency: CurrencyCode): Money {
  if (!Number.isSafeInteger(amountMinor)) {
    throw new RangeError(
      `Amount must be a safe integer number of minor units, received ${amountMinor}`,
    );
  }

  if (amountMinor < 0) {
    throw new RangeError(`Amount must not be negative, received ${amountMinor}`);
  }

  // Validates the currency as a side effect.
  getCurrencyConfig(currency);

  return { currency, amountMinor };
}

export function zero(currency: CurrencyCode): Money {
  return money(0, currency);
}

/**
 * Parses a decimal string into minor units without touching floating point.
 *
 * The string is split on the decimal point and reassembled as digits, so
 * "24.650" becomes 24650 by concatenation rather than by multiplication.
 */
export function parseMoneyInput(input: string, currency: CurrencyCode): Money {
  const { exponent } = getCurrencyConfig(currency);
  const trimmed = input.trim();

  // Deliberately strict: ASCII digits, at most one point, no sign, no
  // separators, no exponent notation. Anything else is a typo or an attack.
  if (!/^\d+(\.\d+)?$/.test(trimmed)) {
    throw new TypeError(`"${input}" is not a valid ${currency} amount`);
  }

  const [whole = "", fraction = ""] = trimmed.split(".");

  if (fraction.length > exponent) {
    throw new RangeError(
      `${currency} allows at most ${exponent} decimal places, received "${input}"`,
    );
  }

  const minor = `${whole}${fraction.padEnd(exponent, "0")}`;
  const amountMinor = Number(minor);

  if (!Number.isSafeInteger(amountMinor)) {
    throw new RangeError(`"${input}" is too large to represent exactly`);
  }

  return money(amountMinor, currency);
}

function assertSameCurrency(a: Money, b: Money): void {
  if (a.currency !== b.currency) {
    throw new TypeError(
      `Cannot combine different currencies: ${a.currency} and ${b.currency}`,
    );
  }
}

export function addMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);
  return money(a.amountMinor + b.amountMinor, a.currency);
}

export function subtractMoney(a: Money, b: Money): Money {
  assertSameCurrency(a, b);

  if (b.amountMinor > a.amountMinor) {
    throw new RangeError(
      `Subtracting ${b.amountMinor} from ${a.amountMinor} would produce a negative amount`,
    );
  }

  return money(a.amountMinor - b.amountMinor, a.currency);
}

export function compareMoney(a: Money, b: Money): number {
  assertSameCurrency(a, b);
  return a.amountMinor - b.amountMinor;
}

export function sumMoney(amounts: readonly Money[], currency: CurrencyCode): Money {
  return amounts.reduce<Money>((total, amount) => addMoney(total, amount), zero(currency));
}

/**
 * Calculates a tip from a rate in basis points (1% = 100 bp).
 *
 * Rounds down, so a tip is never larger than the guest asked for. BigInt is
 * used for the intermediate product because `amountMinor * basisPoints` can
 * exceed safe integer range even when both operands are reasonable.
 */
export function calculatePercentageTip(base: Money, basisPoints: number): Money {
  if (!Number.isSafeInteger(basisPoints) || basisPoints < 0) {
    throw new RangeError(
      `Tip basis points must be a non-negative integer, received ${basisPoints}`,
    );
  }

  const tip = (BigInt(base.amountMinor) * BigInt(basisPoints)) / 10000n;

  return money(Number(tip), base.currency);
}

/**
 * Divides an amount into equal shares.
 *
 * Integer division gives every share the same floor value and the remaining
 * minor units go to the final share, so the shares always sum exactly to the
 * original amount. Under-reserving is safe; over-reserving is not, because it
 * would let a table pay more than its bill.
 */
export function calculateEqualShares(total: Money, people: number): Money[] {
  if (!Number.isSafeInteger(people) || people < 1) {
    throw new RangeError(`Party size must be a positive integer, received ${people}`);
  }

  const base = Math.floor(total.amountMinor / people);
  const remainder = total.amountMinor - base * people;

  return Array.from({ length: people }, (_unused, index) =>
    money(index === people - 1 ? base + remainder : base, total.currency),
  );
}

/**
 * Formats an amount for display, always at the currency's full precision so
 * that JOD 24.600 never renders as "24.6".
 */
export function formatMoney(amount: Money, locale = "en"): string {
  const { exponent } = getCurrencyConfig(amount.currency);
  const { minorUnitsPerMajor } = getCurrencyConfig(amount.currency);

  const formatted = new Intl.NumberFormat(locale, {
    style: "currency",
    currency: amount.currency,
    currencyDisplay: "code",
    minimumFractionDigits: exponent,
    maximumFractionDigits: exponent,
  }).format(amount.amountMinor / minorUnitsPerMajor);

  // Intl separates the code from the number with a non-breaking space, which
  // is invisible in output but breaks string comparison. Normalise it.
  return formatted.replace(/\u00a0/g, " ");
}
