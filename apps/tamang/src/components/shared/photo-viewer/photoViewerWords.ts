import { defineWords } from "@/lib/i18n/words";

/** The photo viewer's labels (Annapurna Trekking's German). German addresses the visitor as "Sie". */
export const PHOTO_VIEWER_WORDS = defineWords({
  en: {
    photoOf: (number: number, count: number, alt: string) => `Photo ${number} of ${count}: ${alt}`,
    zoomIn: "Zoom in",
    zoomOut: "Zoom out",
    close: "Close photos",
    closeTitle: "Close (Esc)",
    previous: "Previous photo",
    next: "Next photo",
    showPhoto: (number: number, alt: string) => `Show photo ${number}: ${alt}`,
    openFullSize: (alt: string) => `Open photo full size: ${alt}`,
  },
  de: {
    photoOf: (number: number, count: number, alt: string) => `Foto ${number} von ${count}: ${alt}`,
    zoomIn: "Vergrößern",
    zoomOut: "Verkleinern",
    close: "Fotos schließen",
    closeTitle: "Schließen (Esc)",
    previous: "Vorheriges Foto",
    next: "Nächstes Foto",
    showPhoto: (number: number, alt: string) => `Foto ${number} anzeigen: ${alt}`,
    openFullSize: (alt: string) => `Foto in voller Größe öffnen: ${alt}`,
  },
});
