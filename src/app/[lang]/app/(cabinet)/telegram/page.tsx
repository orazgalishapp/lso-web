import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { TelegramCard } from "@/components/settings/telegram-card";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export const metadata: Metadata = { title: "Telegram" };

/** The Telegram section of the menu: the same card as in Settings → Notifications. */
export default async function TelegramPage() {
  const lang = await getLocale();
  const t = (await getDictionary()).settings;
  return (
    <div className="mx-auto max-w-3xl">
      <h1 className="mb-6 text-2xl font-semibold tracking-tight sm:text-3xl">{t.telegram.title}</h1>
      <TelegramCard lang={lang} t={t} page />
    </div>
  );
}
