"use client";

import type { GuideFeedbackResult, GuideVote } from "@ttn/site-data/guideFeedback";
import { useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";

import { sendBlogFeedback } from "../feedback/actions";

const OPTIONS: readonly { vote: GuideVote; label: string }[] = [
  { vote: "yes", label: "Yes" },
  { vote: "no", label: "No" },
];

const UNREACHABLE: GuideFeedbackResult = { status: "error", message: "We could not reach the server. Please try again." };

/** "Was this guide helpful?": one vote per visit. The buttons lock while it is sent, and a thank-you takes their place once it is saved; a failed vote can be tried again. */
export const BlogFeedback = ({ slug }: { slug: string }) => {
  const [vote, setVote] = useState<GuideVote | null>(null);
  const [result, setResult] = useState<GuideFeedbackResult | null>(null);
  const isSending = vote !== null && result === null;

  const send = async (picked: GuideVote) => {
    setVote(picked);
    setResult(null);
    const outcome = await sendBlogFeedback({ slug, vote: picked }).catch(() => UNREACHABLE);
    setResult(outcome);
    if (outcome.status === "error") setVote(null);
  };

  return (
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-solid border-rule-soft bg-shade px-5 py-4">
      <p id="blog-feedback-q" className="font-bold text-night">
        Was this guide helpful?
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {result?.status !== "recorded" && (
          <div role="group" aria-labelledby="blog-feedback-q" aria-busy={isSending} className="flex gap-2">
            {OPTIONS.map((option) => (
              <button
                key={option.vote}
                type="button"
                aria-pressed={option.vote === vote}
                disabled={isSending}
                onClick={() => send(option.vote)}
                className={`${buttonClass("outline", "small")} min-h-11! aria-pressed:border-forest`}
              >
                {option.label}
              </button>
            ))}
          </div>
        )}
        <p role="status" className="text-small font-bold">
          {result?.status === "recorded" && (
            <span className="inline-flex items-center gap-1.5 text-forest">
              <TrailIcon name="check" size={18} />
              Thanks for telling us
            </span>
          )}
          {result?.status === "error" && <span className="text-sun-ink">{result.message}</span>}
        </p>
      </div>
    </div>
  );
};
