import { formatBestMonths } from "@ttn/ui/lib/bestMonths";
import type { MonthRating } from "@ttn/ui/lib/bestMonths";

import { formatDays } from "@/lib/format";

export type PriceFact = { label: string; value: string };

type PriceFactsInput = {
  days: number;
  /** The trek's "Start and finish" ("Kathmandu / Thulosyabru"): the first place is where the trek starts. */
  startFinish?: string;
  ratings?: readonly MonthRating[];
  /** Pages › Contact's WhatsApp reply time ("Usually replies within a few hours"). */
  whatsAppReply?: string;
};

/** "Usually replies within a few hours" → "Within a few hours": under the label "We reply" the verb would repeat. */
export const replyTimeText = (reply = "") => {
  const text = reply.trim().replace(/^(usually\s+)?(we\s+)?(reply|replies)\s+/i, "");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
};

/**
 * The three tiles beside the price list (design: Home, "Price and dates"): the best months from the region's ratings, the
 * length and where it starts, and how fast we reply. A tile with nothing to say is left out.
 */
export const priceFacts = ({ days, startFinish = "", ratings = [], whatsAppReply }: PriceFactsInput): PriceFact[] => {
  const start = startFinish.split("/")[0]?.trim();
  const facts = [
    { label: "Best months", value: formatBestMonths(ratings) },
    { label: "Duration", value: days > 0 ? `${formatDays(days)}${start ? `, from ${start}` : ""}` : "" },
    { label: "We reply", value: replyTimeText(whatsAppReply) },
  ];
  return facts.filter((fact) => fact.value);
};
