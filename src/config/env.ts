import { z } from "zod";

/**
 * Environment validation.
 *
 * Two schemas are kept deliberately separate:
 *
 * - `publicEnv` is inlined into the browser bundle. Every key must be read as a
 *   literal `process.env.NEXT_PUBLIC_*` expression, because Next.js performs a
 *   static text substitution at build time and cannot resolve dynamic lookups.
 * - `serverEnv` is validated lazily and must never be imported from a client
 *   component. It holds the service-role key, provider secrets and peppers.
 */

const nonEmpty = (name: string) =>
  z.string().min(1, `${name} must not be empty`);

const secret = (name: string) =>
  z
    .string()
    .min(24, `${name} must be at least 24 characters`)
    .refine(
      (value) => !value.startsWith("replace-with-"),
      `${name} still holds its placeholder value from .env.example`,
    );

const publicSchema = z.object({
  NEXT_PUBLIC_APP_NAME: nonEmpty("NEXT_PUBLIC_APP_NAME").default("Sofra"),
  NEXT_PUBLIC_APP_SHORT_NAME: nonEmpty("NEXT_PUBLIC_APP_SHORT_NAME").default("Sofra"),
  NEXT_PUBLIC_APP_DESCRIPTION: nonEmpty("NEXT_PUBLIC_APP_DESCRIPTION").default(
    "Browse the menu and pay your restaurant bill from your phone.",
  ),
  NEXT_PUBLIC_BASE_URL: z.string().url().default("http://localhost:3000"),
  NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: z.string().optional(),
});

function readPublicEnv() {
  const parsed = publicSchema.safeParse({
    NEXT_PUBLIC_APP_NAME: process.env.NEXT_PUBLIC_APP_NAME,
    NEXT_PUBLIC_APP_SHORT_NAME: process.env.NEXT_PUBLIC_APP_SHORT_NAME,
    NEXT_PUBLIC_APP_DESCRIPTION: process.env.NEXT_PUBLIC_APP_DESCRIPTION,
    NEXT_PUBLIC_BASE_URL: process.env.NEXT_PUBLIC_BASE_URL,
    NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY: process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY,
  });

  if (!parsed.success) {
    throw new Error(formatIssues("public environment", parsed.error));
  }

  return parsed.data;
}

export const publicEnv = readPublicEnv();

const serverSchema = z
  .object({
    NODE_ENV: z.enum(["development", "test", "production"]).default("development"),

    DATABASE_DRIVER: z.enum(["supabase", "memory"]).default("memory"),
    SUPABASE_URL: z.string().url().optional(),
    SUPABASE_SERVICE_ROLE_KEY: z.string().optional(),

    PAYMENT_PROVIDER: z.enum(["stripe", "mock"]).default("mock"),
    STRIPE_SECRET_KEY: z.string().optional(),
    STRIPE_WEBHOOK_SECRET: z.string().optional(),

    MOCK_POS_SHARED_SECRET: secret("MOCK_POS_SHARED_SECRET"),
    TOKEN_HASH_PEPPER: secret("TOKEN_HASH_PEPPER"),
    RATE_LIMIT_HASH_SECRET: secret("RATE_LIMIT_HASH_SECRET"),

    PAYMENT_RESERVATION_TTL_SECONDS: z.coerce.number().int().positive().default(900),
    SHARE_LINK_TTL_SECONDS: z.coerce.number().int().positive().default(14400),
    NO_SESSION_POLL_INTERVAL_MS: z.coerce.number().int().positive().default(12000),
    ACTIVE_BILL_POLL_INTERVAL_MS: z.coerce.number().int().positive().default(5000),
    MENU_REVALIDATE_SECONDS: z.coerce.number().int().nonnegative().default(300),
    MAX_TIP_BASIS_POINTS: z.coerce.number().int().positive().max(10000).default(10000),
    ENABLE_DEMO_LANDING: z
      .enum(["true", "false"])
      .default("true")
      .transform((value) => value === "true"),
  })
  .superRefine((env, ctx) => {
    if (env.DATABASE_DRIVER === "supabase") {
      for (const key of ["SUPABASE_URL", "SUPABASE_SERVICE_ROLE_KEY"] as const) {
        if (!env[key]) {
          ctx.addIssue({
            code: z.ZodIssueCode.custom,
            path: [key],
            message: `${key} is required when DATABASE_DRIVER=supabase`,
          });
        }
      }
    }

    if (env.PAYMENT_PROVIDER !== "stripe") {
      return;
    }

    for (const key of ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET"] as const) {
      if (!env[key]) {
        ctx.addIssue({
          code: z.ZodIssueCode.custom,
          path: [key],
          message: `${key} is required when PAYMENT_PROVIDER=stripe`,
        });
      }
    }

    if (!process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"],
        message: "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY is required when PAYMENT_PROVIDER=stripe",
      });
    }

    // This prototype must never be pointed at live money by accident.
    if (env.STRIPE_SECRET_KEY?.startsWith("sk_live_")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["STRIPE_SECRET_KEY"],
        message: "Live Stripe keys are rejected; use a test key (sk_test_...)",
      });
    }

    if (process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY?.startsWith("pk_live_")) {
      ctx.addIssue({
        code: z.ZodIssueCode.custom,
        path: ["NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"],
        message: "Live Stripe keys are rejected; use a test key (pk_test_...)",
      });
    }
  });

export type ServerEnv = z.infer<typeof serverSchema>;

let cachedServerEnv: ServerEnv | undefined;

/**
 * Validates and returns the server environment.
 *
 * Throws on the first access if configuration is invalid, so a misconfigured
 * deployment fails loudly at startup rather than halfway through a payment.
 */
export function getServerEnv(): ServerEnv {
  if (typeof window !== "undefined") {
    throw new Error("getServerEnv() must not be called from the browser");
  }

  if (cachedServerEnv) {
    return cachedServerEnv;
  }

  const parsed = serverSchema.safeParse(process.env);

  if (!parsed.success) {
    throw new Error(formatIssues("server environment", parsed.error));
  }

  cachedServerEnv = parsed.data;
  return cachedServerEnv;
}

function formatIssues(scope: string, error: z.ZodError): string {
  const lines = error.issues.map((issue) => {
    const path = issue.path.join(".") || "(root)";
    return `  - ${path}: ${issue.message}`;
  });

  return [
    `Invalid ${scope}. Check .env.local against .env.example.`,
    ...lines,
  ].join("\n");
}
