/** "Usually replies within…" / "Wir antworten meist innerhalb…": the verb (and "usually") before the time. */
const REPLY_VERB = /^(?:usually\s+)?(?:we\s+)?(?:reply|replies)\s+|^(?:wir\s+)?(?:antworten|antwortet)\s+(?:wir\s+)?(?:meist(?:ens)?\s+|in\s+der\s+regel\s+|normalerweise\s+)?/i;

/**
 * "Usually replies within a few hours" → "Within a few hours" ("Wir antworten meist innerhalb weniger Stunden" →
 * "Innerhalb weniger Stunden"): after "Quick reply:" the verb would repeat. The text is typed in Pages › Contact.
 */
export const replyTimeText = (reply = "") => {
  const text = reply.trim().replace(REPLY_VERB, "");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
};
