import Link from "next/link";

import { outlineOnDarkButton, pandaButton } from "@/components/ui/buttonStyles";
import { ROUTES } from "@/lib/routes";

type AboutCtaProps = { trekName?: string; days?: number };

/** The closing call (design: About, night box): to the main trek, and to Contact. */
export const AboutCta = ({ trekName, days }: AboutCtaProps) => (
  <section aria-labelledby="about-cta-h" className="pb-[clamp(56px,8vw,96px)]">
    <div className="wrap">
      <div className="flex flex-wrap items-center justify-between gap-6 rounded-lg bg-night p-[clamp(28px,4vw,48px)] text-snow">
        <div className="flex flex-[1_1_420px] flex-col gap-2.5">
          <h2 id="about-cta-h">Come and walk the valley with us</h2>
          {trekName && (
            <p className="text-on-night-muted">
              {trekName}
              {days ? `, ${days} days` : ""}, private from one person. Start any day.
            </p>
          )}
        </div>
        <div className="actions">
          <Link href={ROUTES.home} className={pandaButton}>
            See the trek
          </Link>
          <Link href={ROUTES.contact} className={outlineOnDarkButton}>
            Talk to us
          </Link>
        </div>
      </div>
    </div>
  </section>
);
