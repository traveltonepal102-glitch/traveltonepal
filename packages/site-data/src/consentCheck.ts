import { CONSENT_MAX_AGE_DAYS, CONSENT_STORAGE_KEY, CONSENT_VERSION } from "./consent";

/** Set on `<html>` by `CONSENT_CHECK_SCRIPT` when the visitor has a valid stored choice. */
export const CONSENT_DECIDED_ATTRIBUTE = "data-consent-decided";

/**
 * A tiny inline script for the top of `<body>`: it runs before the first paint, reads the stored choice the way
 * `parseConsent` does and marks `<html>` when the visitor has already decided. A website then renders its cookie banner
 * in the server HTML (so it paints with the page instead of after the JavaScript, where a phone's Lighthouse run
 * counted it as the Largest Contentful Paint at 6 s) and hides it with CSS while the mark is there and React has not
 * read the choice yet. Kept in step with `parseConsent` by `consentCheck.test.ts`.
 */
export const CONSENT_CHECK_SCRIPT = `(function(){try{var v=JSON.parse(localStorage.getItem(${JSON.stringify(CONSENT_STORAGE_KEY)}));var t=new Date(v.decidedAt).getTime();if(v.version===${CONSENT_VERSION}&&typeof v.analytics==="boolean"&&typeof v.externalMedia==="boolean"&&typeof v.decidedAt==="string"&&!isNaN(t)&&Date.now()-t<=${CONSENT_MAX_AGE_DAYS * 24 * 60 * 60 * 1000})document.documentElement.setAttribute(${JSON.stringify(CONSENT_DECIDED_ATTRIBUTE)},"")}catch(e){}})()`;
