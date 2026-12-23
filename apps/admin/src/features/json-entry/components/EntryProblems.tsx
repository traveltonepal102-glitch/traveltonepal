import { Icon } from "@ttn/ui/icon";

import { secondaryButton } from "@/components/ui/buttonStyles";

import { CopyTextButton } from "./CopyTextButton";

/** What to paste back into Claude: the problems, and the rules it broke, so the next answer passes. */
const messageForClaude = (problems: string[]) =>
  [
    "The admin refused your JSON. Fix these problems and send the whole corrected JSON again (JSON only):",
    ...problems.map((problem, index) => `${index + 1}. ${problem}`),
    "",
    "Remember: shorten texts by rewriting until they are clearly under the limit (aim for the lower number), and use only values from each field's list, exactly as written.",
  ].join("\n");

/** What to fix in the JSON, one plain sentence each, numbered so they can be worked through one by one. */
export const EntryProblems = ({ problems }: { problems: string[] }) => (
  <div role="alert" className="flex gap-3 rounded-xl border border-solid border-[#fecaca] bg-danger-tint px-3.5 py-3 text-[#991b1b]">
    <Icon name="error" size={20} className="mt-px flex-none" />
    <div className="flex min-w-0 flex-col gap-2.5">
      <p className="m-0 font-bold">
        {problems.length === 1 ? "1 thing to fix" : `${problems.length} things to fix`} in the JSON. Fix them here, or copy them for Claude and paste its new answer above, then check again.
      </p>
      <ol className="m-0 flex flex-col gap-1 pl-5 text-body-sm">
        {problems.map((problem, index) => (
          <li key={index} className="wrap-break-word">
            {problem}
          </li>
        ))}
      </ol>
      <div>
        <CopyTextButton label="Copy problems for Claude" className={secondaryButton} text={() => messageForClaude(problems)} />
      </div>
    </div>
  </div>
);
