import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { LevelTestScreen } from "@/components/learning/level-test";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

/** Full-screen level test (no cabinet menu). */
export default async function LevelTestPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <LevelTestScreen lang={lang} t={dict.levelTest} />;
}
