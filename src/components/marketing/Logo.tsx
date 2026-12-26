import type { Locale } from "@/i18n/config";

/**
 * The mark.
 *
 * Two ideas in one square. The four corner brackets are a scanner
 * viewfinder — the thing your phone draws around a code. Inside sits a
 * fragment of a QR grid, and the module at its centre is a circle rather
 * than a square: a plate on a laid table, which is what "sofra" means.
 *
 * It is built on a 48-unit grid with no strokes thinner than 3 units, so it
 * survives being printed on a table card and shrunk to a favicon.
 */
export function LogoMark({
  title,
  ...props
}: React.SVGProps<SVGSVGElement> & { title?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role={title ? "img" : undefined}
      aria-hidden={title ? undefined : true}
      aria-label={title}
      focusable="false"
      {...props}
    >
      {/* Scanner viewfinder: four corners, deliberately not a closed box. */}
      <g
        stroke="currentColor"
        strokeWidth="3.4"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        <path d="M3 15V8a5 5 0 0 1 5-5h7" />
        <path d="M33 3h7a5 5 0 0 1 5 5v7" />
        <path d="M45 33v7a5 5 0 0 1-5 5h-7" />
        <path d="M15 45H8a5 5 0 0 1-5-5v-7" />
      </g>

      {/* QR modules. The gaps matter: a full grid reads as a chessboard. */}
      <g fill="currentColor">
        <rect x="12.5" y="12.5" width="7" height="7" rx="2" />
        <rect x="28.5" y="12.5" width="7" height="7" rx="2" />
        <rect x="12.5" y="28.5" width="7" height="7" rx="2" />
      </g>

      {/* The plate. Warm, round, and the only curve among the squares. */}
      <circle cx="32" cy="32" r="4.1" fill="var(--logo-accent, currentColor)" />
    </svg>
  );
}

/**
 * Mark plus wordmark.
 *
 * The Arabic wordmark is set in Arabic script, because a Latin "sofra"
 * beside right-to-left copy looks like a foreign brand rather than a local
 * one — and the word is Arabic to begin with.
 */
export function Logo({
  locale,
  className,
  markClassName,
  wordmarkClassName,
}: {
  locale: Locale;
  className?: string;
  markClassName?: string;
  wordmarkClassName?: string;
}) {
  return (
    <span className={className}>
      <LogoMark className={markClassName} />
      <span className={wordmarkClassName}>{locale === "ar" ? "سفرة" : "sofra"}</span>
    </span>
  );
}
