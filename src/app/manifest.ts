import type { MetadataRoute } from "next";

/** Lets phones and laptops install the site as an app: own icon, own window, opens on the person's own page. */
export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/app",
    name: "UiLearn",
    short_name: "UiLearn",
    description: "Английский с объяснениями на русском и казахском",
    // No language here: src/proxy.ts sends /app to /ru/app or /kk/app by the person's saved choice.
    start_url: "/app",
    scope: "/",
    display: "standalone",
    background_color: "#F7F5FF",
    theme_color: "#F7F5FF",
    categories: ["education"],
    icons: [
      { src: "/icons/icon-192.png", sizes: "192x192", type: "image/png", purpose: "any" },
      { src: "/icons/icon-512.png", sizes: "512x512", type: "image/png", purpose: "any" },
      { src: "/icons/icon-maskable-512.png", sizes: "512x512", type: "image/png", purpose: "maskable" },
    ],
  };
}
