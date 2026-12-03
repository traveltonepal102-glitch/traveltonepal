import { Icon } from "@ttn/ui/icon";
import type { ReviewVideo } from "@ttn/site-data/reviewVideos";

import { ButtonLink } from "@/components/ui/ButtonLink";
import { trekPath } from "@/lib/routes";

type HomeVideoDetailsProps = {
  video: ReviewVideo;
  /** The video's place among the section's videos (1-based). */
  position: number;
  count: number;
};

/** Beside the home section's big player (design: TTN-Home): "1 of n", the quote, the trekker and their trek's page. */
export const HomeVideoDetails = ({ video, position, count }: HomeVideoDetailsProps) => (
  <div className="flex flex-col gap-5.5">
    <p className="self-start rounded-full bg-saffron px-3 py-1 text-eyebrow tracking-[0.08em] text-navy uppercase">
      {position} of {count}
    </p>
    {video.quote && <blockquote className="font-display text-[28px] leading-9 font-bold text-white">“{video.quote}”</blockquote>}
    <div className="flex items-center gap-3.5">
      <span aria-hidden="true" className="inline-flex size-12 flex-none items-center justify-center rounded-full bg-white/12 text-white">
        <Icon name="person" size={22} />
      </span>
      <p className="text-body text-navy-text">
        <strong className="block text-body-lg text-white">{video.name}</strong>
        {video.country}
      </p>
    </div>
    {video.trekHasPage && (
      <div className="flex flex-col gap-2.5 border-t border-white/14 pt-5">
        <p className="text-body-sm text-navy-text">Their trek</p>
        <ButtonLink href={trekPath(video.trekSlug)} trailingIcon="arrow_forward" className="self-start">
          {video.trekName}
        </ButtonLink>
      </div>
    )}
  </div>
);
