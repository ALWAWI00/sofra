import { publicEnv } from "@/config/env";

/**
 * Product branding, resolved from configuration.
 *
 * "Sofra" is a working name. Nothing outside this module — no type, route,
 * table, CSS class or event name — may reference it, so that renaming the
 * product is a configuration change rather than a refactor.
 */
export type Brand = {
  /** Full display name, e.g. in page titles and the footer. */
  name: string;
  /** Compact name for tight spaces such as the install prompt. */
  shortName: string;
  /** One-line description used for metadata and the landing page. */
  description: string;
  /** Canonical origin, used to build absolute URLs. */
  baseUrl: string;
  /** Attribution line shown beneath the restaurant's own identity. */
  poweredBy: string;
};

export const brand: Brand = {
  name: publicEnv.NEXT_PUBLIC_APP_NAME,
  shortName: publicEnv.NEXT_PUBLIC_APP_SHORT_NAME,
  description: publicEnv.NEXT_PUBLIC_APP_DESCRIPTION,
  baseUrl: publicEnv.NEXT_PUBLIC_BASE_URL,
  poweredBy: `Powered by ${publicEnv.NEXT_PUBLIC_APP_SHORT_NAME}`,
};
