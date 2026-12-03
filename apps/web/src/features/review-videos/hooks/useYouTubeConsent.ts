import { saveConsent } from "@/features/consent/consentStore";
import { useConsent } from "@/features/consent/useConsent";

/**
 * Whether the visitor allowed YouTube ("External media" in the cookie choices), whether the player should still ask
 * for it (not before the browser's choice is read, so nothing flashes), and the "Allow YouTube videos" action.
 */
export const useYouTubeConsent = () => {
  const consent = useConsent();
  // A choice made here is the visitor's own: it allows YouTube and keeps their analytics choice as it was.
  const allow = () => saveConsent({ analytics: consent?.analytics ?? false, externalMedia: true });

  return {
    isAllowed: consent?.externalMedia === true,
    isNeeded: consent !== undefined && !consent?.externalMedia,
    allow,
  };
};
