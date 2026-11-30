import { defineWords } from "@/lib/i18n/words";

import type { HomeSectionKey } from "../types";

/**
 * The words of a trek page's frame and its later sections on the server (the top, the navy promises band, the section
 * menu that slides in, route map, "Why book with us", licences, field guide, questions, reviews, request form, booking
 * band). Messages that open WhatsApp or email are written in the page's language. German addresses the visitor as "Sie".
 */
export const TREK_PAGE_WORDS = defineWords({
  de: {
    top: {
      label: "Seitenanfang",
      home: "Startseite",
      whatsAppMessage: (trekName: string | undefined) => `Hallo! Ich möchte den ${trekName ?? "Trek"} planen.`,
      tripPdf: "Reise-PDF",
      googleReviews: (count: number) => `(${count} Google-Bewertungen)`,
    },
    promises: {
      label: "Darauf können Sie sich verlassen",
      items: [
        { title: "Genehmigungen erledigt.", text: "Das ACAP-Permit besorgen wir vor Ihrer Ankunft." },
        { title: "Guides aus der Region.", text: "Lizenziert, in Erster Hilfe geschult und fair bezahlt." },
        { title: "Ihr Tempo.", text: "Nur private Gruppen: Wir gehen im Tempo der langsamsten Person." },
      ],
    },
    menu: {
      label: "Abschnitte und Preis dieses Treks",
      sections: {
        intro: "Überblick",
        itinerary: "Reiseverlauf",
        guides: "Ihr Guide",
        inclusions: "Leistungen",
        route_map: "Routenkarte",
        pricing: "Beste Reisemonate",
        packing: "Packliste",
        reviews: "Bewertungen",
        faq: "Häufige Fragen",
      } as Partial<Record<HomeSectionKey, string>>,
      chooseDate: "Termin wählen",
    },
    routeMap: {
      eyebrow: "Ihre Route",
      open: "In Google Maps öffnen",
      pdf: "PDF-Karte herunterladen",
      gpx: "GPS-Track (GPX)",
      frameTitle: (trekName: string) => `Google-Karte zum ${trekName}`,
      /** The sentence around the link to the privacy policy: before it, the link, after it. */
      mapBy: "Karte von Google Maps. Wie Google mit Ihren Daten umgeht, lesen Sie in unserer",
      privacy: "Datenschutzerklärung",
      privacyAfter: ".",
    },
    whyBook: { eyebrow: "Direkt beim Team vor Ort buchen", title: "Warum Sie Ihren Trek bei uns buchen" },
    credentials: {
      eyebrow: "Offiziell geprüft",
      title: "Lizenzen und Registrierung",
      registration: "Tourismus-Registrierung",
      licence: "Tourismus-Lizenz",
      pan: "Steuernummer (PAN)",
      memberships: "Mitgliedschaften",
      founded: "Gegründet",
      certificate: "Registrierungsurkunde",
      viewCertificate: "Urkunde ansehen",
    },
    fieldGuide: { eyebrow: "Gut zu wissen" },
    faq: { eyebrow: "Fragen" },
    reviews: {
      eyebrow: (isAllGoogle: boolean): string => (isAllGoogle ? "Google-Bewertungen" : "Bewertungen"),
      title: "Das sagen unsere Gäste",
      count: (count: number) => `${count} Bewertungen`,
      copied: (isAllGoogle: boolean) => `Wortgetreu übernommen ${isAllGoogle ? "aus unserem Google-Profil" : "von den Bewertungsportalen"}.`,
      seeAll: "Alle bei Google ansehen",
      write: "Bewertung schreiben",
      stars: (rating: number) => `${rating} von 5 Sternen`,
      readMore: (site: string) => `Mehr bei ${site} lesen`,
    },
    request: {
      eyebrow: "Schnelle Antwort per WhatsApp",
      title: (trekName: string) => `Ihren ${trekName} buchen`,
      text: "Direkte Preise vom Team vor Ort, ohne Zwischenhändler. Füllen Sie das Formular aus – wir erstellen daraus eine fertige Nachricht, die Sie per WhatsApp oder E-Mail an uns senden.",
    },
    band: {
      eyebrow: "Bereit für den Himalaya?",
      title: (shortName: string) => `Buchen Sie den ${shortName} mit uns`,
      text: "Sie erhalten einen persönlichen Reiseverlauf, Tipps zur Packliste und einen verbindlichen Preis für Ihre Gruppe – direkt von unserem Team.",
      whatsAppMessage: (trekName: string) => `Hallo! Ich möchte den ${trekName} buchen.`,
      whatsApp: "Per WhatsApp fragen",
      chooseDate: "Termin wählen",
    },
  },
  en: {
    top: {
      label: "Top of the page",
      home: "Home",
      whatsAppMessage: (trekName: string | undefined) => `Hello! I would like to plan the ${trekName ?? "trek"}.`,
      tripPdf: "Trip PDF",
      googleReviews: (count: number) => `(${count} Google reviews)`,
    },
    promises: {
      label: "What you can count on",
      items: [
        { title: "Permits handled.", text: "We get your ACAP permit before you arrive." },
        { title: "Guides from the region.", text: "Licensed, first-aid trained and fairly paid." },
        { title: "Your pace.", text: "Private groups only: we walk at the pace of the slowest trekker." },
      ],
    },
    menu: {
      label: "This trek's sections and price",
      sections: {
        intro: "Overview",
        itinerary: "Itinerary",
        guides: "Your guide",
        inclusions: "What’s included",
        route_map: "Route map",
        pricing: "Best months",
        packing: "Packing",
        reviews: "Reviews",
        faq: "FAQ",
      },
      chooseDate: "Choose a date",
    },
    routeMap: {
      eyebrow: "Your route",
      open: "Open in Google Maps",
      pdf: "Download PDF map",
      gpx: "GPS track (GPX)",
      frameTitle: (trekName: string) => `Google map of the ${trekName}`,
      mapBy: "Map by Google Maps. See our",
      privacy: "privacy policy",
      privacyAfter: " for how Google handles your data.",
    },
    whyBook: { eyebrow: "Book with the local team", title: "Why book your trek with us" },
    credentials: {
      eyebrow: "Officially verified",
      title: "Licences and registration",
      registration: "Tourism registration",
      licence: "Tourism licence",
      pan: "Tax number (PAN)",
      memberships: "Memberships",
      founded: "Founded",
      certificate: "Registration certificate",
      viewCertificate: "View the certificate",
    },
    fieldGuide: { eyebrow: "Good to know" },
    faq: { eyebrow: "Questions" },
    reviews: {
      eyebrow: (isAllGoogle: boolean) => (isAllGoogle ? "Google reviews" : "Reviews"),
      title: "What our guests say",
      count: (count: number) => `${count} reviews`,
      copied: (isAllGoogle: boolean) => `Copied word for word from ${isAllGoogle ? "our Google profile" : "the review sites"}.`,
      seeAll: "See all on Google",
      write: "Write a review",
      stars: (rating: number) => `${rating} out of 5 stars`,
      readMore: (site: string) => `Read more on ${site}`,
    },
    request: {
      eyebrow: "Fast reply on WhatsApp",
      title: (trekName: string) => `Book your ${trekName}`,
      text: "Direct prices from the local team, no middlemen. Fill in the form and we turn it into a ready message for you to send us on WhatsApp or by email.",
    },
    band: {
      eyebrow: "Ready for the Himalaya?",
      title: (shortName: string) => `Book the ${shortName} with us`,
      text: "Get a personal itinerary, packing advice and a confirmed price for your group, straight from our team.",
      whatsAppMessage: (trekName: string) => `Hello! I would like to book the ${trekName}.`,
      whatsApp: "Ask on WhatsApp",
      chooseDate: "Choose a date",
    },
  },
});
