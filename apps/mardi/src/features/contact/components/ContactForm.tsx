"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { groupOptions } from "@ttn/site-data/tripMessage";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { todayInNepal } from "@/features/home/startDate";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { CONTACT_FORM_WORDS } from "../contactFormWords";
import type { ContactChannel } from "../contactFormWords";
import { MAX_MESSAGE_LENGTH, buildContactMessage, checkContactForm, contactEmailSubject } from "../contactMessage";
import type { ContactFieldErrors } from "../contactMessage";
import { SelectField, TextAreaField, TextField } from "./ContactFields";

/** Opens WhatsApp in a new tab, or in this one when the browser blocks new tabs. */
const openWhatsApp = (url: string) => {
  const tab = window.open(url, "_blank");
  if (!tab) window.location.href = url;
  else tab.opener = null;
};

/**
 * The contact form: checked here, then it opens WhatsApp or the visitor's email app with the message written. Nothing is
 * sent to or stored by this website, so the page says plainly that they still have to press send there.
 */
export const ContactForm = ({ trekNames }: { trekNames: readonly string[] }) => {
  const language = useLanguage();
  const words = CONTACT_FORM_WORDS[language];
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [opened, setOpened] = useState<ContactChannel | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const checked = checkContactForm({ ...fields, trek: fields.trek === words.noTrek ? "" : fields.trek, group: fields.group === words.noGroup ? "" : fields.group }, language);
    if (checked.errors) {
      setErrors(checked.errors);
      setOpened(null);
      // Take them to the first field that needs fixing.
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(checked.errors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    const message = buildContactMessage(checked.values, language);
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") {
      window.location.href = getEmailUrl({ subject: contactEmailSubject(checked.values, language), body: message });
      setOpened("email");
      return;
    }
    openWhatsApp(getWhatsAppUrl(message));
    setOpened("whatsapp");
  };

  return (
    <form ref={form} noValidate onSubmit={send} aria-labelledby="contact-form-h" className="card px-7 py-6.5 max-sm:px-5">
      <h2 id="contact-form-h" className="section-heading text-xl">
        {words.heading}
      </h2>
      <div className="mt-4.5 grid gap-4 sm:grid-cols-2">
        <TextField name="name" label={words.labels.name} autoComplete="name" maxLength={80} error={errors.name} />
        <TextField name="email" label={words.labels.email} type="email" autoComplete="email" inputMode="email" maxLength={120} error={errors.email} />
        <TextField name="phone" label={words.labels.phone} type="tel" autoComplete="tel" inputMode="tel" maxLength={30} isOptional error={errors.phone} />
        <TextField name="country" label={words.labels.country} autoComplete="country-name" maxLength={60} isOptional error={errors.country} />
        <SelectField name="trek" label={words.labels.trek} options={[...trekNames, words.noTrek]} isOptional error={errors.trek} />
        <SelectField name="group" label={words.labels.group} options={[words.noGroup, ...groupOptions(language)]} isOptional error={errors.group} />
        <TextField name="startDate" label={words.labels.startDate} type="date" onFocus={(event) => (event.currentTarget.min = todayInNepal())} isOptional error={errors.startDate} />
      </div>
      <div className="mt-4">
        <TextAreaField name="message" label={words.labels.message} rows={5} maxLength={MAX_MESSAGE_LENGTH} placeholder={words.messagePlaceholder} error={errors.message} />
      </div>
      <div className="actions mt-4.5">
        <button type="submit" value="whatsapp" className={whatsAppButton}>
          <WhatsAppLogo />
          {words.sendWhatsApp}
        </button>
        <button type="submit" value="email" className={primaryButton}>
          {words.sendEmail}
        </button>
      </div>
      <p role="status" className={opened ? "mt-3 rounded-[10px] bg-tint px-4 py-3 text-small font-bold text-night" : "sr-only"}>
        {opened && words.opened(words.channels[opened])}
      </p>
      <p className="mt-3 text-fine text-muted">
        {words.privacy}
      </p>
    </form>
  );
};
