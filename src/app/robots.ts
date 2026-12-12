import type { MetadataRoute } from "next";

/** Closed beta: the whole site is behind a password, so nothing is indexed yet. Open up when the beta ends. */
export default function robots(): MetadataRoute.Robots {
  return { rules: [{ userAgent: "*", disallow: "/" }] };
}
