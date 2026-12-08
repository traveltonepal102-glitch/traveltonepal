import type { AboutContent } from "../types";

/** "Our voice" on charcoal: why the company tells Nepal's story in its own words. Left out without a heading. */
export const VoiceSection = ({ voice }: { voice: AboutContent["story"]["voice"] }) => {
  if (!voice.heading) return null;

  return (
    <section aria-labelledby="voice-h" className="bg-charcoal py-11 text-white md:py-16">
      <div className="wrap max-w-225">
        {voice.eyebrow && <p className="eyebrow eyebrow-peak text-white">{voice.eyebrow}</p>}
        <h2 id="voice-h" className="mt-3.5 text-white">
          {voice.heading}
        </h2>
        <div className="mt-6 flex flex-col gap-4 text-[19px] leading-[1.75] text-white/88">
          {voice.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
        </div>
      </div>
    </section>
  );
};
