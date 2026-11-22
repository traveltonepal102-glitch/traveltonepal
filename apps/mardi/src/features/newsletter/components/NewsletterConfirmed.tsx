import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { ROUTES } from "@/lib/routes";

/** Shown after a new subscriber clicks the confirm button in Brevo's email (design: the inner pages' banner on the paper, InnerPageBanner). */
export const NewsletterConfirmed = () => (
  <main id="main" className="pb-14">
    <InnerPageBanner
      crumbs={[{ label: "Newsletter" }]}
      label="Subscription confirmed"
      title="You’re subscribed"
      intro="Thank you for confirming. We’ll write a few times a year with season news, trail conditions and packing tips for the Mardi Himal and the treks around Pokhara. Every email has an unsubscribe link, so you can leave any time."
    >
      <div className="actions mt-5">
        <Link href={ROUTES.home} className={primaryButton}>
          See the Mardi Himal Trek
        </Link>
        <Link href={ROUTES.blogs} className={outlineButton}>
          Read the blog
        </Link>
      </div>
    </InnerPageBanner>
  </main>
);
