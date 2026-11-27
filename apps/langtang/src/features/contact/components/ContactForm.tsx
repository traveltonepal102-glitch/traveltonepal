"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { GROUP_OPTIONS } from "@ttn/site-data/tripMessage";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { TrailIcon } from "@/components/ui/TrailIcon";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { todayInNepal } from "@/features/home/startDate";

import { MAX_MESSAGE_LENGTH, buildContactMessage, checkContactForm, contactEmailSubject } from "../contactMessage";
import type { ContactFieldErrors } from "../contactMessage";
import { ContactSent } from "./ContactSent";
import { SelectField, TextAreaField, TextField } from "./ContactFields";
import { TopicPicker } from "./TopicPicker";

const NO_GROUP = "Not sure yet";

type Sent = { name: string; email: string; channel: "WhatsApp" | "your email app" };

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
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [sent, setSent] = useState<Sent | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const checked = checkContactForm({ ...fields, topic: fields.topic ?? "", group: fields.group === NO_GROUP ? "" : fields.group });
    if (checked.errors) {
      setErrors(checked.errors);
      // Take them to the first field that needs fixing.
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(checked.errors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    const message = buildContactMessage(checked.values);
    const { name, email } = checked.values;
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") {
      window.location.href = getEmailUrl({ subject: contactEmailSubject(checked.values), body: message });
      setSent({ name, email, channel: "your email app" });
      return;
    }
    openWhatsApp(getWhatsAppUrl(message));
    setSent({ name, email, channel: "WhatsApp" });
  };

  if (sent) return <ContactSent {...sent} onAgain={() => setSent(null)} />;

  return (
    <form ref={form} noValidate onSubmit={send} aria-labelledby="contact-form-h" className="grid min-w-0 flex-[999_1_560px] gap-4 sm:grid-cols-2">
      <div className="flex flex-col gap-2 sm:col-span-2">
        <h2 id="contact-form-h">Send us a message</h2>
        <p className="text-muted">Tell us a little about your plans. Fields marked * are needed.</p>
      </div>
      <TextField name="name" label="Name *" autoComplete="name" maxLength={80} error={errors.name} />
      <TextField name="email" label="Email *" type="email" autoComplete="email" inputMode="email" maxLength={120} error={errors.email} />
      <TextField name="country" label="Country" autoComplete="country-name" maxLength={60} isOptional error={errors.country} />
      <TextField name="phone" label="WhatsApp number" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} isOptional error={errors.phone} />
      <TopicPicker name="topic" topics={topics} />
      <TextField name="startDate" label="Start date" type="date" onFocus={(event) => (event.currentTarget.min = todayInNepal())} isOptional error={errors.startDate} />
      <SelectField name="group" label="People" options={[NO_GROUP, ...GROUP_OPTIONS]} isOptional error={errors.group} />
      <div className="sm:col-span-2">
        <TextAreaField name="message" label="Your message *" rows={5} maxLength={MAX_MESSAGE_LENGTH} placeholder="Your dates, fitness, questions…" error={errors.message} />
      </div>
      <div className="actions sm:col-span-2">
        <button type="submit" value="whatsapp" className={`${primaryButton} min-h-13.5 cursor-pointer border-0 px-8`}>
          <WhatsAppLogo />
          Send on WhatsApp
        </button>
        <button type="submit" value="email" className={`${outlineButton} min-h-13.5 cursor-pointer`}>
          <TrailIcon name="mail" />
          Send by email
        </button>
      </div>
      <p className="flex items-start gap-1.5 text-sm text-muted sm:col-span-2">
        <TrailIcon name="lock" size={14} className="mt-1" />
        Your message opens in WhatsApp or your email app. Nothing is stored on this website.
      </p>
    </form>
  );
};
