import { Icon } from "@ttn/ui/icon";
import { homeReviewVideos } from "@ttn/site-data/reviewVideos";

import { photosPublicBaseUrl } from "@/env";
import { getSiteSettings } from "@/features/site-settings/services/siteSettingsRepository";
import { WEBSITE_LOCALE } from "@/lib/cacheTags";

import { getReviewVideoRows } from "../../services/reviewVideosRepository";
import { HomeReviewVideos } from "./HomeReviewVideos";

/**
 * "Trekkers on camera" (design: TTN-Home and TTN-Phone): the video reviews ticked for the home page in Reviews, on a
 * navy band between "How booking works" and the Google reviews. "All videos on YouTube" links to the channel in
 * Site settings (left out without one). The section is left out while no video is picked.
 */
export const HomeReviewVideosSection = async () => {
  const [rows, settings] = await Promise.all([getReviewVideoRows(), getSiteSettings()]);
  const videos = homeReviewVideos(rows, photosPublicBaseUrl, WEBSITE_LOCALE);
  if (videos.length === 0) return null;
  const channelUrl = settings.social.find((profile) => profile.network === "youtube")?.url;

  return (
    <section id="video-reviews" aria-labelledby="video-reviews-title" className="overflow-hidden bg-navy py-10 text-white md:py-16">
      <div className="mx-auto grid max-w-content gap-x-6 gap-y-6 px-4 md:grid-cols-[minmax(0,1fr)_auto] md:gap-y-9 md:px-6">
        <div className="flex max-w-160 flex-col gap-2.5">
          <p className="text-eyebrow text-saffron uppercase">Trekkers on camera</p>
          <h2 id="video-reviews-title" className="text-h2-sm tracking-tight text-white md:text-h1">
            Hear it from the people who walked it
          </h2>
          <p className="text-body-lg text-navy-text max-md:hidden">
            Short videos our trekkers filmed after their trek, shown as they posted them on YouTube.
          </p>
        </div>
        {channelUrl && (
          <a
            href={channelUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center gap-2 rounded-full border-[1.5px] border-white/40 px-5 text-body font-bold text-white hover:bg-white/10 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white max-md:order-last md:self-end"
          >
            All videos on YouTube
            <Icon name="open_in_new" size={18} />
            <span className="sr-only">(opens a new tab)</span>
          </a>
        )}
        <div className="min-w-0 md:col-span-2">
          <HomeReviewVideos videos={videos} />
        </div>
      </div>
    </section>
  );
};
