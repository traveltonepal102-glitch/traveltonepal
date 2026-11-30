import { InnerPageBanner } from "@/components/shared/InnerPageBanner";
import { SiteImage } from "@/components/ui/SiteImage";
import type { SitePageTop } from "@/features/site-pages/types";

export type AboutStat = { value: string; label: string };

type AboutHeroProps = {
  top: SitePageTop;
  stats: readonly AboutStat[];
  homeHref: string;
  /** "About us" in the page's language, the breadcrumb's last item. */
  crumb: string;
};

/** The banner (design: V2About): breadcrumb, label, H1, intro and the company's numbers in small cards, beside the page's 4:3 photo. */
export const AboutHero = ({ top, stats, homeHref, crumb }: AboutHeroProps) => (
  <InnerPageBanner
    homeHref={homeHref}
    crumbs={[{ label: crumb }]}
    label={top.eyebrow}
    title={top.heading}
    intro={top.intro}
    media={
      top.cover && (
        <div className="relative aspect-4/3 overflow-hidden rounded-xl bg-line">
          <SiteImage image={top.cover} isPriority sizes="(min-width: 1232px) 520px, (min-width: 1024px) 42vw, 100vw" className="object-cover" />
        </div>
      )
    }
  >
    {stats.length > 0 && (
      <dl className="mt-5 flex flex-wrap gap-3">
        {stats.map((stat) => (
          <div key={stat.label} className="card flex min-w-42.5 flex-col-reverse px-5 py-3.5 max-sm:flex-1">
            <dt className="text-small text-muted">{stat.label}</dt>
            <dd className="text-[30px] leading-[1.1] font-bold text-night">{stat.value}</dd>
          </div>
        ))}
      </dl>
    )}
  </InnerPageBanner>
);
