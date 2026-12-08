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

/** "Was this guide helpful?" (design: a snow card with Yes and No): one vote per visit. The buttons lock while it is sent, and a thank-you takes their place once it is saved; a failed vote can be tried again. */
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
    <div className="flex min-h-23 flex-wrap items-center justify-between gap-x-4.5 gap-y-3 rounded-lg bg-snow px-6 py-5">
      {result !== "recorded" && (
        <>
          <p id="blog-feedback-q" className="text-[19px] leading-6 font-bold text-charcoal">
            {words.helpful}
          </p>
          <div role="group" aria-labelledby="blog-feedback-q" aria-busy={isSending} className="flex gap-2.5">
            {VOTES.map((option) => (
              <button
                key={option}
                type="button"
                aria-pressed={option === vote}
                disabled={isSending}
                onClick={() => send(option)}
                className="inline-flex min-h-11 min-w-20 cursor-pointer items-center justify-center rounded-full border-[1.5px] border-solid border-field bg-white px-4.5 text-[15px] font-semibold text-charcoal enabled:hover:border-rhodo enabled:hover:text-rhodo disabled:cursor-wait disabled:opacity-60"
              >
                {words[option]}
              </button>
            ))}
          </div>
        </>
      )}
      {/* Always in the page (visually hidden while empty), so screen readers announce what happened. */}
      <p role="status" className={result === "recorded" ? "text-lg leading-6 font-bold text-charcoal" : result ? "w-full text-[15px] leading-5.5 font-semibold text-rhodo" : "sr-only"}>
        {result === "recorded" && (
          <span className="inline-flex items-center gap-2.5">
            <TrailIcon name="heart" size={22} className="text-rhodo" />
            {words.thanks}
          </span>
        )}
        {(result === "notSaved" || result === "unreachable") && words[result]}
      </p>
    </div>
  );
};
