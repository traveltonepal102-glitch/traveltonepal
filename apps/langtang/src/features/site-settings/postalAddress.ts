/** Countries an office address may end with, as schema.org's addressCountry (ISO 3166-1). */
const COUNTRY_CODES: Record<string, string> = { nepal: "NP", "नेपाल": "NP" };

/** The company's office is in Nepal: the country when the address doesn't name one. */
const DEFAULT_COUNTRY = "NP";

/** "Kathmandu 44600" or "44600 Kathmandu": the town and its postal code. */
const POSTAL_CODE = /^(?:(\d{5})\s+)?(.*?)(?:\s+(\d{5}))?$/;

/**
 * The office address typed in Settings as one line ("Jhochhen Tole, Basantapur, Kathmandu, Nepal") as a PostalAddress:
 * the country last, the town before it (with a five-digit postal code if typed), the rest the street. Undefined when blank.
 */
export const postalAddressOf = (address: string) => {
  const parts = address.split(",").map((part) => part.trim()).filter(Boolean);
  const country = COUNTRY_CODES[parts.at(-1)?.toLowerCase() ?? ""];
  if (country) parts.pop();
  const town = parts.pop();
  if (!town) return undefined;
  const [, codeBefore, locality, codeAfter] = POSTAL_CODE.exec(town) ?? [];
  const postalCode = codeBefore ?? codeAfter;
  return {
    "@type": "PostalAddress",
    ...(parts.length ? { streetAddress: parts.join(", ") } : {}),
    addressLocality: locality || town,
    ...(postalCode ? { postalCode } : {}),
    addressCountry: country ?? DEFAULT_COUNTRY,
  };
};
