"use client";

import { useState } from "react";

import { buttonClass } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { BLOG_ARTICLE_WORDS } from "../blogArticleWords";

/**
 * "Share": the phone's own share sheet where there is one, else the page's address copied. A copy the browser refuses
 * says so instead of claiming it worked.
 */
export const ShareButton = ({ title }: { title: string }) => {
  const [status, setStatus] = useState("");
  const words = useWords(BLOG_ARTICLE_WORDS);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      // Closing the share sheet rejects; nothing to tell the visitor then.
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    const isCopied = await navigator.clipboard?.writeText(url).then(
      () => true,
      () => false,
    );
    setStatus(isCopied ? words.linkCopied : words.copyYourself);
  };

  return (
    <span className="flex items-center gap-2.5">
      <span role="status" className="text-fine font-semibold text-forest">
        {status}
      </span>
      <button type="button" onClick={share} className={buttonClass("outline", "small")}>
        <TrailIcon name="share" size={15} />
        {words.share}
      </button>
    </span>
  );
};
