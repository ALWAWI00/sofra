/**
 * Currency configuration.
 *
 * `exponent` is the number of decimal places the currency uses, and therefore
 * how many minor units make up one major unit. It is never assumed to be 2:
 * the Jordanian dinar has three, so JOD 24.650 is 24650 fils. Any arithmetic
 * that hardcodes 100 is wrong for this product's primary market.
 */
export type CurrencyCode = "JOD" | "EGP";

export type CurrencyConfig = {
  code: CurrencyCode;
  exponent: number;
  /** Minor units per major unit, derived from the exponent. */
  minorUnitsPerMajor: number;
};

const configs: Record<CurrencyCode, CurrencyConfig> = {
  // Jordanian dinar: 1 JOD = 1000 fils.
  JOD: { code: "JOD", exponent: 3, minorUnitsPerMajor: 1000 },
  // Egyptian pound: 1 EGP = 100 piastres.
  EGP: { code: "EGP", exponent: 2, minorUnitsPerMajor: 100 },
};

export function getCurrencyConfig(currency: CurrencyCode): CurrencyConfig {
  const config = configs[currency];

  if (!config) {
    throw new Error(`Unsupported currency: ${String(currency)}`);
  }

  return config;
}

export function isCurrencyCode(value: string): value is CurrencyCode {
  return Object.hasOwn(configs, value);
}
