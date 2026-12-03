"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { groupOptions } from "@ttn/site-data/tripMessage";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { todayInNepal } from "@/features/home/startDate";
import { useLanguage } from "@/lib/i18n/useLanguage";

import { CONTACT_FORM_WORDS } from "../contactFormWords";
import type { ContactChannel } from "../contactFormWords";
import { MAX_MESSAGE_LENGTH, buildContactMessage, checkContactForm, contactEmailSubject } from "../contactMessage";
import type { ContactFieldErrors } from "../contactMessage";
import { ContactSent } from "./ContactSent";
import { SelectField, TextAreaField, TextField } from "./ContactFields";
import { TopicPicker } from "./TopicPicker";

type Sent = { name: string; email: string; channel: ContactChannel };

/** Opens WhatsApp in a new tab, or in this one when the browser blocks new tabs. */
const openWhatsApp = (url: string) => {
  const tab = window.open(url, "_blank");
  if (!tab) window.location.href = url;
  else tab.opener = null;
};

/**
 * "Send us a message" (design: Contact, form): every field is checked here, then WhatsApp or the visitor's email app
 * opens with the message written. Nothing is sent to or stored by this website, so the page says to press send there.
 */
export const ContactForm = ({ topics }: { topics: readonly string[] }) => {
  const language = useLanguage();
  const words = CONTACT_FORM_WORDS[language];
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [sent, setSent] = useState<Sent | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const checked = checkContactForm({ ...fields, topic: fields.topic ?? "", group: fields.group === words.noGroup ? "" : fields.group }, language);
    if (checked.errors) {
      setErrors(checked.errors);
      // Take them to the first field that needs fixing.
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(checked.errors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    const message = buildContactMessage(checked.values, language);
    const { name, email } = checked.values;
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") {
      window.location.href = getEmailUrl({ subject: contactEmailSubject(checked.values, language), body: message });
      setSent({ name, email, channel: "email" });
      return;
    }
    openWhatsApp(getWhatsAppUrl(message));
    setSent({ name, email, channel: "whatsapp" });
  };

  if (sent) return <ContactSent {...sent} onAgain={() => setSent(null)} />;

  return (
    <form ref={form} noValidate onSubmit={send} aria-labelledby="contact-form-h" className="grid min-w-0 flex-[999_1_560px] gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2 sm:col-span-2">
        <h2 id="contact-form-h">{words.heading}</h2>
        <p className="text-muted">{words.intro}</p>
      </div>
      <TextField name="name" label={words.labels.name} autoComplete="name" maxLength={80} error={errors.name} />
      <TextField name="email" label={words.labels.email} type="email" autoComplete="email" inputMode="email" maxLength={120} error={errors.email} />
      <TextField name="country" label={words.labels.country} autoComplete="country-name" maxLength={60} isOptional error={errors.country} />
      <TextField name="phone" label={words.labels.phone} type="tel" autoComplete="tel" inputMode="tel" maxLength={30} isOptional error={errors.phone} />
      <TopicPicker name="topic" topics={topics} />
      <TextField name="startDate" label={words.labels.startDate} type="date" onFocus={(event) => (event.currentTarget.min = todayInNepal())} isOptional error={errors.startDate} />
      <SelectField name="group" label={words.labels.group} options={[words.noGroup, ...groupOptions(language)]} isOptional error={errors.group} />
      <div className="sm:col-span-2">
        <TextAreaField name="message" label={words.labels.message} rows={5} maxLength={MAX_MESSAGE_LENGTH} placeholder={words.messagePlaceholder} error={errors.message} />
      </div>
      <div className="actions sm:col-span-2">
        <button type="submit" value="whatsapp" className={`${primaryButton} min-h-13.5 cursor-pointer border-0 px-8`}>
          <WhatsAppLogo />
          {words.sendWhatsApp}
        </button>
        <button type="submit" value="email" className={`${outlineButton} min-h-13.5 cursor-pointer`}>
          <TrailIcon name="mail" />
          {words.sendEmail}
        </button>
      </div>
      <p className="flex items-start gap-1.5 text-sm text-muted sm:col-span-2">
        <TrailIcon name="lock" size={14} className="mt-1" />
        {words.privacy}
      </p>
    </form>
  );
};
