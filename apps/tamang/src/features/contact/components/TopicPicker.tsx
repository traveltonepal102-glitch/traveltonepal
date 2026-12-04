import { useWords } from "@/lib/i18n/useWords";

import { CONTACT_FORM_WORDS } from "../contactFormWords";

/**
 * "What is it about?" (design: Contact, "I am interested in"): radio buttons that look like pills, the chosen one on night. Works
 * without JavaScript; its value goes into the message.
 */
export const TopicPicker = ({ name, topics, chosen }: { name: string; topics: readonly string[]; chosen?: string }) => {
  const { topicLegend } = useWords(CONTACT_FORM_WORDS);
  return (
    <fieldset className="m-0 flex min-w-0 flex-col gap-2 border-0 p-0 sm:col-span-2">
      <legend className="pb-2 text-sm font-bold text-ink">{topicLegend}</legend>
      <div className="flex flex-wrap gap-2">
        {topics.map((topic, index) => (
          <label
            key={topic}
            className="inline-flex min-h-11 cursor-pointer items-center rounded-full border-[1.5px] border-solid border-line bg-snow px-4 text-[15px] font-semibold text-ink hover:border-ink has-checked:border-night has-checked:bg-night has-checked:text-on-night has-focus-visible:outline-2 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus"
          >
            <input type="radio" name={name} value={topic} defaultChecked={chosen ? topic === chosen : index === 0} className="sr-only" />
            {topic}
          </label>
        ))}
      </div>
    </fieldset>
  );
};
