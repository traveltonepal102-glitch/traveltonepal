/**
 * Opens a Viber chat with the number from Site settings (design: "Message on Viber"). Viber has no web address that
 * redirects like /whatsapp, so the link carries the number itself; "" while no number is set (the button is left out).
 */
export const viberUrl = (phoneDigits: string) => {
  const digits = phoneDigits.replace(/\D/g, "");
  return digits ? `viber://chat?number=%2B${digits}` : "";
};
