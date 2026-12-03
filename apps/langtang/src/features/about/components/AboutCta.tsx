import Link from "next/link";

import { outlineOnDarkButton, pandaButton } from "@/components/ui/buttonStyles";
import { localRoutes } from "@/lib/i18n/currentLanguage";
import { localWords } from "@/lib/i18n/localWords";

import { ABOUT_WORDS } from "../aboutWords";

type AboutCtaProps = { trekName?: string; days?: number };

/** The closing call (design: About, night box): to the main trek, and to Contact. */
export const AboutCta = async ({ trekName, days }: AboutCtaProps) => {
  const [{ cta: words }, routes] = await Promise.all([localWords(ABOUT_WORDS), localRoutes()]);
  return (
    <section aria-labelledby="about-cta-h" className="pb-[clamp(56px,8vw,96px)]">
      <div className="wrap">
        <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg bg-night p-[clamp(28px,4vw,48px)] text-snow">
          <div className="flex flex-[1_1_420px] flex-col gap-2.5">
            <h2 id="about-cta-h">{words.heading}</h2>
            {trekName && <p className="text-on-night-muted">{words.trek(trekName, days)}</p>}
          </div>
          <div className="actions">
            <Link href={routes.home} className={pandaButton}>
              {words.seeTrek}
            </Link>
            <Link href={routes.contact} className={outlineOnDarkButton}>
              {words.talk}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};
