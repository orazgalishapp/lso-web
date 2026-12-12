import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LevelTestResult } from "@/components/learning/level-test";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export default async function LevelTestResultPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return (
    <main className="min-h-dvh bg-page px-4 py-8 sm:px-6">
      <LevelTestResult lang={lang} t={dict.levelTest} />
    </main>
  );
}
