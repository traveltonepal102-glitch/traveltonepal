"use client";

import { getEmailUrl, getWhatsAppUrl } from "@ttn/config/contact";
import { GROUP_OPTIONS } from "@ttn/site-data/tripMessage";
import { useRef, useState } from "react";
import type { FormEvent } from "react";

import { primaryButton, whatsAppButton } from "@/components/ui/buttonStyles";
import { WhatsAppLogo } from "@/components/ui/WhatsAppLogo";
import { todayInNepal } from "@/features/home/startDate";

import { MAX_MESSAGE_LENGTH, buildContactMessage, checkContactForm, contactEmailSubject } from "../contactMessage";
import type { ContactFieldErrors } from "../contactMessage";
import { SelectField, TextAreaField, TextField } from "./ContactFields";

const NO_TREK = "Not sure yet";
const NO_GROUP = "Choose";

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
  const [errors, setErrors] = useState<ContactFieldErrors>({});
  const [opened, setOpened] = useState<"WhatsApp" | "your email app" | null>(null);
  const form = useRef<HTMLFormElement>(null);

  const send = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const fields = Object.fromEntries(new FormData(event.currentTarget));
    const checked = checkContactForm({ ...fields, trek: fields.trek === NO_TREK ? "" : fields.trek, group: fields.group === NO_GROUP ? "" : fields.group });
    if (checked.errors) {
      setErrors(checked.errors);
      setOpened(null);
      // Take them to the first field that needs fixing.
      form.current?.querySelector<HTMLElement>(`[name="${Object.keys(checked.errors)[0]}"]`)?.focus();
      return;
    }
    setErrors({});
    const message = buildContactMessage(checked.values);
    if ((event.nativeEvent as SubmitEvent).submitter?.getAttribute("value") === "email") {
      window.location.href = getEmailUrl({ subject: contactEmailSubject(checked.values), body: message });
      setOpened("your email app");
      return;
    }
    openWhatsApp(getWhatsAppUrl(message));
    setOpened("WhatsApp");
  };

  return (
    <form ref={form} noValidate onSubmit={send} aria-labelledby="contact-form-h" className="card px-7 py-6.5 max-sm:px-5">
      <h2 id="contact-form-h" className="section-heading text-xl">
        Send us your trek plans
      </h2>
      <div className="mt-4.5 grid gap-4 sm:grid-cols-2">
        <TextField name="name" label="Full name" autoComplete="name" maxLength={80} error={errors.name} />
        <TextField name="email" label="Email" type="email" autoComplete="email" inputMode="email" maxLength={120} error={errors.email} />
        <TextField name="phone" label="Phone or WhatsApp" type="tel" autoComplete="tel" inputMode="tel" maxLength={30} isOptional error={errors.phone} />
        <TextField name="country" label="Country" autoComplete="country-name" maxLength={60} isOptional error={errors.country} />
        <SelectField name="trek" label="Trek" options={[...trekNames, NO_TREK]} isOptional error={errors.trek} />
        <SelectField name="group" label="Group size" options={[NO_GROUP, ...GROUP_OPTIONS]} isOptional error={errors.group} />
        <TextField name="startDate" label="Preferred start date" type="date" onFocus={(event) => (event.currentTarget.min = todayInNepal())} isOptional error={errors.startDate} />
      </div>
      <div className="mt-4">
        <TextAreaField name="message" label="Your message" rows={5} maxLength={MAX_MESSAGE_LENGTH} placeholder="What would you like to know?" error={errors.message} />
      </div>
      <div className="actions mt-4.5">
        <button type="submit" value="whatsapp" className={whatsAppButton}>
          <WhatsAppLogo />
          Send on WhatsApp
        </button>
        <button type="submit" value="email" className={primaryButton}>
          Send by email
        </button>
      </div>
      <p role="status" className={opened ? "mt-3 rounded-[10px] bg-tint px-4 py-3 text-small font-bold text-night" : "sr-only"}>
        {opened && `Your message is ready in ${opened}. Press send there to reach us.`}
      </p>
      <p className="mt-3 text-fine text-muted">
        This website does not store your message. It opens WhatsApp or your email app with your words filled in.
      </p>
    </form>
  );
};
