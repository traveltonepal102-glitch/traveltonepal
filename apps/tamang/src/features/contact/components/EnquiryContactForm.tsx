"use client";

import { useSearchParams } from "next/navigation";

import { useLanguage } from "@/lib/i18n/useLanguage";

import { readEnquiryQuery } from "../enquiryQuery";
import { ContactForm } from "./ContactForm";
import type { ContactFormProps } from "./ContactForm";

/**
 * The contact form filled in from the address a trek page's "Enquire" opened (trek, travellers, start date). It reads
 * the address, so the Contact page renders it inside a Suspense boundary whose fallback is the plain form: the page
 * stays built ahead and the form fills itself in on the visitor's screen.
 */
export const EnquiryContactForm = (props: Omit<ContactFormProps, "prefill">) => {
  const query = useSearchParams();
  const language = useLanguage();
  return <ContactForm {...props} prefill={readEnquiryQuery(new URLSearchParams(query.toString()), props.topics, language)} />;
};
