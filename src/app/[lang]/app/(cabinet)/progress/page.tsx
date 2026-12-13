import type { Metadata } from "next";
import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { ProgressScreen } from "@/components/learning/progress";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: (await getDictionary()).progress.title };
}

export default async function ProgressPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <ProgressScreen lang={lang} t={dict.progress} />;
}
