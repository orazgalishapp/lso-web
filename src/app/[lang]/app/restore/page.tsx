import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { RestoreScreen } from "@/components/settings/restore";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export default async function RestorePage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <RestoreScreen lang={lang} t={dict.restore} />;
}
