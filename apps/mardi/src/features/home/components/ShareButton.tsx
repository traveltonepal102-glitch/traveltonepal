"use client";

import { useState } from "react";

import { TrailIcon } from "@/components/ui/TrailIcon";
import { useWords } from "@/lib/i18n/useWords";

import { CLIENT_WORDS } from "../words/clientWords";
import { OUTLINE_PILL_SM } from "./contentStyles";

/**
 * "Share" (design: the title row): the phone's or browser's own share sheet where there is one, else the page's
 * address copied, with "Link copied" for a moment (read out to screen readers too).
 */
export const ShareButton = ({ title }: { title: string }) => {
  const words = useWords(CLIENT_WORDS).share;
  const [isCopied, setIsCopied] = useState(false);

  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      // Closing the share sheet rejects: nothing to do.
      await navigator.share({ title, url }).catch(() => undefined);
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setIsCopied(true);
      window.setTimeout(() => setIsCopied(false), 2500);
    } catch {
      // No clipboard (an old browser or a page without permission): the address bar still has the link.
    }
  };

  return (
    <button type="button" onClick={share} className={OUTLINE_PILL_SM}>
      <TrailIcon name="nodes" size={16} />
      <span aria-live="polite">{isCopied ? words.copied : words.idle}</span>
    </button>
  );
};
