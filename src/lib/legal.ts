export const legalSlugs = [
  "offer",
  "privacy",
  "consent",
  "rules",
  "ai",
  "recording",
  "tutor-agreement",
  "telegram",
] as const;

export type LegalSlug = (typeof legalSlugs)[number];

export const isLegalSlug = (value: string): value is LegalSlug =>
  (legalSlugs as readonly string[]).includes(value);
