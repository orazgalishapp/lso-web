import type { MetadataRoute } from "next";

/** Public pages are open to search engines (since 2026-12-19); the signed-in areas and the API are not. */
export default function robots(): MetadataRoute.Robots {
  const closed = ["/api/", "/ru/app", "/kk/app", "/ru/tutor", "/kk/tutor", "/ru/admin", "/kk/admin"];
  return {
    rules: [{ userAgent: "*", allow: "/", disallow: closed }],
    sitemap: "https://uilearn.kz/sitemap.xml",
    host: "https://uilearn.kz",
  };
}
