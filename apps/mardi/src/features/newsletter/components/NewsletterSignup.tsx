"use client";

import type { FormEvent } from "react";
import { useId, useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { subscribeToNewsletter } from "../actions";
import { NEWSLETTER_WORDS } from "../newsletterWords";
import { newsletterSchema, problemOf } from "../schema";
import type { NewsletterResult } from "../schema";

const UNREACHABLE: NewsletterResult = { status: "error", problem: "unreachable" };
const INPUT =
  "min-h-11 min-w-0 flex-1 rounded-full border border-solid border-night-field-line bg-night-field px-3.5 font-[inherit] text-[15px] text-snow placeholder:text-on-night-muted focus-visible:border-sun";

/** The footer's newsletter sign-up (design: footer, "Newsletter"): an email address, then Brevo's double opt-in (confirm from the inbox). */
export const NewsletterSignup = () => {
  const language = useLanguage();
  const words = NEWSLETTER_WORDS[language];
  const titleId = useId();
  const emailId = useId();
  const errorId = useId();
  const [result, setResult] = useState<NewsletterResult | null>(null);
  const [isSending, setIsSending] = useState(false);

  const onSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (isSending) return;
    // The page's language: Brevo sends them back to its "You're subscribed" page.
    const fields = { ...Object.fromEntries(new FormData(event.currentTarget)), language };
    // The same check as the server's, so a typo is caught before the round trip.
    const checked = newsletterSchema.safeParse(fields);
    if (!checked.success) return setResult({ status: "error", problem: problemOf(checked.error) });
    setIsSending(true);
    setResult(await subscribeToNewsletter(fields).catch(() => UNREACHABLE));
    setIsSending(false);
  };

  const error = result?.status === "error" ? words.problems[result.problem] : undefined;

  return (
    <form noValidate onSubmit={onSubmit} aria-labelledby={titleId} className="mt-4.5 max-w-90">
      <p id={titleId} className="eyebrow text-on-night-muted">
        {words.title}
      </p>
      {result?.status === "confirmation-sent" ? (
        <p role="status" className="mt-2 flex items-start gap-2 text-small text-snow">
          <TrailIcon name="check" className="mt-0.5 text-sun" />
          {words.almostDone}
        </p>
      ) : (
        <>
          <div className="mt-2 flex gap-2">
            <label htmlFor={emailId} className="sr-only">
              {words.emailLabel}
            </label>
            <input
              id={emailId}
              name="email"
              type="email"
              required
              autoComplete="email"
              placeholder={words.emailPlaceholder}
              aria-invalid={error ? true : undefined}
              aria-describedby={error ? errorId : undefined}
              className={INPUT}
            />
            <button type="submit" disabled={isSending} className={`${buttonClass("sun", "small")} flex-none`}>
              {isSending ? words.sending : words.subscribe}
            </button>
          </div>
          {/* Honeypot: hidden from people and screen readers; bots that fill it in are ignored. */}
          <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="hidden" />
          {error && (
            <p id={errorId} role="alert" className="mt-2 text-small font-semibold text-on-ink-error">
              {error}
            </p>
          )}
        </>
      )}
    </form>
  );
};
