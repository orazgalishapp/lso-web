import { lang } from "next/root-params";
import { notFound } from "next/navigation";
import { hasLocale, type Locale } from "./config";
import type { Dictionary } from "./ru";

const dictionaries: Record<Locale, () => Promise<Dictionary>> = {
  ru: () => import("./ru").then((m) => m.default),
  kk: () => import("./kk").then((m) => m.default),
};

/** Current language from the URL (/ru/... or /kk/...). */
export async function getLocale(): Promise<Locale> {
  const value = await lang();
  if (!hasLocale(value)) notFound();
  return value;
}

export async function getDictionary(): Promise<Dictionary> {
  return dictionaries[await getLocale()]();
}
