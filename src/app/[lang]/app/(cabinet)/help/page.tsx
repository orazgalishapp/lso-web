import type { Metadata } from "next";
import { getLocale } from "@/i18n/dictionaries";
import { HELP } from "@/content/guide";
import { HelpGuide } from "@/components/app/help-guide";

// Signed-in page: shown after the session check in the browser, so not validated for instant navigation.
export const instant = false;

export async function generateMetadata(): Promise<Metadata> {
  return { title: HELP[await getLocale()].title };
}

/** «Как пользоваться UiLearn»: step-by-step instructions for students and tutors (opened from the «?» button). */
export default async function HelpPage() {
  const lang = await getLocale();
  return <HelpGuide lang={lang} />;
}
