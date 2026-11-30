"use client";

import type { GuideVote } from "@ttn/site-data/guideFeedback";
import { useState } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import { sendBlogFeedback } from "../feedback/actions";

const VOTES: readonly GuideVote[] = ["yes", "no"];

/** What became of a vote; the failures are worded here, in the page's language (the server's message is English). */
type Outcome = "recorded" | "notSaved" | "unreachable";

/** "Was this helpful?": one vote per visit. The buttons lock while it is sent, and a thank-you takes their place once it is saved; a failed vote can be tried again. */
export const BlogFeedback = ({ slug }: { slug: string }) => {
  const [vote, setVote] = useState<GuideVote | null>(null);
  const [result, setResult] = useState<Outcome | null>(null);
  const words = useWords(BLOG_ARTICLE_WORDS);
  const isSending = vote !== null && result === null;

  const send = async (picked: GuideVote) => {
    setVote(picked);
    setResult(null);
    const outcome = await sendBlogFeedback({ slug, vote: picked }).then(
      (sent): Outcome => (sent.status === "recorded" ? "recorded" : "notSaved"),
      (): Outcome => "unreachable",
    );
    setResult(outcome);
    if (outcome !== "recorded") setVote(null);
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-4 gap-y-2 rounded-2xl bg-cream px-5 py-4">
      <p id="blog-feedback-q" className="font-semibold text-ink">
        {words.helpful}
      </p>
      <div className="flex flex-wrap items-center gap-3">
        {result !== "recorded" && (
          <div role="group" aria-labelledby="blog-feedback-q" aria-busy={isSending} className="flex gap-2">
            {VOTES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === vote}
                disabled={isSending}
                onClick={() => send(option)}
                className="inline-flex min-h-11 min-w-16 cursor-pointer items-center justify-center rounded-[10px] border border-solid border-field bg-snow px-4 font-semibold text-ink enabled:hover:border-maroon enabled:hover:text-maroon disabled:cursor-wait disabled:opacity-60"
              >
                {words[option]}
              </button>
            ))}
          </div>
        )}
        <p role="status" className="text-[15px] leading-5.5 font-semibold">
          {result === "recorded" && (
            <span className="inline-flex items-center gap-1.5 text-maroon">
              <TrailIcon name="check" size={18} />
              {words.thanks}
            </span>
          )}
          {(result === "notSaved" || result === "unreachable") && <span className="text-saffron-ink">{words[result]}</span>}
        </p>
      </div>
    </div>
  );
};
