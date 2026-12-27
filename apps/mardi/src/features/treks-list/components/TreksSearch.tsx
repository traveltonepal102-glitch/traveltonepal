"use client";

import type { TrekListSearchProps } from "@ttn/ui/trek-list/TrekListSearch";
import { TrekListSearch } from "@ttn/ui/trek-list/TrekListSearch";
import { useSearchParams } from "next/navigation";

type TreksSearchProps = Omit<TrekListSearchProps, "search">;

/** The search in the page's top, filled from the address's query. */
export const TreksSearch = (props: TreksSearchProps) => <TrekListSearch {...props} search={useSearchParams().toString()} />;

/** The pre-rendered version: the query isn't known when the page is built. */
export const TreksSearchStatic = (props: TreksSearchProps) => <TrekListSearch {...props} search="" />;
