import type { NextConfig } from "next";

/**
 * Security headers that do not depend on a per-request nonce.
 * The Content-Security-Policy is generated per request in `src/middleware.ts`
 * so that it can carry a nonce instead of `'unsafe-inline'`.
 */
const baselineSecurityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  {
    key: "Permissions-Policy",
    // `payment` is kept enabled for the current origin because Stripe wallet
    // buttons (Apple Pay / Google Pay) rely on the Payment Request API.
    value: "camera=(), microphone=(), geolocation=(), interest-cohort=(), payment=(self)",
  },
  {
    key: "Strict-Transport-Security",
    value: "max-age=63072000; includeSubDomains; preload",
  },
];

/**
 * Routes that carry an opaque customer token. These must never be indexed and
 * must never leak the token through the Referer header.
 */
const tokenScopedHeaders = [
  { key: "X-Robots-Tag", value: "noindex, nofollow, noarchive" },
  { key: "Referrer-Policy", value: "no-referrer" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: {
    // Demo imagery is served from `public/`. No remote patterns are allowed by
    // default so that menu data cannot point the optimizer at arbitrary hosts.
    remotePatterns: [],
    formats: ["image/webp"],
  },
  async headers() {
    return [
      {
        source: "/:path*",
        headers: baselineSecurityHeaders,
      },
      {
        source: "/t/:path*",
        headers: tokenScopedHeaders,
      },
      {
        source: "/s/:path*",
        headers: tokenScopedHeaders,
      },
      {
        source: "/api/:path*",
        headers: [{ key: "X-Robots-Tag", value: "noindex, nofollow" }],
      },
    ];
  },
};

export default nextConfig;
