import { getDictionary, getLocale } from "@/i18n/dictionaries";
import { OnboardingForm } from "@/components/learning/onboarding-form";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export default async function OnboardingPage() {
  const lang = await getLocale();
  const dict = await getDictionary();
  return <OnboardingForm lang={lang} t={dict.onboarding} />;
}
