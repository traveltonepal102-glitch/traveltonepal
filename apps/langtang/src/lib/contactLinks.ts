import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";

import { sitePath } from "./routes";

/** The WhatsApp link ("/whatsapp/?text=…"), written as this website writes its addresses, so a click takes no extra redirect. */
export const whatsAppUrl = (...args: Parameters<typeof getWhatsAppUrl>) => sitePath(getWhatsAppUrl(...args));

/** The email link ("/email/?subject=…"), written the same way. */
export const emailUrl = (...args: Parameters<typeof getEmailUrl>) => sitePath(getEmailUrl(...args));
