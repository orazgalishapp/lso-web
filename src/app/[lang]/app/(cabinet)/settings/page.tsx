import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { Settings } from "@/components/settings/settings";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).settings.title };
}

export default async function SettingsPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <Settings lang={lang} t={dict.settings} onboardingText={dict.onboarding} installText={dict.install} />;
}
