export const locales = ["ru", "kk"] as const;
export type Locale = (typeof locales)[number];
export const defaultLocale: Locale = "ru";
export const LOCALE_COOKIE = "lso_lang";

export const hasLocale = (value: string): value is Locale =>
  (locales as readonly string[]).includes(value);

/** Builds a link inside the current language, e.g. href("ru", "/pricing") → "/ru/pricing". */
export const href = (lang: Locale, path = "/") =>
  `/${lang}${path === "/" ? "" : path}`;
