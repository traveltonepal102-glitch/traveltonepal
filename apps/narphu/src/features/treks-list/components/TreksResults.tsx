"use client";

import type { TrekListResultsProps } from "@ttn/ui/trek-list/TrekListResults";
import { TrekListResults } from "@ttn/ui/trek-list/TrekListResults";
import { useSearchParams } from "next/navigation";

type TreksResultsProps = Omit<TrekListResultsProps, "search">;

/** The filters and the treks, narrowed by the address's query. */
export const TreksResults = (props: TreksResultsProps) => <TrekListResults {...props} search={useSearchParams().toString()} />;

/** The pre-rendered version (the query isn't known when the page is built): every trek, so search engines read them all. */
export const TreksResultsStatic = (props: TreksResultsProps) => <TrekListResults {...props} search="" />;
