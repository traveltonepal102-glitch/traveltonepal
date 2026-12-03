"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { groupOptions } from "@ttn/site-data/tripMessage";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { outlineButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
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
    <form ref={form} noValidate onSubmit={send} aria-labelledby="contact-form-h" className="flex flex-col gap-5 rounded-2xl border border-solid border-line bg-snow p-6 shadow-card md:p-8">
      <div className="flex flex-col gap-1.5">
        <h2 id="contact-form-h" className="text-[28px]! leading-9!">
          {words.heading}
        </h2>
        <p className="text-base leading-6.5">{words.intro}</p>
      </div>
      <div className="grid gap-4.5 sm:grid-cols-2">
        <TextField name="name" label={words.labels.name} autoComplete="name" maxLength={80} error={errors.name} />
        <TextField name="email" label={words.labels.email} type="email" autoComplete="email" inputMode="email" maxLength={120} error={errors.email} />
        <TextField name="phone" label={words.labels.phone} type="tel" autoComplete="tel" inputMode="tel" maxLength={30} isOptional error={errors.phone} />
        <TextField name="country" label={words.labels.country} autoComplete="country-name" maxLength={60} isOptional error={errors.country} />
        <div className="sm:col-span-2">
          <SelectField name="trek" label={words.labels.trek} options={[words.noTrek, ...trekNames]} isOptional error={errors.trek} />
        </div>
        <SelectField name="group" label={words.labels.group} options={[words.noGroup, ...groupOptions(language)]} isOptional error={errors.group} />
        <TextField name="startDate" label={words.labels.startDate} type="date" onFocus={(event) => (event.currentTarget.min = todayInNepal())} isOptional error={errors.startDate} />
      </div>
      <TextAreaField name="message" label={words.labels.message} rows={5} maxLength={MAX_MESSAGE_LENGTH} placeholder={words.messagePlaceholder} error={errors.message} />
      <div className="actions">
        <button type="submit" value="whatsapp" className={`${whatsAppButton} cursor-pointer border-0`}>
          <WhatsAppLogo />
          {words.sendWhatsApp}
        </button>
        <button type="submit" value="email" className={`${outlineButton} cursor-pointer`}>
          <TrailIcon name="mail" />
          {words.sendEmail}
        </button>
      </div>
      <p role="status" className={opened ? "rounded-[10px] bg-maroon-tint px-4 py-3 text-[15px] leading-5.75 font-semibold text-maroon-deep" : "sr-only"}>
        {opened && words.opened(words.channels[opened])}
      </p>
      <p className="flex items-start gap-1.5 text-sm leading-5 text-muted">
        <TrailIcon name="lock" size={14} className="mt-0.75" />
        {words.privacy}
      </p>
    </form>
  );
};
