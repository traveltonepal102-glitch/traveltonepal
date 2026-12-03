import { Tabs } from "@/components/shared/Tabs";
import { localWords } from "@/lib/i18n/localWords";

import type { HomePackingGroup, HomeTrek } from "../types";
import { SECTION_WORDS } from "../words/sectionWords";
import { Accordion } from "./Accordion";
import { HeadingLine } from "./HeadingLine";
import { PointList } from "./PointList";

/** One group's items as a two-column ticked list (one column on a phone). */
const GroupItems = ({ group }: { group: HomePackingGroup }) => <PointList points={group.items} mark="check" className="sm:grid sm:grid-cols-2 sm:gap-x-6" />;

/**
 * "What to pack" as a topic of "Useful information" (design: Good to know): the editor's heading and line, then the
 * groups as pill tabs over their items (one group: its items alone). Every group's items are in the HTML (only hidden),
 * so search engines read them all.
 */
export const TrekPacking = async ({ packing, isOpen = false }: { packing: HomeTrek["packing"]; isOpen?: boolean }) => {
  const groups = packing.groups.filter((group) => group.items.length > 0);
  if (groups.length === 0) return null;
  const words = (await localWords(SECTION_WORDS)).packing;

  return (
    <Accordion id="packing" title={packing.heading} isHeading isOpen={isOpen}>
      <div className="flex flex-col gap-3.5">
        <HeadingLine doc={packing.line} className="flex flex-col gap-2 text-small text-muted [--text-measure:none]" />
        {groups.length === 1 ? (
          <GroupItems group={groups[0]} />
        ) : (
          <Tabs
            label={words.groups}
            tabs={groups.map((group) => ({ title: group.title, note: String(group.items.length), noteLabel: words.items(group.items.length) }))}
            panels={groups.map((group) => (
              <GroupItems key={group.title} group={group} />
            ))}
          />
        )}
      </div>
    </Accordion>
  );
};
