"use client";

import Link from "next/link";

import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { outlineButton, primaryButton } from "@/components/ui/buttonStyles";
import { ROUTES } from "@/lib/routes";

/** A page that couldn't load (usually the database, for a moment): try again, or go to the home page (the main trek). */
const ErrorPage = ({ reset }: { reset: () => void }) => (
  <main id="main" className="pb-14">
    <InnerPageBanner
      crumbs={[{ label: "Something went wrong" }]}
      label="Something went wrong"
      title="This page didn’t load"
      intro="It is usually a short hiccup on our side. Please try again in a moment, or start again from the home page."
    >
      <div className="actions mt-5">
        <button type="button" onClick={reset} className={primaryButton}>
          Try again
        </button>
        <Link href={ROUTES.home} className={outlineButton}>
          Back to the home page
        </Link>
      </div>
    </InnerPageBanner>
  </main>
);

export default ErrorPage;
