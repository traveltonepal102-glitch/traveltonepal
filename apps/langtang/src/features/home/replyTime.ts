/** "Usually replies within a few hours" → "Within a few hours": after "Quick reply:" the verb would repeat. */
export const replyTimeText = (reply = "") => {
  const text = reply.trim().replace(/^(usually\s+)?(we\s+)?(reply|replies)\s+/i, "");
  return text ? text.charAt(0).toUpperCase() + text.slice(1) : "";
};
