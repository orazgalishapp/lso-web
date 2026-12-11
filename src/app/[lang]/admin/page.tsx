import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { AdminApp } from "@/components/admin/admin-app";

export const metadata: Metadata = { title: "Админ", robots: { index: false, follow: false } };

/**
 * Admin area. Special access is checked by the API on every request (admin role + a 12-hour admin session,
 * every action logged); this page only shows what the API returns.
 */
export default async function AdminPage() {
  const lang = await getLocale();
  return <AdminApp lang={lang} />;
}
