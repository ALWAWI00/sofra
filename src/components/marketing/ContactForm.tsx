"use client";

import { useId, useState } from "react";

/**
 * Contact form.
 *
 * The marketing site is exported as static files, so there is no server to
 * post to. Rather than pull in a third-party form service — and hand a
 * restaurant owner's details to a company nobody asked about — this composes
 * a message and hands it to the visitor's own email client. Nothing is
 * transmitted anywhere until they press send themselves.
 *
 * `labels` is passed in rather than read from the dictionary here, because a
 * client component should not pull both languages into the browser bundle.
 */
export type ContactFormLabels = {
  name: string;
  restaurant: string;
  email: string;
  phone: string;
  branches: string;
  message: string;
  optional: string;
  submit: string;
  note: string;
};

type Field = {
  key: keyof Omit<ContactFormLabels, "optional" | "submit" | "note">;
  type: "text" | "email" | "tel" | "number";
  required: boolean;
  autoComplete?: string;
};

const fields: ReadonlyArray<Field> = [
  { key: "name", type: "text", required: true, autoComplete: "name" },
  { key: "restaurant", type: "text", required: true, autoComplete: "organization" },
  { key: "email", type: "email", required: true, autoComplete: "email" },
  { key: "phone", type: "tel", required: false, autoComplete: "tel" },
  { key: "branches", type: "number", required: false },
];

export function ContactForm({
  to,
  subject,
  labels,
}: {
  to: string;
  subject: string;
  labels: ContactFormLabels;
}) {
  const formId = useId();
  const [values, setValues] = useState<Record<string, string>>({});

  function set(key: string, value: string) {
    setValues((previous) => ({ ...previous, [key]: value }));
  }

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    const lines = [
      ...fields.map((field) => `${labels[field.key]}: ${values[field.key] ?? ""}`),
      "",
      labels.message,
      values.message ?? "",
    ];

    const href = `mailto:${to}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(
      lines.join("\n"),
    )}`;

    window.location.href = href;
  }

  const inputClass =
    "mt-2 w-full rounded-button border border-line bg-surface px-4 py-3 text-base text-ink transition-colors placeholder:text-ink-subtle focus:border-brand-forest";

  return (
    <form onSubmit={handleSubmit} className="grid gap-5 sm:grid-cols-2">
      {fields.map((field) => (
        <div
          key={field.key}
          className={field.key === "name" || field.key === "restaurant" ? "" : "sm:col-span-1"}
        >
          <label
            htmlFor={`${formId}-${field.key}`}
            className="text-sm font-medium text-brand-forest"
          >
            {labels[field.key]}
            {field.required ? null : (
              <span className="ms-1.5 text-xs font-normal text-ink-subtle">
                ({labels.optional})
              </span>
            )}
          </label>
          <input
            id={`${formId}-${field.key}`}
            name={field.key}
            type={field.type}
            required={field.required}
            autoComplete={field.autoComplete}
            min={field.type === "number" ? 1 : undefined}
            value={values[field.key] ?? ""}
            onChange={(event) => set(field.key, event.target.value)}
            className={inputClass}
          />
        </div>
      ))}

      <div className="sm:col-span-2">
        <label
          htmlFor={`${formId}-message`}
          className="text-sm font-medium text-brand-forest"
        >
          {labels.message}
        </label>
        <textarea
          id={`${formId}-message`}
          name="message"
          rows={5}
          value={values.message ?? ""}
          onChange={(event) => set("message", event.target.value)}
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="inline-flex min-h-action items-center rounded-button bg-brand-forest px-8 py-4 text-base font-medium text-brand-ivory transition-opacity hover:opacity-90"
        >
          {labels.submit}
        </button>
        <p className="mt-4 max-w-prose text-sm leading-relaxed text-ink-subtle">
          {labels.note}
        </p>
      </div>
    </form>
  );
}
