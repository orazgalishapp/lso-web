import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href, locales } from "@/i18n/config";

/**
 * Title, description, hreflang (ru / kk) and Open Graph for a public page. Nothing personal goes in here.
 * Closed beta: every page stays noindex (Caddy also sends X-Robots-Tag) until the beta ends.
 */
export async function pageMeta(path: string, title?: string, description?: string): Promise<Metadata> {
  const lang = await getLocale();
  const dict = await getDictionary();
  const desc = description ?? dict.meta.description;
  const url = href(lang, path);
  return {
    ...(title ? { title } : {}),
    description: desc,
    alternates: {
      canonical: url,
      languages: { ...Object.fromEntries(locales.map((l) => [l, href(l, path)])), "x-default": href("ru", path) },
    },
    openGraph: {
      type: "website",
      siteName: "UiLearn",
      title: title ? `${title} · UiLearn` : dict.meta.title,
      description: desc,
      url,
      locale: lang === "kk" ? "kk_KZ" : "ru_RU",
      alternateLocale: lang === "kk" ? ["ru_RU"] : ["kk_KZ"],
    },
    robots: { index: false, follow: false },
  };
}
