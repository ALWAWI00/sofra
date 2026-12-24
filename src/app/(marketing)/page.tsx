import { notFound } from "next/navigation";

import { brand } from "@/config/brand";
import { getServerEnv } from "@/config/env";

/**
 * Demo landing page.
 *
 * Guests never arrive here — they scan a table QR code and land on `/t/...`.
 * This exists so the deployment has something to show, and is switched off
 * with `ENABLE_DEMO_LANDING=false`.
 */

const steps = [
  {
    title: "Scan the code on your table",
    body: "The code identifies your table, so your bill is found without asking anyone.",
  },
  {
    title: "See the bill as it grows",
    body: "Every item the waiter rings up appears on your phone, with the total kept current.",
  },
  {
    title: "Split it however suits you",
    body: "Pay the whole bill, divide it evenly, or cover a specific amount.",
  },
  {
    title: "Pay and go",
    body: "Settle up from your phone. No waiting for the card machine to arrive.",
  },
];

export default function LandingPage() {
  if (!getServerEnv().ENABLE_DEMO_LANDING) {
    notFound();
  }

  return (
    <main className="app-shell">
      <section className="flex flex-col gap-4 px-gutter pb-section pt-16">
        <p className="text-sm font-medium uppercase tracking-widest text-ink-subtle">
          {brand.shortName}
        </p>
        <h1 className="text-3xl font-semibold leading-tight text-ink">
          Pay the bill from your table
        </h1>
        <p className="text-base leading-relaxed text-ink-muted">{brand.description}</p>
      </section>

      <section className="flex flex-col gap-3 px-gutter pb-section">
        <h2 className="text-xs font-semibold uppercase tracking-widest text-ink-subtle">
          How it works
        </h2>
        <ol className="flex flex-col gap-3">
          {steps.map((step, index) => (
            <li
              key={step.title}
              className="flex gap-4 rounded-card border border-line bg-surface p-4 shadow-card"
            >
              <span
                aria-hidden="true"
                className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-accent text-sm font-semibold text-accent-foreground"
              >
                {index + 1}
              </span>
              <div className="flex flex-col gap-1">
                <h3 className="text-sm font-semibold text-ink">{step.title}</h3>
                <p className="text-sm leading-relaxed text-ink-muted">{step.body}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <footer className="mt-auto border-t border-line px-gutter py-6">
        <p className="text-xs text-ink-subtle">
          {brand.poweredBy} · Prototype build, not processing real payments.
        </p>
      </footer>
    </main>
  );
}
