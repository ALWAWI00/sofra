/**
 * Domain error model.
 *
 * Every failure a guest can provoke is represented here with three things: the
 * HTTP status it maps to, whether retrying could plausibly succeed, and a
 * message safe to show someone standing in a restaurant. Internal detail stays
 * in `cause` and is logged, never serialised to the client.
 */

export type DomainErrorCode =
  // 400 — the request itself is malformed.
  | "INVALID_INPUT"
  // 403 — a protected integration presented bad credentials.
  | "INTEGRATION_UNAUTHORIZED"
  // 404 — the token is unknown, or deliberately indistinguishable from unknown.
  | "TABLE_NOT_FOUND"
  | "SESSION_NOT_FOUND"
  | "PAYMENT_SESSION_NOT_FOUND"
  // 409 — someone else changed the bill underneath this request.
  | "BILL_VERSION_MISMATCH"
  | "CONCURRENCY_CONFLICT"
  // 410 — the thing existed and has since expired.
  | "SHARE_LINK_EXPIRED"
  | "RESERVATION_EXPIRED"
  // 422 — understood, but it breaks a rule of the domain.
  | "AMOUNT_UNAVAILABLE"
  | "BILL_ALREADY_SETTLED"
  | "NO_ACTIVE_SESSION"
  | "TIP_OUT_OF_RANGE"
  | "CURRENCY_UNSUPPORTED"
  // 429 / 502 / 503 — pressure and dependencies.
  | "RATE_LIMITED"
  | "POS_PROVIDER_ERROR"
  | "PAYMENT_PROVIDER_ERROR"
  | "DEPENDENCY_UNAVAILABLE";

type ErrorDefinition = {
  status: number;
  retryable: boolean;
  /** Shown to the guest. Plain language, no internals, no blame. */
  message: string;
};

const definitions: Record<DomainErrorCode, ErrorDefinition> = {
  INVALID_INPUT: {
    status: 400,
    retryable: false,
    message: "Something about that request wasn't right. Please try again.",
  },
  INTEGRATION_UNAUTHORIZED: {
    status: 403,
    retryable: false,
    message: "This integration is not authorised.",
  },
  TABLE_NOT_FOUND: {
    status: 404,
    retryable: false,
    message: "We couldn't find this table. Ask a member of staff to help.",
  },
  SESSION_NOT_FOUND: {
    status: 404,
    retryable: false,
    message: "We couldn't find this bill.",
  },
  PAYMENT_SESSION_NOT_FOUND: {
    status: 404,
    retryable: false,
    message: "We couldn't find this payment.",
  },
  BILL_VERSION_MISMATCH: {
    status: 409,
    retryable: true,
    message: "Your bill changed. Review the latest amount before paying.",
  },
  CONCURRENCY_CONFLICT: {
    status: 409,
    retryable: true,
    message: "Someone else is paying right now. Try again in a moment.",
  },
  SHARE_LINK_EXPIRED: {
    status: 410,
    retryable: false,
    message: "This link has expired. Ask for a new one.",
  },
  RESERVATION_EXPIRED: {
    status: 410,
    retryable: true,
    message: "Your payment timed out before it completed. Start again.",
  },
  AMOUNT_UNAVAILABLE: {
    status: 422,
    retryable: true,
    message: "That amount is no longer available on this bill.",
  },
  BILL_ALREADY_SETTLED: {
    status: 422,
    retryable: false,
    message: "This bill has already been paid in full.",
  },
  NO_ACTIVE_SESSION: {
    status: 422,
    retryable: true,
    message: "There's no open bill for this table yet.",
  },
  TIP_OUT_OF_RANGE: {
    status: 422,
    retryable: false,
    message: "That tip amount isn't allowed.",
  },
  CURRENCY_UNSUPPORTED: {
    status: 422,
    retryable: false,
    message: "This currency can't be processed right now.",
  },
  RATE_LIMITED: {
    status: 429,
    retryable: true,
    message: "Too many attempts. Wait a moment and try again.",
  },
  POS_PROVIDER_ERROR: {
    status: 502,
    retryable: true,
    message: "We couldn't reach the restaurant's system. Try again shortly.",
  },
  PAYMENT_PROVIDER_ERROR: {
    status: 502,
    retryable: true,
    message: "The payment provider didn't respond. Try again shortly.",
  },
  DEPENDENCY_UNAVAILABLE: {
    status: 503,
    retryable: true,
    message: "The service is temporarily unavailable. Try again shortly.",
  },
};

/** The error body returned to clients. It never carries internal detail. */
export type SerialisedDomainError = {
  code: DomainErrorCode;
  message: string;
  retryable: boolean;
};

export class DomainError extends Error {
  readonly code: DomainErrorCode;
  readonly status: number;
  readonly retryable: boolean;
  /** Safe to display. `message` may carry internal context for logs. */
  readonly guestMessage: string;

  constructor(
    code: DomainErrorCode,
    options: { internalMessage?: string; cause?: unknown } = {},
  ) {
    const definition = definitions[code];

    super(options.internalMessage ?? definition.message, { cause: options.cause });

    this.name = "DomainError";
    this.code = code;
    this.status = definition.status;
    this.retryable = definition.retryable;
    this.guestMessage = definition.message;
  }

  toJSON(): SerialisedDomainError {
    return { code: this.code, message: this.guestMessage, retryable: this.retryable };
  }
}

export function isDomainError(error: unknown): error is DomainError {
  return error instanceof DomainError;
}

/**
 * Converts anything thrown into a serialisable error.
 *
 * An unrecognised throw becomes a generic 503 rather than leaking its message,
 * because unexpected errors are the ones most likely to contain internals.
 */
export function toSerialisedError(error: unknown): {
  status: number;
  body: SerialisedDomainError;
} {
  if (isDomainError(error)) {
    return { status: error.status, body: error.toJSON() };
  }

  const fallback = new DomainError("DEPENDENCY_UNAVAILABLE", { cause: error });
  return { status: fallback.status, body: fallback.toJSON() };
}
