import { LegalPageSkeleton } from "@/features/legal/components/LegalPageSkeleton";

/** Shown at once when a link to Cookie settings is clicked, until the page arrives: the choices card above the text. */
const CookiesLoading = () => <LegalPageSkeleton page="choices" />;

export default CookiesLoading;
