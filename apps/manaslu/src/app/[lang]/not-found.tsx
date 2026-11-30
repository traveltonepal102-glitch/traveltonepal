import type { Metadata } from "next";

import { NotFoundPage } from "@/features/not-found/components/NotFoundPage";
import { NOT_FOUND_WORDS } from "@/features/not-found/notFoundWords";
import { currentLanguage } from "@/lib/i18n/currentLanguage";

export const generateMetadata = async (): Promise<Metadata> => ({ title: NOT_FOUND_WORDS[await currentLanguage()].title, robots: { index: false, follow: true } });

export default NotFoundPage;
