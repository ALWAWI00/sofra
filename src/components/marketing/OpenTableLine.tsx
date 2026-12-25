/**
 * "The Open Table Line" — the brand's graphic motif.
 *
 * A single unbroken curve ending in a leaf: connection, flow, together,
 * effortless. It is decorative, so it is hidden from assistive technology.
 */
export function OpenTableLine(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      viewBox="0 0 640 120"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden="true"
      focusable="false"
    >
      <path
        d="M0 86C96 86 128 22 224 22S352 98 448 98s96-56 192-56"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.5"
      />
      {/* Leaf, sitting on the end of the line. */}
      <path
        d="M612 42c0-11 9-20 20-20 0 11-9 20-20 20Z"
        fill="currentColor"
        opacity="0.75"
      />
      <path
        d="M612 42c-11 0-20-9-20-20 11 0 20 9 20 20Z"
        fill="currentColor"
        opacity="0.45"
      />
    </svg>
  );
}
