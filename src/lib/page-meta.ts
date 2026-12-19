import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { href, locales } from "@/i18n/config";

/**
 * Title, description, hreflang (ru / kk) and Open Graph for a public page. Nothing personal goes in here.
 * Open to search engines since 2026-12-19. Pages with nothing to find in search (code entry, password reset) pass `index: false`.
 */
export async function pageMeta(
  path: string,
  title?: string,
  description?: string,
  { index = true }: { index?: boolean } = {},
): Promise<Metadata> {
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
    robots: index ? { index: true, follow: true } : { index: false, follow: true },
  };
}
