import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { LiveScreen } from "@/components/admin/live-screen";

export const metadata: Metadata = { title: "Вживую · Админ", robots: { index: false, follow: false } };

/** Full-screen «Вживую» for a second monitor or a phone. The API checks admin access on every request. */
export default async function AdminLivePage() {
  const lang = await getLocale();
  return <LiveScreen full lang={lang} />;
}
