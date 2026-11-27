import Link from "next/link";

import { JsonLd } from "@/components/shared/JsonLd";
import { getHomeData } from "@/features/home/services/homeRepository";
import { ROUTES } from "@/lib/routes";

import { CONTACT_SECTIONS } from "../sections";
import { contactJsonLd } from "../seo";
import { getContactPage } from "../services/contactRepository";
import { ContactAside } from "./ContactAside";
import { ContactForm } from "./ContactForm";
import { ContactWays } from "./ContactWays";
import { KathmanduClock } from "./KathmanduClock";
import { OfficeSection } from "./OfficeSection";

/** The topics after the website's own treks (design: Contact, "What is it about?"). */
const OTHER_TOPICS = ["Dates and prices", "A custom trip", "Something else"] as const;

/**
 * Contact (design: canvas "Trek Langtang Website", Contact), from Pages › Contact with the details from Site settings:
 * the top with the time in Kathmandu, the ways to reach us, the form beside the office hours in the visitor's time, then
 * the office map beside the questions. A part with nothing in it is left out.
 */
export const ContactPage = async () => {
  const [page, { trekCard, otherTreks }] = await Promise.all([getContactPage(), getHomeData()]);
  const topics = [...[...(trekCard ? [trekCard] : []), ...otherTreks].map((trek) => trek.name), ...OTHER_TOPICS];

  return (
    <main id="main">
      <JsonLd data={contactJsonLd(page)} />
      <section aria-labelledby="contact-h" className="pt-[clamp(40px,6vw,72px)] pb-[clamp(32px,5vw,48px)]">
        <div className="wrap flex flex-wrap items-end justify-between gap-x-12 gap-y-8">
          <div className="flex flex-[1_1_520px] flex-col gap-4">
            <nav aria-label="Breadcrumb" className="text-sm text-muted">
              <ol className="m-0 flex list-none flex-wrap gap-2 p-0">
                <li>
                  <Link href={ROUTES.home} className="text-muted no-underline hover:text-rust">
                    Home
                  </Link>
                </li>
                <li aria-hidden="true">/</li>
                <li aria-current="page">Contact</li>
              </ol>
            </nav>
            {page.top.eyebrow && <p className="eyebrow">{page.top.eyebrow}</p>}
            <h1 id="contact-h" className="text-[clamp(38px,4.8vw,60px)]! leading-none!">
              {page.top.heading}
            </h1>
            {page.top.intro && <p className="max-w-140 text-lead text-muted">{page.top.intro}</p>}
          </div>
          <KathmanduClock />
        </div>
      </section>
      <ContactWays replyTimes={page.replyTimes} />
      <section id={CONTACT_SECTIONS.plan} aria-label="Send us a message" className="border-0 border-y border-solid border-line bg-snow py-[clamp(48px,7vw,80px)]">
        <div className="wrap flex flex-wrap items-start gap-10">
          <ContactForm topics={topics} />
          <ContactAside page={page} />
        </div>
      </section>
      <OfficeSection page={page} />
    </main>
  );
};
