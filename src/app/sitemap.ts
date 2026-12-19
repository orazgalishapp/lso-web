import type { MetadataRoute } from "next";
import { locales } from "@/i18n/config";
import { legalSlugs } from "@/lib/legal";

const SITE = "https://uilearn.kz";

/** Public pages in both languages, each pointing at its other-language twin. */
const PAGES: { path: string; priority: number }[] = [
  { path: "", priority: 1 },
  { path: "/tutors", priority: 0.8 },
  { path: "/pricing", priority: 0.8 },
  { path: "/teach", priority: 0.7 },
  { path: "/business", priority: 0.6 },
  { path: "/faq", priority: 0.6 },
  { path: "/signup", priority: 0.5 },
  { path: "/login", priority: 0.3 },
  ...legalSlugs.map((slug) => ({ path: `/legal/${slug}`, priority: 0.2 })),
];

export default function sitemap(): MetadataRoute.Sitemap {
  return PAGES.flatMap(({ path, priority }) =>
    locales.map((lang) => ({
      url: `${SITE}/${lang}${path}`,
      changeFrequency: "weekly" as const,
      priority,
      alternates: { languages: Object.fromEntries(locales.map((l) => [l, `${SITE}/${l}${path}`])) },
    })),
  );
}
