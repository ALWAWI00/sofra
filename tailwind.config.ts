import type { Config } from "tailwindcss";

/**
 * Brand-neutral design tokens.
 *
 * The restaurant accent colour is injected at runtime as CSS custom properties
 * (`--restaurant-primary` and friends) by the theme provider, so no Tailwind
 * class strings are ever generated from database values.
 */
const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          forest: "rgb(var(--brand-forest) / <alpha-value>)",
          olive: "rgb(var(--brand-olive) / <alpha-value>)",
          ivory: "rgb(var(--brand-ivory) / <alpha-value>)",
          limestone: "rgb(var(--brand-limestone) / <alpha-value>)",
          sand: "rgb(var(--brand-sand) / <alpha-value>)",
          charcoal: "rgb(var(--brand-charcoal) / <alpha-value>)",
          sage: "rgb(var(--brand-sage) / <alpha-value>)",
          saffron: "rgb(var(--brand-saffron) / <alpha-value>)",
        },
        surface: {
          DEFAULT: "rgb(var(--surface) / <alpha-value>)",
          muted: "rgb(var(--surface-muted) / <alpha-value>)",
          sunken: "rgb(var(--surface-sunken) / <alpha-value>)",
        },
        ink: {
          DEFAULT: "rgb(var(--ink) / <alpha-value>)",
          muted: "rgb(var(--ink-muted) / <alpha-value>)",
          subtle: "rgb(var(--ink-subtle) / <alpha-value>)",
        },
        line: "rgb(var(--line) / <alpha-value>)",
        accent: {
          DEFAULT: "rgb(var(--restaurant-primary) / <alpha-value>)",
          foreground: "rgb(var(--restaurant-primary-foreground) / <alpha-value>)",
          soft: "rgb(var(--restaurant-primary-soft) / <alpha-value>)",
        },
        positive: "rgb(var(--positive) / <alpha-value>)",
        critical: "rgb(var(--critical) / <alpha-value>)",
        caution: "rgb(var(--caution) / <alpha-value>)",
      },
      borderRadius: {
        button: "15px",
        card: "18px",
        sheet: "24px",
      },
      spacing: {
        gutter: "16px",
        section: "24px",
        "safe-bottom": "env(safe-area-inset-bottom)",
      },
      minHeight: {
        tap: "44px",
        action: "54px",
      },
      transitionDuration: {
        DEFAULT: "180ms",
      },
      fontFamily: {
        sans: ["var(--font-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["var(--font-display)", "ui-serif", "Georgia", "serif"],
      },
      maxWidth: {
        app: "600px",
        content: "1180px",
        prose: "68ch",
      },
      boxShadow: {
        card: "0 1px 2px rgb(15 23 42 / 0.04), 0 8px 24px -16px rgb(15 23 42 / 0.18)",
        sheet: "0 -8px 40px -12px rgb(15 23 42 / 0.28)",
        dock: "0 -1px 0 rgb(var(--line) / 1), 0 -12px 32px -24px rgb(15 23 42 / 0.35)",
      },
      keyframes: {
        "sheet-in": {
          from: { transform: "translateY(100%)" },
          to: { transform: "translateY(0)" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
        "dock-in": {
          from: { opacity: "0", transform: "translateY(12px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "100%": { transform: "translateX(100%)" },
        },
      },
      animation: {
        "sheet-in": "sheet-in 220ms cubic-bezier(0.32, 0.72, 0, 1)",
        "fade-in": "fade-in 180ms ease-out",
        "dock-in": "dock-in 260ms cubic-bezier(0.32, 0.72, 0, 1)",
        shimmer: "shimmer 1.6s infinite",
      },
    },
  },
  plugins: [],
};

export default config;
