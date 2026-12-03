"use client";

import type { GuideVote } from "@ttn/site-data/guideFeedback";
import { useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";
import { sendBlogFeedback } from "../feedback/actions";

const VOTES: readonly GuideVote[] = ["yes", "no"];

/** What became of a vote; the failures are worded here, in the page's language (the server's message is English). */
type Outcome = "recorded" | "notSaved" | "unreachable";

/** "Was this guide helpful?": one vote per visit. The buttons lock while it is sent, and a thank-you takes their place once it is saved; a failed vote can be tried again. */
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
    <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-[10px] border border-solid border-rule-soft bg-shade px-5 py-4">
      <p id="blog-feedback-q" className="font-bold text-night">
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
                className={`${buttonClass("outline", "small")} min-h-11! aria-pressed:border-forest`}
              >
                {words[option]}
              </button>
            ))}
          </div>
        )}
        <p role="status" className="text-small font-bold">
          {result === "recorded" && (
            <span className="inline-flex items-center gap-1.5 text-forest">
              <TrailIcon name="check" size={18} />
              {words.thanks}
            </span>
          )}
          {(result === "notSaved" || result === "unreachable") && <span className="text-sun-ink">{words[result]}</span>}
        </p>
      </div>
    </div>
  );
};
